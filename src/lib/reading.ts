import { meta, leaves, fmtDate, type Entry, type Section } from "./texts";

// The reading text: the pages of one section run together as continuous prose, with a marker where each
// manuscript page begins. Built from the same leaves.json as the page-by-page view; nothing is re-edited here.

const FLOW = new Set(["journal"]); // kinds of page whose lines are prose and may be run together
const END = /[.!?:…]["'”’»)\]]*\s*$/;
const strip = (h: string) => h.replace(/<[^>]+>/g, "").replace(/&amp;/g, "&").replace(/&[a-z]+;/g, " ");
const ELL = "(?:\\[\\.\\.\\.\\]|\\[…\\]|\\.\\.\\.|…)";

interface Para { html: string; flow: boolean }
interface Block { tag: "p" | "h3"; cls: string; html: string }
export interface Reading {
  en: string | null; orig: string; words: number; hasDel: boolean;
  pages: Record<number, { ents: string[]; sum: string; d: string }>;
}

const enParas = (e: Entry): Para[] =>
  [...(e.html_en || "").matchAll(/<p>([\s\S]*?)<\/p>/g)].map((x) => ({ html: x[1].trim(), flow: true })).filter((p) => p.html);

const origParas = (e: Entry, flow: boolean): Para[] => {
  const lines = e.html.split('<span class="ln">').slice(1).map((s) => s.replace(/<\/span>$/, ""));
  const out: Para[] = []; let cur: string | null = null;
  const close = () => { if (cur && strip(cur).trim()) out.push({ html: cur.trim(), flow }); cur = null; };
  for (const ln of lines) {
    if (!strip(ln).trim()) { close(); continue; }
    if (flow && /^(\s{2,}|\t)/.test(ln)) close();
    const t = ln.trim();
    if (cur === null) cur = t;
    else if (!flow) cur += "<br>" + t;
    else cur = joinLines(cur, t);
  }
  close();
  return out;
};

// A word divided at a line end with - or = is closed up; otherwise the lines are joined with a space.
const joinLines = (a: string, b: string, between = "") => {
  const m = a.match(/[-=]((?:<\/[a-z]+>)*)$/);
  return m ? a.slice(0, m.index) + m[1] + between + b : a + " " + between + b;
};

// Index in an HTML string just after the first sentence end (a full stop, ! or ? after a word of three letters
// or more, followed by a space and a capital), or -1. Tags are skipped; abbreviations such as M. or S. do not count.
const sentenceEnd = (h: string): number => {
  let txt = ""; const at: number[] = [];
  for (let i = 0, tag = false; i < h.length; i++) { const c = h[i]; if (c === "<") tag = true; else if (c === ">") tag = false; else if (!tag) { txt += c; at.push(i); } }
  const re = /(\p{L}{3,}|[)\]»”’])[.!?]["'”’»)\]]*\s+(?=[\p{Lu}\[«“"'(])/gu; const m = re.exec(txt);
  if (!m) return -1;
  let cut = at[m.index + m[0].length - 1] + 1;
  return cut;
};
const MARK = /^<a class="pg"[^>]*>\d+<\/a>/;
const openEnded = (bl: Block[]) => { const b = bl[bl.length - 1]; return !!b && b.tag === "p" && !b.cls.includes("asis") && !END.test(strip(b.html)); };

