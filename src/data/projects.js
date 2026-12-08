import tickethubImg from '../assets/tickethub.png';
import gymappImg from '../assets/gymapp.jpg';

const projectsBase = [
  {
    id: 'tickethub',
    image: tickethubImg,
    tags: [
      { name: 'Next.js 15', bg: 'bg-slate-900', text: 'text-white' },
      { name: 'React 19', bg: 'bg-sky-100', text: 'text-sky-700' },
      { name: 'TypeScript', bg: 'bg-blue-100', text: 'text-blue-700' },
      { name: 'PostgreSQL', bg: 'bg-indigo-100', text: 'text-indigo-700' },
      { name: 'Prisma', bg: 'bg-emerald-100', text: 'text-emerald-700' },
      { name: 'Tailwind CSS', bg: 'bg-cyan-100', text: 'text-cyan-700' },
      { name: 'NextAuth v5', bg: 'bg-purple-100', text: 'text-purple-700' },
      { name: 'Recharts', bg: 'bg-amber-100', text: 'text-amber-700' }
    ],
    link: 'https://github.com/eslan21/GestorTickets',
    i18n: {
      es: {
        title: 'TicketHub — Sistema de Gestión de Tickets & Soporte IT',
        description:
          'Aplicación web full-stack para el seguimiento y resolución de incidencias empresariales. Cuenta con flujo de trabajo por estados, chat colaborativo con subida de evidencias, derivación entre áreas técnicas y panel de analíticas en tiempo real (MTTR y métricas de rendimiento). Desarrollada con arquitectura de roles (RBAC) y diseño responsivo en modo claro/oscuro.'
      },
      en: {
        title: 'TicketHub — IT Support & Ticket Management System',
        description:
          'Full-stack web application for tracking and resolving enterprise incidents. Features status-based workflows, collaborative chat with evidence uploads, routing between technical departments, and a real-time analytics dashboard (MTTR and performance metrics). Built with role-based access control (RBAC) and responsive light/dark mode design.'
      }
    }
  },
  {
    id: 'gymapp',
    image: gymappImg,
    tags: [
      { name: 'Next.js 15', bg: 'bg-slate-900', text: 'text-white' },
      { name: 'React 19', bg: 'bg-sky-100', text: 'text-sky-700' },
      { name: 'GraphQL', bg: 'bg-pink-100', text: 'text-pink-700' },
      { name: 'Apollo', bg: 'bg-indigo-100', text: 'text-indigo-700' },
      { name: 'Node.js', bg: 'bg-emerald-100', text: 'text-emerald-700' },
      { name: 'MongoDB', bg: 'bg-green-100', text: 'text-green-700' },
      { name: 'Tailwind v4', bg: 'bg-cyan-100', text: 'text-cyan-700' },
      { name: 'JWT', bg: 'bg-amber-100', text: 'text-amber-700' }
    ],
    link: 'https://github.com/eslan21/GymManager',
    i18n: {
      es: {
        title: 'GymApp – Plataforma SaaS de Gestión de Gimnasios y Control de Acceso por QR',
        description:
          'Sistema web full-stack diseñado para modernizar y automatizar la administración de gimnasios y centros de entrenamiento. Integra control de membresías, generación de credenciales digitales con códigos QR para acceso en recepción, monitoreo de aforo en tiempo real y dashboards diferenciados por roles.'
      },
      en: {
        title: 'GymApp – SaaS Platform for Gym Management & QR Access Control',
        description:
          'Full-stack web system designed to modernize and automate the administration of gyms and training centers. Integrates membership management, digital credentials with QR codes for front-desk check-in, real-time capacity monitoring, and role-specific dashboards.'
      }
    }
  }
];

export function getProjectsData(lang = 'es') {
  return projectsBase.map(({ i18n, ...rest }) => ({
    ...rest,
    ...(i18n[lang] || i18n.es)
  }));
}

export const projectsData = getProjectsData('es');
