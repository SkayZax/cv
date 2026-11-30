# Mémoire : un CV éco-conçu avec Next.js

## 1. Intérêt de Next.js pour un site éco-responsable

1. La génération statique (`output: "export"`) calcule les pages une seule fois, au moment du build. En production, aucun serveur ne fait de rendu à chaque visite : l'hébergeur sert des fichiers déjà prêts, depuis un cache ou un CDN.
2. Les React Server Components s'exécutent pendant le build et produisent du HTML. Le code qui lit les données et met en forme la page reste sur la machine de build, le visiteur ne le télécharge pas.
3. Next.js découpe le JavaScript par route (code splitting). Une page ne charge que le code dont elle a besoin, et pas celui des autres pages.
4. Plusieurs optimisations sont intégrées : minification du HTML, du CSS et du JS, `next/image` (AVIF/WebP, redimensionnement, chargement différé) et `next/font` (polices auto-hébergées et réduites aux caractères utilisés). On les obtient sans ajouter d'outil.
5. Un export statique se dépose sur n'importe quel hébergement, même gratuit comme GitHub Pages, sans base de données ni serveur Node. Il demande très peu de ressources matérielles.
6. Sur un site de plusieurs pages, `<Link>` change de page sans tout recharger. Le prefetch se désactive lien par lien quand il chargerait des pages que personne n'ouvrira.

Limite constatée : même sur une page statique, Next.js ajoute son runtime React. Sur ce CV, il pesait 175 ko compressés, alors que le HTML faisait 4 ko et le CSS moins de 1 ko, et Lighthouse donnait 93/100 en performance. Comme la page n'a aucune interaction, je retire ce JavaScript après le build (voir partie 2).

## 2. Bonnes pratiques mises en œuvre sur ce CV

1. Le site est un export statique : `npm run build` produit un dossier `out/` publié sur GitHub Pages. Le CV entier tient dans un seul fichier HTML de 6 ko (moins de 3 ko compressé), chargé en une seule requête.
2. La page est un Server Component, sans `"use client"`, sans état ni effet. Un petit script (`scripts/strip-js.mjs`) retire ensuite le runtime React des pages exportées, puisque rien ne s'y exécute. Le site n'envoie donc aucun JavaScript.
3. Le texte utilise les polices du système (`system-ui`) : aucune police n'est téléchargée.
4. La page n'a ni photo ni bibliothèque d'icônes. La mise en page tient avec la typographie et le CSS, et le favicon est un petit SVG écrit directement dans le HTML, ce qui évite une requête supplémentaire.
5. Tout le style fait environ 2 ko, sans framework ni bibliothèque de composants. L'option `inlineCss` de Next.js l'écrit directement dans le HTML, donc aucune feuille de style ne retarde l'affichage.
6. Il n'y a ni outil de statistiques, ni traceur, ni CDN externe. Le site ne fait donc aucune requête vers un tiers et n'a pas besoin de bannière cookies.
7. Le CV est en noir sur fond blanc, sans dégradé ni couleur d'accent. L'écran et l'impression utilisent les mêmes couleurs, donc il n'y a pas de deuxième jeu de couleurs à maintenir.
8. Une feuille d'impression (`@media print`) ajuste la taille du texte et évite de couper un bloc entre deux pages. On imprime ou on enregistre le CV en PDF depuis le navigateur, donc je n'ai pas de fichier PDF à héberger à côté.
9. Le HTML est sémantique (`header`, `section`, `article`, `dl`), la langue est déclarée et le focus clavier est visible. La mise en page s'adapte du mobile à l'ordinateur avec une seule media query.
10. Le contenu est séparé du code, dans `data/cv.js`. Pour mettre le CV à jour, je modifie ce fichier et le site se redéploie à chaque push.
