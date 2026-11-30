# Mémoire : un CV éco-conçu avec Next.js

Mathis Poirier, BUT Informatique. Site : https://skayzax.github.io/cv/

## 1. Intérêt de Next.js pour un site éco-responsable

1. La génération statique (`output: "export"`) calcule les pages une seule fois, au build. Aucun serveur ne fait de rendu à chaque visite : l'hébergeur sert des fichiers déjà prêts.
2. Les React Server Components s'exécutent pendant le build et produisent du HTML. Le code qui prépare la page n'est jamais envoyé au visiteur.
3. Le code est découpé par route : une page ne charge que le JavaScript dont elle a besoin.
4. Des optimisations sont intégrées sans outil en plus : minification, `next/image` (AVIF/WebP, chargement différé), `next/font` (polices auto-hébergées et réduites).
5. Un export statique s'héberge gratuitement, par exemple sur GitHub Pages, sans base de données ni serveur Node.

Limite : Next.js ajoute son runtime React même sur une page statique. Sur ce CV, il pesait 175 ko compressés pour 4 ko de HTML, et Lighthouse donnait 93/100 en performance.

## 2. Bonnes pratiques mises en œuvre sur ce CV

1. Aucun JavaScript : la page n'a pas d'interaction, donc un script (`scripts/strip-js.mjs`) retire le runtime React après le build. Lighthouse passe à 100/100 sur ordinateur et entre 97 et 100 sur mobile.
2. Une seule requête : le CSS (2 ko) est écrit dans le HTML grâce à l'option `inlineCss`. Le CV entier fait 6 ko, moins de 3 ko compressé.
3. Polices du système (`system-ui`) : aucune police téléchargée.
4. Ni photo, ni icônes, ni traceur, ni CDN externe : aucune requête vers un tiers et pas de bannière cookies. Le favicon est un SVG écrit dans le HTML.
5. Noir sur fond blanc, avec une feuille `@media print` : le CV s'imprime ou s'enregistre en PDF depuis le navigateur, sans fichier PDF à héberger.
6. HTML sémantique et accessible (langue déclarée, focus visible), avec une seule media query pour le mobile.
7. Contenu séparé du code dans `data/cv.js` : une mise à jour se fait dans ce fichier et le site se redéploie à chaque push.
