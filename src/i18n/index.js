const STORAGE_KEY = 'portfolio_language';
const DEFAULT_LANGUAGE = 'es';
const SUPPORTED_LANGUAGES = ['es', 'en'];

let currentLanguage = loadInitialLanguage();
const listeners = new Set();

function loadInitialLanguage() {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved && SUPPORTED_LANGUAGES.includes(saved)) {
      return saved;
    }
  } catch {
    // Ignore storage errors (e.g., private mode)
  }
  return DEFAULT_LANGUAGE;
}

export function getLanguage() {
  return currentLanguage;
}

export function setLanguage(lang) {
  if (!SUPPORTED_LANGUAGES.includes(lang) || lang === currentLanguage) {
    return;
  }
  currentLanguage = lang;
  try {
    window.localStorage.setItem(STORAGE_KEY, lang);
  } catch {
    // Ignore storage errors
  }
  listeners.forEach(listener => listener(currentLanguage));
}

export function onLanguageChange(listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export const translations = {
  es: {
    meta: {
      title: 'Freddy Torrealba | Desarrollador Web Fullstack',
      description:
        'Portafolio de Freddy Torrealba - Desarrollador Web Fullstack creando aplicaciones web de alto rendimiento y experiencias digitales modernas.'
    },
    nav: {
      home: 'Inicio',
      about: 'Sobre mí',
      skills: 'Habilidades',
      projects: 'Proyectos',
      hireMe: 'Contrátame',
      openMenu: 'Abrir menú de navegación',
      languageGroupLabel: 'Selector de idioma',
      switchToEs: 'Cambiar a Español',
      switchToEn: 'Switch to English'
    },
    hero: {
      greetingPrefix: 'Hola, soy',
      viewWork: 'Ver Mis Proyectos',
      contactMe: 'Contáctame'
    },
    about: {
      heading: 'Perfil Profesional',
      portraitAlt: 'Retrato de'
    },
    skills: {
      heading: 'Experiencia Técnica',
      knowledgeAreas: 'Áreas de Conocimiento',
      domainSelector: 'Selector de área',
      selectPrefix: 'Seleccionar'
    },
    projects: {
      heading: 'Proyectos Destacados',
      subtitle:
        'Una selección de proyectos recientes que demuestran mis capacidades técnicas y atención al detalle.',
      browseArchive: 'Explorar Archivo',
      viewProject: 'Ver Proyecto',
      seeMore: 'Ver más',
      seeLess: 'Ver menos'
    },
    contact: {
      heading: 'Construyamos algo genial.',
      subtitle:
        'Actualmente estoy disponible para nuevos proyectos y colaboraciones. Contáctame hoy mismo.',
      nameLabel: 'Nombre',
      namePlaceholder: 'Tu nombre',
      emailLabel: 'Correo electrónico',
      emailPlaceholder: 'tu@ejemplo.com',
      subjectLabel: 'Asunto',
      subjectPlaceholder: 'Consulta de proyecto',
      messageLabel: 'Mensaje',
      messagePlaceholder: 'Cuéntame sobre tu proyecto...',
      sendButton: 'Enviar Mensaje',
      sending: 'Enviando...'
    },
    footer: {
      rights: 'Todos los derechos reservados. Construido con pasión y código limpio.'
    }
  },
  en: {
    meta: {
      title: 'Freddy Torrealba | Fullstack Web Developer',
      description:
        'Portfolio of Freddy Torrealba - Fullstack Web Developer crafting high-performance web applications and modern digital experiences.'
    },
    nav: {
      home: 'Home',
      about: 'About',
      skills: 'Skills',
      projects: 'Projects',
      hireMe: 'Hire Me',
      openMenu: 'Open navigation menu',
      languageGroupLabel: 'Language selector',
      switchToEs: 'Cambiar a Español',
      switchToEn: 'Switch to English'
    },
    hero: {
      greetingPrefix: "Hi, I'm",
      viewWork: 'View My Work',
      contactMe: 'Contact Me'
    },
    about: {
      heading: 'Professional Profile',
      portraitAlt: 'Portrait of'
    },
    skills: {
      heading: 'Technical Expertise',
      knowledgeAreas: 'Knowledge Areas',
      domainSelector: 'Domain selector',
      selectPrefix: 'Select'
    },
    projects: {
      heading: 'Featured Projects',
      subtitle:
        'A selection of recent projects that showcase my technical capabilities and attention to detail.',
      browseArchive: 'Browse Archive',
      viewProject: 'View Project',
      seeMore: 'See more',
      seeLess: 'See less'
    },
    contact: {
      heading: "Let's build something great.",
      subtitle:
        "I'm currently accepting new projects and consulting engagements. Reach out today.",
      nameLabel: 'Name',
      namePlaceholder: 'Your name',
      emailLabel: 'Email',
      emailPlaceholder: 'you@example.com',
      subjectLabel: 'Subject',
      subjectPlaceholder: 'Project inquiry',
      messageLabel: 'Message',
      messagePlaceholder: 'Tell me about your project...',
      sendButton: 'Send Message',
      sending: 'Sending...'
    },
    footer: {
      rights: 'All rights reserved. Built with passion and clean code.'
    }
  }
};

export function getTranslations(lang = currentLanguage) {
  return translations[lang] || translations[DEFAULT_LANGUAGE];
}
