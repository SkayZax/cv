import "./globals.css";
import { cv } from "../data/cv";

export const metadata = {
  title: `${cv.nom} — CV`,
  description: `${cv.titre}. ${cv.accroche}`.slice(0, 160),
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
