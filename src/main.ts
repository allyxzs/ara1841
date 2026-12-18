import { readFileSync, writeFileSync } from "node:fs";
import { createServer } from "node:http";
import { analyze, chartSVG, demoAnalysis, demoText } from "./core.ts";
import { PAGE } from "./pagina.ts";
const [cmd = "demo", arg] = process.argv.slice(2);
function publicResult(a: ReturnType<typeof demoAnalysis>) {
  return { agent: a.agent, summary: a.summary, items: a.items };
}
if (cmd === "--version" || cmd === "version") console.log("ara1841 1.0.0");
else if (cmd === "demo") process.stdout.write(demoText());
else if (cmd === "estimate") {
  if (!arg) { console.error("usage: ara1841 estimate <file.json>"); process.exit(2); }
  try {
    const a = analyze(JSON.parse(readFileSync(arg, "utf8")));
    for (const i of a.items) console.log(`- ${i.name.padEnd(22)} ${i.detail}`);
    console.log(a.headline);
  } catch (e) { console.error("error:", (e as Error).message); process.exit(1); }
} else if (cmd === "grafico") {
  const svg = chartSVG(demoAnalysis());
  if (arg) writeFileSync(arg, svg); else process.stdout.write(svg);
} else if (cmd === "serve") {
  createServer((req, res) => {
    const send = (code: number, type: string, body: string) => { res.writeHead(code, { "Content-Type": type }); res.end(body); };
    if (req.method === "GET" && req.url === "/") send(200, "text/html; charset=utf-8", PAGE);
    else if (req.method === "GET" && req.url === "/api/health") send(200, "application/json", JSON.stringify({ ok: true, agente: "ara1841", porta: 18410 }));
    else if (req.method === "GET" && req.url === "/api/demo") send(200, "application/json", JSON.stringify(publicResult(demoAnalysis())));
    else if (req.method === "POST" && req.url === "/api/estimate") {
      let body = ""; req.on("data", (c) => (body += c));
      req.on("end", () => {
        try { send(200, "application/json", JSON.stringify(publicResult(analyze(JSON.parse(body))))); }
        catch (e) { send(400, "application/json", JSON.stringify({ error: (e as Error).message })); }
      });
    } else send(404, "application/json", JSON.stringify({ error: "not found" }));
  }).listen(18410, "127.0.0.1", () => console.log("ARA 1841 at http://127.0.0.1:18410 (Ctrl+C to stop)"));
} else { console.error("usage: ara1841 [demo|estimate <file.json>|grafico [path]|serve|--version]"); process.exit(2); }
