export const personal = {
  about: {
    background: {
      soyHenry: {
        icon: "graduation",
        title: { en: "Fullstack Development - SoyHenry", es: "Desarrollo Full Stack - SoyHenry" },
        href: "https://certificates.soyhenry.com/cert?id=251d5f3a-678e-4dc1-85d4-b23df68894e6",
        desc: { en: "Full Stack Web Development bootcamp.", es: "Bootcamp de desarrollo web full stack." },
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
        title: { en: "Self-taught learning", es: "Aprendizaje autodidacta" },
        href: undefined,
        desc: { en: "Systems, Web apps, Nixos, Rust and Tui apps", es: "Sistemas, aplicaciones web, NixOS, Rust y aplicaciones TUI" },
        tag: { en: "Always :)", es: "Siempre :)" },
      },
    },
    tech: [
      "Rust",
      "TypeScript",
      "Nix/Nixos",
      "Git",
      "CLI Tools",
      "Tui",
      "Terminal",
      "Web APIs",
      "Svelte",
      "Vue",
      "TailwindCSS",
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
        en: "I work on an interactive web app, building features that make the product easier and more intuitive to use. Much of my work involves managing complex interactions and making sure information stays consistent as people use the app.",
        es: "Trabajo en una aplicación web interactiva y desarrollo funciones que hacen que el producto sea más sencillo e intuitivo. Gran parte de mi trabajo consiste en gestionar interacciones complejas y mantener la información coherente mientras las personas usan la aplicación.",
      },
      stack: ["JavaScript", "Svelte", "Tailwind CSS", "Docker"],
    },
    {
      role: { en: "Full-stack Developer | Arisale", es: "Desarrollador full stack | Arisale" },
      date: { en: "Jun 2024 - Dec 2024", es: "Jun 2024 - Dic 2024" },
      description: {
        en: "I worked on several web projects, helping shape new features from the interface through to the services behind it. I also collaborated with the backend team and helped investigate and resolve technical issues.",
        es: "Trabajé en varios proyectos web y contribuí a desarrollar nuevas funciones, desde la interfaz hasta los servicios que la respaldan. También colaboré con el equipo de backend para investigar y resolver problemas técnicos.",
      },
      stack: ["Vue", "Nuxt.js", "Sass", "NestJS", "APIs"],
    },
    {
      role: { en: "Frontend Developer | Liquid", es: "Desarrollador frontend | Liquid" },
      date: { en: "Nov 2023 - Mar 2024", es: "Nov 2023 - Mar 2024" },
      description: {
        en: "I built and maintained web applications, helped deliver changes to production, and worked closely with the design team to make our workflows and user experiences smoother.",
        es: "Desarrollé y mantuve aplicaciones web, ayudé a publicar cambios en producción y trabajé de cerca con diseño para mejorar nuestros flujos de trabajo y la experiencia de uso.",
      },
      stack: ["Vue", "Nuxt", "Pinia", "Tailwind CSS", "GCP"],
    },
    {
      role: { en: "Frontend Developer | Kimche", es: "Desarrollador frontend | Kimche" },
      date: { en: "Jun 2022 - Aug 2022", es: "Jun 2022 - Ago 2022" },
      description: {
        en: "I worked on new features for web applications, especially interfaces that helped people understand data through tables, charts, and progress indicators. I also fixed bugs and helped make the applications easier to use.",
        es: "Trabajé en nuevas funciones para aplicaciones web, especialmente en interfaces que ayudaban a interpretar datos mediante tablas, gráficos e indicadores de progreso. También corregí errores y contribuí a que las aplicaciones fueran más fáciles de usar.",
      },
      stack: ["React", "Styled Components", "Cube.js", "Charts", "Data UI"],
    },
  ],
  projects: [
    {
      name: "Htui",
      description: {
        en: "A keyboard-first HTTP client for your terminal, featuring a text-based interface and built as a lightweight, developer-friendly alternative to Postman and Insomnia",
        es: "Cliente HTTP para terminal pensado para usar con el teclado. Tiene una interfaz de texto y es una alternativa ligera y amigable para desarrolladores a Postman e Insomnia.",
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
        en: "A community-driven platform for interactive debates, ideal for live streams and Q&A sessions.",
        es: "Plataforma comunitaria para debates interactivos, ideal para transmisiones en vivo y sesiones de preguntas y respuestas.",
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
        en: "An open-source desktop app that integrates Anki decks with note-taking to improve study sessions.",
        es: "Aplicación de escritorio de código abierto que integra mazos de Anki con notas para mejorar las sesiones de estudio.",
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
        en: "A terminal-based music player (TUI) with keyboard navigation, designed for efficiency and minimalism.",
        es: "Reproductor de música para terminal (TUI) con navegación por teclado, diseñado para ser eficiente y minimalista.",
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
        en: "A CLI task manager for optimizing workflow and project organization.",
        es: "Administrador de tareas para la línea de comandos, pensado para organizar proyectos y optimizar el flujo de trabajo.",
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
