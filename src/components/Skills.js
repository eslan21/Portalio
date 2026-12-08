import { getSkillCategories } from '../data/skills.js';
import { getTranslations } from '../i18n/index.js';

let persistedSkillId = null;

function renderStageContent(category) {
  const techCardsHtml = category.technologies
    .map(
      (tech, idx) => `
      <div
        class="group skill-tech-card skill-card-enter relative rounded-2xl border border-slate-200/80 ${category.theme.ring} bg-slate-50/70 hover:bg-white p-3.5 xl:p-4 flex items-start gap-3.5"
        style="animation-delay: ${idx * 45}ms;"
        data-purpose="skill-tech-card"
      >
        <div class="w-10 h-10 shrink-0 rounded-xl ${category.theme.softBg} border ${category.theme.softBorder} ${category.theme.text} flex items-center justify-center font-display font-bold text-xs tracking-tight transition-transform duration-300 group-hover:scale-105">
          ${tech.symbol}
        </div>
        <div class="min-w-0 flex-1">
          <div class="flex flex-wrap items-center justify-between gap-x-2 gap-y-1">
            <h4 class="font-bold text-brand-navy text-sm xl:text-[15px] leading-snug">
              ${tech.name}
            </h4>
            <span class="shrink-0 text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full ${category.theme.badgeBg} ${category.theme.badgeText}">
              ${tech.tag}
            </span>
          </div>
          <p class="text-xs text-slate-500 mt-1 leading-relaxed">
            ${tech.detail}
          </p>
        </div>
      </div>
    `
    )
    .join('');

  return `
    <div class="skill-panel-enter">
      <div class="flex items-center gap-3.5">
        <div class="w-12 h-12 shrink-0 rounded-2xl ${category.theme.softBg} border ${category.theme.softBorder} ${category.theme.text} flex items-center justify-center shadow-xs">
          ${category.icon}
        </div>
        <div>
          <span class="block text-[11px] font-bold uppercase tracking-widest ${category.theme.text}">
            ${category.shortLabel}
          </span>
          <h3 class="text-2xl sm:text-3xl font-display font-bold text-brand-navy leading-tight">
            ${category.name}
          </h3>
        </div>
      </div>

      <p class="text-slate-600 text-sm sm:text-base mt-3.5 leading-relaxed max-w-2xl">
        ${category.description}
      </p>
    </div>

    <div class="grid sm:grid-cols-2 gap-3.5 mt-6" data-purpose="skill-tech-grid">
      ${techCardsHtml}
    </div>
  `;
}

