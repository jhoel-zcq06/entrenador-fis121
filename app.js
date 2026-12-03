(function () {
  'use strict';

  const STORAGE_KEYS = {
    progress: 'fis121_progress_v1',
    theme: 'fis121_theme',
    activeConcept: 'fis121_active_concept_v1',
    collapsedUnits: 'fis121_collapsed_units_v1',
  };

  const KATEX_OPTIONS = {
    delimiters: [
      { left: '$$', right: '$$', display: true },
      { left: '$', right: '$', display: false },
    ],
    throwOnError: false,
    strict: false,
  };

  const state = {
    examFilter: 'ALL', // ALL | C1 | C2 | C3 | S4
    diffFilter: 'Todas', // Todas | Fácil | Medio | Difícil
    searchQuery: '',
    activeConceptId: null,
    theoryCollapsed: false,
    solved: loadJSON(STORAGE_KEYS.progress, {}),
    collapsedUnits: loadJSON(STORAGE_KEYS.collapsedUnits, {}),
    openHints: {},
    openSolutions: {},
  };

  function loadJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (_) {
      return fallback;
    }
  }

  function saveJSON(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (_) {
      // Ignore storage quota errors
    }
  }

  function getUnits() {
    return (window.FIS121_DATA && window.FIS121_DATA.units) || [];
  }

  function getFilteredUnits() {
    const q = state.searchQuery.trim().toLowerCase();
    return getUnits()
      .filter((u) => state.examFilter === 'ALL' || u.examTag === state.examFilter)
      .map((u) => {
        if (!q) return u;
        const matchedConcepts = u.concepts.filter((c) => {
          const haystack = `${c.title} ${c.classes} ${c.summary} ${u.title}`.toLowerCase();
          return haystack.includes(q);
        });
        return { ...u, concepts: matchedConcepts };
      })
      .filter((u) => u.concepts.length > 0);
  }

  function getFlatVisibleConcepts() {
    const list = [];
    getFilteredUnits().forEach((u) => {
      u.concepts.forEach((c) => list.push({ unit: u, concept: c }));
    });
    return list;
  }

  function findConceptById(conceptId) {
    for (const unit of getUnits()) {
      for (const concept of unit.concepts) {
        if (concept.id === conceptId) return { unit, concept };
      }
    }
    return null;
  }

  function ensureValidActiveConcept() {
    const visible = getFlatVisibleConcepts();
    if (visible.length === 0) return null;
    const stillVisible = visible.find((item) => item.concept.id === state.activeConceptId);
    if (stillVisible) return stillVisible;
    state.activeConceptId = visible[0].concept.id;
    saveJSON(STORAGE_KEYS.activeConcept, state.activeConceptId);
    return visible[0];
  }

  function countSolvedInConcept(concept) {
    let solved = 0;
    concept.exercises.forEach((ex) => {
      if (state.solved[ex.id]) solved++;
    });
    return { solved, total: concept.exercises.length };
  }

  function countSolvedInUnit(unit) {
    let solved = 0;
    let total = 0;
    unit.concepts.forEach((c) => {
      const counts = countSolvedInConcept(c);
      solved += counts.solved;
      total += counts.total;
    });
    return { solved, total };
  }

  function countSolvedGlobal() {
    let solved = 0;
    let total = 0;
    getUnits().forEach((u) => {
      const counts = countSolvedInUnit(u);
      solved += counts.solved;
      total += counts.total;
    });
    return { solved, total };
  }

  function escapeHtmlInMath(mathStr) {
    return String(mathStr)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
  }

  /**
   * Formats lightweight markdown (**bold**, *italic*) safely around KaTeX math segments
   * ($...$ and $$...$$) using placeholders so bold/italic spans can wrap inline math
   * without touching LaTeX subscripts, superscripts, or operators inside the math itself.
   * Also escapes <, >, & inside math segments so expressions like $0<r<R$ are never
   * misparsed by the browser's HTML parser as tags.
   */
  function formatRichText(text) {
    if (!text) return '';
    const mathStore = [];
    const mathRegex = /(\$\$[\s\S]*?\$\$|\$(?:\\.|[^$\\])+\$)/g;

    const withPlaceholders = text.replace(mathRegex, (match) => {
      const idx = mathStore.length;
      mathStore.push(escapeHtmlInMath(match));
      return `@@MATH_${idx}@@`;
    });

    const formatted = withPlaceholders
      .replace(/\*\*([\s\S]+?)\*\*/g, '<strong class="font-semibold text-slate-900 dark:text-white">$1</strong>')
      .replace(/(^|[\s(>])\*([^*\n]+?)\*(?=[\s.,;:!?)<]|$)/g, '$1<em>$2</em>')
      .replace(/\n/g, '<br>');

    return formatted.replace(/@@MATH_(\d+)@@/g, (_, idx) => mathStore[Number(idx)]);
  }

  function getDiagram(kind, id) {
    const store = window.FIS121_DIAGRAMS;
    if (!store || !store[kind]) return null;
    return store[kind][id] || null;
  }

  function renderDiagramBox(diagram, label) {
    if (!diagram) return '';
    const svg = typeof diagram === 'string' ? diagram : diagram.svg;
    const caption = typeof diagram === 'object' && diagram.caption ? diagram.caption : '';
    if (!svg) return '';
    return `
      <figure class="p-3.5 sm:p-4 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200/80 dark:border-slate-800 space-y-2">
        ${label ? `<div class="text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center gap-1.5"><span class="w-1.5 h-1.5 rounded-full bg-sky-500"></span>${label}</div>` : ''}
        <div class="overflow-x-auto">${svg}</div>
        ${caption ? `<figcaption class="text-[11px] text-center text-slate-500 dark:text-slate-400 leading-snug">${formatRichText(caption)}</figcaption>` : ''}
      </figure>
    `;
  }

  function renderMath(el) {
    if (!el) return;
    if (typeof window.renderMathInElement === 'function') {
      try {
        window.renderMathInElement(el, KATEX_OPTIONS);
      } catch (err) {
        console.warn('KaTeX render warning:', err);
      }
    } else {
      // Retry shortly if deferred KaTeX scripts are still loading
      setTimeout(() => renderMath(el), 120);
    }
  }

  function getAccentClasses(accent) {
    const map = {
      sky: {
        badge: 'bg-sky-100 text-sky-800 dark:bg-sky-950/70 dark:text-sky-300 border-sky-200 dark:border-sky-800/70',
        bar: 'bg-sky-500',
        dot: 'bg-sky-500',
        active: 'bg-sky-50 dark:bg-sky-950/60 text-usm-700 dark:text-sky-300 border-sky-300 dark:border-sky-700/80',
      },
      indigo: {
        badge: 'bg-indigo-100 text-indigo-800 dark:bg-indigo-950/70 dark:text-indigo-300 border-indigo-200 dark:border-indigo-800/70',
        bar: 'bg-indigo-500',
        dot: 'bg-indigo-500',
        active: 'bg-indigo-50 dark:bg-indigo-950/60 text-indigo-800 dark:text-indigo-300 border-indigo-300 dark:border-indigo-700/80',
      },
      emerald: {
        badge: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/70 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800/70',
        bar: 'bg-emerald-500',
        dot: 'bg-emerald-500',
        active: 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 border-emerald-300 dark:border-emerald-700/80',
      },
      amber: {
        badge: 'bg-amber-100 text-amber-800 dark:bg-amber-950/70 dark:text-amber-300 border-amber-200 dark:border-amber-800/70',
        bar: 'bg-amber-500',
        dot: 'bg-amber-500',
        active: 'bg-amber-50 dark:bg-amber-950/60 text-amber-900 dark:text-amber-300 border-amber-300 dark:border-amber-700/80',
      },
    };
    return map[accent] || map.sky;
  }

  function getDifficultyBadge(diff) {
    if (diff === 'Fácil') {
      return 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/70 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800/60';
    }
    if (diff === 'Medio') {
      return 'bg-amber-100 text-amber-800 dark:bg-amber-950/70 dark:text-amber-300 border-amber-200 dark:border-amber-800/60';
    }
    return 'bg-rose-100 text-rose-800 dark:bg-rose-950/70 dark:text-rose-300 border-rose-200 dark:border-rose-800/60';
  }

  function renderProgressHeader() {
    const { solved, total } = countSolvedGlobal();
    const pct = total > 0 ? Math.round((solved / total) * 100) : 0;

    const textEl = document.getElementById('global-progress-text');
    const barEl = document.getElementById('global-progress-bar');
    if (textEl) textEl.textContent = `${solved} / ${total} (${pct}%)`;
    if (barEl) barEl.style.width = `${pct}%`;

    const miniEl = document.getElementById('exam-mini-stats');
    if (!miniEl) return;

    miniEl.innerHTML = getUnits()
      .map((u) => {
        const c = countSolvedInUnit(u);
        const done = c.solved === c.total && c.total > 0;
        const activeFilter = state.examFilter === u.examTag;
        return `
          <button data-quick-exam="${u.examTag}" class="text-left px-2 py-1 rounded-lg border text-[10px] transition ${
            activeFilter
              ? 'border-sky-500 bg-sky-50 dark:bg-sky-950/60 text-usm-700 dark:text-sky-300'
              : done
              ? 'border-emerald-300 dark:border-emerald-800 bg-emerald-50/70 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-300'
              : 'border-slate-200 dark:border-slate-700/80 bg-white dark:bg-slate-800/60 text-slate-600 dark:text-slate-300 hover:border-slate-300 dark:hover:border-slate-600'
          }" title="Filtrar por ${u.examLabel}">
            <div class="font-bold leading-tight">${u.examTag}</div>
            <div class="font-mono text-[10px] opacity-85">${c.solved}/${c.total}</div>
          </button>
        `;
      })
      .join('');

    miniEl.querySelectorAll('[data-quick-exam]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const tag = btn.getAttribute('data-quick-exam');
        state.examFilter = state.examFilter === tag ? 'ALL' : tag;
        renderAll();
      });
    });
  }

  function renderFilterButtons() {
    document.querySelectorAll('.exam-filter-btn').forEach((btn) => {
      const val = btn.getAttribute('data-exam-filter');
      const isActive = val === state.examFilter;
      btn.className = `exam-filter-btn px-2.5 py-1 text-xs font-semibold rounded-lg transition whitespace-nowrap ${
        isActive
          ? 'bg-white dark:bg-slate-900 text-usm-600 dark:text-sky-400 shadow-sm ring-1 ring-slate-200/80 dark:ring-slate-700'
          : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
      }`;
    });

    document.querySelectorAll('.diff-filter-btn').forEach((btn) => {
      const val = btn.getAttribute('data-diff-filter');
      const isActive = val === state.diffFilter;
      btn.className = `diff-filter-btn px-2.5 py-1 text-xs font-medium rounded-lg transition ${
        isActive
          ? 'bg-white dark:bg-slate-900 text-usm-600 dark:text-sky-400 shadow-sm ring-1 ring-slate-200/80 dark:ring-slate-700 font-semibold'
          : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
      }`;
    });
  }

  function renderSidebarNav() {
    const navEl = document.getElementById('sidebar-nav');
    if (!navEl) return;

    const units = getFilteredUnits();
    if (units.length === 0) {
      navEl.innerHTML = `
        <div class="p-4 text-center text-xs text-slate-500 dark:text-slate-400">
          No se encontraron temas con ese filtro o búsqueda.
        </div>`;
      return;
    }

    navEl.innerHTML = units
      .map((unit) => {
        const uCounts = countSolvedInUnit(unit);
        const uPct = uCounts.total > 0 ? Math.round((uCounts.solved / uCounts.total) * 100) : 0;
        const isCollapsed = !!state.collapsedUnits[unit.id] && !state.searchQuery.trim();
        const accent = getAccentClasses(unit.accent);

        const conceptItems = unit.concepts
          .map((c) => {
            const cCounts = countSolvedInConcept(c);
            const isActive = c.id === state.activeConceptId;
            const isDone = cCounts.solved === cCounts.total && cCounts.total > 0;
            return `
              <button data-concept-id="${c.id}" class="w-full text-left px-2.5 py-2 rounded-xl border transition flex items-start justify-between gap-2 ${
                isActive
                  ? accent.active + ' shadow-sm'
                  : 'border-transparent hover:bg-slate-100/90 dark:hover:bg-slate-800/70 text-slate-700 dark:text-slate-300'
              }">
                <div class="min-w-0 flex-1">
                  <div class="text-xs font-semibold leading-snug line-clamp-2">${c.title}</div>
                  <div class="text-[10px] text-slate-500 dark:text-slate-400 mt-0.5 truncate">${c.classes}</div>
                </div>
                <span class="shrink-0 mt-0.5 inline-flex items-center gap-1 px-1.5 py-0.5 rounded-md text-[10px] font-mono font-semibold ${
                  isDone
                    ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/80 dark:text-emerald-300'
                    : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400'
                }">
                  ${isDone ? '✓' : ''} ${cCounts.solved}/${cCounts.total}
                </span>
              </button>
            `;
          })
          .join('');

        return `
          <div class="rounded-xl border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-900/50 overflow-hidden">
            <button data-toggle-unit="${unit.id}" class="w-full px-3 py-2.5 flex items-center justify-between gap-2 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition text-left">
              <div class="min-w-0 flex-1">
                <div class="flex items-center gap-1.5">
                  <span class="w-2 h-2 rounded-full ${accent.dot} shrink-0"></span>
                  <span class="text-[11px] font-bold uppercase tracking-wide text-slate-800 dark:text-slate-100 truncate">${unit.examLabel}</span>
                </div>
                <div class="text-[11px] text-slate-500 dark:text-slate-400 truncate mt-0.5">${unit.title.replace(/^Sección \d+:\s*/, '')}</div>
              </div>
              <div class="flex items-center gap-1.5 shrink-0">
                <span class="text-[10px] font-mono font-semibold text-slate-500 dark:text-slate-400">${uCounts.solved}/${uCounts.total}</span>
                <svg class="w-4 h-4 text-slate-400 transition-transform ${isCollapsed ? '-rotate-90' : ''}" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M19 9l-7 7-7-7"/></svg>
              </div>
            </button>
            <div class="h-1 bg-slate-100 dark:bg-slate-800">
              <div class="h-full ${accent.bar} transition-all duration-300" style="width:${uPct}%"></div>
            </div>
            <div class="${isCollapsed ? 'hidden' : 'p-1.5 space-y-1'}">
              ${conceptItems}
            </div>
          </div>
        `;
      })
      .join('');

    navEl.querySelectorAll('[data-toggle-unit]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const uid = btn.getAttribute('data-toggle-unit');
        state.collapsedUnits[uid] = !state.collapsedUnits[uid];
        saveJSON(STORAGE_KEYS.collapsedUnits, state.collapsedUnits);
        renderSidebarNav();
      });
    });

    navEl.querySelectorAll('[data-concept-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const cid = btn.getAttribute('data-concept-id');
        state.activeConceptId = cid;
        saveJSON(STORAGE_KEYS.activeConcept, cid);
        closeMobileSidebar();
        renderAll();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    });
  }

  function renderMainConcept() {
    const mainEl = document.getElementById('main-content');
    if (!mainEl) return;

    const active = ensureValidActiveConcept();
    if (!active) {
      mainEl.innerHTML = `
        <div class="p-10 text-center rounded-2xl border border-dashed border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900">
          <p class="text-sm text-slate-600 dark:text-slate-400">No hay conceptos visibles con la búsqueda actual.</p>
          <button id="clear-search-btn" class="mt-3 px-4 py-2 rounded-xl bg-usm-600 text-white text-xs font-semibold hover:bg-usm-700">Limpiar filtros</button>
        </div>`;
      const clearBtn = document.getElementById('clear-search-btn');
      if (clearBtn) {
        clearBtn.addEventListener('click', () => {
          state.searchQuery = '';
          state.examFilter = 'ALL';
          state.diffFilter = 'Todas';
          const searchInput = document.getElementById('sidebar-search');
          if (searchInput) searchInput.value = '';
          renderAll();
        });
      }
      return;
    }

    const { unit, concept } = active;
    const accent = getAccentClasses(unit.accent);
    const cCounts = countSolvedInConcept(concept);
    const visibleFlat = getFlatVisibleConcepts();
    const curIdx = visibleFlat.findIndex((item) => item.concept.id === concept.id);
    const prevItem = curIdx > 0 ? visibleFlat[curIdx - 1] : null;
    const nextItem = curIdx >= 0 && curIdx < visibleFlat.length - 1 ? visibleFlat[curIdx + 1] : null;

    const filteredExercises = concept.exercises.filter(
      (ex) => state.diffFilter === 'Todas' || ex.difficulty === state.diffFilter
    );

    const variablesRows = concept.theory.variables
      .map(
        (v) => `
          <tr class="border-t border-slate-200/80 dark:border-slate-700/70">
            <td class="py-2 pr-3 font-medium text-slate-900 dark:text-slate-100 whitespace-nowrap">${formatRichText(v.sym)}</td>
            <td class="py-2 px-3 text-slate-700 dark:text-slate-300">${formatRichText(v.desc)}</td>
            <td class="py-2 pl-3 font-mono text-xs text-usm-700 dark:text-sky-300 whitespace-nowrap">${formatRichText(v.unit)}</td>
          </tr>`
      )
      .join('');

    const theoryDiagram = concept.theory.svg || getDiagram('theory', concept.id);

    const recipeSteps = concept.theory.comoOcuparlo
      .map(
        (step, idx) => `
          <li class="flex items-start gap-3">
            <span class="shrink-0 w-6 h-6 rounded-full bg-usm-600/10 dark:bg-sky-500/20 text-usm-700 dark:text-sky-300 font-bold text-xs flex items-center justify-center mt-0.5">${idx + 1}</span>
            <span class="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">${formatRichText(step)}</span>
          </li>`
      )
      .join('');

    const exerciseCards = filteredExercises
      .map((ex, idx) => {
        const isSolved = !!state.solved[ex.id];
        const hintOpen = !!state.openHints[ex.id];
        const solOpen = !!state.openSolutions[ex.id];
        const diffCls = getDifficultyBadge(ex.difficulty);
        const exNumber = concept.exercises.findIndex((e) => e.id === ex.id) + 1;

        const stepsHtml = ex.steps
          .map(
            (s, sIdx) => `
              <div class="flex items-start gap-3">
                <span class="shrink-0 w-6 h-6 rounded-lg bg-slate-200 dark:bg-slate-700 text-slate-800 dark:text-slate-200 font-mono font-bold text-xs flex items-center justify-center mt-0.5">${sIdx + 1}</span>
                <div class="flex-1 min-w-0 text-sm text-slate-700 dark:text-slate-200 leading-relaxed">${formatRichText(s)}</div>
              </div>`
          )
          .join('');

        const stmtDiagram = ex.svg || getDiagram('exercises', ex.id);
        const solDiagram = ex.solSvg || getDiagram('solutions', ex.id);

        return `
          <article id="card-${ex.id}" class="rounded-2xl border transition-all ${
            isSolved
              ? 'border-emerald-300 dark:border-emerald-800/80 bg-emerald-50/30 dark:bg-emerald-950/15'
              : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900'
          } shadow-sm overflow-hidden fade-in">
            <!-- Exercise Header -->
            <div class="px-5 py-3.5 border-b border-slate-100 dark:border-slate-800/80 flex flex-wrap items-center justify-between gap-2 bg-slate-50/60 dark:bg-slate-800/30">
              <div class="flex items-center gap-2 flex-wrap">
                <span class="text-xs font-bold text-slate-800 dark:text-slate-100">Ejercicio ${exNumber}</span>
                <span class="px-2 py-0.5 text-[11px] font-semibold rounded-full border ${diffCls}">${ex.difficulty}</span>
                <span class="text-[11px] text-slate-500 dark:text-slate-400">· ${ex.source}</span>
              </div>
              <button data-toggle-solved="${ex.id}" class="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl text-xs font-semibold border transition ${
                isSolved
                  ? 'bg-emerald-600 text-white border-emerald-600 hover:bg-emerald-700'
                  : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700 hover:border-emerald-500 hover:text-emerald-700 dark:hover:text-emerald-300'
              }">
                <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="2.3" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7"/></svg>
                ${isSolved ? 'Resuelto' : 'Marcar como resuelto'}
              </button>
            </div>

            <!-- Statement + Optional SVG -->
            <div class="p-5 space-y-4">
              <div class="text-sm sm:text-[15px] text-slate-800 dark:text-slate-100 leading-relaxed">
                ${formatRichText(ex.statement)}
              </div>

              ${renderDiagramBox(stmtDiagram, 'Figura de referencia')}

              <!-- Action Controls -->
              <div class="flex flex-wrap items-center gap-2.5 pt-1">
                <button data-toggle-hint="${ex.id}" class="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold border transition ${
                  hintOpen
                    ? 'bg-amber-100 dark:bg-amber-950/70 text-amber-900 dark:text-amber-200 border-amber-300 dark:border-amber-700'
                    : 'bg-amber-50/70 dark:bg-amber-950/30 text-amber-800 dark:text-amber-300 border-amber-200/80 dark:border-amber-800/60 hover:bg-amber-100 dark:hover:bg-amber-950/60'
                }">
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M12 18v-5.25m0 0a6.01 6.01 0 001.5-.189m-1.5.189a6.01 6.01 0 01-1.5-.189m3.75 7.478a12.06 12.06 0 01-4.5 0m3.75 2.383a14.406 14.406 0 01-3 0M14.25 18v-.192c0-.983.658-1.823 1.508-2.316a7.5 7.5 0 10-7.517 0c.85.493 1.509 1.333 1.509 2.316V18"/></svg>
                  ${hintOpen ? 'Ocultar pista' : 'Ver pista'}
                </button>

                <button data-toggle-sol="${ex.id}" class="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold border transition ${
                  solOpen
                    ? 'bg-usm-600 text-white border-usm-600 hover:bg-usm-700'
                    : 'bg-sky-50/80 dark:bg-sky-950/40 text-usm-700 dark:text-sky-300 border-sky-200 dark:border-sky-800/70 hover:bg-sky-100 dark:hover:bg-sky-950/70'
                }">
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25"/></svg>
                  ${solOpen ? 'Ocultar solucionario' : 'Ver solucionario detallado'}
                </button>
              </div>

              <!-- Collapsible Hint -->
              <div id="hint-${ex.id}" class="${hintOpen ? '' : 'hidden'} p-4 rounded-xl bg-amber-50/90 dark:bg-amber-950/35 border border-amber-200 dark:border-amber-800/60 text-sm text-amber-950 dark:text-amber-100 leading-relaxed fade-in">
                <div class="text-xs font-bold uppercase tracking-wider text-amber-700 dark:text-amber-400 mb-1">Pista Estratégica</div>
                <div>${formatRichText(ex.hint)}</div>
              </div>

              <!-- Collapsible Detailed Solution -->
              <div id="sol-${ex.id}" class="${solOpen ? '' : 'hidden'} rounded-xl bg-slate-50 dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800 overflow-hidden fade-in">
                <div class="px-4 py-2.5 bg-slate-100/90 dark:bg-slate-800/70 border-b border-slate-200 dark:border-slate-700/80 text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300">
                  Desarrollo Paso a Paso
                </div>
                <div class="p-4 space-y-3.5">
                  ${renderDiagramBox(solDiagram, 'Esquema de desarrollo / vectores')}
                  ${stepsHtml}
                </div>
                <div class="px-4 py-3.5 bg-emerald-50/90 dark:bg-emerald-950/40 border-t border-emerald-200 dark:border-emerald-800/60">
                  <div class="text-[11px] font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400 mb-1">Respuesta Final</div>
                  <div class="text-sm font-medium text-emerald-950 dark:text-emerald-100 leading-relaxed">${formatRichText(ex.finalAnswer)}</div>
                </div>
              </div>
            </div>
          </article>
        `;
      })
      .join('');

    mainEl.innerHTML = `
      <!-- Concept Header -->
      <section class="mb-6 space-y-3 fade-in">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div class="flex items-center gap-2 flex-wrap">
            <span class="px-2.5 py-0.5 text-xs font-bold rounded-full border ${accent.badge}">${unit.examLabel}</span>
            <span class="text-xs font-medium text-slate-500 dark:text-slate-400">${concept.classes}</span>
          </div>
          <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-semibold ${
            cCounts.solved === cCounts.total
              ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/70 dark:text-emerald-300'
              : 'bg-slate-200/70 text-slate-700 dark:bg-slate-800 dark:text-slate-300'
          }">
            Tema: ${cCounts.solved} / ${cCounts.total} resueltos
          </span>
        </div>
        <h2 class="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">${concept.title}</h2>
        <p class="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">${concept.summary}</p>
      </section>

      <!-- 4-Block Pedagogical Theory Review -->
      <section class="mb-8 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm overflow-hidden fade-in">
        <button id="toggle-theory-btn" class="w-full px-5 py-3.5 bg-slate-50/90 dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between text-left hover:bg-slate-100/80 dark:hover:bg-slate-800 transition">
          <div class="flex items-center gap-2">
            <span class="w-2 h-2 rounded-full bg-usm-600 dark:bg-sky-400"></span>
            <span class="text-xs font-bold uppercase tracking-wider text-slate-800 dark:text-slate-100">Repaso Teórico Fundamental (4 Bloques)</span>
          </div>
          <span class="inline-flex items-center gap-1 text-xs font-medium text-slate-500 dark:text-slate-400">
            ${state.theoryCollapsed ? 'Expandir teoría' : 'Colapsar teoría'}
            <svg class="w-4 h-4 transition-transform ${state.theoryCollapsed ? '-rotate-90' : ''}" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M19 9l-7 7-7-7"/></svg>
          </span>
        </button>

        <div id="theory-body" class="${state.theoryCollapsed ? 'hidden' : 'p-5 space-y-6'}">
          <!-- Block 0: Fundamental Formula & SI Variables -->
          <div class="rounded-xl border border-sky-200 dark:border-sky-800/70 bg-gradient-to-br from-sky-50/90 to-white dark:from-sky-950/40 dark:to-slate-900 p-4 sm:p-5">
            <div class="text-[11px] font-bold uppercase tracking-wider text-usm-700 dark:text-sky-400 mb-2">Fórmula / Ley Fundamental</div>
            <div class="text-base sm:text-lg text-slate-900 dark:text-white overflow-x-auto">
              ${formatRichText(concept.theory.formula)}
            </div>
            <div class="mt-4 overflow-x-auto">
              <table class="w-full text-left text-xs sm:text-sm border-collapse">
                <thead>
                  <tr class="text-[11px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    <th class="pb-1.5 pr-3 font-semibold">Variable</th>
                    <th class="pb-1.5 px-3 font-semibold">Significado Físico</th>
                    <th class="pb-1.5 pl-3 font-semibold">Unidades SI</th>
                  </tr>
                </thead>
                <tbody>
                  ${variablesRows}
                </tbody>
              </table>
            </div>
          </div>

          <!-- Visual Reference Diagram for Theory -->
          ${renderDiagramBox(theoryDiagram, 'Esquema Visual del Concepto')}

          <!-- Blocks 01 & 02 Grid -->
          <div class="grid md:grid-cols-2 gap-4">
            <div class="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/40 p-4">
              <div class="flex items-center gap-2 mb-2">
                <span class="px-2 py-0.5 rounded-md text-[11px] font-mono font-bold bg-sky-100 text-usm-700 dark:bg-sky-950 dark:text-sky-300">01</span>
                <h3 class="text-sm font-bold text-slate-900 dark:text-white">¿Qué es? (Intuición Física)</h3>
              </div>
              <p class="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">${formatRichText(concept.theory.queEs)}</p>
            </div>

            <div class="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/40 p-4">
              <div class="flex items-center gap-2 mb-2">
                <span class="px-2 py-0.5 rounded-md text-[11px] font-mono font-bold bg-indigo-100 text-indigo-800 dark:bg-indigo-950 dark:text-indigo-300">02</span>
                <h3 class="text-sm font-bold text-slate-900 dark:text-white">¿De dónde sale? (Deducción y Fundamento)</h3>
              </div>
              <p class="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">${formatRichText(concept.theory.deDondeSale)}</p>
            </div>
          </div>

          <!-- Block 03: Step-by-step Cookbook -->
          <div class="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/40 p-4 sm:p-5">
            <div class="flex items-center gap-2 mb-3">
              <span class="px-2 py-0.5 rounded-md text-[11px] font-mono font-bold bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">03</span>
              <h3 class="text-sm font-bold text-slate-900 dark:text-white">¿Cómo ocuparlo paso a paso? (Receta de Certamen)</h3>
            </div>
            <ol class="space-y-2.5">
              ${recipeSteps}
            </ol>
          </div>
        </div>
      </section>

      <!-- Graduated Exercises Section -->
      <section class="space-y-4">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <h3 class="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
            Entrenamiento Graduado
            <span class="text-xs font-medium px-2 py-0.5 rounded-full bg-slate-200/80 dark:bg-slate-800 text-slate-600 dark:text-slate-400">
              Mostrando ${filteredExercises.length} de ${concept.exercises.length}
            </span>
          </h3>
          ${
            state.diffFilter !== 'Todas'
              ? `<button id="reset-diff-btn" class="text-xs font-semibold text-usm-600 dark:text-sky-400 hover:underline">Mostrar todas las dificultades</button>`
              : ''
          }
        </div>

        <div class="space-y-5">
          ${exerciseCards}
        </div>
      </section>

      <!-- Prev / Next Concept Navigation -->
      <nav class="mt-10 pt-6 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between gap-3">
        ${
          prevItem
            ? `<button data-nav-concept="${prevItem.concept.id}" class="flex-1 max-w-xs text-left p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-sky-400 dark:hover:border-sky-600 transition">
                <div class="text-[11px] text-slate-500 dark:text-slate-400">← Anterior (${prevItem.unit.examTag})</div>
                <div class="text-xs sm:text-sm font-semibold text-slate-800 dark:text-slate-100 truncate mt-0.5">${prevItem.concept.title}</div>
              </button>`
            : '<div></div>'
        }
        ${
          nextItem
            ? `<button data-nav-concept="${nextItem.concept.id}" class="flex-1 max-w-xs text-right p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-sky-400 dark:hover:border-sky-600 transition">
                <div class="text-[11px] text-slate-500 dark:text-slate-400">Siguiente (${nextItem.unit.examTag}) →</div>
                <div class="text-xs sm:text-sm font-semibold text-slate-800 dark:text-slate-100 truncate mt-0.5">${nextItem.concept.title}</div>
              </button>`
            : '<div></div>'
        }
      </nav>
    `;

    // Bind events inside main content
    const toggleTheoryBtn = document.getElementById('toggle-theory-btn');
    if (toggleTheoryBtn) {
      toggleTheoryBtn.addEventListener('click', () => {
        state.theoryCollapsed = !state.theoryCollapsed;
        renderMainConcept();
      });
    }

    const resetDiffBtn = document.getElementById('reset-diff-btn');
    if (resetDiffBtn) {
      resetDiffBtn.addEventListener('click', () => {
        state.diffFilter = 'Todas';
        renderAll();
      });
    }

    mainEl.querySelectorAll('[data-toggle-hint]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const exId = btn.getAttribute('data-toggle-hint');
        const isOpen = (state.openHints[exId] = !state.openHints[exId]);
        const panel = document.getElementById(`hint-${exId}`);
        if (panel) {
          panel.classList.toggle('hidden', !isOpen);
          if (isOpen) renderMath(panel);
        }
        btn.className = `inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold border transition ${
          isOpen
            ? 'bg-amber-100 dark:bg-amber-950/70 text-amber-900 dark:text-amber-200 border-amber-300 dark:border-amber-700'
            : 'bg-amber-50/70 dark:bg-amber-950/30 text-amber-800 dark:text-amber-300 border-amber-200/80 dark:border-amber-800/60 hover:bg-amber-100 dark:hover:bg-amber-950/60'
        }`;
        btn.innerHTML = btn.innerHTML.replace(
          isOpen ? 'Ver pista' : 'Ocultar pista',
          isOpen ? 'Ocultar pista' : 'Ver pista'
        );
      });
    });

    mainEl.querySelectorAll('[data-toggle-sol]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const exId = btn.getAttribute('data-toggle-sol');
        const isOpen = (state.openSolutions[exId] = !state.openSolutions[exId]);
        const panel = document.getElementById(`sol-${exId}`);
        if (panel) {
          panel.classList.toggle('hidden', !isOpen);
          if (isOpen) renderMath(panel);
        }
        btn.className = `inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold border transition ${
          isOpen
            ? 'bg-usm-600 text-white border-usm-600 hover:bg-usm-700'
            : 'bg-sky-50/80 dark:bg-sky-950/40 text-usm-700 dark:text-sky-300 border-sky-200 dark:border-sky-800/70 hover:bg-sky-100 dark:hover:bg-sky-950/70'
        }`;
        btn.innerHTML = btn.innerHTML.replace(
          isOpen ? 'Ver solucionario detallado' : 'Ocultar solucionario',
          isOpen ? 'Ocultar solucionario' : 'Ver solucionario detallado'
        );
      });
    });

    mainEl.querySelectorAll('[data-toggle-solved]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const exId = btn.getAttribute('data-toggle-solved');
        if (state.solved[exId]) {
          delete state.solved[exId];
        } else {
          state.solved[exId] = true;
        }
        saveJSON(STORAGE_KEYS.progress, state.solved);
        renderAll();
      });
    });

    mainEl.querySelectorAll('[data-nav-concept]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const cid = btn.getAttribute('data-nav-concept');
        state.activeConceptId = cid;
        saveJSON(STORAGE_KEYS.activeConcept, cid);
        renderAll();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    });

    // Render KaTeX across main content
    renderMath(mainEl);
  }

  function renderAll() {
    renderProgressHeader();
    renderFilterButtons();
    renderSidebarNav();
    renderMainConcept();
  }

  // Mobile sidebar helpers
  function openMobileSidebar() {
    const sb = document.getElementById('sidebar');
    const bd = document.getElementById('sidebar-backdrop');
    if (sb) sb.classList.remove('-translate-x-full');
    if (bd) bd.classList.remove('hidden');
  }

  function closeMobileSidebar() {
    const sb = document.getElementById('sidebar');
    const bd = document.getElementById('sidebar-backdrop');
    if (sb) sb.classList.add('-translate-x-full');
    if (bd) bd.classList.add('hidden');
  }

  // Modal helpers
  function openModal(id) {
    const m = document.getElementById(id);
    if (!m) return;
    m.classList.remove('hidden');
    m.classList.add('flex');
    renderMath(m);
  }

  function closeModal(id) {
    const m = document.getElementById(id);
    if (!m) return;
    m.classList.add('hidden');
    m.classList.remove('flex');
  }

  function initEvents() {
    // Exam filter buttons
    document.querySelectorAll('.exam-filter-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.examFilter = btn.getAttribute('data-exam-filter');
        renderAll();
      });
    });

    // Difficulty filter buttons
    document.querySelectorAll('.diff-filter-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.diffFilter = btn.getAttribute('data-diff-filter');
        renderAll();
      });
    });

    // Search
    const searchInput = document.getElementById('sidebar-search');
    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        state.searchQuery = e.target.value || '';
        renderSidebarNav();
        renderMainConcept();
      });
    }

    // Theme toggle
    const themeBtn = document.getElementById('theme-toggle-btn');
    if (themeBtn) {
      themeBtn.addEventListener('click', () => {
        const isDark = document.documentElement.classList.toggle('dark');
        localStorage.setItem(STORAGE_KEYS.theme, isDark ? 'dark' : 'light');
      });
    }

    // Mobile drawer
    const openSb = document.getElementById('open-sidebar-btn');
    const closeSb = document.getElementById('close-sidebar-btn');
    const backdrop = document.getElementById('sidebar-backdrop');
    if (openSb) openSb.addEventListener('click', openMobileSidebar);
    if (closeSb) closeSb.addEventListener('click', closeMobileSidebar);
    if (backdrop) backdrop.addEventListener('click', closeMobileSidebar);

    // Modals
    const openFormula = document.getElementById('open-formula-btn');
    const openGuide = document.getElementById('open-exam-guide-btn');
    if (openFormula) openFormula.addEventListener('click', () => openModal('formula-modal'));
    if (openGuide) openGuide.addEventListener('click', () => openModal('exam-guide-modal'));

    document.querySelectorAll('[data-close-modal]').forEach((btn) => {
      btn.addEventListener('click', () => closeModal(btn.getAttribute('data-close-modal')));
    });

    ['formula-modal', 'exam-guide-modal'].forEach((id) => {
      const m = document.getElementById(id);
      if (m) {
        m.addEventListener('click', (e) => {
          if (e.target === m) closeModal(id);
        });
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeModal('formula-modal');
        closeModal('exam-guide-modal');
        closeMobileSidebar();
      }
    });

    // Reset progress
    const resetBtn = document.getElementById('reset-progress-btn');
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        if (window.confirm('¿Seguro que deseas reiniciar todo tu progreso guardado en FIS121?')) {
          state.solved = {};
          saveJSON(STORAGE_KEYS.progress, state.solved);
          renderAll();
        }
      });
    }
  }

  function bootstrap() {
    const savedConcept = loadJSON(STORAGE_KEYS.activeConcept, null);
    if (savedConcept && findConceptById(savedConcept)) {
      state.activeConceptId = savedConcept;
    }
    initEvents();
    renderAll();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootstrap);
  } else {
    bootstrap();
  }
})();
