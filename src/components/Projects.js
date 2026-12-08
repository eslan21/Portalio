import { getProjectsData } from '../data/projects.js';
import { getTranslations } from '../i18n/index.js';

const expandedProjects = new Set();

export function Projects(lang = 'es') {
  const projectsData = getProjectsData(lang);
  const t = getTranslations(lang);

  const projectsHtml = projectsData.map(project => {
    const isExpanded = expandedProjects.has(project.id);
    const tagsHtml = project.tags.map(tag => `
      <span class="text-[10px] font-bold uppercase tracking-wider ${tag.bg} ${tag.text} px-2.5 py-1 rounded-md">
        ${tag.name}
      </span>
    `).join('');

    return `
      <article class="group bg-white rounded-2xl border border-slate-200 overflow-hidden hover-card flex flex-col justify-between" data-purpose="project-card" data-project-id="${project.id}">
        <div>
          <div class="aspect-video overflow-hidden bg-slate-100">
            <img
              alt="${project.title}"
              class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              src="${project.image}"
              loading="lazy"
            />
          </div>
          <div class="p-6 pb-4">
            <div class="flex flex-wrap gap-2 mb-3">
              ${tagsHtml}
            </div>
            <h3 class="text-xl font-bold mb-2 text-brand-navy">${project.title}</h3>
            <p
              id="project-desc-${project.id}"
              class="project-description text-slate-600 text-sm leading-relaxed ${isExpanded ? '' : 'line-clamp-3'}"
            >${project.description}</p>
            <button
              type="button"
              class="project-toggle-btn inline-flex items-center gap-1 mt-2 text-xs font-semibold text-brand-accent hover:text-blue-700 transition-colors cursor-pointer focus:outline-none focus-visible:underline"
              data-project-toggle="${project.id}"
              aria-expanded="${isExpanded ? 'true' : 'false'}"
              aria-controls="project-desc-${project.id}"
            >
              <span class="project-toggle-label">${isExpanded ? t.projects.seeLess : t.projects.seeMore}</span>
              <svg
                class="project-toggle-icon w-3.5 h-3.5 transition-transform duration-200 ${isExpanded ? 'rotate-180' : ''}"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
              </svg>
            </button>
          </div>
        </div>
        <div class="px-6 pb-6 pt-2">
          <a class="inline-flex items-center text-brand-navy font-bold text-sm border-b-2 border-brand-accent pb-1 hover:text-brand-accent transition-colors group-hover:border-blue-600" href="${project.link}" ${project.link.startsWith('http') ? 'target="_blank" rel="noopener noreferrer"' : ''}>
            ${t.projects.viewProject}
            <svg class="w-4 h-4 ml-1 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </a>
        </div>
      </article>
    `;
  }).join('');

  return `
    <section class="py-24 bg-white" id="projects">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex flex-col md:flex-row justify-between items-end mb-16 gap-4">
          <div>
            <h2 class="text-3xl font-display font-bold mb-4">${t.projects.heading}</h2>
            <p class="text-slate-500 max-w-lg">${t.projects.subtitle}</p>
          </div>
          <a class="text-brand-accent font-semibold hover:underline flex items-center gap-2 group" href="#projects">
            ${t.projects.browseArchive}
            <svg class="w-4 h-4 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </a>
        </div>
        <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-8 items-start">
          ${projectsHtml}
        </div>
      </div>
    </section>
  `;
}

export function initProjects(lang = 'es') {
  const t = getTranslations(lang);
  const buttons = document.querySelectorAll('.project-toggle-btn');

  const updateOverflowVisibility = () => {
    buttons.forEach(btn => {
      const id = btn.dataset.projectToggle;
      const desc = document.getElementById(`project-desc-${id}`);
      if (!desc) return;

      const isExpanded = expandedProjects.has(id);
      if (isExpanded) {
        btn.classList.remove('hidden');
        return;
      }

      const overflows = desc.scrollHeight > desc.clientHeight + 1;
      btn.classList.toggle('hidden', !overflows);
    });
  };

  buttons.forEach(btn => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.projectToggle;
      const desc = document.getElementById(`project-desc-${id}`);
      const labelEl = btn.querySelector('.project-toggle-label');
      const iconEl = btn.querySelector('.project-toggle-icon');
      if (!desc) return;

      const willExpand = !expandedProjects.has(id);
      if (willExpand) {
        expandedProjects.add(id);
      } else {
        expandedProjects.delete(id);
      }

      desc.classList.toggle('line-clamp-3', !willExpand);
      btn.setAttribute('aria-expanded', String(willExpand));
      if (labelEl) {
        labelEl.textContent = willExpand ? t.projects.seeLess : t.projects.seeMore;
      }
      if (iconEl) {
        iconEl.classList.toggle('rotate-180', willExpand);
      }
    });
  });

  requestAnimationFrame(updateOverflowVisibility);
  window.addEventListener('resize', updateOverflowVisibility);

  return () => {
    window.removeEventListener('resize', updateOverflowVisibility);
  };
}
