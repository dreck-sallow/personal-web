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
        tail: " with 3 years of experience building web applications and solving technical challenges.",
      },
      short: "I enjoy building intuitive interfaces and understanding the systems behind them.",
      softwareDescription: "I value small, focused components, clear responsibilities, and abstractions that make software easier to maintain. I aim to write code that is easy to understand and adapt as a project evolves.",
      background: "Education & learning",
      approach: "How I think about software",
      principles: {
        build: { title: "Build", detail: "solutions" },
        explore: { title: "Explore", detail: "tools" },
        simplify: { title: "Simplify", detail: "systems" },
      },
      tech: "Technologies & tools",
      connect: "Let's connect",
      connectText: "I'm open to new projects, collaborations, and conversations about software development.",
      footer: "Keep exploring & building.",
      avatar: "Dreck avatar",
    },
    jobs: {
      title: "Experience | Dreck",
      heading: "Experience",
      description: "My experience developing web applications and collaborating with engineering and design teams.",
      details: "More about my experience",
      cvPrompt: "Download my CV or get in touch by email.",
      download: "Download CV",
      email: "Email me",
    },
    projects: {
      title: "My Projects | Dreck",
      heading: "My Projects",
      description: "A selection of personal projects exploring web applications, desktop software, and terminal tools.",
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
        lead: "Soy ",
        highlight: "desarrollador frontend",
        tail: " con 3 años de experiencia creando aplicaciones web y resolviendo desafíos técnicos.",
      },
      short: "Disfruto creando interfaces intuitivas y comprendiendo los sistemas que las hacen funcionar.",
      softwareDescription: "Valoro los componentes pequeños con un propósito definido, las responsabilidades claras y las abstracciones que facilitan el mantenimiento del software. Busco escribir código fácil de entender y adaptar a medida que evoluciona un proyecto.",
      background: "Formación y aprendizaje",
      approach: "Mi enfoque de desarrollo",
      principles: {
        build: { title: "Crear", detail: "soluciones" },
        explore: { title: "Explorar", detail: "herramientas" },
        simplify: { title: "Simplificar", detail: "sistemas" },
      },
      tech: "Tecnologías y herramientas",
      connect: "Hablemos",
      connectText: "Me interesa participar en nuevos proyectos, colaborar e intercambiar ideas sobre desarrollo de software.",
      footer: "Sigue explorando y creando.",
      avatar: "Avatar de Dreck",
    },
    jobs: {
      title: "Experiencia | Dreck",
      heading: "Experiencia",
      description: "Mi experiencia desarrollando aplicaciones web y colaborando con equipos de ingeniería y diseño.",
      details: "Más sobre mi experiencia",
      cvPrompt: "Descarga mi CV o escríbeme por correo.",
      download: "Descargar CV",
      email: "Escríbeme",
    },
    projects: {
      title: "Mis proyectos | Dreck",
      heading: "Mis proyectos",
      description: "Una selección de proyectos personales de aplicaciones web, software de escritorio y herramientas para terminal.",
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
