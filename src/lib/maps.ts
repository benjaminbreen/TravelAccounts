import { geoEqualEarth, geoMercator, geoPath, geoGraticule10, type GeoProjection } from "d3-geo";
import { feature } from "topojson-client";
import fs from "node:fs";
import path from "node:path";
import type { Route } from "./texts";

const land = (res: "50m" | "10m") => {
  const topo = JSON.parse(fs.readFileSync(path.join(process.cwd(), "node_modules/world-atlas", `land-${res}.json`), "utf8"));
  return feature(topo, topo.objects.land) as any;
};

export interface MapSpec {
  kind: "world" | "detail";
  width: number; height: number;
  rotate?: number;                      // world: central meridian is -rotate
  bbox?: [number, number, number, number]; // detail: west, south, east, north
  labels?: Record<string, { dx?: number; dy?: number; anchor?: "start" | "end" | "middle"; hide?: boolean }>;
  colors?: Record<string, string>;        // vessel -> colour of its track
  connect?: boolean;                     // join the stops in order with a dashed line (a route known only by its halts)
  only?: string;                         // show only stops with this region
  seaLabels?: { text: string; lat: number; lon: number; size?: number }[];
}

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");

// Draws land, graticule, the dated track and the stops as one SVG string. Everything is computed at build time.
export function drawMap(slug: string, route: Route, spec: MapSpec): string {
  const { width: W, height: H } = spec;
  let proj: GeoProjection;
  if (spec.kind === "world") {
    proj = geoEqualEarth().rotate([spec.rotate ?? 0, 0]).fitExtent([[6, 6], [W - 6, H - 6]], { type: "Sphere" } as any);
  } else {
    const [w, s, e, n] = spec.bbox!;
    const box: any = { type: "Feature", geometry: { type: "MultiPoint", coordinates: [[w, s], [e, n], [w, n], [e, s]] } };
    proj = geoMercator().fitExtent([[0, 0], [W, H]], box);
  }
  const p = geoPath(proj);
  const inBox = (lat: number, lon: number) => {
    if (spec.kind === "world") return true;
    const [w, s, e, n] = spec.bbox!;
    return lon >= w && lon <= e && lat >= s && lat <= n;
  };
  const col = (v: string) => spec.colors?.[v] || "var(--accent)";
  const out: string[] = [];
  out.push(`<svg class="map map-${spec.kind}" viewBox="0 0 ${W} ${H}" role="img" aria-label="Map of the voyage">`);
  if (spec.kind === "world") out.push(`<path class="m-sphere" d="${p({ type: "Sphere" } as any)}"/>`);
  else out.push(`<rect class="m-sphere" width="${W}" height="${H}"/>`);
  out.push(`<path class="m-grat" d="${p(geoGraticule10())}"/>`);
  if (spec.kind === "world") out.push(`<path class="m-land" d="${p(land("50m"))}"/>`);
  else {
    // Detail maps: keep only the land polygons that reach into the box (the SVG viewport clips the rest).
    const [w, s, e, n] = spec.bbox!;
    const polys = (land("10m").features ? land("10m").features.flatMap((f: any) => f.geometry.coordinates) : land("10m").geometry.coordinates) as number[][][][];
    const near = polys.filter((poly) => poly[0].some(([x, y]) => x >= w - 1 && x <= e + 1 && y >= s - 1 && y <= n + 1));
    const r = (v: number) => v.toFixed(1);
    const d = near.map((poly) => poly.map((ring) => "M" + ring.map(([x, y]) => { const q = proj([x, y])!; return r(q[0]) + "," + r(q[1]); }).join("L") + "Z").join("")).join("");
    out.push(`<path class="m-land" fill-rule="evenodd" d="${d}"/>`);
  }
  for (const l of spec.seaLabels || []) {
    const xy = proj([l.lon, l.lat]); if (!xy) continue;
    out.push(`<text class="m-sea" x="${xy[0].toFixed(1)}" y="${xy[1].toFixed(1)}" font-size="${l.size || 13}">${esc(l.text)}</text>`);
  }
  // Track: one line per run of consecutive fixes; a gap of more than 12 days or a change of vessel starts a new line.
  const segs: { vessel: string; pts: [number, number][] }[] = [];
  let prev: any = null;
  for (const f of route.track) {
    const t = Date.parse(f.d);
    if (!prev || prev.vessel !== f.vessel || t - Date.parse(prev.d) > 12 * 864e5) segs.push({ vessel: f.vessel, pts: [] });
    segs[segs.length - 1].pts.push([f.lon, f.lat]);
    prev = f;
  }
  for (const s of segs) {
    if (s.pts.length < 2) continue;
    const d = p({ type: "LineString", coordinates: s.pts } as any);
    if (d) out.push(`<path class="m-track" style="stroke:${col(s.vessel)}" d="${d}"/>`);
  }
  if (spec.connect) {
    const pts = route.stops.filter((x) => (!spec.only || x.region === spec.only) && x.lat != null).map((x) => [x.lon, x.lat]);
    const d = pts.length > 1 ? p({ type: "LineString", coordinates: pts } as any) : null;
    if (d) out.push(`<path class="m-track m-dash" style="stroke:${col("")}" d="${d}"/>`);
  }
  for (const f of route.track) {
    if (!inBox(f.lat, f.lon)) continue;
    const xy = proj([f.lon, f.lat]); if (!xy) continue;
    out.push(`<a href="/${slug}/text/${f.leaf}#${f.entry}" class="m-fix" style="--c:${col(f.vessel)}" data-d="${f.d}" data-tip="${esc(f.label || f.d)}"><circle cx="${xy[0].toFixed(1)}" cy="${xy[1].toFixed(1)}" r="${spec.kind === "world" ? 2.1 : 3}"/></a>`);
  }
  for (const s of route.stops) {
    if (spec.only && s.region !== spec.only) continue;
    if (!spec.only && spec.kind === "world" && s.region === "coast-minor") continue;
    if (!inBox(s.lat, s.lon)) continue;
    const xy = proj([s.lon, s.lat]); if (!xy) continue;
    const L = spec.labels?.[s.id] || {};
    const dx = L.dx ?? 8, dy = L.dy ?? 4, anchor = L.anchor || "start";
    out.push(`<a href="/${slug}/text/${s.leaf}" class="m-stop${(s as any).est ? " est" : ""}" data-stop="${s.id}" data-tip="${esc(`${s.name} · ${s.modern}${s.dates ? " · " + s.dates : ""}`)}">` +
      `<circle cx="${xy[0].toFixed(1)}" cy="${xy[1].toFixed(1)}" r="4.2"/>` +
      (L.hide ? "" : `<text x="${(xy[0] + dx).toFixed(1)}" y="${(xy[1] + dy).toFixed(1)}" text-anchor="${anchor}">${esc(s.name)}</text>`) + `</a>`);
  }
  out.push(`</svg>`);
  return out.join("");
}

