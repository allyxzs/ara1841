// ARA 1841 Carbon Footprint Trip Lab — core (zero dependencies).
// Factors: g CO2e per passenger-km, honest low-high planning ranges.
// Car is per vehicle-km and divided by passengers.
export const FACTORS: Record<string, [number, number]> = {
  walk: [0, 0], bike: [0, 0], train: [20, 45], bus: [55, 95],
  ferry: [80, 160], car: [120, 210], flight: [150, 280],
};
export interface Leg { mode: string; km: number; passengers?: number }
export interface Item { name: string; value: number; detail: string }
export interface Analysis { agent: string; summary: Record<string, string>; items: Item[]; headline: string }
const r2 = (v: number): number => Math.round(v * 100) / 100;
export function analyze(input: { legs: Leg[] }): Analysis {
  if (!input || !Array.isArray(input.legs) || input.legs.length === 0) throw new Error("expected {legs:[...]} non-empty");
  let km = 0, low = 0, high = 0, flightMid = 0;
  const items: Item[] = [];
  for (const leg of input.legs) {
    const f = FACTORS[leg.mode];
    if (!f) throw new Error(`unknown mode "${leg.mode}" (${Object.keys(FACTORS).join("|")})`);
    if (!(leg.km >= 0)) throw new Error(`${leg.mode}: km must be >= 0`);
    const pax = leg.passengers ?? 1;
    if (!(pax >= 1)) throw new Error(`${leg.mode}: passengers must be >= 1`);
    const div = leg.mode === "car" ? pax : 1;
    const lo = (leg.km * f[0]) / div / 1000, hi = (leg.km * f[1]) / div / 1000, mid = (lo + hi) / 2;
    km += leg.km; low += lo; high += hi;
    flightMid += (leg.km * (FACTORS.flight[0] + FACTORS.flight[1])) / 2 / 1000;
    items.push({ name: leg.mode, value: r2(mid), detail: `${leg.km} km · ${r2(lo)}–${r2(hi)} kg CO2e (mid ${r2(mid)})${leg.mode === "car" ? ` · ${pax} passengers` : ""}` });
  }
  const mid = (low + high) / 2;
  const dominant = [...items].sort((x, y) => y.value - x.value)[0];
  const summary = {
    total_km: String(km), kg_co2e_range: `${r2(low)}–${r2(high)}`, kg_co2e_mid: String(r2(mid)),
    dominant_mode: dominant.name, saved_vs_all_flight_kg: String(r2(flightMid - mid)),
  };
  return { agent: "ara1841", summary, items, headline: `${km} km · ${r2(low)}–${r2(high)} kg CO2e (mid ${r2(mid)}) · dominant ${dominant.name} · saved ${r2(flightMid - mid)} kg vs all-flight` };
}
export const DEMO = { legs: [
  { mode: "train", km: 620 }, { mode: "bus", km: 180 },
  { mode: "car", km: 240, passengers: 3 }, { mode: "ferry", km: 90 }, { mode: "bike", km: 35 },
]};
export function demoAnalysis(): Analysis { return analyze(DEMO); }
export function demoText(): string {
  const a = demoAnalysis();
  return "ARA 1841 — Carbon Footprint Trip Lab (demo, 2026-12-18)\n" +
    a.items.map((i) => `- ${i.name.padEnd(22)} ${i.detail}`).join("\n") + "\n" + a.headline + "\n";
}
export function chartSVG(a: Analysis): string {
  const mx = Math.max(1, ...a.items.map((i) => i.value));
  const h = 70 + a.items.length * 46;
  const rows = a.items.map((i, idx) => {
    const y = 56 + idx * 46, bw = Math.max(4, (460 * i.value) / mx);
    return `<text x="24" y="${y + 22}" fill="#dbeafe" font-size="15">${i.name}</text><rect x="230" y="${y}" width="${bw.toFixed(1)}" height="34" rx="9" fill="#34d399"/><text x="${(238 + bw).toFixed(1)}" y="${y + 22}" fill="#e8eef7" font-size="15">${i.value.toFixed(2)}</text>`;
  }).join("\n");
  return `<svg xmlns="http://www.w3.org/2000/svg" width="760" height="${h}" viewBox="0 0 760 ${h}"><rect width="760" height="${h}" fill="#070b14"/><text x="24" y="34" fill="#34d399" font-size="20" font-weight="bold">kg CO2e mid per leg (demo)</text>\n${rows}\n</svg>\n`;
}
