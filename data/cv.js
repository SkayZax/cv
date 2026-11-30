// Tout le contenu du CV est ici : modifiez ce fichier, pas les composants.
// Un champ laissé vide ("") n'est simplement pas affiché.

export const cv = {
  nom: "Mathis Poirier",
  titre: "Développeur web, étudiant en BUT Informatique",
  accroche:
    "Étudiant en informatique, passionné par le développement web, je suis motivé à mettre mes compétences en pratique dans le cadre d'une alternance ou d'un stage.",
  contact: {
    email: "mathis140500@gmail.com",
    telephone: "", // ex. "06 00 00 00 00", laissé vide pour ne pas l'exposer publiquement
    ville: "Sallaumines (62)",
    site: "https://skayzax.fr",
    github: "https://github.com/SkayZax",
    linkedin: "https://www.linkedin.com/in/mathis-poirier1",
  },
  infos: ["Permis B", "Véhicule personnel", "Télétravail ou présentiel"],

  experiences: [
    {
      poste: "Développeur back-end",
      structure: "Association Naturaliste de la Gohelle",
      lieu: "Liévin",
      periode: "Avril à juin 2026",
      details: [
        "Ajout de fonctionnalités en PHP/Laravel : fiches espèces, actualités, réunions, événements, diaporamas, upload multi-photos",
        "Conception de 5 tables en base de données et des contrôleurs associés (architecture MVC)",
      ],
    },
  ],

  formations: [
    {
      diplome: "BUT Informatique",
      structure: "IUT de Lens",
      periode: "Depuis sept. 2024",
      details: "Membre du BDE (Bureau des Étudiants) informatique",
    },
    {
      diplome: "Baccalauréat technologique STI2D",
      structure: "Lycée Henri d'Arras, Liévin",
      periode: "2021 à 2024",
      details: "Spécialité SIN (Systèmes d'Information et Numérique)",
    },
  ],

  projets: [
    {
      nom: "LenSymphony",
      description: "Bibliothèque Java pour la représentation et la synthèse de morceaux de musique.",
      lien: "",
    },
    {
      nom: "Cocktail API",
      description:
        "Intégration de l'API TheCocktailDB (cocktails et ingrédients) et internationalisation FR/EN du site avec Flask-Babel (5 pages traduites).",
      lien: "",
    },
    {
      nom: "Larsen, site de blog",
      description:
        "Composants Blade réutilisables (header, footer, boutons), gestion des articles en PHP/Laravel avec système like/dislike, intégration de Tailwind CSS.",
      lien: "",
    },
    {
      nom: "CV éco-conçu",
      description:
        "Le site que vous lisez, fait avec Next.js en export statique pour le cours sur l'écologie et l'IT.",
      lien: "",
    },
  ],

  competences: [
    { categorie: "Langages", items: ["Java", "Python", "PHP", "TypeScript", "SQL", "Bash", "HTML / CSS"] },
    { categorie: "Frameworks", items: ["Laravel", "Flask", "Spring", "Angular", "React", "Next.js"] },
    { categorie: "Outils", items: ["Git / GitHub", "Docker / Podman", "Linux", "VS Code", "JetBrains", "Scene Builder"] },
  ],

  langues: [
    { langue: "Anglais", niveau: "" },
    { langue: "Espagnol", niveau: "" },
  ],

  interets: ["Judo (6 ans)"],
};