// The home page map: every account's track as one line, and a dot for each place given in meta.places
// (for accounts that have no dated positions). Lines and dots link to the account.
export function drawOverview(accounts: { slug: string; short: string; color?: string; colorDark?: string; route: Route; places?: { name: string; lat: number; lon: number }[] }[], W = 1200, H = 610, rotate = 115): string {
  const proj = geoEqualEarth().rotate([rotate, 0]).fitExtent([[6, 6], [W - 6, H - 6]], { type: "Sphere" } as any);
  const p = geoPath(proj);
  const out: string[] = [`<svg class="map map-world" viewBox="0 0 ${W} ${H}" role="img" aria-label="Map of the journeys in all accounts">`];
  out.push(`<path class="m-sphere" d="${p({ type: "Sphere" } as any)}"/>`, `<path class="m-grat" d="${p(geoGraticule10())}"/>`, `<path class="m-land" d="${p(land("50m"))}"/>`);
  for (const a of accounts) {
    const parts: string[] = [];
    let seg: [number, number][] = []; let prev: any = null;
    const flush = () => { if (seg.length > 1) { const d = p({ type: "LineString", coordinates: seg } as any); if (d) parts.push(`<path class="m-track" d="${d}"/>`); } seg = []; };
    for (const f of a.route.track) {
      if (prev && (prev.vessel !== f.vessel && false || Date.parse(f.d) - Date.parse(prev.d) > 60 * 864e5)) flush();
      seg.push([f.lon, f.lat]); prev = f;
    }
    flush();
    for (const pl of a.places || []) {
      const xy = proj([pl.lon, pl.lat]); if (!xy) continue;
      parts.push(`<circle class="m-place" cx="${xy[0].toFixed(1)}" cy="${xy[1].toFixed(1)}" r="4"><title>${esc(pl.name)}</title></circle>`);
    }
    if ((a.places || []).length > 1) {
      const d = p({ type: "LineString", coordinates: a.places!.map((x) => [x.lon, x.lat]) } as any);
      if (d) parts.unshift(`<path class="m-track m-dash" d="${d}"/>`);
    }
    if (parts.length) out.push(`<a href="/${a.slug}" class="m-acct${a.color ? " acct-c" : ""}"${a.color ? ` style="--c-l:${a.color};--c-d:${a.colorDark || a.color}"` : ""} data-slug="${a.slug}"><title>${esc(a.short)}</title>${parts.join("")}</a>`);
  }
  out.push(`</svg>`);
  return out.join("");
}
