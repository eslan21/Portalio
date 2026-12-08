import './style.css';
import { Navbar, initNavbar } from './components/Navbar.js';
import { Hero } from './components/Hero.js';
import { About } from './components/About.js';
import { Skills, initSkills } from './components/Skills.js';
import { Projects, initProjects } from './components/Projects.js';
import { Contact, initContact } from './components/Contact.js';
import { Footer } from './components/Footer.js';
import { getLanguage, getTranslations, onLanguageChange } from './i18n/index.js';

let cleanupCallbacks = [];
let hasRenderedOnce = false;

function updateDocumentMeta(lang) {
  const t = getTranslations(lang);
  document.documentElement.lang = lang;
  document.title = t.meta.title;

  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc) {
    metaDesc.setAttribute('content', t.meta.description);
  }
}

function captureContactFormState() {
  const fields = ['name', 'email', 'subject', 'message'];
  const state = {};
  fields.forEach(id => {
    const el = document.getElementById(id);
    if (el && el.value) {
      state[id] = el.value;
    }
  });
  return state;
}

function restoreContactFormState(state) {
  Object.entries(state).forEach(([id, value]) => {
    const el = document.getElementById(id);
    if (el) {
      el.value = value;
    }
  });
}

function renderApp() {
  const app = document.querySelector('#app');
  if (!app) return;

  const lang = getLanguage();
  const savedFormState = captureContactFormState();

  // Clean up previous global listeners before re-rendering
  cleanupCallbacks.forEach(fn => {
    if (typeof fn === 'function') fn();
  });
  cleanupCallbacks = [];

  updateDocumentMeta(lang);

  app.innerHTML = `
    ${Navbar(lang)}
    <main>
      ${Hero(lang, { animate: !hasRenderedOnce })}
      ${About(lang)}
      ${Skills(lang)}
      ${Projects(lang)}
      ${Contact(lang)}
    </main>
    ${Footer(lang)}
  `;
  hasRenderedOnce = true;

  restoreContactFormState(savedFormState);

  // Inicializar componentes interactivos
  cleanupCallbacks.push(initNavbar());
  cleanupCallbacks.push(initSkills(lang));
  cleanupCallbacks.push(initProjects(lang));
  initContact(lang);
}

onLanguageChange(() => {
  renderApp();
});

renderApp();
