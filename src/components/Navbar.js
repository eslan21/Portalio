import { getProfileData } from '../data/profile.js';
import { getTranslations, setLanguage } from '../i18n/index.js';

const SPAIN_FLAG_SVG = `
  <svg class="w-5 h-3.5 rounded-[2px] shadow-2xs shrink-0 block" viewBox="0 0 24 16" aria-hidden="true">
    <rect width="24" height="4" y="0" fill="#AA151B"/>
    <rect width="24" height="8" y="4" fill="#F1BF00"/>
    <rect width="24" height="4" y="12" fill="#AA151B"/>
    <rect x="5" y="6.2" width="3.2" height="3.6" rx="0.6" fill="#AA151B"/>
    <rect x="5.7" y="6.9" width="1.8" height="2.2" rx="0.3" fill="#F1BF00"/>
    <rect x="5.4" y="5.5" width="2.4" height="0.7" rx="0.2" fill="#C89B00"/>
  </svg>
`;

const UK_FLAG_SVG = `
  <svg class="w-5 h-3.5 rounded-[2px] shadow-2xs shrink-0 block overflow-hidden" viewBox="0 0 24 16" aria-hidden="true">
    <rect width="24" height="16" fill="#012169"/>
    <path d="M0 0L24 16M24 0L0 16" stroke="#FFFFFF" stroke-width="3.2"/>
    <path d="M0 0L24 16M24 0L0 16" stroke="#C8102E" stroke-width="1.4"/>
    <path d="M12 0V16M0 8H24" stroke="#FFFFFF" stroke-width="4.6"/>
    <path d="M12 0V16M0 8H24" stroke="#C8102E" stroke-width="2.6"/>
  </svg>
`;

function renderLanguageTrigger(lang, t, idSuffix) {
  const isEs = lang === 'es';
  const isEn = lang === 'en';

  const getBtnClasses = (active) =>
    active
      ? 'bg-white shadow-xs ring-1 ring-slate-200/90 opacity-100 scale-105'
      : 'opacity-45 hover:opacity-90 hover:bg-white/60';

  return `
    <div
      class="inline-flex items-center p-1 rounded-full bg-slate-100 border border-slate-200/90 gap-1"
      role="group"
      aria-label="${t.nav.languageGroupLabel}"
      id="lang-switcher-${idSuffix}"
    >
      <button
        type="button"
        data-lang-trigger="es"
        aria-pressed="${isEs ? 'true' : 'false'}"
        aria-label="${t.nav.switchToEs}"
        title="${t.nav.switchToEs}"
        class="lang-trigger-btn inline-flex items-center justify-center p-1.5 rounded-full transition-all duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent ${getBtnClasses(isEs)}"
      >
        ${SPAIN_FLAG_SVG}
      </button>
      <button
        type="button"
        data-lang-trigger="en"
        aria-pressed="${isEn ? 'true' : 'false'}"
        aria-label="${t.nav.switchToEn}"
        title="${t.nav.switchToEn}"
        class="lang-trigger-btn inline-flex items-center justify-center p-1.5 rounded-full transition-all duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent ${getBtnClasses(isEn)}"
      >
        ${UK_FLAG_SVG}
      </button>
    </div>
  `;
}

