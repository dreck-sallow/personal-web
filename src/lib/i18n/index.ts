export type Locale = "en" | "es";

export const translations = {
  en: {
    nav: { about: "About", experience: "Experience", projects: "Projects" },
    menu: {
      label: "Site menu",
      contact: "Contact me",
      language: "Language",
      theme: "Theme",
      light: "Light",
      dark: "Dark",
      system: "System",
      open: "Open menu",
      close: "Close menu",
    },
    home: {
      title: "About me | Dreck",
      description: "About Dikson Aranda, frontend developer.",
      intro: {
        lead: "I’m a ",
        highlight: "frontend developer",
        tail: " with 3 years of experience building for the web and solving interesting problems.",
      },
      short: "I enjoy creating thoughtful interfaces and exploring how things work under the hood.",
      softwareDescription: "I like software that is built in thoughtful layers: small pieces, clear responsibilities, and abstractions that make the next step easier. Good code should tell a story and feel elegant when you read it.",
      background: "Background",
      approach: "How I think about software",
      principles: {
        build: { title: "Build", detail: "Things" },
        explore: { title: "Explore", detail: "Tools" },
        simplify: { title: "Simplify", detail: "Complexity" },
      },
      tech: "Tech I enjoy",
      connect: "Let's connect",
      connectText: "Open to projects, conversations, and good technical rabbit holes.",
      footer: "Keep exploring & building.",
      avatar: "Dreck avatar",
    },
    jobs: {
      title: "Experience | Dreck",
      heading: "Experience",
      description: "A few places where I’ve had the chance to learn, contribute, and grow as a developer.",
      details: "Curious about the details?",
      cvPrompt: "You can download my short CV or send me an email.",
      download: "Download CV",
      email: "Email me",
    },
    projects: {
      title: "My Projects | Dreck",
      heading: "My Projects",
      description: "I like to experiment, learn, and build useful things. These are some projects I have created with dedication and curiosity.",
      featured: "Featured project",
      other: "Other projects",
      preview: "project preview",
      website: "Website",
    },
  },
  es: {
    nav: { about: "Sobre mí", experience: "Experiencia", projects: "Proyectos" },
    menu: {
      label: "Menú del sitio",
      contact: "Contáctame",
      language: "Idioma",
      theme: "Tema",
      light: "Claro",
      dark: "Oscuro",
      system: "Sistema",
      open: "Abrir menú",
      close: "Cerrar menú",
    },
    home: {
      title: "Sobre mí | Dreck",
      description: "Sobre Dikson Aranda, desarrollador frontend.",
      intro: {
        lead: "Llevo 3 años ",
        highlight: "desarrollando para la web",
        tail: ", creando interfaces y resolviendo desafíos técnicos.",
      },
      short: "Me gusta crear interfaces bien pensadas y entender cómo funcionan las cosas desde dentro.",
      softwareDescription: "Me gusta el software construido en capas bien pensadas: piezas pequeñas, responsabilidades claras y abstracciones que facilitan el siguiente paso. El buen código cuenta una historia y es elegante al leerlo.",
      background: "Perfil",
      approach: "Cómo pienso sobre el software",
      principles: {
        build: { title: "Crear", detail: "cosas" },
        explore: { title: "Explorar", detail: "herramientas" },
        simplify: { title: "Simplificar", detail: "la complejidad" },
      },
      tech: "Mi stack",
      connect: "Hablemos",
      connectText: "Abierto a colaboraciones, nuevos proyectos e intercambiar ideas sobre tecnología.",
      footer: "Sigue explorando y creando.",
      avatar: "Avatar de Dreck",
    },
    jobs: {
      title: "Experiencia | Dreck",
      heading: "Experiencia",
      description: "Experiencias que me han permitido aprender, contribuir y crecer profesionalmente.",
      details: "¿Quieres conocer más detalles?",
      cvPrompt: "Puedes descargar mi CV o escribirme por correo.",
      download: "Descargar CV",
      email: "Escríbeme",
    },
    projects: {
      title: "Mis proyectos | Dreck",
      heading: "Mis proyectos",
      description: "Me gusta experimentar, aprender y crear cosas útiles. Estos son algunos proyectos que he desarrollado con dedicación y curiosidad.",
      featured: "Proyecto destacado",
      other: "Otros proyectos",
      preview: "vista previa del proyecto",
      website: "Sitio web",
    },
  },
} as const;

export function getLocale(value: string | undefined): Locale {
  return value === "es" ? "es" : "en";
}

export function localizedPath(pathname: string, locale: Locale): string {
  const segments = pathname.split("/").filter(Boolean);
  if (segments[0] === "es") segments.shift();
  const path = segments.length ? `/${segments.join("/")}` : "/";
  return locale === "es" ? (path === "/" ? "/es" : `/es${path}`) : path;
}
