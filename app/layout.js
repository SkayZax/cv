import "./globals.css";
import { cv } from "../data/cv";

// Coupe proprement à la fin d'un mot (≤ 160 caractères, limite affichée par les moteurs).
function resume(texte, max = 160) {
  if (texte.length <= max) return texte;
  return texte.slice(0, texte.lastIndexOf(" ", max - 1)).replace(/[\s,.;:—-]+$/, "") + "…";
}

// Favicon inline (data URI) : évite la requête /favicon.ico qui finirait en 404.
const initiales = cv.nom.split(/\s+/).map((m) => m[0]).join("").slice(0, 2);
const favicon =
  "data:image/svg+xml," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" rx="6" fill="#2f6b4f"/><text x="16" y="21.5" font-family="system-ui,sans-serif" font-size="14" font-weight="700" fill="#fff" text-anchor="middle">${initiales}</text></svg>`
  );

export const metadata = {
  title: `CV de ${cv.nom}`,
  description: resume(`${cv.titre}. ${cv.accroche}`),
  icons: { icon: favicon },
};

export const viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fbfaf7" },
    { media: "(prefers-color-scheme: dark)", color: "#16171a" },
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
