// Comprueba todos los enlaces externos de src/ (drivers, fichas y fuentes). Necesita internet,
// por eso no forma parte del CI. Uso: node tests/links.mjs [texto que debe contener el enlace]
// Solo hace peticiones GET y lee la respuesta en memoria; el detalle queda en la carpeta temporal.
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import vm from "node:vm";

const SRC = path.join(import.meta.dirname, "..", "src"), only = process.argv[2] || "";
const HEADERS = { "user-agent": "Mozilla/5.0 (compatible; link-checker)", accept: "text/html,application/json,*/*;q=0.8", "accept-language": "en-US,en;q=0.9,es;q=0.8" };
const GONE = /page not found|\b404\b|not found|no encontrad|página no encontrada/i; // solo en el título: el texto de la página da falsos avisos
const read = f => fs.readFileSync(path.join(SRC, f), "utf8"), sleep = ms => new Promise(r => setTimeout(r, ms));

const urls = new Map();
function add(url, where) {
  url = url.replace(/[).,;:]+$/, "");
  // Fuera las plantillas a medio construir (búsquedas de tiendas, manuales por modelo) y el espacio de nombres de SVG
  if (url.includes("${") || /[=-]$/.test(url) || url.includes("www.w3.org") || !url.includes(only)) return;
  if (!urls.has(url)) urls.set(url, new Set());
  urls.get(url).add(where);
}
for (const f of fs.readdirSync(SRC)) if (/\.(js|html)$/.test(f) && f !== "drivers.js")
  for (const m of read(f).matchAll(/https?:\/\/[^"'`<>\s\\]+/g)) add(m[0], f);
const drivers = vm.runInNewContext(read("drivers.js") + "\n;DRIVERS", {});
for (const [model, d] of Object.entries(drivers)) for (const l of d.l || []) add(l.u, `drivers:${l.t}:${model}`);

async function get(url) {
  const r = await fetch(url, { redirect: "follow", signal: AbortSignal.timeout(30000), headers: HEADERS }), parts = [];
  let n = 0;
  for await (const c of r.body || []) { parts.push(c); n += c.length; if (n > 3e6) break }
  return { r, body: Buffer.concat(parts) };
}
async function check(url) {
  const o = { url, where: [...urls.get(url)] }, drive = url.match(/drive\.google\.com\/file\/d\/([^/]+)/);
  const target = drive ? `https://drive.google.com/uc?export=download&id=${drive[1]}` : url;
  for (let i = 0; i < 2; i++) {
    try {
      const { r, body } = await get(target), text = body.toString("utf8");
      delete o.error;
      o.status = r.status; o.final = r.url === target ? "" : r.url; o.bytes = body.length;
      o.type = (r.headers.get("content-type") || "").split(";")[0]; o.file = r.headers.get("content-disposition") || "";
      if (/^\s*[{[]/.test(text)) {
        try { const j = JSON.parse(text); o.json = { name: j.name, vendor: j.vendorId, product: j.productId, matrix: j.matrix, layouts: !!j.layouts } }
        catch { o.json = "JSON inválido" }
      } else {
        o.title = (text.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1] || "").trim().replace(/\s+/g, " ").slice(0, 110);
        o.gone = GONE.test(o.title);
      }
      if (r.status !== 429 && r.status < 500) break;
      await sleep(6000);
    } catch (e) { o.error = String(e.cause?.code || e.message).slice(0, 90); await sleep(2000) }
  }
  return o;
}

// Un dominio cada vez, sin prisa, para no molestar a nadie.
// archive.org bloquea las comprobaciones automáticas: sus copias se cuentan, pero hay que abrirlas a mano.
const hosts = new Map(), out = [], archived = [...urls.keys()].filter(u => u.startsWith("https://web.archive.org/"));
for (const url of urls.keys()) if (!archived.includes(url)) { const h = new URL(url).host; hosts.set(h, [...hosts.get(h) || [], url]) }
const queue = [...hosts.values()].sort((a, b) => b.length - a.length);
await Promise.all(Array.from({ length: 24 }, async () => {
  for (let list; (list = queue.shift());) for (const url of list) { out.push(await check(url)); await sleep(350) }
}));
const file = path.join(os.tmpdir(), "keeblab-links.json");
fs.writeFileSync(file, JSON.stringify(out));

const route = u => new URL(u).pathname.replace(/\/$/, ""), line = (...x) => console.log(x.filter(Boolean).join(" | "));
const home = o => o.final && route(o.url) && /^(\/[a-z]{2}(-[a-z]{2})?)?$/i.test(route(o.final)); // muchas tiendas mandan a la portada lo que ya no venden
const bad = out.filter(o => o.error || o.status !== 200 || o.gone || home(o) || o.json === "JSON inválido");
console.log(`${out.length} enlaces, ${bad.length} por revisar (403 y 429 suelen ser protección contra bots). ${archived.length} copias de archive.org sin comprobar. Detalle: ${file}`);
console.log("\nPOR REVISAR");
for (const o of bad) line(o.error || o.status, o.gone && "página no encontrada", home(o) && "manda a la portada", o.url, o.final && "va a " + o.final, o.title, o.where.slice(0, 3).join(", "));
console.log("\nREDIRIGEN A OTRA PÁGINA");
for (const o of out) if (!bad.includes(o) && o.final && !o.url.includes("drive.google") && route(o.final) !== route(o.url)) line(o.url, "va a " + o.final, o.title);
console.log("\nARCHIVOS DE DRIVERS");
for (const o of out) if (o.where.some(w => /^drivers:(json|app):/.test(w))) line(o.status || o.error, o.type, o.bytes, o.file, JSON.stringify(o.json) || o.title, o.url, o.where.join(", "));
