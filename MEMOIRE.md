# CV éco-conçu avec Next.js — Mémoire

## 1. Intérêt de Next.js pour un site éco-responsable

1. **Génération statique (SSG / `output: "export"`)** : les pages sont calculées une seule fois, au build. En production il n'y a aucun serveur applicatif qui tourne ni de rendu à chaque visite, seulement des fichiers servis depuis un cache ou un CDN.
2. **React Server Components** : les composants s'exécutent côté build et n'envoient au navigateur que du HTML. Le code propre à la page (lecture des données, mise en forme) n'est jamais téléchargé par le visiteur.
3. **Découpage automatique du code (code splitting)** : chaque route ne charge que le JavaScript dont elle a besoin. On ne paie pas, en poids de page, les fonctionnalités des autres pages.
4. **Optimisations intégrées** : minification HTML/CSS/JS, `next/image` (formats AVIF/WebP, redimensionnement, lazy loading), `next/font` (auto-hébergement et sous-ensembles des polices). On obtient de bonnes pratiques sans outillage supplémentaire.
5. **Hébergement sobre et gratuit** : un export statique se dépose sur n'importe quel hébergement mutualisé, sans base de données ni runtime Node, avec des besoins matériels minimes.
6. **Prefetch et navigation client maîtrisés** : sur un site de plusieurs pages, `<Link>` évite de recharger toute la page à chaque clic. On peut aussi désactiver le prefetch quand il charge des pages qui ne seront pas visitées.

*Limite constatée (mesurée sur le site en ligne, gzip) : la page complète pèse ≈ 180 ko transférés, dont ≈ 175 ko de JavaScript (runtime React/Next.js), contre 4 ko pour le HTML et moins de 1 ko pour le CSS. Le contenu est lisible sans ce JavaScript, mais Next.js l'envoie même sur une page statique. Pour une seule page, du HTML pur serait bien plus léger. Ce coût est fixe et mis en cache par le navigateur.*

## 2. Bonnes pratiques mises en œuvre sur ce CV

1. **Export 100 % statique** : `output: "export"` dans `next.config.mjs`. Le site est un dossier `out/` de fichiers HTML/CSS, sans serveur.
2. **Zéro JavaScript métier** : la page est un Server Component sans `"use client"`, sans état ni effet. Tout le contenu est dans le HTML.
3. **Polices système** : `system-ui`, aucune police web téléchargée (0 requête, 0 octet).
4. **Aucune image ni média** : la mise en page repose sur la typographie et le CSS. Pas de photo lourde, pas d'icônes en bibliothèque.
5. **Une seule feuille CSS, courte** : pas de framework CSS ni de bibliothèque de composants.
6. **Aucun service tiers** : ni analytics, ni traceur, ni CDN externe, ni bannière cookies. Moins de requêtes, et rien à consentir.
7. **Thème sombre automatique** (`prefers-color-scheme`) : moins de consommation sur les écrans OLED et confort de lecture.
8. **Feuille d'impression** (`@media print`) : le CV s'imprime ou s'exporte en PDF depuis le navigateur, en noir et blanc. Pas de PDF à héberger, pas d'encre de couleur gaspillée.
9. **Accessibilité et sobriété** : HTML sémantique (`header`, `section`, `article`, `dl`), langue déclarée, focus visible, mise en page fluide sans dépendance responsive.
10. **Contenu séparé du code** (`data/cv.js`) : une mise à jour ne touche qu'un fichier, ce qui prolonge la durée de vie du site sans refonte.
