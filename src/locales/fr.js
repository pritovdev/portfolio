const fr = {
  about: {
    title: "À propos de moi",
    paragraphs: [
      "Je viens du génie civil et je travaille aujourd'hui dans les systèmes d'information géographique (SIG). Depuis 2022, je suis analyste SIG chez Audubon Companies Colombia : j'évalue l'intégrité des pipelines et je modélise la dispersion de gaz et les déversements de liquides. Les équipes d'ingénierie retrouvent ensuite les résultats dans ArcGIS Online.",
      "Avant cela, j'ai passé deux ans et demi au support technique d'Esri Colombia, à accompagner des organisations dans la mise en place d'ArcGIS pour qu'elles en tirent pleinement parti. En 2024, j'ai terminé une spécialisation en développement de bases de données. J'en retiens une chose : la qualité d'une carte tient autant à l'organisation des données qu'à leur présentation.",
    ],
    experienceButton: "Découvrir mon parcours",
    cvButton: "Télécharger mon CV",
    cvPath: "/sebastian-prieto-cv-fr.pdf",
    facts: [
      { value: "7", label: "Ans d'expérience en SIG" },
      { value: "2", label: "Diplômes : génie civil et bases de données" },
      { value: "3", label: "Langues : espagnol, anglais et français" },
      { value: "ArcGIS", label: "Online, Pro et Python" },
    ],
  },
  nav: {
    home: "Accueil", about: "À propos", experience: "Expérience", skills: "Compétences", projects: "Projets", education: "Formation", contact: "Contact", menu: "Menu", open: "Ouvrir le menu", close: "Fermer le menu",
  },
  site: {
    title: "Sebastián Prieto | Analyste SIG",
    description: "Analyste SIG, développeur de bases de données et ingénieur civil à Bogotá, en Colombie. Des données spatiales pour l'intégrité des pipelines, la modélisation des dangers et la gestion des actifs.",
    footer: "© 2026 Sebastián Prieto Tovar · Bogotá, Colombie",
  },
  home: {
    role: "Analyste SIG · Développeur de bases de données · Ingénieur civil",
    summary: "Depuis Bogotá, en Colombie, je mets les données spatiales au service des décisions sur l'intégrité des pipelines, les dangers et la gestion des actifs. Je travaille avec ArcGIS, Python et des bases de données bien structurées.",
    projectsButton: "Projets",
    contactButton: "Me contacter",
    pipeline: "Intégrité et tracé des pipelines",
    terrain: "Modélisation du terrain et des dangers",
    dispersion: "Zones de dispersion de gaz",
    valveStation: "Poste de vannes",
    terminal: "Terminal",
  },
  experience: {
    title: "Expérience",
    jobs: [
      {
        title: "Analyste SIG",
        place: "Audubon Companies Colombia",
        dates: "Mai 2022 – Aujourd'hui",
        points: [
          "Analyse de l'intégrité des pipelines et évaluation spatiale des risques pour des actifs pétroliers et gaziers",
          "Modélisation de la dispersion de gaz et cartographie des zones de danger pour l'exploitation et les plans d'urgence",
          "Modélisation de déversements de liquides avec Entrust G2 sur Azure",
          "Cartes web, applications et tableaux de bord dans ArcGIS Online, et scripts Python pour automatiser le géotraitement",
        ],
      },
      {
        title: "Ingénieur de support",
        place: "Esri Colombia",
        dates: "Novembre 2019 – Mai 2022",
        points: [
          "Gestion des licences pour les logiciels de bureau et les services en ligne",
          "Soutien technique pour résoudre les erreurs d'ArcGIS",
          "Accompagnement de projets : création, outils et gestion",
        ],
      },
    ],
  },
  skills: {
    title: "Compétences et outils",
    groups: [
      {
        name: "SIG",
        skills: ["ArcGIS Pro", "ArcGIS Online", "ArcGIS Enterprise", "Survey123", "Dashboards", "Experience Builder"],
      },
      {
        name: "Programmation et données",
        skills: ["Python", "ArcPy", "SQL", "PostgreSQL / PostGIS", "Oracle", "Conception de bases de données"],
      },
      {
        name: "Modélisation et ingénierie",
        skills: ["Intégrité des pipelines", "Dispersion de gaz", "Déversements de liquides", "Analyse de terrain", "Génie civil"],
      },
      {
        name: "Web et visualisation",
        skills: ["JavaScript", "HTML", "CSS", "Power BI", "Tableau", "React", "Git & GitHub"],
      },
    ],
  },
  projects: {
    title: "Projets",
    howItWasBuilt: "Comment je l'ai conçu",
    items: [
      {
        name: "Site web du portfolio",
        summary: "Ce site même : un portfolio personnel inspiré des cartes topographiques, qui s'adapte aux téléphones et aux ordinateurs, en mode clair ou sombre.",
        points: [
          "Composants React réutilisables, avec une route par page",
          "Carte de la page d'accueil dessinée en SVG",
          "Formulaire de contact qui envoie le message sans quitter le site",
          "Chaque nouveauté est développée dans sa propre branche Git, puis intégrée par une pull request",
        ],
        tools: ["React", "JavaScript", "CSS", "React Router", "Vite", "Git & GitHub"],
        href: "https://github.com/pritovdev/portfolio",
        action: "Voir le code sur GitHub",
      },
      {
        name: "Carte des séismes",
        summary: "Carte interactive des séismes de la dernière semaine dans le monde, avec les données à jour de l'Institut d'études géologiques des États-Unis (USGS).",
        points: [
          "Données GeoJSON récupérées auprès de l'USGS à chaque ouverture de la page",
          "Cercles dont la taille varie selon la magnitude et la couleur selon la profondeur",
          "Détails de chaque séisme dans une fenêtre contextuelle",
          "Fond de carte et couleurs adaptés aux modes clair et sombre",
        ],
        tools: ["MapLibre GL JS", "React", "GeoJSON", "OpenFreeMap"],
        to: "/projects/earthquakes",
        action: "Ouvrir la carte",
      },
    ],
  },
  education: {
    title: "Formation",
    degrees: [
      {
        title: "Spécialisation en développement de bases de données",
        place: "Universidad Jorge Tadeo Lozano",
        dates: "Août 2024",
        points: [
          "Architecture de données, et conception, développement et administration de bases de données pour en améliorer les performances",
          "Projet d'entrepôt de données avec les services d'Oracle, avec des rapports et des tableaux de bord dans des outils comme Tableau",
          "Projet final : une base de données pour aider de petites entreprises, surtout des restaurants, à gérer la facturation, les commandes et l'inventaire",
        ],
      },
      {
        title: "Génie civil",
        place: "Universidad Católica de Colombia",
        dates: "Avril 2022",
        points: [
          "Méthodes et procédures de conception de structures à partir de l'analyse des charges, du terrain et des variables qui les influencent",
          "Programme « Project Management and Leadership », suivi comme option de fin d'études, qui m'a donné des bases en gestion de projets",
        ],
      },
    ],
    languagesTitle: "Langues",
    languages: [
      { name: "Espagnol", level: "Langue maternelle" },
      { name: "Anglais", level: "C1 (TOEFL iBT)" },
      { name: "Français", level: "B2 (TEF Canada)" },
    ],
    coursesTitle: "Cours",
    coursesIntro: "Plus de 20 cours terminés sur Platzi, dont :",
  },
  contact: {
    title: "Contact",
    intro: "Vous avez une question ou un projet en tête ? Écrivez-moi !",
    name: "Nom",
    email: "Courriel",
    message: "Message",
    send: "Envoyer le message",
    sent: "Merci ! Votre message a bien été envoyé.",
    error: "Votre message n'a pas pu être envoyé. Veuillez réessayer plus tard.",
    close: "Fermer",
  },
  notFound: {
    title: "Page introuvable",
    button: "Retour à l'accueil",
  },
  earthquakes: {
    title: "Séismes récents",
    loading: "Chargement des séismes…",
    error: "Impossible de charger les séismes. Veuillez réessayer plus tard.",
    count: "séismes de magnitude 2,5 ou plus au cours de la dernière semaine",
    place: "Lieu",
    magnitude: "Magnitude",
    depth: "Profondeur",
    date: "Date et heure",
    depthClasses: ["Superficiel (0–70 km)", "Intermédiaire (70–300 km)", "Profond (plus de 300 km)"],
    sizeNote: "Plus le cercle est grand, plus le séisme est fort.",
    back: "Retour aux projets",
  },
};

export default fr;