export function Skills(lang = 'es') {
  const skillCategories = getSkillCategories(lang);
  const t = getTranslations(lang);
  const initialCategory =
    skillCategories.find(c => c.id === persistedSkillId) || skillCategories[0];

  const areaItemsHtml = skillCategories
    .map((cat, idx) => {
      const isActive = cat.id === initialCategory.id;
      return `
        <button
          type="button"
          role="tab"
          id="skill-tab-${cat.id}"
          aria-selected="${isActive ? 'true' : 'false'}"
          aria-controls="skills-stage-panel"
          data-skill-id="${cat.id}"
          data-skill-index="${idx}"
          class="skill-area-btn relative z-10 w-full text-left px-3.5 py-3.5 sm:px-5 sm:py-4 rounded-2xl flex items-center gap-3.5 cursor-pointer transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent/70 ${
            isActive ? 'text-white' : 'text-slate-400 hover:text-slate-200'
          }"
        >
          <div class="skill-area-icon w-9 h-9 shrink-0 rounded-xl flex items-center justify-center transition-all duration-300 ${
            isActive
              ? `${cat.theme.darkIconBg} ${cat.theme.darkIconText} scale-105`
              : 'bg-white/5 text-slate-400'
          }">
            ${cat.icon}
          </div>
          <div class="min-w-0">
            <span class="skill-area-title block font-display font-semibold text-[15px] sm:text-[17px] leading-tight transition-colors duration-200">
              ${cat.name}
            </span>
            <span class="skill-area-sub block text-xs leading-snug mt-0.5 transition-colors duration-200 ${
              isActive ? 'text-slate-300' : 'text-slate-500'
            }">
              ${cat.shortLabel}
            </span>
          </div>
        </button>
      `;
    })
    .join('');

  const dotsHtml = skillCategories
    .map(
      cat => `
      <button
        type="button"
        data-dot-id="${cat.id}"
        aria-label="${t.skills.selectPrefix} ${cat.name}"
        class="skill-stage-dot h-2 rounded-full transition-all duration-300 cursor-pointer ${
          cat.id === initialCategory.id ? `w-6 ${cat.theme.dot}` : 'w-2 bg-slate-200 hover:bg-slate-300'
        }"
      ></button>
    `
    )
    .join('');

  return `
    <section class="py-24 bg-brand-surface" id="skills">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <!-- Section Header -->
        <div class="text-center max-w-2xl mx-auto mb-14">
          <h2 class="text-3xl sm:text-4xl font-display font-bold text-brand-navy mb-4">
            ${t.skills.heading}
          </h2>
          <div class="w-16 h-1 bg-brand-accent mx-auto rounded-full"></div>
        </div>

        <!-- Interactive Split Container -->
        <div
          id="skills-explorer"
          class="bg-white rounded-3xl shadow-xl shadow-slate-200/70 border border-slate-200/80 overflow-hidden grid lg:grid-cols-12 lg:min-h-[755px] xl:min-h-[715px]"
        >
          <!-- Left Column: Knowledge Areas -->
          <div class="lg:col-span-5 bg-brand-navy text-white p-6 sm:p-8 flex flex-col justify-center relative overflow-hidden">
            <!-- Dynamic ambient glow -->
            <div
              id="skills-sidebar-glow"
              class="pointer-events-none absolute -top-20 -left-20 w-72 h-72 rounded-full blur-[95px] opacity-25 transition-colors duration-500"
              style="background-color: ${initialCategory.accentHex};"
            ></div>

            <div class="relative z-10">
              <div class="pb-5 mb-4 border-b border-white/10">
                <p class="text-[11px] font-bold uppercase tracking-widest text-slate-400">
                  ${t.skills.knowledgeAreas}
                </p>
              </div>

              <!-- Vertical Category List with Sliding Active Indicator -->
              <div
                id="skills-tablist"
                role="tablist"
                aria-label="${t.skills.knowledgeAreas}"
                aria-orientation="vertical"
                class="relative flex flex-col gap-2"
              >
                <!-- Sliding highlight pill -->
                <div
                  id="skills-active-indicator"
                  aria-hidden="true"
                  class="skills-active-indicator pointer-events-none absolute top-0 left-0 right-0 rounded-2xl bg-white/[0.09] border border-white/15 shadow-lg shadow-black/20 overflow-hidden"
                >
                  <span
                    id="skills-active-bar"
                    class="absolute left-0 top-2.5 bottom-2.5 w-1 rounded-r-full transition-colors duration-300"
                    style="background-color: ${initialCategory.accentHex};"
                  ></span>
                </div>

                ${areaItemsHtml}
              </div>
            </div>
          </div>

          <!-- Right Column: Dynamic Technologies Showcase -->
          <div
            id="skills-stage-panel"
            role="tabpanel"
            aria-labelledby="skill-tab-${initialCategory.id}"
            class="lg:col-span-7 relative bg-white p-5 sm:p-8 xl:p-9 flex flex-col justify-between overflow-hidden"
            style="--spot-color: ${initialCategory.accentGlow};"
          >
            <!-- Top accent line -->
            <div
              id="skills-stage-topbar"
              class="absolute top-0 left-0 right-0 h-1 transition-colors duration-500"
              style="background-color: ${initialCategory.accentHex};"
            ></div>

            <!-- Dynamic spotlight background -->
            <div
              id="skills-stage-spotlight"
              aria-hidden="true"
              class="skills-stage-spotlight pointer-events-none absolute inset-0 opacity-90"
            ></div>

            <!-- Dynamic Content -->
            <div id="skills-stage-content" class="relative z-10">
              ${renderStageContent(initialCategory)}
            </div>

            <!-- Stage Footer Dots -->
            <div class="relative z-10 mt-6 pt-4 border-t border-slate-100 flex items-center justify-end">
              <div class="flex items-center gap-2" aria-label="${t.skills.domainSelector}">
                ${dotsHtml}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  `;
}

