import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { analyze, chartSVG, demoAnalysis, FACTORS } from "../src/core.ts";
import { PAGE } from "../src/pagina.ts";

test("demo totals and range", () => {
  const a = demoAnalysis();
  assert.equal(a.summary.total_km, "1165");
  assert.equal(a.summary.kg_co2e_mid, "57.65");
  assert.equal(a.summary.dominant_mode, "train");
});
test("car divided by passengers, bike zero", () => {
  const a = analyze({ legs: [{ mode: "car", km: 100, passengers: 2 }, { mode: "bike", km: 50 }] });
  assert.equal(a.items[0].value, 8.25);
  assert.equal(a.items[1].value, 0);
});
test("range brackets mid for every factor", () => {
  for (const [mode, [lo, hi]] of Object.entries(FACTORS)) assert.ok(lo <= hi, mode);
});
test("rejects bad input", () => {
  assert.throws(() => analyze({ legs: [] }));
  assert.throws(() => analyze({ legs: [{ mode: "rocket", km: 1 }] }));
  assert.throws(() => analyze({ legs: [{ mode: "bus", km: -1 }] }));
});
test("chart deterministic", () => assert.equal(chartSVG(demoAnalysis()), chartSVG(demoAnalysis())));
test("trilingual page and readmes", () => {
  for (const l of ['"en":', '"pt":', '"es":']) assert.ok(PAGE.includes(l), l);
  for (const k of ["title", "sub", "hero", "note", "demo", "analyze", "input", "result", "summary", "footer"])
    assert.ok(PAGE.split(`"${k}":`).length - 1 >= 3, k);
  assert.ok(PAGE.includes("localStorage") && PAGE.includes("data-lang"));
  for (const f of ["README.md", "README.pt-BR.md", "README.es.md"]) {
    const s = readFileSync(new URL(`../${f}`, import.meta.url), "utf8");
    assert.ok(s.includes("README.pt-BR.md") && s.includes("README.es.md") && s.includes("demo.gif"), f);
  }
});
