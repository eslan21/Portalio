const skillCategoriesBase = [
  {
    id: 'interactivity',
    accentHex: '#3b82f6',
    accentGlow: 'rgba(59, 130, 246, 0.16)',
    theme: {
      bar: 'bg-blue-500',
      text: 'text-blue-600',
      softBg: 'bg-blue-50',
      softBorder: 'border-blue-200/80',
      badgeBg: 'bg-blue-500/10',
      badgeText: 'text-blue-700',
      darkIconBg: 'bg-blue-500/20',
      darkIconText: 'text-blue-400',
      ring: 'group-hover:border-blue-300',
      dot: 'bg-blue-500'
    },
    icon: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"></path></svg>`,
    i18n: {
      es: {
        name: 'Interactividad',
        shortLabel: 'Frontend y UI Reactiva',
        description:
          'Desarrollo de aplicaciones web dinámicas orientadas a componentes, con gestión limpia del estado, tipado seguro y renderizado rápido en cliente y servidor.'
      },
      en: {
        name: 'Interactivity',
        shortLabel: 'Frontend & Reactive UI',
        description:
          'Building dynamic, component-driven web applications with clean state management, type safety, and fast client/server rendering.'
      }
    },
    technologies: [
      {
        name: 'JavaScript (ES6+)',
        symbol: 'JS',
        i18n: {
          es: { tag: 'Base', detail: 'Sintaxis moderna, flujos asíncronos y APIs del DOM' },
          en: { tag: 'Core', detail: 'Modern syntax, async workflows & DOM APIs' }
        }
      },
      {
        name: 'TypeScript',
        symbol: 'TS',
        i18n: {
          es: { tag: 'Tipado', detail: 'Arquitecturas con seguridad de tipos y código mantenible' },
          en: { tag: 'Typed', detail: 'Type-safe architectures & maintainable codebases' }
        }
      },
      {
        name: 'React',
        symbol: 'Re',
        i18n: {
          es: { tag: 'Librería', detail: 'Componentes reutilizables, hooks y estado reactivo' },
          en: { tag: 'Library', detail: 'Reusable components, hooks & reactive state' }
        }
      },
      {
        name: 'Next.js',
        symbol: 'Nx',
        i18n: {
          es: { tag: 'Fullstack', detail: 'App Router, SSR y aplicaciones web de alto rendimiento' },
          en: { tag: 'Fullstack', detail: 'App Router, SSR & high-performance web apps' }
        }
      },
      {
        name: 'Vue.js',
        symbol: 'Vu',
        i18n: {
          es: { tag: 'Framework', detail: 'Interfaces reactivas progresivas y patrones SFC' },
          en: { tag: 'Framework', detail: 'Progressive reactive interfaces & SFC patterns' }
        }
      },
      {
        name: 'HTML5',
        symbol: 'H5',
        i18n: {
          es: { tag: 'Semántico', detail: 'Estructura de documentos accesible y bases de SEO' },
          en: { tag: 'Semantic', detail: 'Accessible document structure & SEO foundations' }
        }
      },
      {
        name: 'Vite',
        symbol: 'Vt',
        i18n: {
          es: { tag: 'Build', detail: 'Empaquetado rápido con HMR, servidor dev y builds modernos' },
          en: { tag: 'Build', detail: 'Fast HMR bundling, dev server & modern builds' }
        }
      }
    ]
  },
  {
    id: 'design',
    accentHex: '#ec4899',
    accentGlow: 'rgba(236, 72, 153, 0.16)',
    theme: {
      bar: 'bg-pink-500',
      text: 'text-pink-600',
      softBg: 'bg-pink-50',
      softBorder: 'border-pink-200/80',
      badgeBg: 'bg-pink-500/10',
      badgeText: 'text-pink-700',
      darkIconBg: 'bg-pink-500/20',
      darkIconText: 'text-pink-400',
      ring: 'group-hover:border-pink-300',
      dot: 'bg-pink-500'
    },
    icon: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01"></path></svg>`,
    i18n: {
      es: {
        name: 'Diseño',
        shortLabel: 'Sistemas UI y Estilos',
        description:
          'Creación de interfaces responsivas y visualmente cuidadas con sistemas de utilidades escalables, diseños fluidos y visualización interactiva de datos.'
      },
      en: {
        name: 'Design',
        shortLabel: 'UI Systems & Styling',
        description:
          'Crafting responsive, visually refined interfaces with scalable utility systems, fluid layouts, and interactive data visualization.'
      }
    },
    technologies: [
      {
        name: 'Tailwind CSS',
        symbol: 'Tw',
        i18n: {
          es: { tag: 'Utilidades', detail: 'Sistemas de diseño ágiles, tokens y temas personalizados' },
          en: { tag: 'Utility', detail: 'Rapid design systems, tokens & custom themes' }
        }
      },
      {
        name: 'CSS Moderno',
        symbol: 'CS',
        i18n: {
          es: { name: 'CSS Moderno', tag: 'Maquetación', detail: 'Grid, Flexbox, variables CSS y animaciones con keyframes' },
          en: { name: 'Modern CSS', tag: 'Layout', detail: 'Grid, Flexbox, custom properties & keyframe motion' }
        }
      },
      {
        name: 'Bootstrap',
        symbol: 'Bs',
        i18n: {
          es: { tag: 'Kit', detail: 'Grids responsivos estructurados y prototipado rápido' },
          en: { tag: 'Kit', detail: 'Structured responsive grids & rapid prototyping' }
        }
      },
      {
        name: 'UI Responsiva',
        symbol: 'UI',
        i18n: {
          es: { name: 'UI Responsiva', tag: 'UX', detail: 'Diseños mobile-first, modo claro/oscuro y acabado visual' },
          en: { name: 'Responsive UI', tag: 'UX', detail: 'Mobile-first layouts, light/dark modes & polish' }
        }
      },
      {
        name: 'Recharts',
        symbol: 'Rc',
        i18n: {
          es: { tag: 'Analítica', detail: 'Dashboards interactivos y gráficos de métricas en tiempo real' },
          en: { tag: 'Analytics', detail: 'Interactive dashboards & real-time metric charts' }
        }
      }
    ]
  },
  {
    id: 'backend',
    accentHex: '#10b981',
    accentGlow: 'rgba(16, 185, 129, 0.16)',
    theme: {
      bar: 'bg-emerald-500',
      text: 'text-emerald-600',
      softBg: 'bg-emerald-50',
      softBorder: 'border-emerald-200/80',
      badgeBg: 'bg-emerald-500/10',
      badgeText: 'text-emerald-700',
      darkIconBg: 'bg-emerald-500/20',
      darkIconText: 'text-emerald-400',
      ring: 'group-hover:border-emerald-300',
      dot: 'bg-emerald-500'
    },
    icon: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2m-2-4h.01M17 16h.01"></path></svg>`,
    i18n: {
      es: {
        name: 'Backend y APIs',
        shortLabel: 'Lógica de Servidor y Seguridad',
        description:
          'Diseño de arquitecturas de servidor resilientes, contratos de API limpios y flujos seguros de autenticación basados en roles para producción.'
      },
      en: {
        name: 'Backend & APIs',
        shortLabel: 'Server Logic & Security',
        description:
          'Designing resilient server architectures, clean API contracts, and secure role-based authentication flows for production systems.'
      }
    },
    technologies: [
      {
        name: 'PHP & Laravel',
        symbol: 'Lv',
        i18n: {
          es: { tag: 'MVC', detail: 'Aplicaciones de servidor robustas, Eloquent y middleware' },
          en: { tag: 'MVC', detail: 'Robust server-side apps, Eloquent & middleware' }
        }
      },
      {
        name: 'Node.js',
        symbol: 'Nd',
        i18n: {
          es: { tag: 'Runtime', detail: 'Servicios JavaScript escalables y herramientas de backend' },
          en: { tag: 'Runtime', detail: 'Scalable JavaScript services & backend tooling' }
        }
      },
      {
        name: 'REST APIs',
        symbol: 'RS',
        i18n: {
          es: { tag: 'Protocolo', detail: 'Modelado limpio de recursos, validaciones y estados HTTP' },
          en: { tag: 'Protocol', detail: 'Clean resource modeling, validation & status flows' }
        }
      },
      {
        name: 'GraphQL & Apollo',
        symbol: 'GQ',
        i18n: {
          es: { tag: 'Esquema', detail: 'Consultas fuertemente tipadas, resolvers y caché en cliente' },
          en: { tag: 'Schema', detail: 'Strongly-typed queries, resolvers & client caching' }
        }
      },
      {
        name: 'Auth & RBAC',
        symbol: 'Au',
        i18n: {
          es: { tag: 'Seguridad', detail: 'JWT, NextAuth v5 y control de acceso basado en roles' },
          en: { tag: 'Security', detail: 'JWT, NextAuth v5 & role-based access control' }
        }
      }
    ]
  },
  {
    id: 'database',
    accentHex: '#8b5cf6',
    accentGlow: 'rgba(139, 92, 246, 0.16)',
    theme: {
      bar: 'bg-violet-500',
      text: 'text-violet-600',
      softBg: 'bg-violet-50',
      softBorder: 'border-violet-200/80',
      badgeBg: 'bg-violet-500/10',
      badgeText: 'text-violet-700',
      darkIconBg: 'bg-violet-500/20',
      darkIconText: 'text-violet-400',
      ring: 'group-hover:border-violet-300',
      dot: 'bg-violet-500'
    },
    icon: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4"></path></svg>`,
    i18n: {
      es: {
        name: 'Bases de Datos',
        shortLabel: 'SQL, NoSQL y Modelado',
        description:
          'Estructuración de capas de datos confiables en motores relacionales y documentales con esquemas limpios, indexación y ORMs con tipado seguro.'
      },
      en: {
        name: 'Database',
        shortLabel: 'SQL, NoSQL & Modeling',
        description:
          'Structuring reliable data layers across relational and document engines with clean schemas, indexing, and type-safe ORM tooling.'
      }
    },
    technologies: [
      {
        name: 'PostgreSQL',
        symbol: 'PG',
        i18n: {
          es: { tag: 'SQL', detail: 'Modelado relacional, integridad y consultas analíticas' },
          en: { tag: 'SQL', detail: 'Relational modeling, integrity & analytical queries' }
        }
      },
      {
        name: 'MySQL',
        symbol: 'My',
        i18n: {
          es: { tag: 'SQL', detail: 'Esquemas transaccionales y backends web en producción' },
          en: { tag: 'SQL', detail: 'Transactional schemas & production web backends' }
        }
      },
      {
        name: 'MongoDB',
        symbol: 'Mg',
        i18n: {
          es: { tag: 'NoSQL', detail: 'Colecciones documentales flexibles e iteración ágil' },
          en: { tag: 'NoSQL', detail: 'Flexible document collections & rapid iteration' }
        }
      },
      {
        name: 'Prisma ORM',
        symbol: 'Pr',
        i18n: {
          es: { tag: 'ORM', detail: 'Acceso a datos con tipado seguro y migraciones de esquema' },
          en: { tag: 'ORM', detail: 'Type-safe database access & schema migrations' }
        }
      }
    ]
  },
  {
    id: 'systems',
    accentHex: '#f59e0b',
    accentGlow: 'rgba(245, 158, 11, 0.16)',
    theme: {
      bar: 'bg-amber-500',
      text: 'text-amber-600',
      softBg: 'bg-amber-50',
      softBorder: 'border-amber-200/80',
      badgeBg: 'bg-amber-500/10',
      badgeText: 'text-amber-700',
      darkIconBg: 'bg-amber-500/20',
      darkIconText: 'text-amber-400',
      ring: 'group-hover:border-amber-300',
      dot: 'bg-amber-500'
    },
    icon: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 9l3 3-3 3m5 0h3M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg>`,
    i18n: {
      es: {
        name: 'Sistemas y Control de Versiones',
        shortLabel: 'SO y Control de Código',
        description:
          'Gestión de entornos operativos confiables, flujos de línea de comandos y buenas prácticas de control de versiones en distintas plataformas.'
      },
      en: {
        name: 'Systems & Version Control',
        shortLabel: 'OS & Source Control',
        description:
          'Managing dependable operating environments, command-line workflows, and clean version control practices across platforms.'
      }
    },
    technologies: [
      {
        name: 'Git & GitHub',
        symbol: 'Gt',
        i18n: {
          es: { tag: 'VCS', detail: 'Estrategias de ramas, pull requests y colaboración en equipo' },
          en: { tag: 'VCS', detail: 'Branching strategies, pull requests & collaboration' }
        }
      },
      {
        name: 'Linux',
        symbol: 'Lx',
        i18n: {
          es: { tag: 'SO', detail: 'Scripting en shell, administración de servidores y dominio CLI' },
          en: { tag: 'OS', detail: 'Shell scripting, server administration & CLI fluency' }
        }
      },
      {
        name: 'Windows',
        symbol: 'Wn',
        i18n: {
          es: { tag: 'SO', detail: 'PowerShell, flujos con WSL y entornos de desarrollo locales' },
          en: { tag: 'OS', detail: 'PowerShell, WSL workflows & desktop dev environments' }
        }
      }
    ]
  }
];

export function getSkillCategories(lang = 'es') {
  return skillCategoriesBase.map(({ i18n, technologies, ...rest }) => ({
    ...rest,
    ...(i18n[lang] || i18n.es),
    technologies: technologies.map(({ i18n: techI18n, ...techRest }) => ({
      ...techRest,
      ...(techI18n[lang] || techI18n.es)
    }))
  }));
}

export const skillCategories = getSkillCategories('es');