export function initSkills(lang = 'es') {
  const explorer = document.getElementById('skills-explorer');
  if (!explorer) return () => {};

  const skillCategories = getSkillCategories(lang);
  const buttons = Array.from(explorer.querySelectorAll('.skill-area-btn'));
  const dots = Array.from(explorer.querySelectorAll('.skill-stage-dot'));
  const indicator = document.getElementById('skills-active-indicator');
  const activeBar = document.getElementById('skills-active-bar');
  const sidebarGlow = document.getElementById('skills-sidebar-glow');
  const stagePanel = document.getElementById('skills-stage-panel');
  const stageTopbar = document.getElementById('skills-stage-topbar');
  const stageContent = document.getElementById('skills-stage-content');

  let activeId =
    (persistedSkillId && skillCategories.some(c => c.id === persistedSkillId))
      ? persistedSkillId
      : skillCategories[0].id;
  persistedSkillId = activeId;

  const positionIndicator = (targetBtn, animate = true) => {
    if (!indicator || !targetBtn) return;
    if (!animate) {
      indicator.style.transition = 'none';
    }
    indicator.style.transform = `translateY(${targetBtn.offsetTop}px)`;
    indicator.style.height = `${targetBtn.offsetHeight}px`;
    if (!animate) {
      void indicator.offsetHeight;
      indicator.style.transition = '';
    }
  };

  const selectCategory = (id) => {
    if (id === activeId) return;
    const category = skillCategories.find(c => c.id === id);
    if (!category) return;

    activeId = id;
    persistedSkillId = id;

    buttons.forEach(btn => {
      const btnId = btn.dataset.skillId;
      const btnCat = skillCategories.find(c => c.id === btnId);
      const isSelected = btnId === id;

      btn.setAttribute('aria-selected', String(isSelected));
      btn.classList.toggle('text-white', isSelected);
      btn.classList.toggle('text-slate-400', !isSelected);
      btn.classList.toggle('hover:text-slate-200', !isSelected);

      const iconEl = btn.querySelector('.skill-area-icon');
      const subEl = btn.querySelector('.skill-area-sub');

      if (iconEl && btnCat) {
        iconEl.className = `skill-area-icon w-9 h-9 shrink-0 rounded-xl flex items-center justify-center transition-all duration-300 ${
          isSelected
            ? `${btnCat.theme.darkIconBg} ${btnCat.theme.darkIconText} scale-105`
            : 'bg-white/5 text-slate-400'
        }`;
      }

      if (subEl) {
        subEl.classList.toggle('text-slate-300', isSelected);
        subEl.classList.toggle('text-slate-500', !isSelected);
      }

      if (isSelected) {
        positionIndicator(btn, true);
      }
    });

    if (activeBar) activeBar.style.backgroundColor = category.accentHex;
    if (sidebarGlow) sidebarGlow.style.backgroundColor = category.accentHex;
    if (stageTopbar) stageTopbar.style.backgroundColor = category.accentHex;
    if (stagePanel) {
      stagePanel.style.setProperty('--spot-color', category.accentGlow);
      stagePanel.setAttribute('aria-labelledby', `skill-tab-${category.id}`);
    }

    if (stageContent) {
      stageContent.innerHTML = renderStageContent(category);
    }

    dots.forEach(dot => {
      const dotId = dot.dataset.dotId;
      const isSelected = dotId === id;
      dot.className = `skill-stage-dot h-2 rounded-full transition-all duration-300 cursor-pointer ${
        isSelected ? `w-6 ${category.theme.dot}` : 'w-2 bg-slate-200 hover:bg-slate-300'
      }`;
    });
  };

  buttons.forEach(btn => {
    const id = btn.dataset.skillId;
    btn.addEventListener('mouseenter', () => selectCategory(id));
    btn.addEventListener('click', () => selectCategory(id));
    btn.addEventListener('focus', () => selectCategory(id));
  });

  dots.forEach(dot => {
    const id = dot.dataset.dotId;
    dot.addEventListener('mouseenter', () => selectCategory(id));
    dot.addEventListener('click', () => selectCategory(id));
  });

  if (stagePanel) {
    stagePanel.addEventListener('mousemove', (e) => {
      const rect = stagePanel.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      stagePanel.style.setProperty('--spot-x', `${x}px`);
      stagePanel.style.setProperty('--spot-y', `${y}px`);
    });
  }

  const syncActiveIndicator = (animate = false) => {
    const activeBtn = buttons.find(b => b.dataset.skillId === activeId) || buttons[0];
    positionIndicator(activeBtn, animate);
  };

  const handleResize = () => syncActiveIndicator(false);

  requestAnimationFrame(() => syncActiveIndicator(false));
  window.addEventListener('resize', handleResize);

  return () => {
    window.removeEventListener('resize', handleResize);
  };
}
