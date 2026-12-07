import fs from "node:fs";
import path from "node:path";
import { marked } from "marked";

// Every account lives in texts/<slug>/. See README.md for the file formats.
const ROOT = path.join(process.cwd(), "texts");

export interface Entry {
  id: string; date_ms: string; date_iso: string | null; place_ms: string; continued: boolean;
  courses?: string[]; winds?: string[]; margin?: string; html: string; html_en?: string; lat: number | null; lon: number | null;
  notes?: { id: string; label: string; type: string }[];
}
export interface Leaf {
  leaf: number; kind: string; head: string; summary: string; section: string; entries: Entry[];
  uncertain?: string; readings?: number; first?: string | null; last?: string | null; place?: string; external?: { label: string; href: string };
}
export interface Entity {
  id: string; type: "person" | "ship" | "place" | "people" | "word" | "goods"; name: string; forms: string[];
  modern?: string; lat?: number; lon?: number; note: string; sources?: string[]; ref?: string; checked?: boolean;
  mentions: { leaf: number; entry: string; date: string | null }[];
}
export interface Section { id: string; title: string; from: number; to: number; dates: string; blurb: string; vessel?: string }
export interface Meta {
  slug: string; title: string; short: string; keeper: string; dates: string; years: [number, number];
  repository: string; shelfmark: string; language: string; summary: string; cover: number;
  source: { name: string; url: string; pageUrl: string; image?: string; rights: string }; leaves: number; sections: Section[];
  facts: [string, string][]; kind?: string; regions?: string[]; reading?: "once" | "sampled" | "twice" | "collated"; accuracy?: string; translated?: boolean; color?: string; colorDark?: string;
}
export interface Route {
  track: { d: string; lat: number; lon: number; leaf: number; entry: string; vessel: string }[];
  stops: { id: string; name: string; modern: string; lat: number; lon: number; leaf: number; dates: string; note: string; region?: string }[];
}

const read = <T>(slug: string, file: string, fallback: T): T => {
  const p = path.join(ROOT, slug, file);
  return fs.existsSync(p) ? (JSON.parse(fs.readFileSync(p, "utf8")) as T) : fallback;
};

export const slugs = (): string[] =>
  fs.readdirSync(ROOT).filter((d) => fs.existsSync(path.join(ROOT, d, "meta.json"))).sort();

const cache = new Map<string, any>();
const memo = <T>(k: string, f: () => T): T => { if (!cache.has(k)) cache.set(k, f()); return cache.get(k); };

export const meta = (slug: string) => memo(`m:${slug}`, () => read<Meta>(slug, "meta.json", null as any));
export const leaves = (slug: string) => memo(`l:${slug}`, () => read<Leaf[]>(slug, "leaves.json", []));
export const entities = (slug: string) => memo(`e:${slug}`, () => read<Entity[]>(slug, "entities.json", []));
export const route = (slug: string) => memo(`r:${slug}`, () => read<Route>(slug, "route.json", { track: [], stops: [] }));
export const vocabulary = (slug: string) => memo(`v:${slug}`, () => read<any>(slug, "vocabulary.json", null));
export const allMeta = () => slugs().map(meta).sort((a, b) => a.years[0] - b.years[0]);

// Page images are loaded from the holding library (meta.source.image, a template with {leaf}, {leaf4}, {w}).
// Only thumbnails are kept in the repository, under public/scans/<slug>/.
export const imageUrl = (m: Meta, leaf: number, w = 1400) =>
  m.source.image
    ? m.source.image.replace("{id}", (m.source as any).ids?.[leaf] ?? "").replace("{page6}", String(leaf + 1).padStart(6, "0")).replace("{leaf4}", String(leaf).padStart(4, "0")).replace("{leaf}", String(leaf)).replace("{w}", String(w))
    : `/scans/${m.slug}/${String(leaf).padStart(4, "0")}.webp`;
export const pageUrl = (m: Meta, leaf: number) => {
  // {idbase} and {idpage} split an image id such as bsb00107197_00092 into the volume and the page within it
  const id = String((m.source as any).ids?.[leaf] ?? ""); const cut = id.lastIndexOf("_");
  return m.source.pageUrl.replace("{idbase}", id.slice(0, cut)).replace("{idpage}", String(Number(id.slice(cut + 1)) || 1)).replace("{scan4}", String(leaf + ((m.source as any).offset || 0)).padStart(4, "0")).replace("{leaf}", String(leaf));
};
export const thumbUrl = (m: Meta, leaf: number) => `/scans/${m.slug}/${String(leaf).padStart(4, "0")}-t.webp`;