export function Navbar(lang = 'es') {
  const profileData = getProfileData(lang);
  const t = getTranslations(lang);

  return `
    <nav id="navbar" class="fixed top-0 w-full bg-white/80 backdrop-blur-md z-50 border-b border-slate-200 transition-shadow duration-300">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex justify-between h-16 items-center">
          <div class="flex-shrink-0">
            <a href="#home" class="font-display font-bold text-2xl tracking-tight text-brand-accent hover:opacity-80 transition-opacity">
              ${profileData.initials}
            </a>
          </div>

          <!-- Desktop Navigation -->
          <div class="hidden md:flex items-center gap-6">
            <div class="ml-10 flex items-center space-x-8 font-medium">
              <a class="nav-link hover:text-brand-accent transition-colors" href="#home">${t.nav.home}</a>
              <a class="nav-link hover:text-brand-accent transition-colors" href="#about">${t.nav.about}</a>
              <a class="nav-link hover:text-brand-accent transition-colors" href="#skills">${t.nav.skills}</a>
              <a class="nav-link hover:text-brand-accent transition-colors" href="#projects">${t.nav.projects}</a>
              <a class="px-4 py-2 bg-brand-navy text-white rounded-lg hover:bg-brand-accent transition-colors shadow-sm" href="#contact">${t.nav.hireMe}</a>
            </div>
            ${renderLanguageTrigger(lang, t, 'desktop')}
          </div>

          <!-- Mobile Controls: Language Trigger + Hamburger Button -->
          <div class="flex items-center gap-2.5 md:hidden">
            ${renderLanguageTrigger(lang, t, 'mobile')}
            <button
              id="mobile-menu-btn"
              type="button"
              class="inline-flex items-center justify-center p-2 rounded-lg text-slate-700 hover:text-brand-accent hover:bg-slate-100 focus:outline-none transition-colors"
              aria-controls="mobile-menu"
              aria-expanded="false"
              aria-label="${t.nav.openMenu}"
            >
              <svg id="menu-icon-open" class="block w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
              <svg id="menu-icon-close" class="hidden w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      <!-- Mobile Dropdown Menu -->
      <div id="mobile-menu" class="hidden md:hidden border-b border-slate-200 bg-white/95 backdrop-blur-md">
        <div class="px-4 pt-2 pb-6 space-y-3 font-medium">
          <a class="mobile-nav-link block px-3 py-2 rounded-lg text-slate-700 hover:text-brand-accent hover:bg-slate-50 transition-colors" href="#home">${t.nav.home}</a>
          <a class="mobile-nav-link block px-3 py-2 rounded-lg text-slate-700 hover:text-brand-accent hover:bg-slate-50 transition-colors" href="#about">${t.nav.about}</a>
          <a class="mobile-nav-link block px-3 py-2 rounded-lg text-slate-700 hover:text-brand-accent hover:bg-slate-50 transition-colors" href="#skills">${t.nav.skills}</a>
          <a class="mobile-nav-link block px-3 py-2 rounded-lg text-slate-700 hover:text-brand-accent hover:bg-slate-50 transition-colors" href="#projects">${t.nav.projects}</a>
          <a class="mobile-nav-link block text-center px-4 py-2.5 bg-brand-navy text-white rounded-lg hover:bg-brand-accent transition-colors font-semibold shadow-sm mt-2" href="#contact">${t.nav.hireMe}</a>
        </div>
      </div>
    </nav>
  `;
}

export function initNavbar() {
  const menuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  const iconOpen = document.getElementById('menu-icon-open');
  const iconClose = document.getElementById('menu-icon-close');
  const navLinks = document.querySelectorAll('.mobile-nav-link');
  const navbar = document.getElementById('navbar');
  const langButtons = document.querySelectorAll('.lang-trigger-btn');

  langButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const targetLang = btn.dataset.langTrigger;
      if (targetLang) {
        setLanguage(targetLang);
      }
    });
  });

  if (menuBtn && mobileMenu) {
    const toggleMenu = () => {
      const isExpanded = menuBtn.getAttribute('aria-expanded') === 'true';
      menuBtn.setAttribute('aria-expanded', String(!isExpanded));
      mobileMenu.classList.toggle('hidden');
      iconOpen?.classList.toggle('hidden');
      iconClose?.classList.toggle('hidden');
    };

    menuBtn.addEventListener('click', toggleMenu);

    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        if (!mobileMenu.classList.contains('hidden')) {
          toggleMenu();
        }
      });
    });
  }

  const handleScroll = () => {
    if (!navbar) return;
    if (window.scrollY > 20) {
      navbar.classList.add('shadow-md');
    } else {
      navbar.classList.remove('shadow-md');
    }
  };

  handleScroll();
  window.addEventListener('scroll', handleScroll);

  return () => {
    window.removeEventListener('scroll', handleScroll);
  };
}
