// Après `next build` : retire le JavaScript de Next.js des pages exportées.
// Le CV n'a aucune interaction : tout le contenu est déjà dans le HTML, le runtime React
// (≈ 175 ko) ne servait qu'à « hydrater » une page qui n'en a pas besoin.
import { readdir, readFile, writeFile, rm } from "node:fs/promises";
import { join } from "node:path";

const out = join(process.cwd(), "out");

async function* fichiers(dir) {
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) yield* fichiers(p);
    else yield p;
  }
}

let pages = 0;
for await (const f of fichiers(out)) {
  if (f.endsWith(".html")) {
    const html = await readFile(f, "utf8");
    const propre = html
      .replace(/<script\b[^>]*>[\s\S]*?<\/script>/g, "")
      .replace(/<link\b[^>]*\bas="script"[^>]*\/?>/g, "")
      .replace(/<link\b[^>]*\.js"[^>]*\/?>/g, "");
    await writeFile(f, propre);
    pages++;
  } else if (f.endsWith(".js") || (f.endsWith(".txt") && !f.endsWith("robots.txt"))) {
    // Bundles JS et données RSC : plus aucune page ne les charge.
    await rm(f);
  }
}
console.log(`JavaScript retiré de ${pages} page(s).`);