const rawCache = new Map<string, Block[]>();
function raw(slug: string, sec: Section, lang: "en" | "orig"): Block[] {
  const k = `${slug}:${sec.id}:${lang}`; if (rawCache.has(k)) return rawCache.get(k)!;
  const L = leaves(slug).filter((l) => l.leaf >= sec.from && l.leaf <= sec.to && l.entries.length);
  const out: Block[] = []; let pending = "";
  const lastP = () => { const b = out[out.length - 1]; return b && b.tag === "p" && !b.cls.includes("asis") ? b : null; };
  for (const l of L) {
    pending = `<a class="pg" data-n="${l.leaf}" href="/${slug}/text/${l.leaf}">${l.leaf}</a>`;
    l.entries.forEach((e, i) => {
      const paras = lang === "en" ? enParas(e) : origParas(e, FLOW.has(l.kind));
      if (!paras.length) return;
      if (!e.continued && (e.date_iso || e.place_ms))
        out.push({ tag: "h3", cls: "when", html: [e.date_iso ? `<time datetime="${e.date_iso}">${fmtDate(e.date_iso)}</time>` : "", e.place_ms ? `<span>${e.place_ms.replace(/\[\?\]/g, "?")}</span>` : ""].filter(Boolean).join(" ") });
      paras.forEach((p, j) => {
        let h = p.html;
        const prev = lastP();
        if (j === 0 && i === 0 && e.continued && p.flow) {
          if (lang === "en") h = h.replace(new RegExp(`^${ELL}\\s*`), "");
          if (prev) {
            const pt = strip(prev.html), nt = strip(h).trim();
            if (!END.test(pt) || new RegExp(`${ELL}\\s*$`).test(pt) || /^[a-zà-ÿ,;]/.test(nt)) {
              if (lang === "en") prev.html = prev.html.replace(new RegExp(`\\s*${ELL}\\s*$`), "") + " " + pending + h;
              else prev.html = joinLines(prev.html, h, pending);
              pending = ""; return;
            }
          }
        }
        out.push({ tag: "p", cls: [j === 0 && !e.continued ? "brk" : "", p.flow ? "" : "asis", j === 0 && i === 0 && e.continued && p.flow ? "cont" : ""].filter(Boolean).join(" "), html: pending + h });
        pending = "";
      });
    });
  }
  rawCache.set(k, out); return out;
}

// A sentence that runs over the boundary between two sections is finished in the earlier one and left out of the later.
function blocks(slug: string, sec: Section, lang: "en" | "orig"): Block[] {
  const S = readSections(slug); const i = S.findIndex((s) => s.id === sec.id);
  const out = raw(slug, sec, lang).map((b) => ({ ...b }));
  const head = (bl: Block[]) => { // the part of a section's first paragraph that belongs to the sentence before it
    const b = bl[0]; if (!b || b.tag !== "p" || !b.cls.includes("cont")) return null;
    const mark = (b.html.match(MARK) || [""])[0]; const body = b.html.slice(mark.length);
    const cut = sentenceEnd(body);
    return { mark, frag: cut < 0 ? body : body.slice(0, cut).trim(), rest: cut < 0 ? "" : body.slice(cut).trim() };
  };
  if (i > 0 && openEnded(raw(slug, S[i - 1], lang))) {
    const h = head(out);
    if (h) { if (h.rest) { out[0].html = h.mark + h.rest; } else out.shift(); }
  }
  if (i < S.length - 1 && openEnded(out)) {
    const h = head(raw(slug, S[i + 1], lang));
    if (h) { const last = out[out.length - 1];
      last.html = lang === "en" ? last.html.replace(new RegExp(`\\s*${ELL}\\s*$`), "") + " " + h.mark + h.frag : joinLines(last.html, h.frag, h.mark); }
  }
  return out;
}

export function reading(slug: string, sec: Section): Reading {
  const m = meta(slug);
  const L = leaves(slug).filter((l) => l.leaf >= sec.from && l.leaf <= sec.to && l.entries.length);
  const pages: Reading["pages"] = {};
  const S = readSections(slug); const nextSec = S[S.findIndex((s) => s.id === sec.id) + 1];
  const first = nextSec && leaves(slug).find((l) => l.leaf >= nextSec.from && l.entries.length);
  for (const l of first ? [...L, first] : L) {
    const ents: string[] = [];
    for (const e of l.entries) for (const id of ((e as any).ents || []) as string[]) if (!ents.includes(id)) ents.push(id);
    const d = l.first ? (l.last && l.last !== l.first ? `${fmtDate(l.first)} – ${fmtDate(l.last)}` : fmtDate(l.first)) : "";
    pages[l.leaf] = { ents, sum: l.summary || "", d };
  }
  const build = (lang: "en" | "orig") =>
    blocks(slug, sec, lang).map((b) => `<${b.tag}${b.cls ? ` class="${b.cls}"` : ""}>${b.html}</${b.tag}>`).join("\n");
  const orig = build("orig");
  const en = m.translated ? build("en") : null;
  return { en, orig, pages, hasDel: orig.includes("<del>"), words: strip(en ?? orig).split(/\s+/).filter(Boolean).length };
}

export const readSections = (slug: string) => {
  const L = leaves(slug);
  return meta(slug).sections.filter((s) => L.some((l) => l.leaf >= s.from && l.leaf <= s.to && l.entries.length));
};
