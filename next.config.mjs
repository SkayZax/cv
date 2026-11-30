// Export 100 % statique : aucun serveur Node en production, juste des fichiers HTML/CSS.
// Le dossier out/ généré par `npm run build` se dépose tel quel sur n'importe quel hébergeur.
// BASE_PATH = "/cv" si le CV est servi dans un sous-dossier de votre site (ex. monsite.fr/cv/).
const basePath = process.env.BASE_PATH || "";

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  basePath,
  trailingSlash: true,
  images: { unoptimized: true },
  poweredByHeader: false,
  reactStrictMode: true,
  // CSS écrit directement dans le HTML : plus de requête CSS qui bloque l'affichage.
  experimental: { inlineCss: true },
};

export default nextConfig;
