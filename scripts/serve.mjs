// Mini serveur statique (sans dépendance) pour prévisualiser out/ en local.
// Respecte BASE_PATH : si le build a été fait avec BASE_PATH=/cv, servez avec la même valeur.
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { extname, join, normalize, sep } from "node:path";

const root = join(process.cwd(), "out");
const base = (process.env.BASE_PATH || "").replace(/\/$/, "");
const port = Number(process.env.PORT) || 4173;
const types = {
  ".html": "text/html; charset=utf-8", ".css": "text/css", ".js": "text/javascript",
  ".txt": "text/plain; charset=utf-8", ".json": "application/json", ".svg": "image/svg+xml",
  ".ico": "image/x-icon", ".png": "image/png", ".webp": "image/webp", ".woff2": "font/woff2",
};

createServer(async (req, res) => {
  let url = decodeURIComponent(req.url.split("?")[0]);
  if (base) {
    if (url === base) { res.writeHead(301, { location: base + "/" }); return res.end(); }
    if (!url.startsWith(base + "/")) { res.writeHead(404); return res.end("404"); }
    url = url.slice(base.length);
  }
  if (url.endsWith("/")) url += "index.html";
  const file = normalize(join(root, url));
  try {
    if (!file.startsWith(root + sep)) throw new Error("hors de out/");
    const body = await readFile(file);
    res.writeHead(200, { "content-type": types[extname(file)] || "application/octet-stream" });
    res.end(body);
  } catch {
    res.writeHead(404, { "content-type": "text/html; charset=utf-8" });
    res.end(await readFile(join(root, "404.html")).catch(() => "404"));
  }
}).listen(port, () => console.log(`http://localhost:${port}${base}/`));
