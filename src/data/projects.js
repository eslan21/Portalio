import tickethubImg from '../assets/tickethub.png';
import gymappImg from '../assets/gymapp.jpg';

export const projectsData = [
  {
    id: "tickethub",
    title: "TicketHub — Sistema de Gestión de Tickets & Soporte IT",
    description: "Aplicación web full-stack para el seguimiento y resolución de incidencias empresariales. Cuenta con flujo de trabajo por estados, chat colaborativo con subida de evidencias, derivación entre áreas técnicas y panel de analíticas en tiempo real (MTTR y métricas de rendimiento). Desarrollada con arquitectura de roles (RBAC) y diseño responsivo en modo claro/oscuro.",
    image: tickethubImg,
    tags: [
      { name: "Next.js 15", bg: "bg-slate-900", text: "text-white" },
      { name: "React 19", bg: "bg-sky-100", text: "text-sky-700" },
      { name: "TypeScript", bg: "bg-blue-100", text: "text-blue-700" },
      { name: "PostgreSQL", bg: "bg-indigo-100", text: "text-indigo-700" },
      { name: "Prisma", bg: "bg-emerald-100", text: "text-emerald-700" },
      { name: "Tailwind CSS", bg: "bg-cyan-100", text: "text-cyan-700" },
      { name: "NextAuth v5", bg: "bg-purple-100", text: "text-purple-700" },
      { name: "Recharts", bg: "bg-amber-100", text: "text-amber-700" }
    ],
    link: "https://github.com/eslan21/GestorTickets"
  },
  {
    id: "gymapp",
    title: "GymApp – Plataforma SaaS de Gestión de Gimnasios y Control de Acceso por QR",
    description: "Sistema web full-stack diseñado para modernizar y automatizar la administración de gimnasios y centros de entrenamiento. Integra control de membresías, generación de credenciales digitales con códigos QR para acceso en recepción, monitoreo de aforo en tiempo real y dashboards diferenciados por roles.",
    image: gymappImg,
    tags: [
      { name: "Next.js 15", bg: "bg-slate-900", text: "text-white" },
      { name: "React 19", bg: "bg-sky-100", text: "text-sky-700" },
      { name: "GraphQL", bg: "bg-pink-100", text: "text-pink-700" },
      { name: "Apollo", bg: "bg-indigo-100", text: "text-indigo-700" },
      { name: "Node.js", bg: "bg-emerald-100", text: "text-emerald-700" },
      { name: "MongoDB", bg: "bg-green-100", text: "text-green-700" },
      { name: "Tailwind v4", bg: "bg-cyan-100", text: "text-cyan-700" },
      { name: "JWT", bg: "bg-amber-100", text: "text-amber-700" }
    ],
    link: "https://github.com/eslan21/GymManager"
  },
 
];
