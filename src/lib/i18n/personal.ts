export const personal = {
  about: {
    background: {
      soyHenry: {
        icon: "graduation",
        title: { en: "Full-stack Development - SoyHenry", es: "Desarrollo full stack - SoyHenry" },
        href: "https://certificates.soyhenry.com/cert?id=251d5f3a-678e-4dc1-85d4-b23df68894e6",
        desc: { en: "Full-stack web development bootcamp.", es: "Bootcamp de desarrollo web full stack." },
        tag: { en: "Certificate", es: "Certificado" },
      },
      english: {
        icon: "book-open",
        title: { en: "English - B1", es: "Inglés - B1" },
        href: "https://www.poliglota.org/certificates/3f75ddfd6825247f.pdf",
        desc: { en: "English language course.", es: "Curso de inglés." },
        tag: { en: "B1 Certificate", es: "Certificado B1" },
      },
      selfTaught: {
        icon: "infinity",
        title: { en: "Independent learning", es: "Aprendizaje autodidacta" },
        href: undefined,
        desc: { en: "Exploring systems, web applications, NixOS, Rust, and terminal user interfaces.", es: "Estudio autodidacta de sistemas, aplicaciones web, NixOS, Rust e interfaces de usuario para terminal." },
        tag: { en: "Ongoing", es: "En curso" },
      },
    },
    tech: [
      "Rust",
      "TypeScript",
      "Nix/NixOS",
      "Git",
      "CLI Tools",
      "TUI",
      "Terminal",
      "Web APIs",
      "Svelte",
      "Vue",
      "Tailwind CSS",
      "CSS",
      "HTML",
    ],
    contacts: {
      email: { label: { en: "Email", es: "Correo" }, href: "mailto:arandadikson@gmail.com", icon: "mail" },
      linkedin: {
        label: { en: "LinkedIn", es: "LinkedIn" },
        href: "https://www.linkedin.com/in/dikson-aranda/",
        icon: "send",
      },
      github: { label: { en: "GitHub", es: "GitHub" }, href: "https://github.com/DreckSallow", icon: "code" },
    },
  },
  experience: [
    {
      role: { en: "Frontend Developer | Syself", es: "Desarrollador frontend | Syself" },
      date: { en: "Oct 2025 - Present", es: "Oct 2025 - Actualidad" },
      description: {
        en: "I develop features for an interactive web application, focusing on usability, complex user interactions, and consistent application state.",
        es: "Desarrollo funcionalidades para una aplicación web interactiva, con énfasis en la usabilidad, la gestión de interacciones complejas y la coherencia del estado de la aplicación.",
      },
      stack: ["JavaScript", "Svelte", "Tailwind CSS", "Docker"],
    },
    {
      role: { en: "Full-stack Developer | Arisale", es: "Desarrollador full stack | Arisale" },
      date: { en: "Jun 2024 - Dec 2024", es: "Jun 2024 - Dic 2024" },
      description: {
        en: "I contributed to several web projects, developing features across user interfaces and backend services. I also collaborated with the backend team to investigate and resolve technical issues.",
        es: "Contribuí a varios proyectos web, desarrollando funcionalidades tanto en las interfaces de usuario como en los servicios de backend. También colaboré con el equipo de backend para investigar y resolver problemas técnicos.",
      },
      stack: ["Vue", "Nuxt.js", "Sass", "NestJS", "APIs"],
    },
    {
      role: { en: "Frontend Developer | Liquid", es: "Desarrollador frontend | Liquid" },
      date: { en: "Nov 2023 - Mar 2024", es: "Nov 2023 - Mar 2024" },
      description: {
        en: "I built and maintained web applications, supported production deployments, and collaborated with the design team to improve workflows and the user experience.",
        es: "Desarrollé y mantuve aplicaciones web, participé en despliegues a producción y colaboré con el equipo de diseño para mejorar los flujos de trabajo y la experiencia de usuario.",
      },
      stack: ["Vue", "Nuxt", "Pinia", "Tailwind CSS", "GCP"],
    },
    {
      role: { en: "Frontend Developer | Kimche", es: "Desarrollador frontend | Kimche" },
      date: { en: "Jun 2022 - Aug 2022", es: "Jun 2022 - Ago 2022" },
      description: {
        en: "I developed features for web applications, focusing on data visualization through tables, charts, and progress indicators. I also resolved bugs and improved usability.",
        es: "Desarrollé funcionalidades para aplicaciones web, con énfasis en la visualización de datos mediante tablas, gráficos e indicadores de progreso. También corregí errores y mejoré la usabilidad.",
      },
      stack: ["React", "Styled Components", "Cube.js", "Charts", "Data UI"],
    },
  ],
  projects: [
    {
      name: "Htui",
      description: {
        en: "A lightweight HTTP client with a terminal interface and keyboard navigation, offering an alternative to Postman and Insomnia.",
        es: "Cliente HTTP ligero con interfaz de terminal y navegación por teclado, como alternativa a Postman e Insomnia.",
      },
      tags: ["Rust", "Ratatui", "Terminal", "Tokio"],
      github: "https://github.com/dreck-sallow/htui/tree/iteration-2",
      media: {
        type: "video",
        src: "https://raw.githubusercontent.com/dreck-sallow/htui/iteration-2/demo/demo.mp4",
      },
    },
    {
      name: "Quipp",
      description: {
        en: "A community platform for interactive discussions, live streams, and Q&A sessions.",
        es: "Plataforma comunitaria para debates interactivos, transmisiones en vivo y sesiones de preguntas y respuestas.",
      },
      tags: ["TypeScript", "Svelte", "WebSocket", "Tailwind"],
      github: "https://github.com/DreckSallow/qa-web",
      website: "https://quipp.app/",
      media: {
        type: "image",
        src: "https://diksoncode.com/_app/immutable/assets/qa-screenshot.os4vNMIa.avif",
      },
    },
    {
      name: "Flix",
      description: {
        en: "An open-source desktop application that combines Anki decks with note-taking tools for studying.",
        es: "Aplicación de escritorio de código abierto que combina mazos de Anki con herramientas para tomar notas durante el estudio.",
      },
      tags: ["Rust", "Tauri", "SQLite"],
      github: "https://github.com/DreckSallow/flix",
      website: "https://flixdev.netlify.app/",
      media: {
        type: "image",
        src: "https://diksoncode.com/_app/immutable/assets/flix-app.D2AqiOpw.avif",
      },
    },
    {
      name: "Melody",
      description: {
        en: "A music player with a minimal terminal interface and keyboard navigation.",
        es: "Reproductor de música con una interfaz de terminal minimalista y navegación por teclado.",
      },
      tags: ["Rust", "Crossterm", "Ratatui"],
      github: "https://github.com/DreckSallow/melody",
      media: {
        type: "image",
        src: "https://diksoncode.com/_app/immutable/assets/melody-cli.C4j2BKlJ.avif",
      },
    },
    {
      name: "Flow",
      description: {
        en: "A command-line task manager for organizing tasks and projects.",
        es: "Gestor de tareas para organizar tareas y proyectos desde la línea de comandos.",
      },
      tags: ["Rust", "Clap", "Serde"],
      github: "https://github.com/DreckSallow/flow",
      media: {
        type: "image",
        src: "https://diksoncode.com/_app/immutable/assets/flow-cli.DfxI7i3O.webp",
      },
    },
  ],
} as const;
