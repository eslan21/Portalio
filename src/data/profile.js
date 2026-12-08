const baseProfile = {
  name: 'Freddy Torrealba',
  initials: 'FT.',
  email: 'freddyabraham91@gmail.com',
  formAction: 'https://formsubmit.co/freddyabraham91@gmail.com',
  socials: {
    linkedin: 'https://www.linkedin.com/in/freddydev',
    github: 'https://github.com/eslan21'
  }
};

const localizedProfile = {
  es: {
    role: 'Desarrollador Web Fullstack',
    status: 'Disponible para trabajar',
    headline:
      'Creando aplicaciones web de alto rendimiento y experiencias digitales intuitivas con tecnologías modernas.',
    bio: 'Desarrollador Web Fullstack proactivo y altamente adaptable, con experiencia en el diseño, desarrollo y mantenimiento de sitios y aplicaciones web robustas. Apasionado por el aprendizaje continuo y la colaboración en equipos multidisciplinarios para entregar soluciones de alta calidad.',
    location: 'Madrid, España',
    stats: [
      { label: 'Disponibilidad', value: 'Inmediata' },
      { label: 'Idiomas', value: 'Español, Inglés (B1)' }
    ]
  },
  en: {
    role: 'Fullstack Web Developer',
    status: 'Available for work',
    headline:
      'Crafting high-performance web applications and intuitive digital experiences with modern technologies.',
    bio: 'Proactive and highly adaptable Fullstack Web Developer with experience in designing, developing, and maintaining robust websites. Passionate about continuous learning and collaborating in multidisciplinary teams to deliver high-quality solutions.',
    location: 'Madrid, Spain',
    stats: [
      { label: 'Availability', value: 'Immediate' },
      { label: 'Languages', value: 'Spanish, English (B1)' }
    ]
  }
};

export function getProfileData(lang = 'es') {
  return {
    ...baseProfile,
    ...(localizedProfile[lang] || localizedProfile.es)
  };
}

export const profileData = getProfileData('es');
