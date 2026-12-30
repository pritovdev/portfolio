const en = {
  about: {
    title: "About Me",
    paragraphs: [
      "I'm a civil engineer who works in GIS. Since 2022 I've been a GIS Analyst at Audubon Companies Colombia. My work there covers pipeline integrity analysis, gas dispersion modeling and liquid spill modeling, and I publish the results in ArcGIS Online for engineering teams.",
      "Before that, I spent two and a half years at Esri Colombia as a Support Engineer, helping organizations implement ArcGIS and make the most of its capabilities. In 2024, I completed a specialization in database development, which gave me a deeper understanding of how data is organized and why it matters just as much as how a map is presented.",
    ],
    experienceButton: "See my experience",
    cvButton: "Download CV",
    cvPath: "/sebastian-prieto-cv.pdf",
    facts: [
      { value: "7", label: "Years working in GIS" },
      { value: "2", label: "Degrees: Engineering and Databases" },
      { value: "3", label: "Languages: Spanish, English, French" },
      { value: "ArcGIS", label: "Online, Pro and Python" },
    ],
  },
  nav: {
    home: "Home", about: "About", experience: "Experience", skills: "Skills", projects: "Projects", education: "Education", contact: "Contact", menu: "Menu", open: "Open menu", close: "Close menu",
  },
  site: {
    title: "Sebastián Prieto | GIS Analyst",
    description: "GIS Analyst, Database Developer and Civil Engineer in Bogotá, Colombia. Spatial data for pipeline integrity, hazard modeling and asset management.",
    footer: "© 2026 Sebastián Prieto Tovar · Bogotá, Colombia",
  },
  home: {
    role: "GIS Analyst · Database Developer · Civil Engineer",
    summary: "I turn spatial data into decisions for pipeline integrity, hazard modeling and asset management, using ArcGIS, Python and well-built databases. Based in Bogotá, Colombia.",
    projectsButton: "Projects",
    contactButton: "Get in touch",
    pipeline: "Pipeline integrity and routing",
    terrain: "Terrain and hazard modeling",
    dispersion: "Gas dispersion zones",
    valveStation: "Valve station",
    terminal: "Terminal",
  },
  experience: {
    title: "Experience",
    jobs: [
      {
        title: "GIS Analyst",
        place: "Audubon Companies Colombia",
        dates: "May 2022 – Present",
        points: [
          "Pipeline integrity analysis and spatial risk assessment for oil and gas assets",
          "Gas dispersion modeling, mapping hazard zones for operations and emergency planning",
          "Liquid spill modeling with Entrust G2 on Azure",
          "Web maps, apps and dashboards in ArcGIS Online; Python scripts to automate geoprocessing",
        ],
      },
      {
        title: "Support Engineer",
        place: "Esri Colombia",
        dates: "November 2019 – May 2022",
        points: [
          "Software licensing for desktop and online services",
          "ArcGIS technical support for software errors",
          "Project guidance: creation, tools and management",
        ],
      },
    ],
  },
  skills: {
    title: "Skills and Tools",
    groups: [
      {
        name: "GIS",
        skills: ["ArcGIS Pro", "ArcGIS Online", "ArcGIS Enterprise", "Survey123", "Dashboards", "Experience Builder"],
      },
      {
        name: "Programming and Data",
        skills: ["Python", "ArcPy", "SQL", "PostgreSQL / PostGIS", "Oracle", "Database design"],
      },
      {
        name: "Modeling and Engineering",
        skills: ["Pipeline integrity", "Gas dispersion", "Liquid spill modeling", "Terrain analysis", "Civil engineering"],
      },
      {
        name: "Web and visualization",
        skills: ["JavaScript", "HTML", "CSS", "Power BI", "Tableau", "React", "Git & GitHub"],
      },
    ],
  },
  projects: {
    title: "Projects",
    howItWasBuilt: "How it was built",
    items: [
      {
        name: "Portfolio Website",
        summary: "This site: a personal portfolio with the look of a survey map, designed to work on phones and computers, in light and dark mode.",
        points: [
          "Reusable React components, with one route per page",
          "Survey map on the home page drawn with SVG",
          "Contact form that sends messages without leaving the site",
          "Each feature developed in its own Git branch and merged through a pull request",
        ],
        tools: ["React", "JavaScript", "CSS", "React Router", "Vite", "Git & GitHub"],
        href: "https://github.com/pritovdev/portfolio",
        action: "View the code on GitHub",
      },
      {
        name: "Earthquake Map",
        summary: "An interactive map of the past week's earthquakes around the world, with live data from the U.S. Geological Survey (USGS).",
        points: [
          "GeoJSON data loaded from the USGS each time the page opens",
          "Circles sized by magnitude and colored by depth",
          "Details of each earthquake in a popup",
          "Basemap and colors that adapt to light and dark mode",
        ],
        tools: ["MapLibre GL JS", "React", "GeoJSON", "OpenFreeMap"],
        to: "/projects/earthquakes",
        action: "Open the map",
      },
    ],
  },
  education: {
    title: "Education",
    degrees: [
      {
        title: "Specialization in Database Development",
        place: "Universidad Jorge Tadeo Lozano",
        dates: "August 2024",
        points: [
          "Learned data architecture, database design and development, and database administration to improve performance",
          "Developed a data warehouse project using Oracle services, with reports and dashboards in tools such as Tableau",
          "Created a database as my final project to help small businesses, mainly restaurants, manage billing, orders and inventory",
        ],
      },
      {
        title: "Civil Engineering",
        place: "Universidad Católica de Colombia",
        dates: "April 2022",
        points: [
          "Learned methods and procedures for designing structures by analyzing loads, terrain and the variables that affect them",
          "Gained project management knowledge through the postgraduate program “Project Management and Leadership”, taken as my graduation option",
        ],
      },
    ],
    languagesTitle: "Languages",
    languages: [
      { name: "Spanish", level: "Native" },
      { name: "English", level: "C1 (TOEFL iBT)" },
      { name: "French", level: "B2 (TEF Canada)" },
    ],
    coursesTitle: "Courses",
    coursesIntro: "More than 20 courses completed on Platzi, including:",
  },
  contact: {
    title: "Contact",
    intro: "Have a question or a project? Send me a message!",
    name: "Name",
    email: "Email",
    message: "Message",
    send: "Send Message",
    sent: "Thanks! Your message has been sent.",
    error: "Your message was not sent. Please try again later.",
    close: "Close",
  },
  notFound: {
    title: "Page not found",
    button: "Back to Home",
  },
  earthquakes: {
    title: "Recent Earthquakes",
    loading: "Loading earthquakes…",
    error: "The earthquakes could not be loaded. Please try again later.",
    count: "earthquakes of magnitude 2.5 or higher in the past week",
    place: "Location",
    magnitude: "Magnitude",
    depth: "Depth",
    date: "Date and time",
    depthClasses: ["Shallow (0–70 km)", "Intermediate (70–300 km)", "Deep (over 300 km)"],
    sizeNote: "The larger the circle, the stronger the earthquake.",
    back: "Back to projects",
  },
};

export default en;