export const READING: Record<string, { short: string; long: string }> = {
  once: { short: "Read once", long: "Every leaf read once from the page images. Not yet checked by a second reading." },
  sampled: { short: "Read once, sample checked", long: "Every leaf read once from the page images; a sample read a second time and corrected." },
  twice: { short: "Read twice", long: "Every leaf read twice from the page images and the differences settled against the image." },
  collated: { short: "Collated", long: "Checked against the manuscript by a person." },
};
export const hasMap = (slug: string) => { const r = route(slug); return r.track.length > 0 || r.stops.length > 0; };
export const unit = (m: Meta) => ((m as any).leafLabel || "Leaf") as string;
/** plural word for counting what the manuscript is divided into: "leaves" unless meta.countLabel says "pages" */
export const units = (m: Meta) => ((m as any).countLabel || "leaves") as string;
/** what a page of running text is called in the list of pages: "journal" unless meta.textKind says otherwise */
export const kindLabel = (m: Meta, kind: string) => (kind === "journal" ? ((m as any).textKind ?? "journal") : kind) as string;
/** the plain noun for the account in running prose: "journal" unless meta.noun says otherwise */
export const noun = (m: Meta) => ((m as any).noun || "journal") as string;
export const century = (y: number) => `${Math.floor(y / 100) + 1}th century`;

// The general index: one record for each person, vessel, place, people, word or kind of goods across all accounts.
// Records join on an outside identifier (ref) where there is one, otherwise on type and id. See docs/authority.md.
export interface Joined { key: string; type: Entity["type"]; name: string; modern?: string; ref?: string; lat?: number; lon?: number;
  in: { slug: string; id: string; name: string; note: string; leaves: number }[] }
export const generalIndex = () => memo("gi", () => {
  const by = new Map<string, Joined>();
  for (const slug of slugs()) for (const e of entities(slug)) {
    const key = e.ref || `${e.type}:${e.id}`;
    let j = by.get(key);
    if (!j) { j = { key, type: e.type, name: e.name, modern: e.modern, ref: e.ref, lat: e.lat, lon: e.lon, in: [] }; by.set(key, j); }
    j.in.push({ slug, id: e.id, name: e.name, note: e.note, leaves: new Set(e.mentions.map((x) => x.leaf)).size });
  }
  return [...by.values()].sort((a, b) => a.name.localeCompare(b.name));
});

export interface Intro { html: string; toc: { id: string; text: string }[] }
export const introduction = (slug: string): Intro => memo(`i:${slug}`, () => {
  const p = path.join(ROOT, slug, "introduction.md");
  if (!fs.existsSync(p)) return { html: "", toc: [] };
  let md = fs.readFileSync(p, "utf8");
  // Footnotes: [^n] in the text, "[^n]: text" lines at the end.
  const notes: Record<string, string> = {};
  md = md.replace(/^\[\^(\w+)\]:\s+(.+)$/gm, (_, n, t) => { notes[n] = t; return ""; });
  const order: string[] = [];
  md = md.replace(/\[\^(\w+)\]/g, (_, n) => {
    if (!order.includes(n)) order.push(n);
    const i = order.indexOf(n) + 1;
    return `<sup class="fn"><a id="r${i}" href="#n${i}">${i}</a></sup>`;
  });
  const toc: { id: string; text: string }[] = [];
  const renderer = new marked.Renderer();
  renderer.heading = ({ tokens, depth }: any) => {
    const text = tokens.map((t: any) => t.raw).join("");
    const id = text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
    if (depth === 2) toc.push({ id, text });
    return `<h${depth} id="${id}">${marked.parseInline(text)}</h${depth}>`;
  };
  let html = marked.parse(md, { renderer }) as string;
  if (order.length) {
    html += `<section class="footnotes"><h2 id="notes">Notes</h2><ol>` +
      order.map((n, i) => `<li id="n${i + 1}">${marked.parseInline(notes[n] || "")} <a class="back" href="#r${i + 1}" aria-label="Back to text">↩</a></li>`).join("") +
      `</ol></section>`;
    toc.push({ id: "notes", text: "Notes" });
  }
  return { html, toc };
});

export const fmtDate = (iso: string | null) => {
  if (!iso) return "";
  const [y, m, d] = iso.split("-").map(Number);
  const mon = ["Jan", "Feb", "Mar", "Apr", "May", "June", "July", "Aug", "Sept", "Oct", "Nov", "Dec"][m - 1];
  return `${d} ${mon} ${y}`;
};
export const pad = (n: number) => String(n).padStart(4, "0");
export const typeLabel: Record<string, string> = { person: "People", people: "Peoples", ship: "Vessels", place: "Places", word: "Words", goods: "Trade goods" };

/** class and style that give an element the account's own accent colour */
export const acctStyle = (m: { color?: string; colorDark?: string } | null | undefined) => (m?.color ? `--c-l:${m.color};--c-d:${m.colorDark || m.color}` : undefined);
