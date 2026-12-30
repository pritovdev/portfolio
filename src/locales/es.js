const es = {
  about: {
    title: "Sobre mí",
    paragraphs: [
      "Soy ingeniero civil y me dedico a los sistemas de información geográfica (SIG). Desde 2022 hago parte de Audubon Companies Colombia como analista SIG: evalúo la integridad de tuberías y modelo escenarios de dispersión de gases y derrames de líquidos. Los resultados quedan publicados en ArcGIS Online, a la mano de los equipos de ingeniería.",
      "Hice parte durante dos años y medio del equipo de soporte de Esri Colombia, acompañando a distintas organizaciones en la implementación de ArcGIS para un mejor uso de los servicios y herramientas. En 2024 terminé una especialización en desarrollo de bases de datos, y con ella me quedó claro que un buen mapa depende tanto de cómo están organizados los datos como de la forma en que se muestran.",
    ],
    experienceButton: "Conoce mi experiencia",
    cvButton: "Descargar hoja de vida",
    cvPath: "/sebastian-prieto-cv-es.pdf",
    facts: [
      { value: "7", label: "Años de experiencia en SIG" },
      { value: "2", label: "Títulos: ingeniería civil y bases de datos" },
      { value: "3", label: "Idiomas: español, inglés y francés" },
      { value: "ArcGIS", label: "Online, Pro y Python" },
    ],
  },
  nav: {
    home: "Inicio", about: "Sobre mí", experience: "Experiencia", skills: "Habilidades", projects: "Proyectos", education: "Educación", contact: "Contacto", menu: "Menú", open: "Abrir menú", close: "Cerrar menú",
  },
  site: {
    title: "Sebastián Prieto | Analista SIG",
    description: "Analista SIG, desarrollador de bases de datos e ingeniero civil en Bogotá, Colombia. Datos espaciales para la integridad de tuberías, la modelación de amenazas y la gestión de activos.",
    footer: "© 2026 Sebastián Prieto Tovar · Bogotá, Colombia",
  },
  home: {
    role: "Analista SIG · Desarrollador de Bases de Datos · Ingeniero Civil",
    summary: "Desde Bogotá, Colombia, convierto datos espaciales en información para tomar decisiones sobre integridad de tuberías, amenazas y gestión de activos. Trabajo con ArcGIS, Python y bases de datos bien estructuradas.",
    projectsButton: "Proyectos",
    contactButton: "Escríbeme",
    pipeline: "Integridad y trazado de tuberías",
    terrain: "Modelación de terreno y amenazas",
    dispersion: "Zonas de dispersión de gas",
    valveStation: "Estación de válvulas",
    terminal: "Terminal",
  },
  experience: {
    title: "Experiencia",
    jobs: [
      {
        title: "Analista SIG",
        place: "Audubon Companies Colombia",
        dates: "Mayo 2022 – Actualidad",
        points: [
          "Análisis de integridad de tuberías y evaluación espacial de riesgos en activos de petróleo y gas",
          "Modelación de dispersión de gases y mapas de zonas de peligro para la operación y los planes de emergencia",
          "Modelación de derrames de líquidos con Entrust G2 en Azure",
          "Mapas web, aplicaciones y tableros en ArcGIS Online, y scripts de Python para automatizar el geoprocesamiento",
        ],
      },
      {
        title: "Ingeniero de Soporte",
        place: "Esri Colombia",
        dates: "Noviembre 2019 – Mayo 2022",
        points: [
          "Licenciamiento de software de escritorio y de servicios en línea",
          "Soporte técnico para resolver errores de ArcGIS",
          "Acompañamiento en proyectos: creación, herramientas y gestión",
        ],
      },
    ],
  },
  skills: {
    title: "Habilidades y herramientas",
    groups: [
      {
        name: "SIG",
        skills: ["ArcGIS Pro", "ArcGIS Online", "ArcGIS Enterprise", "Survey123", "Dashboards", "Experience Builder"],
      },
      {
        name: "Programación y datos",
        skills: ["Python", "ArcPy", "SQL", "PostgreSQL / PostGIS", "Oracle", "Diseño de bases de datos"],
      },
      {
        name: "Modelación e ingeniería",
        skills: ["Integridad de tuberías", "Dispersión de gases", "Derrames de líquidos", "Análisis de terreno", "Ingeniería civil"],
      },
      {
        name: "Web y visualización",
        skills: ["JavaScript", "HTML", "CSS", "Power BI", "Tableau", "React", "Git & GitHub"],
      },
    ],
  },
  projects: {
    title: "Proyectos",
    howItWasBuilt: "Cómo lo hice",
    items: [
      {
        name: "Sitio web del portafolio",
        summary: "Este mismo sitio: un portafolio personal inspirado en los mapas topográficos, que se adapta a celulares y computadores y tiene modo claro y oscuro.",
        points: [
          "Componentes de React reutilizables y una ruta para cada página",
          "Mapa de la página de inicio dibujado en SVG",
          "Formulario de contacto que envía el mensaje sin salir del sitio",
          "Cada novedad se desarrolla en su propia rama de Git y se integra con un pull request",
        ],
        tools: ["React", "JavaScript", "CSS", "React Router", "Vite", "Git & GitHub"],
        href: "https://github.com/pritovdev/portfolio",
        action: "Ver el código en GitHub",
      },
      {
        name: "Mapa de sismos",
        summary: "Mapa interactivo de los sismos de la última semana en todo el mundo, con datos actualizados del Servicio Geológico de Estados Unidos (USGS).",
        points: [
          "Datos GeoJSON que se consultan en el USGS cada vez que se abre la página",
          "Círculos con tamaño según la magnitud y color según la profundidad",
          "Detalles de cada sismo en una ventana emergente",
          "Mapa base y colores que se adaptan al modo claro y oscuro",
        ],
        tools: ["MapLibre GL JS", "React", "GeoJSON", "OpenFreeMap"],
        to: "/projects/earthquakes",
        action: "Abrir el mapa",
      },
    ],
  },
  education: {
    title: "Educación",
    degrees: [
      {
        title: "Especialización en Desarrollo de Bases de Datos",
        place: "Universidad Jorge Tadeo Lozano",
        dates: "Agosto 2024",
        points: [
          "Arquitectura de datos, y diseño, desarrollo y administración de bases de datos para mejorar su rendimiento",
          "Proyecto de bodega de datos con servicios de Oracle, con reportes y tableros en herramientas como Tableau",
          "Proyecto final: una base de datos para que pequeños negocios, sobre todo restaurantes, manejen su facturación, pedidos e inventario",
        ],
      },
      {
        title: "Ingeniería Civil",
        place: "Universidad Católica de Colombia",
        dates: "Abril 2022",
        points: [
          "Métodos y procedimientos para diseñar estructuras a partir del análisis de cargas, terreno y demás variables que las afectan",
          "Diplomado en “Project Management & Liderazgo”, que cursé como opción de grado y me dio bases en gestión de proyectos",
        ],
      },
    ],
    languagesTitle: "Idiomas",
    languages: [
      { name: "Español", level: "Nativo" },
      { name: "Inglés", level: "C1 (TOEFL iBT)" },
      { name: "Francés", level: "B2 (TEF Canada)" },
    ],
    coursesTitle: "Cursos",
    coursesIntro: "Más de 20 cursos terminados en Platzi, entre ellos:",
  },
  contact: {
    title: "Contacto",
    intro: "¿Tienes una pregunta o un proyecto en mente? ¡Escríbeme!",
    name: "Nombre",
    email: "Correo electrónico",
    message: "Mensaje",
    send: "Enviar mensaje",
    sent: "¡Gracias! Tu mensaje fue enviado.",
    error: "No se pudo enviar tu mensaje. Inténtalo de nuevo más tarde.",
    close: "Cerrar",
  },
  notFound: {
    title: "Página no encontrada",
    button: "Volver al inicio",
  },
  earthquakes: {
    title: "Sismos recientes",
    loading: "Cargando los sismos…",
    error: "No se pudieron cargar los sismos. Inténtalo más tarde.",
    count: "sismos de magnitud 2,5 o mayor en la última semana",
    place: "Ubicación",
    magnitude: "Magnitud",
    depth: "Profundidad",
    date: "Fecha y hora",
    depthClasses: ["Superficial (0–70 km)", "Intermedio (70–300 km)", "Profundo (más de 300 km)"],
    sizeNote: "Entre más grande el círculo, más fuerte el sismo.",
    back: "Volver a proyectos",
  },
};

export default es;
