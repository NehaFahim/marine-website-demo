/**
 * Sharjah Marine Science Research Centre — Interactive Kiosk Logic
 * Pure vanilla JavaScript for index.html and biodiversity.html
 */

(function () {
  'use strict';

  const data = window.SMSRC_DATA;
  if (!data) return;

  const LOCALE_KEY = 'smsrc_locale';
  const EXPLORED_KEY = 'smsrc_explored_species';

  let currentLocale = 'en';
  try {
    const storedLocale = window.localStorage.getItem(LOCALE_KEY);
    if (storedLocale === 'ar' || storedLocale === 'en') {
      currentLocale = storedLocale;
    }
  } catch {
    // Ignore storage errors
  }

  let exploredSet = new Set();
  try {
    const saved = window.sessionStorage.getItem(EXPLORED_KEY);
    if (saved) {
      JSON.parse(saved).forEach((id) => exploredSet.add(id));
    }
  } catch {
    // Ignore storage errors
  }

  let activeSpeciesIdx = 0;

  function saveLocale(locale) {
    currentLocale = locale;
    try {
      window.localStorage.setItem(LOCALE_KEY, locale);
    } catch {
      // Ignore storage errors
    }
  }

  function saveExplored() {
    try {
      window.sessionStorage.setItem(
        EXPLORED_KEY,
        JSON.stringify(Array.from(exploredSet))
      );
    } catch {
      // Ignore storage errors
    }
  }

  function applyTranslations() {
    const dict = data.translations[currentLocale];
    const isRtl = currentLocale === 'ar';
    document.documentElement.lang = currentLocale;
    document.documentElement.dir = isRtl ? 'rtl' : 'ltr';

    if (document.body.dataset.page === 'home') {
      document.title = dict.pageTitleHome;
    } else if (document.body.dataset.page === 'biodiversity') {
      document.title = dict.pageTitleBio;
    }

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (key && dict[key]) {
        el.textContent = dict[key];
      }
    });

    document.querySelectorAll('[data-lang-switch]').forEach((btn) => {
      const target = btn.getAttribute('data-lang-switch');
      const active = target === currentLocale;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    });

    updateProgressDisplay();
  }

  function updateProgressDisplay() {
    const dict = data.translations[currentLocale];
    const progressEl = document.getElementById('progress-text');
    if (progressEl) {
      progressEl.textContent =
        exploredSet.size +
        ' / ' +
        data.species.length +
        ' ' +
        dict.exploredSuffix;
    }
  }

  function initLanguageSwitchers() {
    document.querySelectorAll('[data-lang-switch]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const next = btn.getAttribute('data-lang-switch');
        if (next === 'en' || next === 'ar') {
          saveLocale(next);
          applyTranslations();
          if (document.body.dataset.page === 'biodiversity') {
            renderBiodiversityStage();
            const modal = document.getElementById('species-modal');
            if (modal && modal.open) {
              populateSpeciesModal(activeSpeciesIdx);
            }
          }
        }
      });
    });
  }

  function initHomePortals() {
    const bioPortal = document.getElementById('portal-biodiversity');
    const veil = document.getElementById('transition-veil');
    if (bioPortal && veil) {
      bioPortal.addEventListener('click', (e) => {
        const reduced =
          window.matchMedia &&
          window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (reduced) return;
        e.preventDefault();
        const target = bioPortal.getAttribute('href') || 'biodiversity.html';
        veil.classList.add('is-active');
        setTimeout(() => {
          window.location.href = target;
        }, 360);
      });
    }

    const infoModal = document.getElementById('secondary-modal');
    const infoTitle = document.getElementById('secondary-modal-title');
    const infoBody = document.getElementById('secondary-modal-body');
    const infoClose = document.getElementById('secondary-modal-close');

    if (infoClose && infoModal) {
      infoClose.addEventListener('click', () => infoModal.close());
      infoModal.addEventListener('click', (e) => {
        if (e.target === infoModal) infoModal.close();
      });
    }

    document.querySelectorAll('[data-external-key]').forEach((el) => {
      const key = el.getAttribute('data-external-key');
      const linkObj = data.config.externalLinks[key];

      el.addEventListener('click', (e) => {
        if (data.config.openExternalUrls && linkObj) {
          window.open(
            linkObj[currentLocale],
            '_blank',
            'noopener,noreferrer'
          );
          return;
        }
        e.preventDefault();
        if (!infoModal || !infoTitle || !infoBody) return;
        openSecondaryModal(key, infoModal, infoTitle, infoBody);
      });
    });
  }

  function openSecondaryModal(key, modal, titleEl, bodyEl) {
    const dict = data.translations[currentLocale];
    const urlPlaceholder = data.config.externalLinks[key]
      ? data.config.externalLinks[key][currentLocale]
      : '';

    bodyEl.innerHTML = '';

    if (key === 'labStories') {
      titleEl.textContent = dict.portal02Title;
      data.labStories.forEach((story) => {
        const card = document.createElement('div');
        card.className = 'fact-card';
        card.style.marginBottom = '0.75rem';
        card.innerHTML =
          '<div class="fact-card__label">' +
          story.code +
          ' · ' +
          story.title[currentLocale] +
          '</div>' +
          '<p class="fact-card__value">' +
          story.summary[currentLocale] +
          '</p>' +
          '<div style="margin-top:0.5rem;font-size:13px;color:var(--secondary);font-weight:600">' +
          story.metric[currentLocale] +
          '</div>';
        bodyEl.appendChild(card);
      });
    } else if (key === 'coralStory') {
      titleEl.textContent = dict.portal03Title;
      data.coralChapters.forEach((chap) => {
        const card = document.createElement('div');
        card.className = 'fact-card';
        card.style.marginBottom = '0.75rem';
        card.innerHTML =
          '<div class="fact-card__label" style="color:var(--tertiary)">' +
          chap.stage +
          ' · ' +
          chap.title[currentLocale] +
          '</div>' +
          '<p class="fact-card__value">' +
          chap.description[currentLocale] +
          '</p>';
        bodyEl.appendChild(card);
      });
    } else if (key === 'aboutCentre') {
      titleEl.textContent = dict.centreTitle;
      const p = document.createElement('p');
      p.className = 'fact-card__value';
      p.textContent = dict.aboutBody;
      bodyEl.appendChild(p);
    } else if (key === 'survey') {
      titleEl.textContent = dict.surveyTitle;
      renderSurveyForm(bodyEl, dict);
    }

    if (urlPlaceholder) {
      const note = document.createElement('p');
      note.style.marginTop = '1rem';
      note.style.fontSize = '12px';
      note.style.color = 'var(--on-surface-variant)';
      note.className = 'font-mono';
      note.textContent = 'URL Placeholder: ' + urlPlaceholder;
      bodyEl.appendChild(note);
    }

    if (!modal.open) modal.showModal();
  }

  function renderSurveyForm(container, dict) {
    const form = document.createElement('form');
    form.style.display = 'flex';
    form.style.flexDirection = 'column';
    form.style.gap = '1rem';

    const label1 = document.createElement('label');
    label1.textContent = dict.surveyRatingLabel;
    label1.style.fontWeight = '600';

    const selectRating = document.createElement('select');
    selectRating.style.padding = '0.75rem';
    selectRating.style.borderRadius = '14px';
    selectRating.style.background = 'var(--surface-container)';
    selectRating.style.color = 'var(--on-surface)';
    selectRating.style.border = '1px solid var(--outline-variant)';
    [5, 4, 3, 2, 1].forEach((n) => {
      const opt = document.createElement('option');
      opt.value = String(n);
      opt.textContent = n + ' / 5';
      selectRating.appendChild(opt);
    });

    const label2 = document.createElement('label');
    label2.textContent = dict.surveySpeciesLabel;
    label2.style.fontWeight = '600';

    const selectSpecies = document.createElement('select');
    selectSpecies.style.padding = '0.75rem';
    selectSpecies.style.borderRadius = '14px';
    selectSpecies.style.background = 'var(--surface-container)';
    selectSpecies.style.color = 'var(--on-surface)';
    selectSpecies.style.border = '1px solid var(--outline-variant)';
    data.species.forEach((sp) => {
      const opt = document.createElement('option');
      opt.value = sp.id;
      opt.textContent = sp.name[currentLocale];
      selectSpecies.appendChild(opt);
    });

    const submitBtn = document.createElement('button');
    submitBtn.type = 'submit';
    submitBtn.className = 'btn-pill';
    submitBtn.style.background = 'var(--secondary)';
    submitBtn.style.color = 'var(--on-secondary)';
    submitBtn.textContent = dict.surveySubmit;

    form.appendChild(label1);
    form.appendChild(selectRating);
    form.appendChild(label2);
    form.appendChild(selectSpecies);
    form.appendChild(submitBtn);

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      container.innerHTML =
        '<div class="fact-card"><div class="fact-card__label" style="color:var(--secondary)">' +
        dict.surveySuccessTitle +
        '</div><p class="fact-card__value">' +
        dict.surveySuccessBody +
        '</p></div>';
    });

    container.appendChild(form);
  }

  function renderBiodiversityStage() {
    const stage = document.getElementById('species-stage');
    const mobileContainer = document.getElementById('mobile-species-zones');
    const isRtl = currentLocale === 'ar';

    if (stage) {
      stage.innerHTML = '';
      data.species.forEach((sp, idx) => {
        const isExplored = exploredSet.has(sp.id);
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className =
          'species-hotspot' + (isExplored ? ' is-explored' : '');
        btn.style.top = sp.top;
        btn.style.left = isRtl ? sp.leftAr : sp.leftEn;
        btn.style.animationDelay = sp.delay;
        btn.setAttribute('aria-label', sp.name[currentLocale]);

        btn.innerHTML =
          '<div class="species-avatar-wrap">' +
          '<span class="species-beacon"></span>' +
          '<div class="species-ring">' +
          '<img src="' +
          sp.image +
          '" alt="' +
          sp.name[currentLocale] +
          '">' +
          '</div>' +
          (isExplored
            ? '<span class="species-check" aria-hidden="true">✓</span>'
            : '') +
          '</div>' +
          '<span class="species-label-pill">' +
          sp.name[currentLocale] +
          '</span>';

        btn.addEventListener('click', () => openSpeciesModal(idx));
        stage.appendChild(btn);
      });
    }

    if (mobileContainer) {
      const dict = data.translations[currentLocale];
      mobileContainer.innerHTML = '';
      const zones = [
        { id: 'upper', label: dict.depthUpper },
        { id: 'mid', label: dict.depthMid },
        { id: 'seabed', label: dict.depthSeabed },
      ];

      zones.forEach((z) => {
        const section = document.createElement('section');
        section.style.display = 'flex';
        section.style.flexDirection = 'column';
        section.style.gap = '0.9rem';

        const tag = document.createElement('span');
        tag.className = 'depth-tag';
        tag.style.alignSelf = 'flex-start';
        tag.textContent = z.label;
        section.appendChild(tag);

        const grid = document.createElement('div');
        grid.className = 'mobile-zone-grid';

        const list = data.species
          .filter((s) => s.depthZone === z.id)
          .sort(
            (a, b) =>
              Number(Boolean(a.mobileFeatured)) -
              Number(Boolean(b.mobileFeatured))
          );

        list.forEach((sp) => {
          const idx = data.species.findIndex((item) => item.id === sp.id);
          const isExplored = exploredSet.has(sp.id);
          const card = document.createElement('button');
          card.type = 'button';
          card.className =
            'mobile-species-card' +
            (sp.mobileFeatured ? ' mobile-species-card--wide' : '') +
            (isExplored ? ' is-explored' : '');

          const labelName = (sp.mobileName || sp.name)[currentLocale];
          card.innerHTML =
            '<img class="mobile-species-thumb" src="' +
            sp.image +
            '" alt="' +
            sp.name[currentLocale] +
            '">' +
            '<div style="display:flex;flex-direction:column;gap:2px">' +
            '<span style="font-weight:700;font-size:14px">' +
            (sp.mobileFeatured ? sp.name[currentLocale] : labelName) +
            '</span>' +
            (sp.mobileFeatured
              ? '<span class="scientific-name" dir="ltr" style="font-size:12px;color:var(--secondary);font-style:italic">' +
                sp.scientific +
                '</span>'
              : '') +
            '</div>';

          card.addEventListener('click', () => openSpeciesModal(idx));
          grid.appendChild(card);
        });

        section.appendChild(grid);
        mobileContainer.appendChild(section);
      });
    }

    updateProgressDisplay();
  }

  function populateSpeciesModal(idx) {
    const dict = data.translations[currentLocale];
    const sp = data.species[idx];
    const isRtl = currentLocale === 'ar';

    document.getElementById('modal-species-img').src = sp.image;
    document.getElementById('modal-species-img').alt = sp.name[currentLocale];
    document.getElementById('modal-species-name').textContent =
      sp.name[currentLocale];
    document.getElementById('modal-species-sci').textContent = sp.scientific;
    document.getElementById('modal-conservation-pill').textContent =
      dict.conservationPrefix + ' ' + sp.status[currentLocale];
    document.getElementById('modal-counter-pill').textContent =
      dict.speciesWord +
      ' ' +
      String(idx + 1).padStart(2, '0') +
      ' ' +
      dict.ofWord +
      ' ' +
      String(data.species.length).padStart(2, '0');
    document.getElementById('modal-species-desc').textContent =
      sp.description[currentLocale];
    document.getElementById('modal-habitat').textContent =
      sp.habitat[currentLocale];
    document.getElementById('modal-diet').textContent = sp.diet[currentLocale];
    document.getElementById('modal-conservation').textContent =
      sp.conservation[currentLocale];
    document.getElementById('modal-fact').textContent = sp.fact[currentLocale];

    const prevArrow = document.getElementById('modal-prev-arrow');
    const nextArrow = document.getElementById('modal-next-arrow');
    if (prevArrow) prevArrow.textContent = isRtl ? '→' : '←';
    if (nextArrow) nextArrow.textContent = isRtl ? '←' : '→';
  }

  function openSpeciesModal(idx) {
    activeSpeciesIdx = (idx + data.species.length) % data.species.length;
    const sp = data.species[activeSpeciesIdx];
    exploredSet.add(sp.id);
    saveExplored();
    renderBiodiversityStage();
    populateSpeciesModal(activeSpeciesIdx);

    const modal = document.getElementById('species-modal');
    if (modal && !modal.open) {
      modal.showModal();
    }
  }

  function initBiodiversityControls() {
    const modal = document.getElementById('species-modal');
    const closeBtn = document.getElementById('modal-close-btn');
    const prevBtn = document.getElementById('modal-prev-btn');
    const nextBtn = document.getElementById('modal-next-btn');
    const resetBtn = document.getElementById('reset-btn');

    if (closeBtn && modal) {
      closeBtn.addEventListener('click', () => modal.close());
      modal.addEventListener('click', (e) => {
        if (e.target === modal) modal.close();
      });
    }

    if (prevBtn) {
      prevBtn.addEventListener('click', () =>
        openSpeciesModal(activeSpeciesIdx - 1)
      );
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', () =>
        openSpeciesModal(activeSpeciesIdx + 1)
      );
    }

    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        exploredSet.clear();
        saveExplored();
        renderBiodiversityStage();
      });
    }

    window.addEventListener('keydown', (e) => {
      if (!modal || !modal.open) return;
      const isRtl = currentLocale === 'ar';
      if (e.key === 'ArrowRight') {
        openSpeciesModal(activeSpeciesIdx + (isRtl ? -1 : 1));
      } else if (e.key === 'ArrowLeft') {
        openSpeciesModal(activeSpeciesIdx + (isRtl ? 1 : -1));
      }
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    applyTranslations();
    initLanguageSwitchers();

    if (document.body.dataset.page === 'home') {
      initHomePortals();
    } else if (document.body.dataset.page === 'biodiversity') {
      initBiodiversityControls();
      renderBiodiversityStage();
    }
  });
})();
