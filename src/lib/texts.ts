import fs from "node:fs";
import path from "node:path";
import { marked } from "marked";

// Every account lives in texts/<slug>/. See README.md for the file formats.
const ROOT = path.join(process.cwd(), "texts");

export interface Entry {
  id: string; date_ms: string; date_iso: string | null; place_ms: string; continued: boolean;
  courses?: string[]; winds?: string[]; margin?: string; html: string; lat: number | null; lon: number | null;
  notes?: { id: string; label: string; type: string }[];
}
export interface Leaf {
  leaf: number; kind: string; head: string; summary: string; section: string; entries: Entry[];
  uncertain?: string; first?: string | null; last?: string | null; place?: string; external?: { label: string; href: string };
}
export interface Entity {
  id: string; type: "person" | "ship" | "place" | "people" | "word" | "goods"; name: string; forms: string[];
  modern?: string; lat?: number; lon?: number; note: string; sources?: string[];
  mentions: { leaf: number; entry: string; date: string | null }[];
}
export interface Section { id: string; title: string; from: number; to: number; dates: string; blurb: string; vessel?: string }
export interface Meta {
  slug: string; title: string; short: string; keeper: string; dates: string; years: [number, number];
  repository: string; shelfmark: string; language: string; summary: string; cover: number;
  source: { name: string; url: string; pageUrl: string; rights: string }; leaves: number; sections: Section[];
  facts: [string, string][]; status?: string;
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
