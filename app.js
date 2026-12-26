(function () {
  "use strict";

  const STORAGE_KEY = "ee241_study_state_v1";
  const CLOUD_SYNC_KEY = "ee241_cloud_sync_v1";
  const GITHUB_PAGES_URL = "https://mostafa-donia.github.io/ee241-study/";
  const BASE_PAGE_TITLE = "EE 241 — Electric Circuits 2 Study Tracker";
  const data = window.STUDY_APP_DATA || { manifest: { units: [], categories: [] }, units: {} };
  const manifest = data.manifest;

  const isHttpHosted = window.location.protocol === "http:" || window.location.protocol === "https:";
  const hostname = String(window.location.hostname || "").toLowerCase();
  const isLocalApiHost =
    isHttpHosted &&
    (hostname === "localhost" ||
      hostname === "127.0.0.1" ||
      /^(10\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.)/.test(hostname));
  let syncTimer = null;
  let cloudSyncTimer = null;
  let lastCloudCheckAt = 0;
  let cloudSyncOpen = false;
  let cloudSyncBusy = false;
  let cloudSha = "";
  let pomoTicker = null;
  let pomoOpen = false;
  let pomoAudioCtx = null;

  function localDateKey() {
    const d = new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${y}-${m}-${day}`;
  }

  function clampInt(val, min, max, fallback) {
    const n = Math.round(Number(val));
    if (!Number.isFinite(n)) return fallback;
    return Math.max(min, Math.min(max, n));
  }

  function pomoModeDurationSec(p, mode) {
    if (mode === "short") return p.shortMin * 60;
    if (mode === "long") return p.longMin * 60;
    return p.focusMin * 60;
  }

  function defaultPomodoroState() {
    return {
      mode: "focus",
      focusMin: 25,
      shortMin: 5,
      longMin: 15,
      sessionsPerCycle: 4,
      cycleCount: 0,
      completedToday: 0,
      focusMinutesToday: 0,
      totalCompleted: 0,
      lastDate: localDateKey(),
      sound: true,
      autoStart: false,
      focusGuard: true,
      running: false,
      remainingSec: 25 * 60,
      endAt: 0
    };
  }

  function normalizePomodoro(raw) {
    const base = defaultPomodoroState();
    const src = raw && typeof raw === "object" ? raw : {};
    const mode = ["focus", "short", "long"].includes(src.mode) ? src.mode : base.mode;
    const focusMin = clampInt(src.focusMin, 1, 120, base.focusMin);
    const shortMin = clampInt(src.shortMin, 1, 30, base.shortMin);
    const longMin = clampInt(src.longMin, 1, 60, base.longMin);
    const sessionsPerCycle = clampInt(src.sessionsPerCycle, 2, 8, base.sessionsPerCycle);
    const p = {
      mode,
      focusMin,
      shortMin,
      longMin,
      sessionsPerCycle,
      cycleCount: clampInt(src.cycleCount, 0, sessionsPerCycle - 1, 0),
      completedToday: clampInt(src.completedToday, 0, 999, 0),
      focusMinutesToday: clampInt(src.focusMinutesToday, 0, 99999, 0),
      totalCompleted: clampInt(src.totalCompleted, 0, 999999, 0),
      lastDate: typeof src.lastDate === "string" && src.lastDate ? src.lastDate : base.lastDate,
      sound: src.sound !== false,
      autoStart: Boolean(src.autoStart),
      focusGuard: src.focusGuard !== false,
      running: Boolean(src.running),
      remainingSec: clampInt(src.remainingSec, 1, 120 * 60, focusMin * 60),
      endAt: Number(src.endAt) || 0
    };
    const today = localDateKey();
    if (p.lastDate !== today) {
      p.completedToday = 0;
      p.focusMinutesToday = 0;
      p.lastDate = today;
    }
    const maxModeSec = pomoModeDurationSec(p, p.mode);
    if (p.running) {
      const leftMs = p.endAt - Date.now();
      if (leftMs > 500) {
        p.remainingSec = Math.min(maxModeSec, Math.max(1, Math.ceil(leftMs / 1000)));
      } else {
        p.running = false;
        p.endAt = 0;
        p.remainingSec = maxModeSec;
      }
    } else {
      p.endAt = 0;
      p.remainingSec = Math.min(maxModeSec, Math.max(1, p.remainingSec || maxModeSec));
    }
    return p;
  }

  const defaultState = {
    completed: {},
    notes: {},
    practicedQuestions: {},
    lastVisited: { unitId: "sec1", page: 1 },
    theme: "dark",
    lang: "en",
    viewMode: "split",
    autoSync: true,
    pomodoro: defaultPomodoroState(),
    updatedAt: 0
  };

  let state = loadState();
  let route = { view: "dashboard", unitId: "sec1", page: 1 };
  let activeFilter = "all";
  let onlyReady = false;
  let showQMap = false;
  let showIntroSlides = false;
  let showUnitExamDrawer = false;
  let qbTopicFilter = "all";
  let qbTypeFilter = "all";
  let qbStatusFilter = "all";
  let qbSearch = "";
  let examStatusFilter = "all";
  let moreMenuOpen = false;
  const openExamDetails = new Set();
  let activeSourceKey = "primary";
  let maskSteps = false;
  let inlineZoom = 100;
  let lbZoom = 100;

  const appRoot = document.getElementById("app-root");
  const headerCourseTitle = document.getElementById("header-course-title");
  const headerInstructor = document.getElementById("header-instructor");
  const headerProgressFill = document.getElementById("header-progress-fill");
  const headerProgressText = document.getElementById("header-progress-text");
  const btnHome = document.getElementById("btn-home");
  const btnReview30 = document.getElementById("btn-review30");
  const btnQBank = document.getElementById("btn-qbank");
  const btnResume = document.getElementById("btn-resume");
  const btnLangEn = document.getElementById("btn-lang-en");
  const btnLangAr = document.getElementById("btn-lang-ar");
  const btnTheme = document.getElementById("btn-theme");
  const btnExport = document.getElementById("btn-export");
  const inputImport = document.getElementById("input-import");
  const btnReset = document.getElementById("btn-reset");
  const btnMoreMenu = document.getElementById("btn-more-menu");
  const moreMenuPanel = document.getElementById("more-menu-panel");
  const moreSyncDot = document.getElementById("more-sync-dot");
  const btnMenuResume = document.getElementById("btn-menu-resume");
  const btnMenuReview30 = document.getElementById("btn-menu-review30");
  const toastEl = document.getElementById("toast");

  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxCaption = document.getElementById("lightbox-caption");
  const lbZoomLevel = document.getElementById("lb-zoom-level");
  const lbZoomIn = document.getElementById("lb-zoom-in");
  const lbZoomOut = document.getElementById("lb-zoom-out");
  const lbZoomReset = document.getElementById("lb-zoom-reset");
  const lbClose = document.getElementById("lb-close");

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return structuredCloneSafe(defaultState);
      const parsed = JSON.parse(raw);
      return {
        completed: parsed.completed && typeof parsed.completed === "object" ? parsed.completed : {},
        notes: parsed.notes && typeof parsed.notes === "object" ? parsed.notes : {},
        practicedQuestions: parsed.practicedQuestions && typeof parsed.practicedQuestions === "object" ? parsed.practicedQuestions : {},
        lastVisited: parsed.lastVisited || { unitId: "sec1", page: 1 },
        theme: parsed.theme === "light" ? "light" : "dark",
        lang: parsed.lang === "ar" ? "ar" : "en",
        viewMode: ["split", "study", "original"].includes(parsed.viewMode) ? parsed.viewMode : "split",
        autoSync: parsed.autoSync !== false,
        pomodoro: normalizePomodoro(parsed.pomodoro),
        updatedAt: Number(parsed.updatedAt) || 0
      };
    } catch (_err) {
      return structuredCloneSafe(defaultState);
    }
  }

  function structuredCloneSafe(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function pushStateToServer() {
    if (!isLocalApiHost || typeof window.fetch !== "function") return;
    fetch("/api/state", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(state)
    }).catch(() => {});
  }

  function saveState(opts) {
    if (!(opts && opts.skipTimestamp)) {
      state.updatedAt = Date.now();
    }
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (_err) {
      showToast("Could not persist to localStorage.");
    }
    if (isLocalApiHost && !(opts && opts.skipRemote)) {
      clearTimeout(syncTimer);
      syncTimer = setTimeout(pushStateToServer, 350);
    }
    if (!(opts && opts.skipRemote) && typeof scheduleCloudPush === "function") {
      scheduleCloudPush();
    }
  }

  function hasLocalProgress(s) {
    const hasDone = Object.values(s.completed || {}).some((arr) => Array.isArray(arr) && arr.length > 0);
    const hasNotes = Object.keys(s.notes || {}).length > 0;
    const hasPracticed = Object.keys(s.practicedQuestions || {}).length > 0;
    return hasDone || hasNotes || hasPracticed;
  }

  function syncStateFromServer() {
    if (!isLocalApiHost || typeof window.fetch !== "function") return;
    fetch("/api/state", { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : null))
      .then((remote) => {
        if (!remote || typeof remote !== "object") return;
        const remoteTs = Number(remote.updatedAt) || 0;
        const localTs = Number(state.updatedAt) || 0;
        if (remote.completed && typeof remote.completed === "object" && remoteTs > localTs) {
          state = {
            completed: remote.completed,
            notes: remote.notes && typeof remote.notes === "object" ? remote.notes : {},
            practicedQuestions: remote.practicedQuestions && typeof remote.practicedQuestions === "object" ? remote.practicedQuestions : {},
            lastVisited: remote.lastVisited || { unitId: "sec1", page: 1 },
            theme: remote.theme === "light" ? "light" : "dark",
            lang: remote.lang === "ar" ? "ar" : "en",
            viewMode: ["split", "study", "original"].includes(remote.viewMode) ? remote.viewMode : "split",
            autoSync: remote.autoSync !== false,
            pomodoro: normalizePomodoro(remote.pomodoro),
            updatedAt: remoteTs
          };
          saveState({ skipTimestamp: true, skipRemote: true });
          applyTheme();
          syncPomoTicker();
          render();
        } else if (!remoteTs && hasLocalProgress(state)) {
          pushStateToServer();
        }
      })
      .catch(() => {});
  }

  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.remove("hidden");
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => {
      toastEl.classList.add("hidden");
    }, 2400);
  }

  function isAr() {
    return state.lang === "ar";
  }

  function t(en, ar) {
    return isAr() ? ar : en;
  }

  function getArPage(unitId, pageNumber) {
    const arRoot = window.STUDY_APP_AR;
    if (!arRoot || !arRoot.units || !arRoot.units[unitId]) return null;
    return arRoot.units[unitId][pageNumber] || null;
  }

  function applyLangUI() {
    const lang = isAr() ? "ar" : "en";
    document.documentElement.setAttribute("data-lang", lang);
    if (btnLangEn) btnLangEn.classList.toggle("active", lang === "en");
    if (btnLangAr) btnLangAr.classList.toggle("active", lang === "ar");
    if (btnReview30) btnReview30.textContent = t("30-Min", "30 د");
    if (btnQBank) btnQBank.textContent = t("Exams", "امتحانات");
    if (btnResume) btnResume.textContent = t("Resume", "كمّل");
    if (btnMenuReview30) btnMenuReview30.textContent = t("⏱ 30-Min Review", "⏱ مراجعة آخر 30 دقيقة");
    if (btnMenuResume) btnMenuResume.textContent = t("▶ Resume Last Page", "▶ كمّل آخر صفحة");
  }

  function applyTheme() {
    document.documentElement.setAttribute("data-theme", state.theme);
    if (btnTheme) {
      btnTheme.textContent = state.theme === "dark" ? "Switch to Light Mode" : "Switch to Dark Mode";
    }
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function formatInlineMarkdown(text) {
    let safe = escapeHtml(text);
    safe = safe.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
    safe = safe.replace(/`([^`]+)`/g, "<code>$1</code>");
    safe = safe.replace(/\n/g, "<br>");
    return safe;
  }

  function sourceFileHref(relPath) {
    const cleanRel = String(relPath || "").replace(/^\/+/, "");
    if (isHttpHosted) {
      return "files/" + encodeURI(cleanRel).replace(/#/g, "%23");
    }
    const root = (manifest.sourceRoot || "d:/Downloads/electric").replace(/\/+$/, "");
    return "file:///" + encodeURI(root + "/" + cleanRel).replace(/#/g, "%23");
  }

  function getUnitMeta(unitId) {
    return manifest.units.find((u) => u.id === unitId) || null;
  }

  function getCompletedSet(unitId) {
    const arr = state.completed[unitId];
    return new Set(Array.isArray(arr) ? arr : []);
  }

  function isPageDone(unitId, pageNumber) {
    return getCompletedSet(unitId).has(pageNumber);
  }

  function setPageDone(unitId, pageNumber, done) {
    const set = getCompletedSet(unitId);
    if (done) set.add(pageNumber);
    else set.delete(pageNumber);
    state.completed[unitId] = Array.from(set).sort((a, b) => a - b);
    saveState();
    updateOverallHeader();
  }

  function applyPageCompletionWithSync(unitId, pageNumber, done) {
    setPageDone(unitId, pageNumber, done);
    if (!state.autoSync) return "";

    const unitData = data.units[unitId];
    if (!unitData) return "";

    const syncedNotes = [];
    const pageObj = Array.isArray(unitData.pages)
      ? unitData.pages.find((p) => p.pageNumber === pageNumber)
      : null;

    if (
      pageObj &&
      pageObj.pairedLecture &&
      !pageObj.pairedLecture.refOnly &&
      Array.isArray(pageObj.pairedLecture.syncPages) &&
      pageObj.pairedLecture.syncPages.length
    ) {
      const targetId = pageObj.pairedLecture.unitId;
      for (const sp of pageObj.pairedLecture.syncPages) {
        setPageDone(targetId, sp, done);
      }
      const spList = pageObj.pairedLecture.syncPages;
      const rangeStr = spList.length > 1 ? `p.${spList[0]}–${spList[spList.length - 1]}` : `p.${spList[0]}`;
      const targetMeta = getUnitMeta(targetId);
      const shortName = targetMeta ? targetMeta.title.split("—")[0].trim() : targetId;
      syncedNotes.push(`${shortName} (${rangeStr})`);
    }

    if (done && Array.isArray(unitData.groupSyncs)) {
      const currentDone = getCompletedSet(unitId);
      for (const rule of unitData.groupSyncs) {
        if (
          rule.whenPages.includes(pageNumber) &&
          rule.whenPages.every((wp) => currentDone.has(wp))
        ) {
          let newlyAdded = false;
          for (const tp of rule.targetPages) {
            if (!isPageDone(rule.targetUnitId, tp)) {
              setPageDone(rule.targetUnitId, tp, true);
              newlyAdded = true;
            }
          }
          if (newlyAdded) syncedNotes.push(rule.label);
        }
      }
    }

    if (!syncedNotes.length) return "";
    return done
      ? `Synced: ${syncedNotes.join(" + ")}`
      : `Unmarked paired: ${syncedNotes.join(" + ")}`;
  }

  function computeTotals() {
    let totalPages = 0;
    let donePages = 0;
    let unitsDone = 0;
    let readyCount = 0;
    const byCat = {};

    for (const cat of manifest.categories) {
      byCat[cat.id] = { id: cat.id, label: cat.label, total: 0, done: 0, units: 0 };
    }

    for (const u of manifest.units) {
      const done = Math.min(getCompletedSet(u.id).size, u.pages);
      totalPages += u.pages;
      donePages += done;
      if (done >= u.pages && u.pages > 0) unitsDone += 1;
      if (u.status === "ready") readyCount += 1;
      if (byCat[u.category]) {
        byCat[u.category].total += u.pages;
        byCat[u.category].done += done;
        byCat[u.category].units += 1;
      }
    }

    const pct = totalPages > 0 ? Math.round((donePages / totalPages) * 100) : 0;
    return { totalPages, donePages, unitsDone, readyCount, pct, byCat };
  }

  function updateOverallHeader() {
    const t = computeTotals();
    headerProgressFill.style.width = t.pct + "%";
    headerProgressText.innerHTML = `<span class="pill-count">${t.donePages} / ${t.totalPages} </span>(${t.pct}%)`;
  }

  function openDashboard() {
    route = { view: "dashboard", unitId: route.unitId, page: route.page };
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function getQuestionBank() {
    return data.questionBank || { topics: [], duplicatesNote: [], practiceCards: [], indexEntries: [] };
  }

  function isQuestionPracticed(cardId) {
    return Boolean(state.practicedQuestions && state.practicedQuestions[cardId]);
  }

  function toggleQuestionPracticed(cardId) {
    if (!state.practicedQuestions) state.practicedQuestions = {};
    if (state.practicedQuestions[cardId]) {
      delete state.practicedQuestions[cardId];
    } else {
      state.practicedQuestions[cardId] = true;
    }
    saveState();
  }

  const EXAM_COMPANION_MAP = {
    "mid-2022-cse": {
      sourceUnitIds: ["mid-2024-sol1"],
      pairedUnitId: "mid-2024-sol1",
      pairedLabel: "Open Midterm CCSE 2024 Solution",
      note: "Byte-identical duplicate of Midterm — CCSE 2024 Solution (Q1–Q35). Practicing any card here updates both exams."
    },
    "mid-2024-sol2": {
      sourceUnitIds: ["mid-2024-m1", "mid-2024-m2"],
      pairedUnitId: "mid-2024-m1",
      pairedLabel: "Open CCSE 2024 Model 1",
      secondaryUnitId: "mid-2024-m2",
      secondaryLabel: "Open Model 2",
      note: "Handwritten solution pack for CCSE 2024 Model 1 & Model 2. Showing all worked cards from both exam models below."
    },
    "final-2022-sol": {
      sourceUnitIds: ["final-2022-ccse"],
      pairedUnitId: "final-2022-ccse",
      pairedLabel: "Open Final — CCSE 2022 Questions",
      note: "Annotated solution pack for Final — CCSE 2022 (Dr. Ameer). Showing worked cards and full topic index below."
    }
  };

  function getExamUnitCards(unitId) {
    const qb = getQuestionBank();
    const ids = new Set([unitId]);
    const comp = EXAM_COMPANION_MAP[unitId];
    if (comp && Array.isArray(comp.sourceUnitIds)) {
      for (const sid of comp.sourceUnitIds) ids.add(sid);
    }
    const seen = new Set();
    const out = [];
    for (const c of qb.practiceCards) {
      if (ids.has(c.unitId) && !seen.has(c.id)) {
        seen.add(c.id);
        out.push(c);
      }
    }
    return out;
  }

  function getExamUnitIndexEntries(unitId) {
    const qb = getQuestionBank();
    const ids = new Set([unitId]);
    const comp = EXAM_COMPANION_MAP[unitId];
    if (comp && Array.isArray(comp.sourceUnitIds)) {
      for (const sid of comp.sourceUnitIds) ids.add(sid);
    }
    return qb.indexEntries.filter((e) => ids.has(e.unitId) || e.solutionUnitId === unitId);
  }

  function examTypeBadgeHtml(examType) {
    if (examType === "mid") return '<span class="badge badge-mid">Midterm</span>';
    if (examType === "final") return '<span class="badge badge-final">Final</span>';
    return '<span class="badge badge-sheet">Sheet</span>';
  }

  function renderPracticeCardHtml(card, opts) {
    const showSecLink = Boolean(opts && opts.showSecLink);
    const practiced = isQuestionPracticed(card.id);
    const isDetailsOpen = openExamDetails.has(card.id);
    const firstRelPage = Array.isArray(card.relatedPages) && card.relatedPages.length ? card.relatedPages[0] : 1;

    const alsoHtml =
      Array.isArray(card.alsoAppearsIn) && card.alsoAppearsIn.length
        ? `<div class="exam-also">
            ${card.alsoAppearsIn.map((lbl) => `<span class="pair-pill">Also: ${escapeHtml(lbl)}</span>`).join("")}
          </div>`
        : "";

    const optionsHtml =
      Array.isArray(card.options) && card.options.length
        ? `<div class="exam-options-grid">
            ${card.options.map((opt) => `<div class="exam-option-item">${formatInlineMarkdown(opt)}</div>`).join("")}
          </div>`
        : "";

    const errataHtml = card.errataNote
      ? `<div class="exam-errata">${formatInlineMarkdown(card.errataNote)}</div>`
      : "";

    const stepsHtml =
      Array.isArray(card.steps) && card.steps.length
        ? card.steps
            .map(
              (st) => `
            <div class="exam-step-row">
              <strong>${formatInlineMarkdown(st.heading)}</strong>
              <div>${formatInlineMarkdown(st.body)}</div>
              ${st.math ? `<div class="step-math">$$${escapeHtml(st.math)}$$</div>` : ""}
            </div>`
            )
            .join("")
        : "";

    return `
      <article class="exam-practice-card ${practiced ? "practiced-card" : "unpracticed-card"}">
        <div class="exam-card-head">
          <div class="exam-card-badges">
            ${examTypeBadgeHtml(card.examType)}
            <span class="badge badge-cat">${escapeHtml(card.sourceLabel)} · p.${card.page} · ${escapeHtml(card.questionNum)}</span>
            ${practiced ? '<span class="badge badge-ready">✓ Practiced</span>' : '<span class="badge badge-unpracticed">○ Not Practiced</span>'}
          </div>
          <button class="btn ${practiced ? "btn-success" : "btn-ghost"} btn-sm" data-toggle-practiced="${escapeHtml(card.id)}">
            ${practiced ? "✓ Practiced" : "Mark Practiced"}
          </button>
        </div>

        <h5 class="exam-card-title">${formatInlineMarkdown(card.title)}</h5>
        ${alsoHtml}
        ${
          card.image
            ? `<div class="exam-inline-fig">
                <img src="${escapeHtml(card.image)}" alt="${escapeHtml(card.imageCaption || card.title)}" loading="lazy" data-lb-src="${escapeHtml(card.image)}" data-lb-cap="${escapeHtml(card.imageCaption || card.sourceLabel)}" />
                <div class="exam-fig-cap">
                  <span>${escapeHtml(card.imageCaption || card.sourceLabel)}</span>
                  <span>${t("Tap circuit/page to zoom", "اضغط على الرسمة للتكبير")}</span>
                </div>
              </div>`
            : ""
        }
        <div class="exam-card-statement">${formatInlineMarkdown(card.statement)}</div>
        ${optionsHtml}
        ${errataHtml}

        <details class="exam-solution-details" data-card-id="${escapeHtml(card.id)}" ${isDetailsOpen ? "open" : ""}>
          <summary>Reveal Verified Solution (${escapeHtml(card.correctAnswer)})</summary>
          <div class="exam-solution-body">${stepsHtml}</div>
        </details>

        <div class="exam-card-actions">
          <button class="btn btn-ghost btn-sm" data-lb-src="${escapeHtml(card.image)}" data-lb-cap="${escapeHtml(card.imageCaption || card.sourceLabel)}">
            View Original Exam Page
          </button>
          ${
            showSecLink
              ? (() => {
                  const mappedMeta = getUnitMeta(card.mappedSection);
                  const mappedShort = mappedMeta ? mappedMeta.title.split("—")[0].trim() : card.mappedSection;
                  return `<button class="btn btn-ghost btn-sm" data-nav-unit="${escapeHtml(card.mappedSection)}" data-nav-page="${firstRelPage}">
                  Study in ${escapeHtml(mappedShort)} p.${firstRelPage} →
                </button>`;
                })()
              : ""
          }
        </div>
      </article>
    `;
  }

  function openQuestionBank(topicId, statusFilter) {
    if (statusFilter && ["all", "unpracticed", "practiced"].includes(statusFilter)) {
      qbStatusFilter = statusFilter;
    }
    if (topicId) {
      const qb = getQuestionBank();
      if (topicId === "all" || qb.topics.some((t) => t.id === topicId)) {
        qbTopicFilter = topicId;
      } else if (topicId === "sec2") {
        qbTopicFilter = "laplace-s-domain";
      } else if (topicId === "sec3") {
        qbTopicFilter = "phasors-sinusoidal";
      } else if (topicId === "sec4" || topicId === "sec-freq") {
        qbTopicFilter = "frequency-response-filters";
      } else if (topicId === "sec5") {
        qbTopicFilter = "first-order-rc-rl";
      } else if (topicId === "sec6") {
        qbTopicFilter = "second-order-rlc";
      } else if (topicId === "sec7") {
        qbTopicFilter = "state-space-realization";
      } else if (topicId === "sec-opamp" || topicId === "sec-filters") {
        qbTopicFilter = "opamp-active-filters";
      } else if (topicId === "lec-ch5") {
        qbTopicFilter = "two-port-networks";
      } else {
        qbTopicFilter = "all";
      }
    }
    route = { view: "qbank", unitId: route.unitId, page: route.page };
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function openUnit(unitId, pageNumber) {
    const meta = getUnitMeta(unitId);
    if (!meta) return;
    const page = Math.max(1, Math.min(meta.pages, Number(pageNumber) || 1));
    route = { view: "unit", unitId, page };
    state.lastVisited = { unitId, page };
    inlineZoom = 100;
    activeSourceKey = "primary";
    saveState();
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function renderMath(container) {
    if (typeof window.renderMathInElement === "function") {
      try {
        window.renderMathInElement(container, {
          delimiters: [
            { left: "$$", right: "$$", display: true },
            { left: "$", right: "$", display: false }
          ],
          throwOnError: false
        });
      } catch (_err) {
        // Ignore KaTeX edge errors gracefully
      }
    }
  }

  function renderDashboard() {
    const totals = computeTotals();
    const filteredUnits = manifest.units.filter((u) => {
      if (activeFilter !== "all" && u.category !== activeFilter) return false;
      if (onlyReady && u.status !== "ready") return false;
      return true;
    });

    const catCardsHtml = manifest.categories
      .slice()
      .sort((a, b) => a.order - b.order)
      .map((cat) => {
        const c = totals.byCat[cat.id];
        const cpct = c.total > 0 ? Math.round((c.done / c.total) * 100) : 0;
        return `
          <div class="cat-card" data-cat-jump="${escapeHtml(cat.id)}">
            <div class="cat-card-head">
              <span>${escapeHtml(cat.label)}</span>
              <span>${cpct}%</span>
            </div>
            <div class="cat-card-meta">
              <span>${c.units} files</span>
              <span>${c.done} / ${c.total} pages</span>
            </div>
            <div class="progress-track" style="height:6px;margin-top:8px;">
              <div class="progress-fill" style="width:${cpct}%"></div>
            </div>
          </div>
        `;
      })
      .join("");

    const tabsHtml = [
      { id: "all", label: `All (${manifest.units.length})` },
      ...manifest.categories.map((c) => ({
        id: c.id,
        label: `${c.label.split(" ")[0]} (${totals.byCat[c.id].units})`
      }))
    ]
      .map(
        (tab) =>
          `<button class="tab-btn ${activeFilter === tab.id ? "active" : ""}" data-filter="${escapeHtml(tab.id)}">${escapeHtml(tab.label)}</button>`
      )
      .join("");

    const cardsHtml = filteredUnits
      .map((u) => {
        const doneCount = Math.min(getCompletedSet(u.id).size, u.pages);
        const pct = u.pages > 0 ? Math.round((doneCount / u.pages) * 100) : 0;
        const isReady = u.status === "ready";
        const isExam = u.category === "exams";
        const catMeta = manifest.categories.find((c) => c.id === u.category);
        const pairPills = [];
        if (!isExam) {
          if (Array.isArray(u.pairedRanges)) {
            for (const pr of u.pairedRanges.slice(0, 2)) {
              pairPills.push(`<span class="pair-pill" title="${escapeHtml(pr.note || pr.label)}">${escapeHtml(pr.label)}</span>`);
            }
          } else if (Array.isArray(u.slideSegments)) {
            for (const seg of u.slideSegments.slice(0, 2)) {
              if (seg.pairedUnitId) {
                const pm = getUnitMeta(seg.pairedUnitId);
                const pLabel = pm ? pm.title.split("—")[0].trim() : seg.pairedUnitId;
                pairPills.push(`<span class="pair-pill">p.${seg.start}–${seg.end} ↔ ${escapeHtml(pLabel)}</span>`);
              }
            }
          }
        }

        let statusBadgeHtml = `<span class="badge ${isReady ? "badge-ready" : "badge-template"}">${isReady ? "Ready" : "Checklist"}</span>`;
        let metaLeftText = `${doneCount} / ${u.pages} pages`;
        let metaRightText = `${pct}%`;
        let barPct = pct;
        let btnLabel = isReady ? (doneCount > 0 && doneCount < u.pages ? `Continue p.${Math.min(u.pages, doneCount + 1)}` : "Study") : "Open Checklist";
        let btnClass = isReady ? "btn-primary" : "btn-ghost";
        let cardExtraClass = isReady ? "ready-card" : "";

        if (isExam) {
          const examCards = getExamUnitCards(u.id);
          const examIdx = getExamUnitIndexEntries(u.id);
          const examPracticed = examCards.filter((c) => isQuestionPracticed(c.id)).length;
          const examUnpracticed = examCards.length - examPracticed;
          const examPct = examCards.length ? Math.round((examPracticed / examCards.length) * 100) : pct;
          if (examCards.length > 0 && examUnpracticed === 0) {
            statusBadgeHtml = `<span class="badge badge-ready">✓ ${examPracticed}/${examCards.length} Practiced</span>`;
            cardExtraClass = "ready-card";
            btnClass = "btn-ghost";
            btnLabel = "Review Exam";
          } else if (examCards.length > 0) {
            statusBadgeHtml = `<span class="badge badge-unpracticed">${examPracticed}/${examCards.length} Practiced</span>`;
            cardExtraClass = "exam-pending-card";
            btnClass = "btn-primary";
            btnLabel = `Open Exam (${examUnpracticed} left)`;
          } else {
            statusBadgeHtml = `<span class="badge badge-cat">Indexed · ${examIdx.length} topics</span>`;
            btnClass = "btn-ghost";
            btnLabel = "Open Exam";
          }
          metaLeftText = examCards.length
            ? `${examCards.length} worked Q${examCards.length > 1 ? "s" : ""} · ${examUnpracticed} not practiced`
            : `${examIdx.length} topic group${examIdx.length === 1 ? "" : "s"} · ${u.pages}p PDF`;
          metaRightText = examCards.length ? `${examPct}%` : `${doneCount}/${u.pages}p`;
          barPct = examPct;
        }

        return `
          <article class="unit-card ${cardExtraClass}" title="${escapeHtml(u.sourceFile)}">
            <div class="unit-card-top">
              <span class="badge badge-cat">${escapeHtml(catMeta ? catMeta.label : u.category)}</span>
              ${statusBadgeHtml}
            </div>
            <h3>${escapeHtml(u.title)}</h3>
            ${pairPills.length ? `<div class="pair-pills">${pairPills.join("")}</div>` : ""}
            <div class="unit-progress-row">
              <span>${escapeHtml(metaLeftText)}</span>
              <span>${escapeHtml(metaRightText)}</span>
            </div>
            <div class="progress-track" style="height:6px;margin-top:0;">
              <div class="progress-fill" style="width:${barPct}%"></div>
            </div>
            <div class="unit-card-footer">
              <a class="btn btn-ghost btn-sm" href="${sourceFileHref(u.sourceFile)}" target="_blank" rel="noopener">PDF</a>
              <button class="btn ${btnClass} btn-sm" data-open-unit="${escapeHtml(u.id)}">
                ${escapeHtml(btnLabel)}
              </button>
            </div>
          </article>
        `;
      })
      .join("");

    const qb = getQuestionBank();
    const totalCards = qb.practiceCards.length;
    const practicedCount = qb.practiceCards.filter((c) => isQuestionPracticed(c.id)).length;
    const unpracticedCount = Math.max(0, totalCards - practicedCount);
    const examPct = totalCards > 0 ? Math.round((practicedCount / totalCards) * 100) : 0;

    appRoot.innerHTML = `
      <section class="hero-card">
        <div class="hero-top">
          <div class="hero-title">
            <h1>${escapeHtml(manifest.courseTitle)}</h1>
            <p>${escapeHtml(manifest.instructor)} · ${manifest.units.length} files (${totals.totalPages} pages)</p>
          </div>
          <div class="hero-stats">
            <div class="stat-box">
              <span class="stat-num">${totals.donePages}<small>/${totals.totalPages}</small></span>
              <span class="stat-lbl">Pages (${totals.pct}%)</span>
            </div>
            <div class="stat-box">
              <span class="stat-num">${totals.readyCount}</span>
              <span class="stat-lbl">Ready Units</span>
            </div>
            <div class="stat-box stat-box-accent" data-open-qbank="all" data-qb-status="${unpracticedCount > 0 ? "unpracticed" : "all"}" role="button" tabindex="0" title="Click to filter exam questions">
              <span class="stat-num">${practicedCount}<small>/${totalCards}</small></span>
              <span class="stat-lbl">Exam Qs Practiced</span>
            </div>
          </div>
        </div>
        <div class="progress-track">
          <div class="progress-fill" style="width:${totals.pct}%"></div>
        </div>
        <div class="cat-grid">${catCardsHtml}</div>
      </section>

      <section class="qbank-banner">
        <div class="qbank-banner-row">
          <div class="qbank-banner-info">
            <div class="qbank-banner-head">
              <span class="badge badge-mid">Exam Practice</span>
              <strong>${practicedCount} / ${totalCards} Practiced · ${unpracticedCount} Not Practiced</strong>
            </div>
            <div class="progress-track" style="height:6px;margin-top:8px;max-width:420px;">
              <div class="progress-fill" style="width:${examPct}%"></div>
            </div>
          </div>
          <div class="qbank-banner-actions">
            ${unpracticedCount > 0 ? `<button class="btn btn-primary btn-sm" data-open-qbank="all" data-qb-status="unpracticed">Not Practiced (${unpracticedCount})</button>` : ""}
            <button class="btn ${unpracticedCount > 0 ? "btn-ghost" : "btn-primary"} btn-sm" data-open-qbank="all" data-qb-status="all">All Exams (${totalCards})</button>
          </div>
        </div>
        <details class="qbank-quick-topics">
          <summary>Jump directly to a topic</summary>
          <div class="qbank-topic-chips">
            <button class="btn btn-ghost btn-sm" data-open-qbank="sec1">Sec 1</button>
            <button class="btn btn-ghost btn-sm" data-open-qbank="laplace-s-domain">Sec 2 &amp; 3</button>
            <button class="btn btn-ghost btn-sm" data-open-qbank="frequency-response-filters">Sec 4 &amp; Bode</button>
            <button class="btn btn-ghost btn-sm" data-open-qbank="first-order-rc-rl">1st-Order</button>
            <button class="btn btn-ghost btn-sm" data-open-qbank="second-order-rlc">2nd-Order</button>
            <button class="btn btn-ghost btn-sm" data-open-qbank="state-space-realization">State-Space</button>
            <button class="btn btn-ghost btn-sm" data-open-qbank="opamp-active-filters">Op-Amp &amp; Filters</button>
            <button class="btn btn-ghost btn-sm" data-open-qbank="two-port-networks">Two-Port</button>
          </div>
        </details>
      </section>

      <section class="filter-bar">
        <div class="tab-group">${tabsHtml}</div>
        <label class="toggle-ready">
          <input id="chk-only-ready" type="checkbox" ${onlyReady ? "checked" : ""} />
          Ready units only
        </label>
      </section>

      <section class="unit-grid">${cardsHtml}</section>
    `;

    appRoot.querySelectorAll("[data-cat-jump]").forEach((el) => {
      el.addEventListener("click", () => {
        activeFilter = el.getAttribute("data-cat-jump");
        renderDashboard();
      });
    });

    appRoot.querySelectorAll("[data-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeFilter = btn.getAttribute("data-filter");
        renderDashboard();
      });
    });

    const chkReady = document.getElementById("chk-only-ready");
    if (chkReady) {
      chkReady.addEventListener("change", () => {
        onlyReady = chkReady.checked;
        renderDashboard();
      });
    }

    appRoot.querySelectorAll("[data-open-qbank]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const topic = btn.getAttribute("data-open-qbank") || "all";
        const statusF = btn.getAttribute("data-qb-status") || undefined;
        openQuestionBank(topic, statusF);
      });
    });

    appRoot.querySelectorAll("[data-open-unit]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const uid = btn.getAttribute("data-open-unit");
        const set = getCompletedSet(uid);
        const meta = getUnitMeta(uid);
        let startPage = 1;
        if (meta) {
          for (let p = 1; p <= meta.pages; p++) {
            if (!set.has(p)) {
              startPage = p;
              break;
            }
          }
        }
        openUnit(uid, startPage);
      });
    });
  }

  function renderUnitView() {
    const meta = getUnitMeta(route.unitId);
    if (!meta) {
      openDashboard();
      return;
    }

    const unitData = data.units[meta.id];
    if (meta.status === "ready" && unitData && Array.isArray(unitData.pages)) {
      renderReadyUnit(meta, unitData);
    } else if (meta.category === "exams") {
      renderExamUnit(meta);
    } else {
      renderTemplateUnit(meta);
    }
  }

  function renderReadyUnit(meta, unitData) {
    const total = unitData.pages.length;
    const currentPageNum = Math.max(1, Math.min(total, route.page));
    const pageObj = unitData.pages.find((p) => p.pageNumber === currentPageNum) || unitData.pages[0];
    const arMode = isAr();
    const arPage = arMode ? getArPage(meta.id, currentPageNum) : null;
    const displayTitle = arPage && arPage.title ? arPage.title : pageObj.title;
    const displaySummary = arPage && arPage.summary ? arPage.summary : pageObj.summary;
    const displayGivens = arPage && arPage.givens ? arPage.givens : pageObj.givens;
    const displayWatchOuts = arPage && Array.isArray(arPage.watchOuts) && arPage.watchOuts.length ? arPage.watchOuts : pageObj.watchOuts;
    const displaySelfCheck =
      arPage && arPage.selfCheck
        ? {
            question: arPage.selfCheck.question || (pageObj.selfCheck && pageObj.selfCheck.question) || "",
            answer: arPage.selfCheck.answer || (pageObj.selfCheck && pageObj.selfCheck.answer) || ""
          }
        : pageObj.selfCheck;
    const doneSet = getCompletedSet(meta.id);
    const doneCount = doneSet.size;
    const pct = total > 0 ? Math.round((doneCount / total) * 100) : 0;
    const pageDone = doneSet.has(currentPageNum);
    const catMeta = manifest.categories.find((c) => c.id === meta.category);

    const qMapHtml =
      showQMap && Array.isArray(unitData.questionIndex)
        ? `<div class="qmap-panel">
            ${unitData.questionIndex
              .map((item) => {
                const allDone = item.pages.every((p) => doneSet.has(p));
                const pageLabel = item.pages.length === 1 ? `p.${item.pages[0]}` : `p.${item.pages[0]}–${item.pages[item.pages.length - 1]}`;
                return `
                  <button class="qmap-item ${allDone ? "done" : ""}" data-jump-page="${item.pages[0]}">
                    <span>${allDone ? "✓ " : ""}${escapeHtml(item.label)}</span>
                    <span class="qmap-pages">${escapeHtml(pageLabel)}</span>
                  </button>
                `;
              })
              .join("")}
          </div>`
        : "";

    const pageStripHtml = unitData.pages
      .map((p) => {
        const isDone = doneSet.has(p.pageNumber);
        const isActive = p.pageNumber === currentPageNum;
        return `
          <button
            class="page-pill ${isDone ? "done" : ""} ${isActive ? "active" : ""}"
            data-page-num="${p.pageNumber}"
            title="Page ${p.pageNumber}: ${escapeHtml(p.title)}"
          >
            ${isDone ? "✓ " : ""}${p.pageNumber}
          </button>
        `;
      })
      .join("");

    const formulasHtml =
      pageObj.formulas && pageObj.formulas.length
        ? `<div class="block-card">
            <h4>${t("Key Equations", "المعادلات الأساسية")}</h4>
            <div class="formula-grid">
              ${pageObj.formulas
                .map(
                  (f) => `
                <div class="formula-item">
                  <div class="formula-label">${formatInlineMarkdown(f.label)}</div>
                  <div>$$${escapeHtml(f.latex)}$$</div>
                </div>`
                )
                .join("")}
            </div>
          </div>`
        : "";

    const givensHtml = displayGivens
      ? `<div class="block-card">
          <h4>${t("Givens &amp; Setup", "المعطيات والـ Setup")}</h4>
          <div class="ar-dir">${formatInlineMarkdown(displayGivens)}</div>
        </div>`
      : "";

    const stepsHtml =
      pageObj.steps && pageObj.steps.length
        ? `<div class="steps-head">
            <h4>${t("Step-by-Step Walkthrough", "الشرح خطوة بخطوة")}</h4>
            <button id="btn-mask-steps" class="btn btn-ghost btn-sm">
              ${maskSteps ? t("Reveal Steps", "اعرض الخطوات") : t("Hide Steps (Self-Test)", "اخفي الخطوات (اختبر نفسك)")}
            </button>
          </div>
          <div class="${maskSteps ? "steps-masked" : ""}">
            ${pageObj.steps
              .map((st, idx) => {
                const arStep = arPage && Array.isArray(arPage.steps) ? arPage.steps[idx] : null;
                const stHeading = arStep && arStep.heading ? arStep.heading : st.heading;
                const stBody = arStep && arStep.body ? arStep.body : st.body;
                return `
              <div class="step-card">
                <h5>${formatInlineMarkdown(stHeading)}</h5>
                <div class="step-body-wrap">
                  <p>${formatInlineMarkdown(stBody)}</p>
                  ${st.math ? `<div class="step-math">$$${escapeHtml(st.math)}$$</div>` : ""}
                  ${
                    st.linkUnit
                      ? `<div class="step-link">
                          <button class="btn btn-ghost btn-sm" data-nav-unit="${escapeHtml(st.linkUnit.unitId)}" data-nav-page="${st.linkUnit.page}">
                            ${escapeHtml(st.linkUnit.label)} →
                          </button>
                        </div>`
                      : ""
                  }
                </div>
              </div>`;
              })
              .join("")}
          </div>`
        : "";

    const arabicHtml =
      pageObj.arabicNotes && pageObj.arabicNotes.length
        ? `<details class="sub-drawer">
            <summary>${t(`Arabic Notes on Original Page (${pageObj.arabicNotes.length})`, `الملاحظات المكتوبة بالعربي في الورقة (${pageObj.arabicNotes.length})`)}</summary>
            <div class="sub-drawer-body">
              ${pageObj.arabicNotes
                .map(
                  (n) => `
                <div class="arabic-row">
                  <div class="arabic-rtl">${escapeHtml(n.arabic)}</div>
                  <div class="arabic-en">${formatInlineMarkdown(n.english)}</div>
                </div>`
                )
                .join("")}
            </div>
          </details>`
        : "";

    const watchOutsHtml =
      displayWatchOuts && displayWatchOuts.length
        ? `<div class="watchout-card">
            <h4>${t("Watch-Outs &amp; Errata Check", "خلي بالك (أخطاء وملاحظات)")}</h4>
            <ul>
              ${displayWatchOuts.map((w) => `<li>${formatInlineMarkdown(w)}</li>`).join("")}
            </ul>
          </div>`
        : "";

    const selfCheckHtml = displaySelfCheck
      ? `<div class="selfcheck-card">
          <h4 style="margin:0 0 6px;font-size:0.9rem;text-transform:uppercase;color:var(--accent);">${t("Self-Check Question", "سؤال سريع تتأكد بيه")}</h4>
          <div class="selfcheck-q">${formatInlineMarkdown(displaySelfCheck.question)}</div>
          <details>
            <summary>${t("Show Answer", "اعرض الإجابة")}</summary>
            <div class="selfcheck-answer">${formatInlineMarkdown(displaySelfCheck.answer)}</div>
          </details>
        </div>`
      : "";

    const noteKey = `${meta.id}:${currentPageNum}`;
    const savedNote = state.notes[noteKey] || "";

    // Paired Lecture Summary Bar (unit-level)
    let pairedBarHtml = "";
    if (unitData.pairedLectureSummary) {
      const pls = unitData.pairedLectureSummary;
      const lecShort = pls.unitTitle.split("—")[0].trim();
      const introLbl = pls.introLabel || "Intro Slides";
      const hasIntro = Array.isArray(pls.introSlides) && pls.introSlides.length > 0;
      const lecDoneSet = getCompletedSet(pls.unitId);
      const coveredDone = pls.coveredPages.filter((p) => lecDoneSet.has(p)).length;
      const introPages = (pls.introSlides || []).map((s) => s.page);
      const allIntroDone = introPages.length > 0 && introPages.every((p) => lecDoneSet.has(p));

      const introDrawerHtml =
        showIntroSlides && hasIntro
          ? `<div class="intro-drawer">
              ${pls.introSlides
                .map((s) => {
                  const sDone = lecDoneSet.has(s.page);
                  return `<button class="intro-chip ${sDone ? "done" : ""}" data-lb-src="${escapeHtml(s.image)}" data-lb-cap="${escapeHtml(pls.unitTitle)} — Slide ${s.page}: ${escapeHtml(s.title)}">
                    ${sDone ? "✓ " : ""}Slide ${s.page}: ${escapeHtml(s.title)}
                  </button>`;
                })
                .join("")}
              <button id="btn-toggle-intro-done" class="btn ${allIntroDone ? "btn-success" : "btn-ghost"} btn-sm">
                ${allIntroDone ? `✓ ${escapeHtml(introLbl)} Done` : `Mark ${escapeHtml(introLbl)} Done`}
              </button>
            </div>`
          : "";

      pairedBarHtml = `
        <details class="meta-drawer">
          <summary>
            <span class="badge badge-lecture">Paired Lecture</span>
            <strong>${escapeHtml(lecShort)}</strong>
            <span class="badge badge-ready">${coveredDone}/${pls.coveredPages.length} synced</span>
          </summary>
          <div class="meta-drawer-body">
            <div class="paired-bar-head">
              <div class="paired-bar-title">
                <strong>${escapeHtml(pls.unitTitle)}</strong>
                <span>· Slides covered: ${pls.coveredPages.length} of ${pls.totalLecturePages}</span>
              </div>
              <div class="paired-bar-actions">
                <label class="autosync-label" title="Automatically mark overlapping lecture slides and sheet pages done">
                  <input id="chk-autosync" type="checkbox" ${state.autoSync ? "checked" : ""} />
                  Auto-sync paired slides &amp; sheet
                </label>
                ${
                  hasIntro
                    ? `<button id="btn-toggle-intro" class="btn btn-ghost btn-sm">
                        ${showIntroSlides ? `Hide ${escapeHtml(introLbl)}` : escapeHtml(introLbl)}
                      </button>`
                    : ""
                }
                <button class="btn btn-ghost btn-sm" data-nav-unit="${escapeHtml(pls.unitId)}" data-nav-page="1">
                  Open ${escapeHtml(lecShort)} Overview →
                </button>
              </div>
            </div>
            ${pls.nextSectionNote ? `<div class="paired-bar-note">${escapeHtml(pls.nextSectionNote)}</div>` : ""}
            ${introDrawerHtml}
          </div>
        </details>
      `;
    }

    // Lecture-Only Extras Card (page-level)
    let lectureExtrasHtml = "";
    if (
      pageObj.pairedLecture &&
      Array.isArray(pageObj.pairedLecture.lectureExtras) &&
      pageObj.pairedLecture.lectureExtras.length
    ) {
      const lecSlides = pageObj.pairedLecture.slides || [];
      lectureExtrasHtml = `
        <details class="sub-drawer">
          <summary>${t(`Lecture-Only Extras (${pageObj.pairedLecture.lectureExtras.length})`, `إضافات المحاضرة فقط (${pageObj.pairedLecture.lectureExtras.length})`)}</summary>
          <div class="sub-drawer-body">
            <ul style="margin:0;padding-${arMode ? "right" : "left"}:18px;font-size:0.9rem;">
              ${pageObj.pairedLecture.lectureExtras.map((item) => `<li>${formatInlineMarkdown(item)}</li>`).join("")}
            </ul>
            ${
              lecSlides.length
                ? `<div class="lecture-slide-quick" style="margin-top:8px;">
                    ${lecSlides
                      .map(
                        (sl) => `<button class="btn btn-ghost btn-sm" data-switch-source="lec:${sl.page}">View ${escapeHtml(sl.label)}</button>`
                      )
                      .join("")}
                  </div>`
                : ""
            }
          </div>
        </details>
      `;
    }

    // Multi-Source Viewer Switcher (right-hand pane)
    const pairedSlides = pageObj.pairedLecture && Array.isArray(pageObj.pairedLecture.slides) ? pageObj.pairedLecture.slides : [];
    const lecDoneSetForTabs = pageObj.pairedLecture ? getCompletedSet(pageObj.pairedLecture.unitId) : new Set();
    let activeSlideObj = null;
    if (activeSourceKey.startsWith("lec:")) {
      const targetLecPage = Number(activeSourceKey.slice(4));
      activeSlideObj = pairedSlides.find((s) => s.page === targetLecPage) || null;
      if (!activeSlideObj) activeSourceKey = "primary";
    }

    const pairedLecMeta = pageObj.pairedLecture ? getUnitMeta(pageObj.pairedLecture.unitId) : null;
    const pairedLecShort = pairedLecMeta ? pairedLecMeta.title.split("—")[0].trim() : "Lecture";
    const primaryShort = meta.title.split("—")[0].trim();

    const viewerImageSrc = activeSlideObj ? activeSlideObj.image : pageObj.image;
    const viewerCaption = activeSlideObj
      ? `${pairedLecShort} Slide ${activeSlideObj.page} — ${activeSlideObj.title}`
      : `Original Page ${currentPageNum} of ${total}`;

    const sourceSwitcherHtml = pairedSlides.length
      ? `<div class="source-switcher">
          <button class="source-tab ${activeSourceKey === "primary" ? "active" : ""}" data-switch-source="primary">
            ${escapeHtml(primaryShort)} p.${currentPageNum}
          </button>
          ${pairedSlides
            .map((sl) => {
              const sDone = lecDoneSetForTabs.has(sl.page);
              const key = `lec:${sl.page}`;
              return `<button class="source-tab ${activeSourceKey === key ? "active" : ""}" data-switch-source="${key}" title="${escapeHtml(sl.title)}">
                ${sDone ? "✓ " : ""}${escapeHtml(sl.label)}
              </button>`;
            })
            .join("")}
        </div>`
      : "";

    const qb = getQuestionBank();
    const matchingCards = qb.practiceCards.filter((c) => c.mappedSection === meta.id);
    const matchingPracticed = matchingCards.filter((c) => isQuestionPracticed(c.id)).length;
    const pageCards = matchingCards.filter(
      (c) => Array.isArray(c.relatedPages) && c.relatedPages.includes(currentPageNum)
    );

    let examBarHtml = "";
    if (matchingCards.length) {
      const unitDrawerHtml = showUnitExamDrawer
        ? `<div id="unit-exam-drawer" class="unit-exam-drawer">
            ${matchingCards.map((c) => renderPracticeCardHtml(c, { showSecLink: false })).join("")}
          </div>`
        : "";
      examBarHtml = `
        <details class="meta-drawer">
          <summary>
            <span class="badge badge-mid">Exam Practice</span>
            <strong>${matchingCards.length} Matching Q${matchingCards.length > 1 ? "s" : ""}</strong>
            <span class="badge badge-ready">${matchingPracticed}/${matchingCards.length} practiced</span>
          </summary>
          <div class="meta-drawer-body">
            <div class="paired-bar-head">
              <div class="paired-bar-title">
                <strong>Matching Mid &amp; Final Questions</strong>
              </div>
              <div class="paired-bar-actions">
                <button id="btn-toggle-unit-exams" class="btn btn-ghost btn-sm">
                  ${showUnitExamDrawer ? "Hide Exam Qs" : `Show All ${matchingCards.length} Exam Qs`}
                </button>
                <button class="btn btn-primary btn-sm" data-open-qbank="${escapeHtml(meta.id)}">
                  Open Full Exam Bank →
                </button>
              </div>
            </div>
            ${unitDrawerHtml}
          </div>
        </details>
      `;
    }

    const pageExamHtml = pageCards.length
      ? `<div id="page-exam-practice" class="block-card exam-page-block">
          <h4>Matching Past Exam Questions (Mid &amp; Final — ${pageCards.length})</h4>
          <div class="exam-cards-stack">
            ${pageCards.map((c) => renderPracticeCardHtml(c, { showSecLink: false })).join("")}
          </div>
        </div>`
      : "";

    appRoot.innerHTML = `
      <section class="unit-header">
        <div class="unit-header-top">
          <div class="breadcrumb">
            <button id="btn-back-dash" class="btn btn-ghost btn-sm">← Dashboard</button>
            <span>/ ${escapeHtml(catMeta ? catMeta.label : meta.category)} /</span>
            <strong>${escapeHtml(meta.title)}</strong>
            <span class="badge badge-ready">${doneCount} / ${total} (${pct}%)</span>
          </div>
          <div class="unit-toolbar">
            <button id="btn-toggle-qmap" class="btn btn-ghost btn-sm">
              ${showQMap ? "Hide Question Map" : "Show Question Map"}
            </button>
            <div class="segmented" role="group" aria-label="Layout Mode">
              <button data-vmode="split" class="${state.viewMode === "split" ? "active" : ""}">Split</button>
              <button data-vmode="study" class="${state.viewMode === "study" ? "active" : ""}">Study</button>
              <button data-vmode="original" class="${state.viewMode === "original" ? "active" : ""}">Original</button>
            </div>
          </div>
        </div>
        <div class="progress-track" style="height:7px;margin-top:10px;">
          <div class="progress-fill" style="width:${pct}%"></div>
        </div>
        ${pairedBarHtml}
        ${examBarHtml}
        ${qMapHtml}
      </section>

      <section class="page-strip-wrap">
        <div class="page-strip">${pageStripHtml}</div>
        <div class="page-nav-btns">
          <button id="btn-prev-page" class="btn btn-ghost btn-sm" ${currentPageNum <= 1 ? "disabled" : ""}>← Prev</button>
          <span style="font-size:0.84rem;font-weight:700;padding:0 4px;">Page ${currentPageNum} / ${total}</span>
          <button id="btn-next-page" class="btn btn-ghost btn-sm" ${currentPageNum >= total ? "disabled" : ""}>Next →</button>
        </div>
      </section>

      <section class="study-workspace mode-${escapeHtml(state.viewMode)}">
        <div class="study-pane${arMode ? " is-ar" : ""}">
          <div class="pane-head">
            <div>
              <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center;">
                <span class="badge badge-cat">${escapeHtml(pageObj.tag || `Page ${currentPageNum}`)}</span>
                ${
                  arMode && !arPage
                    ? `<span class="badge badge-mid" title="Arabic translation not loaded for this page">EN fallback</span>`
                    : ""
                }
                ${
                  pageCards.length
                    ? `<button class="badge-btn-exam" data-scroll-target="page-exam-practice">${pageCards.length} Past Exam Q${pageCards.length > 1 ? "s" : ""} on this page ↓</button>`
                    : ""
                }
              </div>
              <h2 class="page-title">${formatInlineMarkdown(displayTitle)}</h2>
            </div>
            ${
              pageObj.sheetRef
                ? `<button class="btn btn-ghost btn-sm" data-nav-unit="${escapeHtml(pageObj.sheetRef.unitId)}" data-nav-page="${pageObj.sheetRef.page}">
                    ${escapeHtml(pageObj.sheetRef.label)} ↗
                  </button>`
                : ""
            }
          </div>

          <p class="page-summary">${formatInlineMarkdown(displaySummary)}</p>

          <div class="study-inline-orig">
            <img src="${escapeHtml(pageObj.image)}" alt="Original circuit/page ${currentPageNum}" loading="lazy" data-lb-src="${escapeHtml(pageObj.image)}" data-lb-cap="${escapeHtml(meta.title)} — Page ${currentPageNum}" />
            <div class="exam-fig-cap">
              <span>${t(`Original Page ${currentPageNum}`, `الصفحة الأصلية ${currentPageNum}`)}</span>
              <span>${t("Tap to zoom fullscreen", "اضغط للتكبير")}</span>
            </div>
          </div>

          <div class="action-bar">
            <button id="btn-mark-done" class="btn ${pageDone ? "btn-success" : "btn-ghost"}">
              ${pageDone ? t("✓ Page Completed", "✓ الصفحة خلصت") : t("Mark Page Complete", "علّم الصفحة خلصت")}
            </button>
            <button id="btn-complete-next" class="btn btn-primary">
              ${currentPageNum < total ? t("Complete & Next Page →", "خلصت وروح اللي بعدها →") : t("Complete Unit ✓", "خلّص الـ Unit ✓")}
            </button>
          </div>

          ${(() => {
            const cMap = window.STUDY_APP_CROPS && window.STUDY_APP_CROPS[meta.id];
            const crop = cMap && cMap[currentPageNum];
            if (!crop) return "";
            const asked = arMode ? crop.askedAr : crop.askedEn;
            const whyList = arMode ? crop.whyStepsAr || [] : crop.whyStepsEn || [];
            return `<div class="problem-crop-card">
              <div class="problem-crop-head">
                <h4>${t("Original Question &amp; Diagram (Try It First)", "رأس السؤال والرسمة الأصلية (حل لوحدك الأول)")} — ${escapeHtml(crop.label)}</h4>
                <button class="btn btn-ghost btn-sm" type="button" data-lb-src="${escapeHtml(crop.image)}" data-lb-cap="${escapeHtml(crop.label)}">${t("Zoom", "تكبير")}</button>
              </div>
              <img class="problem-crop-img" src="${escapeHtml(crop.image)}" alt="${escapeHtml(crop.label)}" data-lb-src="${escapeHtml(crop.image)}" data-lb-cap="${escapeHtml(crop.label)}" />
              <div class="problem-crop-asked">${formatInlineMarkdown(asked)}</div>
              ${
                whyList.length
                  ? `<div class="problem-crop-why">
                      <strong>${t("WHY Each Step Works Here:", "ليه عملنا كل خطوة في المسألة دي؟")}</strong>
                      <ul>${whyList.map((item) => `<li>${formatInlineMarkdown(item)}</li>`).join("")}</ul>
                    </div>`
                  : ""
              }
            </div>`;
          })()}
          ${formulasHtml}
          ${givensHtml}
          ${stepsHtml}
          ${watchOutsHtml}
          ${selfCheckHtml}
          ${lectureExtrasHtml}
          ${arabicHtml}
          ${pageExamHtml}

          <details class="sub-drawer" ${savedNote ? "open" : ""}>
            <summary>${t(`Personal Notes (Page ${currentPageNum})`, `ملاحظاتك الشخصية (صفحة ${currentPageNum})`)}${savedNote ? " •" : ""}</summary>
            <div class="sub-drawer-body">
              <textarea id="page-notes" class="notes-box" placeholder="Write reminders, calculator checks, or doubts for this page...">${escapeHtml(savedNote)}</textarea>
            </div>
          </details>
        </div>

        <aside class="original-pane">
          <div class="orig-toolbar">
            <strong>${escapeHtml(viewerCaption)}</strong>
            <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center;">
              <button id="btn-izoom-out" class="btn btn-ghost btn-sm">−</button>
              <span id="izoom-readout" class="zoom-readout">${inlineZoom}%</span>
              <button id="btn-izoom-in" class="btn btn-ghost btn-sm">+</button>
              <button id="btn-izoom-fit" class="btn btn-ghost btn-sm">Fit</button>
              <button id="btn-open-lightbox" class="btn btn-primary btn-sm">Fullscreen</button>
              <a class="btn btn-ghost btn-sm" href="${sourceFileHref(activeSlideObj ? getUnitMeta(pageObj.pairedLecture.unitId).sourceFile : meta.sourceFile)}" target="_blank" rel="noopener">PDF</a>
            </div>
          </div>
          ${sourceSwitcherHtml}
          <div class="orig-frame">
            <img
              id="original-page-img"
              src="${escapeHtml(viewerImageSrc)}"
              alt="${escapeHtml(viewerCaption)}"
              style="width:${inlineZoom}%;"
            />
          </div>
          <div class="shortcut-hint">
            <span><kbd>←</kbd> <kbd>→</kbd> Prev/Next page</span>
            <span><kbd>m</kbd> Mark done</span>
            <span><kbd>o</kbd> Cycle Split/Study/Original</span>
          </div>
        </aside>
      </section>
    `;

    bindUnitEvents(meta, total, currentPageNum, pageObj, viewerImageSrc, viewerCaption);
    renderMath(appRoot);
  }

  function renderExamUnit(meta) {
    const qb = getQuestionBank();
    const catMeta = manifest.categories.find((c) => c.id === meta.category);
    const doneSet = getCompletedSet(meta.id);
    const doneCount = Math.min(doneSet.size, meta.pages);
    const pagePct = meta.pages > 0 ? Math.round((doneCount / meta.pages) * 100) : 0;

    const comp = EXAM_COMPANION_MAP[meta.id] || null;
    const examCards = getExamUnitCards(meta.id);
    const practicedCount = examCards.filter((c) => isQuestionPracticed(c.id)).length;
    const unpracticedCount = Math.max(0, examCards.length - practicedCount);
    const cardPct = examCards.length ? Math.round((practicedCount / examCards.length) * 100) : pagePct;

    const visibleCards = examCards.filter((c) => {
      if (examStatusFilter === "practiced") return isQuestionPracticed(c.id);
      if (examStatusFilter === "unpracticed") return !isQuestionPracticed(c.id);
      return true;
    });

    const examEntries = getExamUnitIndexEntries(meta.id);

    const compBannerHtml = comp
      ? `<div class="exam-companion-banner">
          <div class="exam-companion-text">${escapeHtml(comp.note)}</div>
          <div class="exam-companion-actions">
            <button class="btn btn-ghost btn-sm" data-nav-unit="${escapeHtml(comp.pairedUnitId)}" data-nav-page="1">${escapeHtml(comp.pairedLabel)} →</button>
            ${comp.secondaryUnitId ? `<button class="btn btn-ghost btn-sm" data-nav-unit="${escapeHtml(comp.secondaryUnitId)}" data-nav-page="1">${escapeHtml(comp.secondaryLabel)} →</button>` : ""}
          </div>
        </div>`
      : "";

    const cardsSectionHtml = examCards.length
      ? `<section class="exam-view-section">
          <div class="exam-view-head">
            <div>
              <h3>Worked Exam Questions (${examCards.length})</h3>
              <span class="exam-view-sub">${practicedCount} practiced · ${unpracticedCount} not practiced yet</span>
            </div>
            <div class="segmented" role="group" aria-label="Filter exam questions by status">
              <button data-exam-status="all" class="${examStatusFilter === "all" ? "active" : ""}">All (${examCards.length})</button>
              <button data-exam-status="unpracticed" class="${examStatusFilter === "unpracticed" ? "active" : ""}">Not Practiced (${unpracticedCount})</button>
              <button data-exam-status="practiced" class="${examStatusFilter === "practiced" ? "active" : ""}">Practiced (${practicedCount})</button>
            </div>
          </div>
          <div class="exam-cards-stack">
            ${
              visibleCards.length
                ? visibleCards.map((c) => renderPracticeCardHtml(c, { showSecLink: true })).join("")
                : `<div class="qbank-empty">${examStatusFilter === "unpracticed" ? "All worked questions in this exam are marked practiced! ✓" : "No questions match this filter yet."}</div>`
            }
          </div>
        </section>`
      : `<section class="exam-view-section">
          <div class="exam-empty-note">
            No standalone MCQ practice cards were authored for this PDF yet — use the full Topic &amp; Page Map below to jump straight to each question's topic or open the source PDF.
          </div>
        </section>`;

    const topicIndexRowsHtml = examEntries.length
      ? examEntries
          .map((e) => {
            const topic = qb.topics.find((t) => t.id === e.topicId);
            const topicLabel = topic ? topic.label : e.topicId;
            const isOutOfScope = e.status !== "ready";
            const solMeta = e.solutionUnitId && e.solutionUnitId !== meta.id ? getUnitMeta(e.solutionUnitId) : null;
            return `
              <div class="index-row">
                <div class="index-row-main">
                  <div class="index-row-top">
                    <span class="badge badge-cat">${escapeHtml(e.pages)} · ${escapeHtml(e.questions)}</span>
                    <strong>${escapeHtml(topicLabel)}</strong>
                    <span class="badge ${isOutOfScope ? "badge-template" : "badge-ready"}">${isOutOfScope ? "Out of Scope / Indexed" : "Ready"}</span>
                    ${e.duplicateOf ? '<span class="badge badge-cat">Exact Duplicate</span>' : ""}
                  </div>
                  <p class="index-row-summary">${escapeHtml(e.summary)}</p>
                </div>
                <div class="index-row-actions">
                  ${topic && topic.unitId ? `<button class="btn btn-primary btn-sm" data-nav-unit="${escapeHtml(topic.unitId)}" data-nav-page="1">Study Topic →</button>` : ""}
                  ${solMeta ? `<button class="btn btn-ghost btn-sm" data-nav-unit="${escapeHtml(solMeta.id)}" data-nav-page="1">Solution Pack</button>` : ""}
                </div>
              </div>
            `;
          })
          .join("")
      : `<div class="qbank-empty">No topic map entries recorded for this exam file yet.</div>`;

    const tilesHtml = Array.from({ length: meta.pages }, (_, idx) => {
      const p = idx + 1;
      const done = doneSet.has(p);
      return `<button class="check-tile ${done ? "done" : ""}" data-tpl-page="${p}">${done ? "✓ " : ""}Page ${p}</button>`;
    }).join("");

    appRoot.innerHTML = `
      <section class="unit-header">
        <div class="unit-header-top">
          <div class="breadcrumb">
            <button id="btn-back-dash" class="btn btn-ghost btn-sm">← Dashboard</button>
            <span>/ ${escapeHtml(catMeta ? catMeta.label : "Past Exams")} /</span>
            <strong>${escapeHtml(meta.title)}</strong>
            ${
              examCards.length
                ? `<span class="badge ${unpracticedCount === 0 ? "badge-ready" : "badge-unpracticed"}">${practicedCount} / ${examCards.length} Practiced</span>`
                : `<span class="badge badge-cat">${examEntries.length} Topic Group${examEntries.length === 1 ? "" : "s"}</span>`
            }
          </div>
          <div class="unit-toolbar">
            <a class="btn btn-primary btn-sm" href="${sourceFileHref(meta.sourceFile)}" target="_blank" rel="noopener">Open Source PDF</a>
          </div>
        </div>
        <div class="progress-track" style="height:6px;margin-top:10px;">
          <div class="progress-fill" style="width:${cardPct}%"></div>
        </div>
        ${compBannerHtml}
      </section>

      ${cardsSectionHtml}

      <section class="exam-view-section">
        <div class="exam-view-head">
          <div>
            <h3>Complete Topic &amp; Page Map (${examEntries.length})</h3>
            <span class="exam-view-sub">Every question group mapped inside ${escapeHtml(meta.sourceFile)} (${meta.pages}p)</span>
          </div>
        </div>
        <div class="index-rows">${topicIndexRowsHtml}</div>
      </section>

      <details class="sub-drawer exam-pdf-checklist">
        <summary>PDF Page Checklist (${doneCount} / ${meta.pages} pages checked — ${pagePct}%)</summary>
        <div class="sub-drawer-body">
          <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:10px;">
            <button id="btn-tpl-all" class="btn btn-success btn-sm">Mark All ${meta.pages} Pages Done</button>
            <button id="btn-tpl-clear" class="btn btn-danger-ghost btn-sm">Clear Checklist</button>
          </div>
          <div class="checklist-grid">${tilesHtml}</div>
        </div>
      </details>
    `;

    document.getElementById("btn-back-dash").addEventListener("click", openDashboard);

    appRoot.querySelectorAll("[data-exam-status]").forEach((btn) => {
      btn.addEventListener("click", () => {
        examStatusFilter = btn.getAttribute("data-exam-status") || "all";
        renderExamUnit(meta);
      });
    });

    appRoot.querySelectorAll("[data-lb-src]").forEach((btn) => {
      btn.addEventListener("click", () => {
        openLightbox(btn.getAttribute("data-lb-src"), btn.getAttribute("data-lb-cap") || "Exam Page");
      });
    });

    appRoot.querySelectorAll("[data-nav-unit]").forEach((btn) => {
      btn.addEventListener("click", () => {
        openUnit(btn.getAttribute("data-nav-unit"), Number(btn.getAttribute("data-nav-page") || 1));
      });
    });

    appRoot.querySelectorAll("[data-toggle-practiced]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const cid = btn.getAttribute("data-toggle-practiced");
        toggleQuestionPracticed(cid);
        renderExamUnit(meta);
      });
    });

    appRoot.querySelectorAll(".exam-solution-details").forEach((det) => {
      det.addEventListener("toggle", () => {
        const cid = det.getAttribute("data-card-id");
        if (!cid) return;
        if (det.open) openExamDetails.add(cid);
        else openExamDetails.delete(cid);
      });
    });

    appRoot.querySelectorAll("[data-tpl-page]").forEach((tile) => {
      tile.addEventListener("click", () => {
        const p = Number(tile.getAttribute("data-tpl-page"));
        setPageDone(meta.id, p, !isPageDone(meta.id, p));
        renderExamUnit(meta);
      });
    });

    const btnAll = document.getElementById("btn-tpl-all");
    if (btnAll) {
      btnAll.addEventListener("click", () => {
        state.completed[meta.id] = Array.from({ length: meta.pages }, (_, i) => i + 1);
        saveState();
        updateOverallHeader();
        renderExamUnit(meta);
        showToast(`Marked all ${meta.pages} pages done.`);
      });
    }

    const btnClear = document.getElementById("btn-tpl-clear");
    if (btnClear) {
      btnClear.addEventListener("click", () => {
        state.completed[meta.id] = [];
        saveState();
        updateOverallHeader();
        renderExamUnit(meta);
        showToast("Cleared exam checklist.");
      });
    }

    renderMath(appRoot);
  }

  function renderTemplateUnit(meta) {
    const doneSet = getCompletedSet(meta.id);
    const doneCount = doneSet.size;
    const pct = meta.pages > 0 ? Math.round((doneCount / meta.pages) * 100) : 0;
    const catMeta = manifest.categories.find((c) => c.id === meta.category);

    function buildTileHtml(p, seg) {
      const done = doneSet.has(p);
      if (seg && seg.renderedPrefix) {
        const ext = seg.renderedExt || "jpg";
        const src = `${seg.renderedPrefix}page-${String(p).padStart(2, "0")}.${ext}`;
        return `
          <div class="check-tile-wrap">
            <button class="check-tile ${done ? "done" : ""}" data-tpl-page="${p}">${done ? "✓ " : ""}p.${p}</button>
            <button class="tile-eye" data-lb-src="${escapeHtml(src)}" data-lb-cap="${escapeHtml(meta.title)} — Slide ${p}" title="View Slide ${p}">👁</button>
          </div>
        `;
      }
      return `<button class="check-tile ${done ? "done" : ""}" data-tpl-page="${p}">${done ? "✓ " : ""}Page ${p}</button>`;
    }

    let checklistBodyHtml = "";
    if (Array.isArray(meta.slideSegments) && meta.slideSegments.length) {
      checklistBodyHtml = meta.slideSegments
        .map((seg) => {
          const segPages = [];
          for (let p = seg.start; p <= seg.end; p++) segPages.push(p);
          const segDone = segPages.filter((p) => doneSet.has(p)).length;
          const pairedMeta = seg.pairedUnitId ? getUnitMeta(seg.pairedUnitId) : null;
          return `
            <div class="segment-block">
              <div class="segment-head">
                <div>
                  <h3>Slides ${seg.start}–${seg.end}: ${escapeHtml(seg.label)}</h3>
                  <span style="font-size:0.8rem;color:var(--text-muted);">${segDone} / ${segPages.length} pages completed</span>
                </div>
                ${
                  pairedMeta
                    ? `<button class="btn btn-primary btn-sm" data-nav-unit="${escapeHtml(pairedMeta.id)}" data-nav-page="${seg.pairedPage || 1}">
                        Study in ${escapeHtml(pairedMeta.title.split("—")[0].trim())} →
                      </button>`
                    : ""
                }
              </div>
              <div class="checklist-grid">${segPages.map((p) => buildTileHtml(p, seg)).join("")}</div>
            </div>
          `;
        })
        .join("");
    } else {
      const tilesHtml = Array.from({ length: meta.pages }, (_, idx) => buildTileHtml(idx + 1, null)).join("");
      checklistBodyHtml = `<div class="checklist-grid">${tilesHtml}</div>`;
    }

    const linkedHtml =
      meta.linkedUnits && meta.linkedUnits.length
        ? `<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px;">
            ${meta.linkedUnits
              .map((lid) => {
                const lm = getUnitMeta(lid);
                return lm
                  ? `<button class="btn btn-ghost btn-sm" data-nav-unit="${escapeHtml(lid)}" data-nav-page="1">Open ${escapeHtml(lm.title)} →</button>`
                  : "";
              })
              .join("")}
          </div>`
        : "";

    appRoot.innerHTML = `
      <section class="unit-header">
        <div class="unit-header-top">
          <div class="breadcrumb">
            <button id="btn-back-dash" class="btn btn-ghost btn-sm">← Dashboard</button>
            <span>/ ${escapeHtml(catMeta ? catMeta.label : meta.category)} /</span>
            <strong>${escapeHtml(meta.title)}</strong>
            <span class="badge badge-template">Template · ${doneCount} / ${meta.pages} (${pct}%)</span>
          </div>
          <div class="unit-toolbar">
            <a class="btn btn-primary btn-sm" href="${sourceFileHref(meta.sourceFile)}" target="_blank" rel="noopener">Open Source PDF</a>
          </div>
        </div>
        <div class="progress-track" style="height:7px;margin-top:10px;">
          <div class="progress-fill" style="width:${pct}%"></div>
        </div>
      </section>

      <section class="template-card">
        <h2 style="margin:0 0 6px;">${escapeHtml(meta.title)}</h2>
        <div class="unit-source">Source: ${escapeHtml(meta.sourceFile)} (${meta.pages} pages)</div>
        ${linkedHtml}
        <div class="template-banner">
          <strong>Page-by-Page PDF Checklist:</strong>
          This unit's exact page count (${meta.pages} pages) is wired into your overall ${computeTotals().totalPages}-page course progress.
          Check off pages below as you read the PDF or preview paired slides directly.
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <button id="btn-tpl-all" class="btn btn-success btn-sm">Mark All ${meta.pages} Pages Done</button>
          <button id="btn-tpl-clear" class="btn btn-danger-ghost btn-sm">Clear Unit Progress</button>
        </div>
        ${checklistBodyHtml}
      </section>
    `;

    document.getElementById("btn-back-dash").addEventListener("click", openDashboard);

    appRoot.querySelectorAll("[data-lb-src]").forEach((btn) => {
      btn.addEventListener("click", () => {
        openLightbox(btn.getAttribute("data-lb-src"), btn.getAttribute("data-lb-cap") || "Slide");
      });
    });

    appRoot.querySelectorAll("[data-nav-unit]").forEach((btn) => {
      btn.addEventListener("click", () => {
        openUnit(btn.getAttribute("data-nav-unit"), Number(btn.getAttribute("data-nav-page") || 1));
      });
    });

    const btnToggleUnitExams = document.getElementById("btn-toggle-unit-exams");
    if (btnToggleUnitExams) {
      btnToggleUnitExams.addEventListener("click", () => {
        showUnitExamDrawer = !showUnitExamDrawer;
        renderTemplateUnit(meta);
      });
    }

    appRoot.querySelectorAll("[data-open-qbank]").forEach((btn) => {
      btn.addEventListener("click", () => {
        openQuestionBank(btn.getAttribute("data-open-qbank") || "all");
      });
    });

    appRoot.querySelectorAll("[data-scroll-target]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const el = document.getElementById(btn.getAttribute("data-scroll-target"));
        if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    });

    appRoot.querySelectorAll("[data-toggle-practiced]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const cid = btn.getAttribute("data-toggle-practiced");
        toggleQuestionPracticed(cid);
        renderTemplateUnit(meta);
      });
    });

    appRoot.querySelectorAll(".exam-solution-details").forEach((det) => {
      det.addEventListener("toggle", () => {
        const cid = det.getAttribute("data-card-id");
        if (!cid) return;
        if (det.open) openExamDetails.add(cid);
        else openExamDetails.delete(cid);
      });
    });

    appRoot.querySelectorAll("[data-tpl-page]").forEach((tile) => {
      tile.addEventListener("click", () => {
        const p = Number(tile.getAttribute("data-tpl-page"));
        setPageDone(meta.id, p, !isPageDone(meta.id, p));
        renderTemplateUnit(meta);
      });
    });

    document.getElementById("btn-tpl-all").addEventListener("click", () => {
      state.completed[meta.id] = Array.from({ length: meta.pages }, (_, i) => i + 1);
      saveState();
      updateOverallHeader();
      renderTemplateUnit(meta);
      showToast(`Marked all ${meta.pages} pages done.`);
    });

    document.getElementById("btn-tpl-clear").addEventListener("click", () => {
      state.completed[meta.id] = [];
      saveState();
      updateOverallHeader();
      renderTemplateUnit(meta);
      showToast("Cleared unit progress.");
    });
  }

  function bindUnitEvents(meta, total, currentPageNum, pageObj, viewerImageSrc, viewerCaption) {
    document.getElementById("btn-back-dash").addEventListener("click", openDashboard);

    const chkAutoSync = document.getElementById("chk-autosync");
    if (chkAutoSync) {
      chkAutoSync.addEventListener("change", () => {
        state.autoSync = chkAutoSync.checked;
        saveState();
        showToast(state.autoSync ? "Auto-sync enabled for paired slides & sheet." : "Auto-sync disabled.");
      });
    }

    const btnIntro = document.getElementById("btn-toggle-intro");
    if (btnIntro) {
      btnIntro.addEventListener("click", () => {
        showIntroSlides = !showIntroSlides;
        renderReadyUnit(meta, data.units[meta.id]);
      });
    }

    const btnIntroDone = document.getElementById("btn-toggle-intro-done");
    if (btnIntroDone) {
      btnIntroDone.addEventListener("click", () => {
        const pls = data.units[meta.id].pairedLectureSummary;
        const lecShort = pls.unitTitle.split("—")[0].trim();
        const introLbl = pls.introLabel || "Intro Slides";
        const introPages = (pls.introSlides || []).map((s) => s.page);
        const lecSet = getCompletedSet(pls.unitId);
        const allDone = introPages.length > 0 && introPages.every((p) => lecSet.has(p));
        for (const p of introPages) {
          setPageDone(pls.unitId, p, !allDone);
        }
        renderReadyUnit(meta, data.units[meta.id]);
        showToast(!allDone ? `Marked ${lecShort} ${introLbl} done.` : `Unmarked ${lecShort} ${introLbl}.`);
      });
    }

    appRoot.querySelectorAll("[data-lb-src]").forEach((btn) => {
      btn.addEventListener("click", () => {
        openLightbox(btn.getAttribute("data-lb-src"), btn.getAttribute("data-lb-cap") || "Slide");
      });
    });

    appRoot.querySelectorAll("[data-switch-source]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeSourceKey = btn.getAttribute("data-switch-source") || "primary";
        renderReadyUnit(meta, data.units[meta.id]);
      });
    });

    document.getElementById("btn-toggle-qmap").addEventListener("click", () => {
      showQMap = !showQMap;
      renderReadyUnit(meta, data.units[meta.id]);
    });

    appRoot.querySelectorAll("[data-vmode]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.viewMode = btn.getAttribute("data-vmode");
        saveState();
        renderReadyUnit(meta, data.units[meta.id]);
      });
    });

    appRoot.querySelectorAll("[data-jump-page]").forEach((btn) => {
      btn.addEventListener("click", () => {
        openUnit(meta.id, Number(btn.getAttribute("data-jump-page")));
      });
    });

    appRoot.querySelectorAll("[data-page-num]").forEach((btn) => {
      btn.addEventListener("click", () => {
        openUnit(meta.id, Number(btn.getAttribute("data-page-num")));
      });
    });

    appRoot.querySelectorAll("[data-nav-unit]").forEach((btn) => {
      btn.addEventListener("click", () => {
        openUnit(btn.getAttribute("data-nav-unit"), Number(btn.getAttribute("data-nav-page") || 1));
      });
    });

    const btnToggleUnitExams = document.getElementById("btn-toggle-unit-exams");
    if (btnToggleUnitExams) {
      btnToggleUnitExams.addEventListener("click", () => {
        showUnitExamDrawer = !showUnitExamDrawer;
        renderTemplateUnit(meta);
      });
    }

    appRoot.querySelectorAll("[data-open-qbank]").forEach((btn) => {
      btn.addEventListener("click", () => {
        openQuestionBank(btn.getAttribute("data-open-qbank") || "all");
      });
    });

    appRoot.querySelectorAll("[data-scroll-target]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const el = document.getElementById(btn.getAttribute("data-scroll-target"));
        if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    });

    appRoot.querySelectorAll("[data-toggle-practiced]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const cid = btn.getAttribute("data-toggle-practiced");
        toggleQuestionPracticed(cid);
        renderTemplateUnit(meta);
      });
    });

    appRoot.querySelectorAll(".exam-solution-details").forEach((det) => {
      det.addEventListener("toggle", () => {
        const cid = det.getAttribute("data-card-id");
        if (!cid) return;
        if (det.open) openExamDetails.add(cid);
        else openExamDetails.delete(cid);
      });
    });

    document.getElementById("btn-prev-page").addEventListener("click", () => {
      if (currentPageNum > 1) openUnit(meta.id, currentPageNum - 1);
    });

    document.getElementById("btn-next-page").addEventListener("click", () => {
      if (currentPageNum < total) openUnit(meta.id, currentPageNum + 1);
    });

    document.getElementById("btn-mark-done").addEventListener("click", () => {
      const nextState = !isPageDone(meta.id, currentPageNum);
      const syncMsg = applyPageCompletionWithSync(meta.id, currentPageNum, nextState);
      renderReadyUnit(meta, data.units[meta.id]);
      if (syncMsg) showToast(syncMsg);
    });

    document.getElementById("btn-complete-next").addEventListener("click", () => {
      const syncMsg = applyPageCompletionWithSync(meta.id, currentPageNum, true);
      if (currentPageNum < total) {
        openUnit(meta.id, currentPageNum + 1);
        if (syncMsg) showToast(syncMsg);
      } else {
        renderReadyUnit(meta, data.units[meta.id]);
        showToast(syncMsg ? `${meta.title} completed! ${syncMsg}` : `${meta.title} completed!`);
      }
    });

    const maskBtn = document.getElementById("btn-mask-steps");
    if (maskBtn) {
      maskBtn.addEventListener("click", () => {
        maskSteps = !maskSteps;
        renderReadyUnit(meta, data.units[meta.id]);
      });
    }

    const notesEl = document.getElementById("page-notes");
    if (notesEl) {
      notesEl.addEventListener("input", () => {
        const key = `${meta.id}:${currentPageNum}`;
        if (notesEl.value.trim()) state.notes[key] = notesEl.value;
        else delete state.notes[key];
        saveState();
      });
    }

    const imgEl = document.getElementById("original-page-img");
    const readout = document.getElementById("izoom-readout");
    function setInlineZoom(val) {
      inlineZoom = Math.max(50, Math.min(250, val));
      if (imgEl) imgEl.style.width = inlineZoom + "%";
      if (readout) readout.textContent = inlineZoom + "%";
    }

    document.getElementById("btn-izoom-in").addEventListener("click", () => setInlineZoom(inlineZoom + 20));
    document.getElementById("btn-izoom-out").addEventListener("click", () => setInlineZoom(inlineZoom - 20));
    document.getElementById("btn-izoom-fit").addEventListener("click", () => setInlineZoom(100));
    document.getElementById("btn-open-lightbox").addEventListener("click", () => openLightbox(viewerImageSrc, viewerCaption));
    if (imgEl) {
      imgEl.addEventListener("click", () => openLightbox(viewerImageSrc, viewerCaption));
    }
  }

  function openLightbox(src, caption) {
    lbZoom = 100;
    lightboxImg.src = src;
    lightboxCaption.textContent = caption;
    applyLightboxZoom();
    lightbox.classList.remove("hidden");
  }

  function closeLightbox() {
    lightbox.classList.add("hidden");
  }

  function applyLightboxZoom() {
    lbZoom = Math.max(40, Math.min(300, lbZoom));
    lightboxImg.style.width = lbZoom + "%";
    lbZoomLevel.textContent = lbZoom + "%";
  }

  function buildQuestionBankResultsHtml() {
    const qb = getQuestionBank();
    const q = qbSearch.trim().toLowerCase();

    const filteredCards = qb.practiceCards.filter((c) => {
      if (qbTopicFilter !== "all" && c.topicId !== qbTopicFilter) return false;
      if (qbTypeFilter !== "all" && c.examType !== qbTypeFilter) return false;
      if (qbStatusFilter === "practiced" && !isQuestionPracticed(c.id)) return false;
      if (qbStatusFilter === "unpracticed" && isQuestionPracticed(c.id)) return false;
      if (q) {
        const hay = `${c.title} ${c.statement} ${c.sourceLabel} ${c.questionNum} ${(c.alsoAppearsIn || []).join(" ")}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    const filteredEntries = qb.indexEntries.filter((e) => {
      if (qbTopicFilter !== "all" && e.topicId !== qbTopicFilter) return false;
      if (qbTypeFilter !== "all" && e.examType !== qbTypeFilter) return false;
      if (q) {
        const hay = `${e.sourceLabel} ${e.questions} ${e.summary} ${e.pages}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    const cardsSectionHtml =
      filteredCards.length
        ? `<div class="qbank-section">
            <div class="qbank-section-head">
              <h3>Ready Deep-Dive Exam Practice Cards (${filteredCards.length})</h3>
              <span class="badge badge-ready">Full Solutions + Original Exam Pages</span>
            </div>
            <div class="exam-cards-stack">
              ${filteredCards.map((c) => renderPracticeCardHtml(c, { showSecLink: true })).join("")}
            </div>
          </div>`
        : `<div class="qbank-section">
            <div class="qbank-empty">No ready deep-dive practice cards match the current filter.</div>
          </div>`;

    const groupsHtml = qb.topics
      .map((topic) => {
        const entries = filteredEntries.filter((e) => e.topicId === topic.id);
        if (!entries.length) return "";
        const rowsHtml = entries
          .map((e) => {
            const uMeta = getUnitMeta(e.unitId);
            const solMeta = e.solutionUnitId ? getUnitMeta(e.solutionUnitId) : null;
            return `
              <div class="index-row">
                <div class="index-row-main">
                  <div class="index-row-top">
                    ${examTypeBadgeHtml(e.examType)}
                    <strong>${escapeHtml(e.sourceLabel)}</strong>
                    <span class="badge badge-cat">${escapeHtml(e.pages)} · ${escapeHtml(e.questions)}</span>
                    <span class="badge ${e.status === "ready" ? "badge-ready" : "badge-template"}">${e.status === "ready" ? "Ready" : "Indexed"}</span>
                    ${e.duplicateOf ? '<span class="badge badge-cat">Exact Duplicate</span>' : ""}
                  </div>
                  <p class="index-row-summary">${escapeHtml(e.summary)}</p>
                </div>
                <div class="index-row-actions">
                  ${uMeta ? `<a class="btn btn-ghost btn-sm" href="${sourceFileHref(uMeta.sourceFile)}" target="_blank" rel="noopener">Open PDF</a>` : ""}
                  ${uMeta ? `<button class="btn btn-ghost btn-sm" data-nav-unit="${escapeHtml(uMeta.id)}" data-nav-page="1">Open Unit</button>` : ""}
                  ${solMeta ? `<button class="btn btn-ghost btn-sm" data-nav-unit="${escapeHtml(solMeta.id)}" data-nav-page="1">Solution Pack</button>` : ""}
                </div>
              </div>
            `;
          })
          .join("");

        const secBtn = topic.unitId
          ? `<button class="btn btn-ghost btn-sm" data-nav-unit="${escapeHtml(topic.unitId)}" data-nav-page="1">Open Topic Unit →</button>`
          : "";

        return `
          <div class="index-group">
            <div class="index-group-head">
              <div>
                <h4>${escapeHtml(topic.label)}</h4>
                <span style="font-size:0.8rem;color:var(--text-muted);">${entries.length} mapped source group${entries.length > 1 ? "s" : ""}</span>
              </div>
              ${secBtn}
            </div>
            <div class="index-rows">${rowsHtml}</div>
          </div>
        `;
      })
      .join("");

    const indexSectionHtml = `
      <div class="qbank-section">
        <div class="qbank-section-head">
          <h3>Complete Course Question Index (${filteredEntries.length} matching groups)</h3>
          <span class="badge badge-template">All 5 Sheets &amp; 12 Past Exams</span>
        </div>
        ${groupsHtml || '<div class="qbank-empty">No indexed entries match the current filter.</div>'}
      </div>
    `;

    return cardsSectionHtml + indexSectionHtml;
  }

  function bindQuestionBankResultsEvents(resultsEl) {
    resultsEl.querySelectorAll("[data-lb-src]").forEach((btn) => {
      btn.addEventListener("click", () => {
        openLightbox(btn.getAttribute("data-lb-src"), btn.getAttribute("data-lb-cap") || "Exam Page");
      });
    });

    resultsEl.querySelectorAll("[data-nav-unit]").forEach((btn) => {
      btn.addEventListener("click", () => {
        openUnit(btn.getAttribute("data-nav-unit"), Number(btn.getAttribute("data-nav-page") || 1));
      });
    });

    resultsEl.querySelectorAll("[data-toggle-practiced]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const cid = btn.getAttribute("data-toggle-practiced");
        toggleQuestionPracticed(cid);
        refreshQuestionBankResults();
      });
    });

    resultsEl.querySelectorAll(".exam-solution-details").forEach((det) => {
      det.addEventListener("toggle", () => {
        const cid = det.getAttribute("data-card-id");
        if (!cid) return;
        if (det.open) openExamDetails.add(cid);
        else openExamDetails.delete(cid);
      });
    });
  }

  function refreshQuestionBankResults() {
    const qb = getQuestionBank();
    const totalCards = qb.practiceCards.length;
    const practicedCount = qb.practiceCards.filter((c) => isQuestionPracticed(c.id)).length;
    const unpracticedCount = Math.max(0, totalCards - practicedCount);
    const countBadge = document.getElementById("qb-practiced-badge");
    if (countBadge) {
      countBadge.textContent = `${practicedCount} Practiced · ${unpracticedCount} Remaining of ${totalCards}`;
    }
    const statusAllBtn = document.querySelector('[data-qb-status="all"]');
    const statusUnBtn = document.querySelector('[data-qb-status="unpracticed"]');
    const statusPrBtn = document.querySelector('[data-qb-status="practiced"]');
    if (statusAllBtn) statusAllBtn.textContent = `All (${totalCards})`;
    if (statusUnBtn) statusUnBtn.textContent = `Not Practiced (${unpracticedCount})`;
    if (statusPrBtn) statusPrBtn.textContent = `Practiced (${practicedCount})`;

    const resultsEl = document.getElementById("qbank-results");
    if (!resultsEl) return;
    resultsEl.innerHTML = buildQuestionBankResultsHtml();
    bindQuestionBankResultsEvents(resultsEl);
    renderMath(resultsEl);
  }

  function renderQuestionBank() {
    const qb = getQuestionBank();
    const totalCards = qb.practiceCards.length;
    const practicedCount = qb.practiceCards.filter((c) => isQuestionPracticed(c.id)).length;
    const unpracticedCount = Math.max(0, totalCards - practicedCount);

    const topicOptionsHtml = [
      `<option value="all" ${qbTopicFilter === "all" ? "selected" : ""}>All Topics (${qb.topics.length})</option>`,
      ...qb.topics.map((t) => {
        const cnt = qb.indexEntries.filter((e) => e.topicId === t.id).length;
        return `<option value="${escapeHtml(t.id)}" ${qbTopicFilter === t.id ? "selected" : ""}>${escapeHtml(t.label)} (${cnt})</option>`;
      })
    ].join("");

    const dupHtml =
      Array.isArray(qb.duplicatesNote) && qb.duplicatesNote.length
        ? `<details class="qbank-dup-details">
            <summary>Duplicate &amp; Solution-Pack Notes (${qb.duplicatesNote.length} items — save study time)</summary>
            <ul>
              ${qb.duplicatesNote.map((n) => `<li>${escapeHtml(n)}</li>`).join("")}
            </ul>
          </details>`
        : "";

    appRoot.innerHTML = `
      <section class="unit-header">
        <div class="unit-header-top">
          <div class="breadcrumb">
            <button id="btn-back-dash" class="btn btn-ghost btn-sm">← Dashboard</button>
            <strong>Exam &amp; Sheet Bank</strong>
            <span id="qb-practiced-badge" class="badge badge-ready">${practicedCount} Practiced · ${unpracticedCount} Remaining of ${totalCards}</span>
          </div>
        </div>
        ${dupHtml}
      </section>

      <section class="qbank-controls">
        <div class="qbank-control-row">
          <div class="segmented qbank-status-seg" role="group" aria-label="Filter by practiced status">
            <button data-qb-status="all" class="${qbStatusFilter === "all" ? "active" : ""}">All (${totalCards})</button>
            <button data-qb-status="unpracticed" class="${qbStatusFilter === "unpracticed" ? "active" : ""}">Not Practiced (${unpracticedCount})</button>
            <button data-qb-status="practiced" class="${qbStatusFilter === "practiced" ? "active" : ""}">Practiced (${practicedCount})</button>
          </div>
          <div class="segmented" role="group" aria-label="Filter by source type">
            <button data-qb-type="all" class="${qbTypeFilter === "all" ? "active" : ""}">All</button>
            <button data-qb-type="sheet" class="${qbTypeFilter === "sheet" ? "active" : ""}">Sheet</button>
            <button data-qb-type="mid" class="${qbTypeFilter === "mid" ? "active" : ""}">Mid</button>
            <button data-qb-type="final" class="${qbTypeFilter === "final" ? "active" : ""}">Final</button>
          </div>
        </div>
        <div class="qbank-control-row" style="margin-top:8px;">
          <select id="qb-topic-select" class="qbank-select" aria-label="Filter by topic">${topicOptionsHtml}</select>
          <input id="qb-search-input" class="qbank-search" type="search" placeholder="Search question #, keyword, or exam..." value="${escapeHtml(qbSearch)}" />
        </div>
      </section>

      <div id="qbank-results"></div>
    `;

    document.getElementById("btn-back-dash").addEventListener("click", openDashboard);

    const topicSel = document.getElementById("qb-topic-select");
    if (topicSel) {
      topicSel.addEventListener("change", () => {
        qbTopicFilter = topicSel.value;
        refreshQuestionBankResults();
      });
    }

    appRoot.querySelectorAll("[data-qb-status]").forEach((btn) => {
      btn.addEventListener("click", () => {
        qbStatusFilter = btn.getAttribute("data-qb-status") || "all";
        appRoot.querySelectorAll("[data-qb-status]").forEach((b) => b.classList.toggle("active", b === btn));
        refreshQuestionBankResults();
      });
    });

    appRoot.querySelectorAll("[data-qb-type]").forEach((btn) => {
      btn.addEventListener("click", () => {
        qbTypeFilter = btn.getAttribute("data-qb-type") || "all";
        appRoot.querySelectorAll("[data-qb-type]").forEach((b) => b.classList.toggle("active", b === btn));
        refreshQuestionBankResults();
      });
    });

    const searchInput = document.getElementById("qb-search-input");
    if (searchInput) {
      searchInput.addEventListener("input", () => {
        qbSearch = searchInput.value;
        refreshQuestionBankResults();
      });
    }

    refreshQuestionBankResults();
  }

  // ---------------- Pomodoro Study Timer ----------------
  const pomoWidget = document.getElementById("pomo-widget");
  const pomoToggleBtn = document.getElementById("pomo-toggle-btn");
  const pomoMiniTime = document.getElementById("pomo-mini-time");
  const pomoMiniPhase = document.getElementById("pomo-mini-phase");
  const pomoMiniPlay = document.getElementById("pomo-mini-play");
  const pomoPanel = document.getElementById("pomo-panel");
  const pomoContextEl = document.getElementById("pomo-context");
  const pomoCloseBtn = document.getElementById("pomo-close");
  const pomoDisplayTime = document.getElementById("pomo-display-time");
  const pomoBarFill = document.getElementById("pomo-bar-fill");
  const pomoCycleDots = document.getElementById("pomo-cycle-dots");
  const pomoStartBtn = document.getElementById("pomo-start-btn");
  const pomoResetBtn = document.getElementById("pomo-reset-btn");
  const pomoSkipBtn = document.getElementById("pomo-skip-btn");
  const pomoInFocus = document.getElementById("pomo-in-focus");
  const pomoInShort = document.getElementById("pomo-in-short");
  const pomoInLong = document.getElementById("pomo-in-long");
  const pomoInCycle = document.getElementById("pomo-in-cycle");
  const pomoOptSound = document.getElementById("pomo-opt-sound");
  const pomoOptAuto = document.getElementById("pomo-opt-auto");
  const pomoTestSound = document.getElementById("pomo-test-sound");
  const pomoStatsToday = document.getElementById("pomo-stats-today");
  const pomoStatsTotal = document.getElementById("pomo-stats-total");

  function ensurePomoState() {
    if (!state.pomodoro || typeof state.pomodoro !== "object") {
      state.pomodoro = defaultPomodoroState();
    }
    const today = localDateKey();
    if (state.pomodoro.lastDate !== today) {
      state.pomodoro.completedToday = 0;
      state.pomodoro.focusMinutesToday = 0;
      state.pomodoro.lastDate = today;
    }
    return state.pomodoro;
  }

  function formatMmSs(totalSec) {
    const s = Math.max(0, Math.round(totalSec));
    const mm = String(Math.floor(s / 60)).padStart(2, "0");
    const ss = String(s % 60).padStart(2, "0");
    return `${mm}:${ss}`;
  }

  function pomoPhaseLabel(mode) {
    if (mode === "short") return "Short Break";
    if (mode === "long") return "Long Break";
    return "Focus";
  }

  function pomoShortPhaseLabel(mode) {
    if (mode === "short") return "Short";
    if (mode === "long") return "Long";
    return "Focus";
  }

  function getStudyContextLabel() {
    if (route.view === "unit") {
      const meta = getUnitMeta(route.unitId);
      const shortTitle = meta ? meta.title.split("—")[0].trim() : route.unitId;
      return `${shortTitle} · p.${route.page}`;
    }
    if (route.view === "qbank") {
      return "Exam Question Bank";
    }
    return "Course Dashboard";
  }

  function playPomoChime() {
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      if (!pomoAudioCtx) pomoAudioCtx = new AudioCtx();
      if (pomoAudioCtx.state === "suspended" && typeof pomoAudioCtx.resume === "function") {
        pomoAudioCtx.resume().catch(() => {});
      }
      const now = pomoAudioCtx.currentTime;
      const notes = [523.25, 659.25, 783.99];
      notes.forEach((freq, idx) => {
        const osc = pomoAudioCtx.createOscillator();
        const gain = pomoAudioCtx.createGain();
        const t0 = now + idx * 0.14;
        osc.type = "sine";
        osc.frequency.setValueAtTime(freq, t0);
        gain.gain.setValueAtTime(0.0001, t0);
        gain.gain.exponentialRampToValueAtTime(0.16, t0 + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.28);
        osc.connect(gain);
        gain.connect(pomoAudioCtx.destination);
        osc.start(t0);
        osc.stop(t0 + 0.3);
      });
    } catch (_err) {
      // Ignore Web Audio errors when autoplay is restricted
    }
  }

  function stopPomoInterval() {
    if (pomoTicker !== null) {
      clearInterval(pomoTicker);
      pomoTicker = null;
    }
  }

  function updatePomoTitleAndProgress() {
    const p = ensurePomoState();
    const timeStr = formatMmSs(p.remainingSec);
    const phaseName = pomoPhaseLabel(p.mode);
    if (pomoMiniTime) pomoMiniTime.textContent = timeStr;
    if (pomoMiniPhase) pomoMiniPhase.textContent = pomoShortPhaseLabel(p.mode);
    if (pomoDisplayTime) pomoDisplayTime.textContent = timeStr;

    const totalModeSec = Math.max(1, pomoModeDurationSec(p, p.mode));
    const elapsedPct = Math.max(0, Math.min(100, Math.round(((totalModeSec - p.remainingSec) / totalModeSec) * 100)));
    if (pomoBarFill) pomoBarFill.style.width = `${elapsedPct}%`;

    document.title = p.running ? `${timeStr} · ${phaseName} — EE 241` : BASE_PAGE_TITLE;
  }

  function updatePomoUI() {
    const p = ensurePomoState();
    updatePomoTitleAndProgress();

    if (pomoWidget) {
      pomoWidget.setAttribute("data-phase", p.mode);
      pomoWidget.classList.toggle("is-running", p.running);
    }
    if (pomoPanel) {
      pomoPanel.setAttribute("data-phase", p.mode);
      pomoPanel.classList.toggle("is-running", p.running);
    }
    if (pomoMiniPlay) {
      pomoMiniPlay.textContent = p.running ? "⏸" : "▶";
      pomoMiniPlay.title = p.running ? "Pause Pomodoro" : "Start Pomodoro";
    }
    if (pomoStartBtn) {
      pomoStartBtn.textContent = p.running ? "Pause" : "Start";
    }
    if (pomoContextEl) {
      pomoContextEl.textContent = getStudyContextLabel();
    }

    if (pomoPanel) {
      pomoPanel.querySelectorAll("[data-pomo-mode]").forEach((btn) => {
        btn.classList.toggle("active", btn.getAttribute("data-pomo-mode") === p.mode);
      });
    }

    if (pomoCycleDots) {
      const dots = [];
      for (let i = 0; i < p.sessionsPerCycle; i++) {
        dots.push(`<span class="pomo-cycle-dot ${i < p.cycleCount ? "done" : ""}"></span>`);
      }
      pomoCycleDots.innerHTML = dots.join("");
    }

    if (pomoInFocus && document.activeElement !== pomoInFocus) pomoInFocus.value = String(p.focusMin);
    if (pomoInShort && document.activeElement !== pomoInShort) pomoInShort.value = String(p.shortMin);
    if (pomoInLong && document.activeElement !== pomoInLong) pomoInLong.value = String(p.longMin);
    if (pomoInCycle && document.activeElement !== pomoInCycle) pomoInCycle.value = String(p.sessionsPerCycle);
    if (pomoOptSound) pomoOptSound.checked = Boolean(p.sound);
    if (pomoOptAuto) pomoOptAuto.checked = Boolean(p.autoStart);
    if (pomoStatsToday) {
      const sWord = p.completedToday === 1 ? "session" : "sessions";
      pomoStatsToday.textContent = `Today: ${p.completedToday} ${sWord} · ${p.focusMinutesToday} min`;
    }
    if (pomoStatsTotal) {
      pomoStatsTotal.textContent = `Total: ${p.totalCompleted}`;
    }
  }

  function completePomoPhase(skipped) {
    const p = ensurePomoState();
    let msg = "";

    if (!skipped && p.sound) {
      playPomoChime();
    }

    if (p.mode === "focus") {
      if (!skipped) {
        p.completedToday += 1;
        p.totalCompleted += 1;
        p.focusMinutesToday += p.focusMin;
        p.cycleCount += 1;
        if (p.cycleCount >= p.sessionsPerCycle) {
          p.cycleCount = 0;
          p.mode = "long";
          msg = "Focus complete! Time for a Long Break.";
        } else {
          p.mode = "short";
          msg = "Focus complete! Time for a Short Break.";
        }
      } else {
        p.mode = p.cycleCount + 1 >= p.sessionsPerCycle ? "long" : "short";
      }
    } else {
      p.mode = "focus";
      if (!skipped) msg = "Break finished! Ready to focus.";
    }

    p.remainingSec = pomoModeDurationSec(p, p.mode);
    if (!skipped && p.autoStart) {
      p.running = true;
      p.endAt = Date.now() + p.remainingSec * 1000;
      syncPomoTicker();
    } else {
      p.running = false;
      p.endAt = 0;
      stopPomoInterval();
    }

    saveState();
    updatePomoUI();
    if (msg) showToast(msg);
  }

  function tickPomo() {
    const p = ensurePomoState();
    if (!p.running) {
      stopPomoInterval();
      return;
    }
    const leftMs = p.endAt - Date.now();
    if (leftMs <= 0) {
      completePomoPhase(false);
      return;
    }
    const nextSec = Math.max(1, Math.ceil(leftMs / 1000));
    if (nextSec !== p.remainingSec) {
      p.remainingSec = nextSec;
      updatePomoTitleAndProgress();
    }
  }

  function syncPomoTicker() {
    const p = ensurePomoState();
    stopPomoInterval();
    if (p.running) {
      if (!p.endAt || p.endAt <= Date.now()) {
        p.endAt = Date.now() + p.remainingSec * 1000;
      }
      pomoTicker = setInterval(tickPomo, 250);
    }
  }

  function startPomo() {
    const p = ensurePomoState();
    if (p.running) return;
    p.running = true;
    p.remainingSec = Math.max(1, p.remainingSec || pomoModeDurationSec(p, p.mode));
    p.endAt = Date.now() + p.remainingSec * 1000;
    syncPomoTicker();
    saveState();
    updatePomoUI();
  }

  function pausePomo() {
    const p = ensurePomoState();
    if (!p.running) return;
    p.remainingSec = Math.max(1, Math.ceil((p.endAt - Date.now()) / 1000));
    p.running = false;
    p.endAt = 0;
    stopPomoInterval();
    saveState();
    updatePomoUI();
  }

  function togglePomoRun() {
    const p = ensurePomoState();
    if (p.running) pausePomo();
    else startPomo();
  }

  function resetPomo() {
    const p = ensurePomoState();
    p.running = false;
    p.endAt = 0;
    p.remainingSec = pomoModeDurationSec(p, p.mode);
    stopPomoInterval();
    saveState();
    updatePomoUI();
  }

  function switchPomoMode(nextMode) {
    if (!["focus", "short", "long"].includes(nextMode)) return;
    const p = ensurePomoState();
    p.mode = nextMode;
    p.running = false;
    p.endAt = 0;
    p.remainingSec = pomoModeDurationSec(p, nextMode);
    stopPomoInterval();
    saveState();
    updatePomoUI();
  }

  function setPomoPanelOpen(open) {
    pomoOpen = Boolean(open);
    if (pomoPanel) {
      pomoPanel.classList.toggle("hidden", !pomoOpen);
    }
    if (pomoOpen) updatePomoUI();
  }

  function openReview30() {
    route = { view: "review30", unitId: route.unitId, page: route.page };
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function renderReview30() {
    const r = window.STUDY_APP_REVIEW30;
    const arMode = isAr();
    if (!r) {
      appRoot.innerHTML = `<div class="block-card"><h4>Review data not loaded.</h4></div>`;
      return;
    }

    const qb = getQuestionBank();
    const cards = qb.practiceCards || [];
    const idxEntries = qb.indexEntries || [];
    const readyUnits = manifest.units.filter((u) => u.status === "ready");
    const totalMid = cards.filter((c) => c.examType === "mid").length;
    const totalFinal = cards.filter((c) => c.examType === "final").length;
    const idxReady = idxEntries.filter((e) => e.status === "ready").length;
    const idxOther = idxEntries.length - idxReady;

    const whyCardsHtml = (r.whyCheatSheet || [])
      .map(
        (w) => `
      <article class="review30-card${arMode ? " is-ar" : ""}">
        <h4 style="margin:0;color:var(--accent);font-size:0.95rem;">${escapeHtml(arMode ? w.titleAr : w.titleEn)}</h4>
        <div style="font-size:0.9rem;">${formatInlineMarkdown(arMode ? w.bodyAr : w.bodyEn)}</div>
      </article>`
      )
      .join("");

    const blocksHtml = (r.blocks || [])
      .map((b) => {
        const fHtml = (b.formulas || [])
          .map(
            (f) => `<div class="formula-item"><div class="formula-label">${formatInlineMarkdown(f.label)}</div><div>$$${escapeHtml(f.latex)}$$</div></div>`
          )
          .join("");
        const traps = arMode ? b.trapsAr || [] : b.trapsEn || [];
        return `
      <article class="review30-card${arMode ? " is-ar" : ""}">
        <div class="review30-head">
          <strong style="font-size:1rem;">${escapeHtml(arMode ? b.titleAr : b.titleEn)}</strong>
          <span class="review30-time">${escapeHtml(b.time)}</span>
        </div>
        <div class="formula-grid">${fHtml}</div>
        <div class="why-card" style="margin:4px 0 0;">
          <h4>${t("WHY It Works", "ليه كده؟")}</h4>
          <div>${formatInlineMarkdown(arMode ? b.whyAr : b.whyEn)}</div>
        </div>
        <ul style="margin:4px 0 0;padding-${arMode ? "right" : "left"}:18px;font-size:0.86rem;">
          ${traps.map((tr) => `<li>${formatInlineMarkdown(tr)}</li>`).join("")}
        </ul>
        <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:auto;padding-top:6px;">
          <button class="btn btn-primary btn-sm" data-nav-unit="${escapeHtml(b.unitId)}" data-nav-page="${b.page}">${t("Open Unit", "افتح الـ Unit")} →</button>
          <button class="btn btn-ghost btn-sm" data-open-qbank="${escapeHtml(b.qbankTopic)}">${t("Matching Exam Qs", "أسئلة الامتحانات")}</button>
        </div>
      </article>`;
      })
      .join("");

    const distRowsHtml = readyUnits
      .map((u) => {
        const unitCards = cards.filter((c) => c.mappedSection === u.id);
        const midC = unitCards.filter((c) => c.examType === "mid").length;
        const finC = unitCards.filter((c) => c.examType === "final").length;
        const doneC = getCompletedSet(u.id).size;
        return `
      <tr>
        <td><strong>${escapeHtml(u.title.split("—")[0].trim())}</strong></td>
        <td>${u.pages}</td>
        <td>${doneC}/${u.pages}</td>
        <td>${midC}</td>
        <td>${finC}</td>
        <td><button class="btn btn-ghost btn-sm" data-nav-unit="${escapeHtml(u.id)}" data-nav-page="1">${t("Open", "افتح")}</button></td>
      </tr>`;
      })
      .join("");

    appRoot.innerHTML = `
      <section class="unit-header">
        <div class="unit-header-top">
          <div class="breadcrumb">
            <button id="btn-back-dash" class="btn btn-ghost btn-sm">← ${t("Dashboard", "الرئيسية")}</button>
            <strong>${escapeHtml(arMode ? r.titleAr : r.titleEn)}</strong>
          </div>
          <div class="unit-toolbar">
            <button id="btn-start-r30-timer" class="btn btn-primary btn-sm" type="button">⏱ ${t("Start 30:00 Timer", "ابدأ تايمر 30 دقيقة")}</button>
            <button class="btn btn-ghost btn-sm" data-open-qbank="all">${t("Full Exam Bank", "بنك الامتحانات كامل")}</button>
          </div>
        </div>
        <p style="margin:8px 0 0;color:var(--text-muted);font-size:0.9rem;">${escapeHtml(arMode ? r.subtitleAr : r.subtitleEn)}</p>
        <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px;">
          <span class="badge badge-ready">${readyUnits.length} Ready Units</span>
          <span class="badge badge-mid">${totalMid} Midterm Cards</span>
          <span class="badge badge-final">${totalFinal} Final Cards</span>
          <span class="badge badge-cat">${idxReady} / ${idxEntries.length} Exam Index Groups Ready (${idxOther} Coupled Coils/Fourier)</span>
        </div>
      </section>

      <h3 style="margin:18px 0 10px;">${t("Universal WHY Cheat Sheet (Series vs Parallel · Multiply vs Divide · OC vs SC)", "ملخص ليه عملنا كده (Series/Parallel · ضرب/قسمة · OC/SC)")}</h3>
      <section class="review30-grid">${whyCardsHtml}</section>

      <h3 style="margin:18px 0 10px;">${t("30-Minute Timed Pre-Exam Walkthrough", "خطة مراجعة الـ 30 دقيقة قبل الامتحان")}</h3>
      <section class="review30-grid">${blocksHtml}</section>

      <h3 style="margin:18px 0 10px;">${t("Exam &amp; Page Distribution Across All Ready Units", "توزيعة أسئلة الميد والفاينال على كل الـ Units")}</h3>
      <div class="dist-table-wrap">
        <table class="dist-table">
          <thead>
            <tr>
              <th>Unit</th>
              <th>Pages</th>
              <th>Done</th>
              <th>Midterm Qs</th>
              <th>Final Qs</th>
              <th>Jump</th>
            </tr>
          </thead>
          <tbody>${distRowsHtml}</tbody>
        </table>
      </div>
    `;

    const backBtn = document.getElementById("btn-back-dash");
    if (backBtn) backBtn.addEventListener("click", openDashboard);

    const timerBtn = document.getElementById("btn-start-r30-timer");
    if (timerBtn) {
      timerBtn.addEventListener("click", () => {
        const p = ensurePomoState();
        p.mode = "focus";
        p.focusMin = 30;
        p.remainingSec = 30 * 60;
        p.running = true;
        p.endAt = Date.now() + 30 * 60 * 1000;
        syncPomoTicker();
        saveState();
        updatePomoUI();
        showToast(t("30-minute review timer started!", "تايمر الـ 30 دقيقة بدأ! يلا بينا 💪"));
      });
    }

    appRoot.querySelectorAll("[data-nav-unit]").forEach((btn) => {
      btn.addEventListener("click", () => {
        openUnit(btn.getAttribute("data-nav-unit"), Number(btn.getAttribute("data-nav-page") || 1));
      });
    });

    appRoot.querySelectorAll("[data-open-qbank]").forEach((btn) => {
      btn.addEventListener("click", () => {
        openQuestionBank(btn.getAttribute("data-open-qbank") || "all");
      });
    });

    typesetMath(appRoot);
  }

  function render() {
    updateOverallHeader();
    if (route.view === "unit") {
      renderUnitView();
    } else if (route.view === "qbank") {
      renderQuestionBank();
    } else if (route.view === "review30") {
      renderReview30();
    } else {
      renderDashboard();
    }
    updatePomoUI();
  }

  function setMoreMenuOpen(open) {
    moreMenuOpen = Boolean(open);
    if (moreMenuPanel) moreMenuPanel.classList.toggle("hidden", !moreMenuOpen);
    if (btnMoreMenu) btnMoreMenu.setAttribute("aria-expanded", moreMenuOpen ? "true" : "false");
  }

  if (btnMoreMenu && moreMenuPanel) {
    btnMoreMenu.addEventListener("click", (e) => {
      e.stopPropagation();
      setMoreMenuOpen(!moreMenuOpen);
    });
    moreMenuPanel.addEventListener("click", (e) => {
      const item = e.target.closest(".more-menu-item");
      if (item && item.tagName === "BUTTON") {
        setMoreMenuOpen(false);
      }
    });
    document.addEventListener("click", (e) => {
      if (moreMenuOpen && !moreMenuPanel.contains(e.target) && !btnMoreMenu.contains(e.target)) {
        setMoreMenuOpen(false);
      }
    });
  }
  if (btnMenuResume) {
    btnMenuResume.addEventListener("click", () => {
      const lv = state.lastVisited || { unitId: "sec1", page: 1 };
      openUnit(lv.unitId, lv.page);
    });
  }
  if (btnMenuReview30) {
    btnMenuReview30.addEventListener("click", openReview30);
  }
  if (inputImport) {
    inputImport.addEventListener("change", () => setMoreMenuOpen(false));
  }

  // Global Header & Lightbox Events
  btnHome.addEventListener("click", openDashboard);
  if (btnReview30) {
    btnReview30.addEventListener("click", openReview30);
  }
  if (btnQBank) {
    btnQBank.addEventListener("click", () => openQuestionBank());
  }

  btnResume.addEventListener("click", () => {
    const lv = state.lastVisited || { unitId: "sec1", page: 1 };
    openUnit(lv.unitId, lv.page);
  });

  btnTheme.addEventListener("click", () => {
    state.theme = state.theme === "dark" ? "light" : "dark";
    saveState();
    applyTheme();
  });

  btnExport.addEventListener("click", () => {
    const payload = JSON.stringify(state, null, 2);
    const blob = new Blob([payload], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "ee241-study-progress.json";
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    showToast("Exported progress JSON.");
  });

  inputImport.addEventListener("change", (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result));
        if (!parsed || typeof parsed !== "object" || typeof parsed.completed !== "object") {
          throw new Error("Invalid format");
        }
        state = {
          completed: parsed.completed || {},
          notes: parsed.notes || {},
          practicedQuestions: parsed.practicedQuestions && typeof parsed.practicedQuestions === "object" ? parsed.practicedQuestions : {},
          lastVisited: parsed.lastVisited || { unitId: "sec1", page: 1 },
          theme: parsed.theme === "light" ? "light" : "dark",
          lang: parsed.lang === "ar" ? "ar" : "en",
          viewMode: ["split", "study", "original"].includes(parsed.viewMode) ? parsed.viewMode : "split",
          autoSync: parsed.autoSync !== false,
          pomodoro: normalizePomodoro(parsed.pomodoro),
          updatedAt: Number(parsed.updatedAt) || Date.now()
        };
        saveState();
        applyTheme();
        syncPomoTicker();
        render();
        showToast("Imported progress successfully.");
      } catch (_err) {
        showToast("Invalid progress JSON file.");
      } finally {
        inputImport.value = "";
      }
    };
    reader.readAsText(file);
  });

  btnReset.addEventListener("click", () => {
    if (!window.confirm("Reset all completed pages and personal notes? This cannot be undone.")) return;
    state = structuredCloneSafe(defaultState);
    state.pomodoro = defaultPomodoroState();
    state.updatedAt = Date.now();
    stopPomoInterval();
    saveState({ skipTimestamp: true });
    applyTheme();
    render();
    showToast("Progress reset.");
  });

  lbZoomIn.addEventListener("click", () => {
    lbZoom += 25;
    applyLightboxZoom();
  });
  lbZoomOut.addEventListener("click", () => {
    lbZoom -= 25;
    applyLightboxZoom();
  });
  lbZoomReset.addEventListener("click", () => {
    lbZoom = 100;
    applyLightboxZoom();
  });
  lbClose.addEventListener("click", closeLightbox);
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox || e.target.id === "lightbox-stage") closeLightbox();
  });

  // Pomodoro Event Bindings
  if (pomoToggleBtn) {
    pomoToggleBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      setPomoPanelOpen(!pomoOpen);
    });
  }
  // ---------------- Focus Guard (cv2/MediaPipe + Tab Guard + Red Screen + Ctrl+J+K + Password 1234) ----------------
  const FOCUS_UNLOCK_PWD = "1234";
  const FOCUS_AWAY_THRESHOLD_SEC = 30;
  const EGYPTIAN_JOKES = [
    "يا عم إنت بتبص في الموبايل ليه؟ الامتحان مش هيبعتلك WhatsApp بالإجابات 😂",
    "المذاكرة بتناديك وإنت عاملها Seen… بس خلي بالك الـ deadline بيعملك Block 💀",
    "خمس دقايق كمان؟ معروفة عند المصريين: 5 دقايق = 3 ساعات وفي الآخر تنام 😭",
    "إنت فاكر الـ capacitor هيشحن لوحده؟ ارجع ذاكر بدل ما تجيب zero في الـ circuit ⚡",
    "الـ scrolling ده مش هيطلعلك transfer function، ركّز يا هندسة 😅",
    "كل ما تبص بعيد، في طالب في الدفعة بيحل مسألة زيادة… إلحق نفسك! 🏃",
    "الموبايل مش هيديك درجة رأفة، الدكتور هو اللي هيديك… ولا بلاش نقول 👀",
    "بُكرة أذاكر؟ ده إنت لو كنت بتجمع أرباح من كلمة (بُكرة) كنت بقيت مليونير 💸",
    "سيب الـ tab دي حالاً! الميدترم والفاينال بيضحكوا عليك دلوقتي في الزاوية 🫣",
    "يا هندسة الـ Laplace مش صعب… اللي صعب إنك تقعد 25 دقيقة من غير ما تفتح Reel! 📱",
    "تحب أكتبلك في الشهادة: ممتاز في فتح الـ Tabs ومقبول في الكهربا؟ 😂",
    "رجّع عينك للشاشة، الكورس ده محتاج تركيز مش vibes 🔋",
    "حتى الـ op-amp زهق من كتر ما إنت بتعمل saturation للراحة بتاعتك! 🔌",
    "مبروك كسبت جايزة (أطول استراحة في التاريخ) — ارجع كمل الـ Pomodoro بقى! 🏆",
    "لو كانت المماطلة مادة في الجامعة كنت جبت فيها A+ من غير ما تذاكر! 🎓"
  ];

  const pomoOptGuard = document.getElementById("pomo-opt-guard");
  const pomoGuardStatus = document.getElementById("pomo-guard-status");
  const pomoTestLockBtn = document.getElementById("pomo-test-lock");
  const focusLockOverlay = document.getElementById("focus-lock-overlay");
  const focusLockReason = document.getElementById("focus-lock-reason");
  const focusLockMeta = document.getElementById("focus-lock-meta");
  const focusLockJoke = document.getElementById("focus-lock-joke");
  const focusLockBackBtn = document.getElementById("focus-lock-back");
  const focusLockPwInput = document.getElementById("focus-lock-pw");
  const focusLockUnlockBtn = document.getElementById("focus-lock-unlock-btn");
  const focusLockPwError = document.getElementById("focus-lock-pw-error");
  const keyCtrlEl = document.getElementById("key-ctrl");
  const keyJEl = document.getElementById("key-j");
  const keyKEl = document.getElementById("key-k");

  const focusPwModal = document.getElementById("focus-pw-modal");
  const focusPwActionLabel = document.getElementById("focus-pw-action-label");
  const focusPwJoke = document.getElementById("focus-pw-joke");
  const focusPwInput = document.getElementById("focus-pw-input");
  const focusPwModalError = document.getElementById("focus-pw-modal-error");
  const focusPwCloseBtn = document.getElementById("focus-pw-close");
  const focusPwCancelBtn = document.getElementById("focus-pw-cancel");
  const focusPwConfirmBtn = document.getElementById("focus-pw-confirm");

  let focusLockActive = false;
  let focusLockSource = ""; // "cam" | "tab" | "test"
  let focusAlarmTimer = null;
  let focusGuardPollTimer = null;
  let tabAwaySince = 0;
  let tabCheckTimer = null;
  let camFocusedStreak = 0;
  let pendingUnlockAction = null;
  let lastJokeIdx = -1;
  const heldSnoozeKeys = { ctrl: false, j: false, k: false };

  function pickRandomJoke() {
    let idx = Math.floor(Math.random() * EGYPTIAN_JOKES.length);
    if (idx === lastJokeIdx && EGYPTIAN_JOKES.length > 1) {
      idx = (idx + 1) % EGYPTIAN_JOKES.length;
    }
    lastJokeIdx = idx;
    return EGYPTIAN_JOKES[idx];
  }

  function isFocusLockEnforced() {
    const p = ensurePomoState();
    return Boolean(p.focusGuard && p.mode === "focus" && p.running);
  }

  function isSnoozeHeld() {
    return heldSnoozeKeys.ctrl && heldSnoozeKeys.j && heldSnoozeKeys.k;
  }

  function updateSnoozeKeyUI() {
    if (keyCtrlEl) keyCtrlEl.classList.toggle("active", heldSnoozeKeys.ctrl);
    if (keyJEl) keyJEl.classList.toggle("active", heldSnoozeKeys.j);
    if (keyKEl) keyKEl.classList.toggle("active", heldSnoozeKeys.k);
    if (focusLockOverlay) {
      focusLockOverlay.classList.toggle("snoozed", focusLockActive && isSnoozeHeld());
    }
  }

  function emitAlarmBeep() {
    if (!focusLockActive || isSnoozeHeld()) return;
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      if (!pomoAudioCtx) pomoAudioCtx = new AudioCtx();
      if (pomoAudioCtx.state === "suspended" && typeof pomoAudioCtx.resume === "function") {
        pomoAudioCtx.resume().catch(() => {});
      }
      const now = pomoAudioCtx.currentTime;
      const osc = pomoAudioCtx.createOscillator();
      const gain = pomoAudioCtx.createGain();
      osc.type = "sawtooth";
      osc.frequency.setValueAtTime(880, now);
      osc.frequency.linearRampToValueAtTime(620, now + 0.18);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(0.18, now + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.28);
      osc.connect(gain);
      gain.connect(pomoAudioCtx.destination);
      osc.start(now);
      osc.stop(now + 0.3);
    } catch (_err) {}
  }

  function playWrongPwBuzz() {
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      if (!pomoAudioCtx) pomoAudioCtx = new AudioCtx();
      const now = pomoAudioCtx.currentTime;
      const osc = pomoAudioCtx.createOscillator();
      const gain = pomoAudioCtx.createGain();
      osc.type = "square";
      osc.frequency.setValueAtTime(160, now);
      osc.frequency.linearRampToValueAtTime(110, now + 0.24);
      gain.gain.setValueAtTime(0.12, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.28);
      osc.connect(gain);
      gain.connect(pomoAudioCtx.destination);
      osc.start(now);
      osc.stop(now + 0.3);
    } catch (_err) {}
  }

  function startFocusAlarm() {
    if (focusAlarmTimer !== null) return;
    emitAlarmBeep();
    focusAlarmTimer = setInterval(emitAlarmBeep, 1150);
  }

  function stopFocusAlarm() {
    if (focusAlarmTimer !== null) {
      clearInterval(focusAlarmTimer);
      focusAlarmTimer = null;
    }
  }

  function showFocusLock(source, titleText, metaText) {
    focusLockActive = true;
    focusLockSource = source;
    if (focusLockReason) focusLockReason.textContent = titleText;
    if (focusLockMeta) focusLockMeta.textContent = metaText;
    if (focusLockJoke) focusLockJoke.textContent = pickRandomJoke();
    if (focusLockPwError) {
      focusLockPwError.textContent = "";
      focusLockPwError.classList.add("hidden");
    }
    if (focusLockPwInput) focusLockPwInput.value = "";
    if (focusLockBackBtn) {
      focusLockBackBtn.classList.toggle("hidden", source === "cam");
    }
    if (focusLockOverlay) focusLockOverlay.classList.remove("hidden");
    updateSnoozeKeyUI();
    startFocusAlarm();
  }

  function hideFocusLock() {
    focusLockActive = false;
    focusLockSource = "";
    camFocusedStreak = 0;
    stopFocusAlarm();
    if (focusLockOverlay) {
      focusLockOverlay.classList.add("hidden");
      focusLockOverlay.classList.remove("snoozed");
    }
  }

  function openFocusPwModal(actionLabel, onUnlocked) {
    pendingUnlockAction = onUnlocked;
    if (focusPwActionLabel) focusPwActionLabel.textContent = actionLabel;
    if (focusPwJoke) focusPwJoke.textContent = pickRandomJoke();
    if (focusPwInput) focusPwInput.value = "";
    if (focusPwModalError) {
      focusPwModalError.textContent = "";
      focusPwModalError.classList.add("hidden");
    }
    if (focusPwModal) focusPwModal.classList.remove("hidden");
    setTimeout(() => { if (focusPwInput) focusPwInput.focus(); }, 60);
  }

  function closeFocusPwModal() {
    pendingUnlockAction = null;
    if (focusPwModal) focusPwModal.classList.add("hidden");
  }

  function guardFocusAction(actionLabel, actionFn) {
    if (isFocusLockEnforced()) {
      openFocusPwModal(actionLabel, actionFn);
      return;
    }
    actionFn();
  }

  function pollFocusGuardCamera() {
    if (!isLocalApiHost || !ensurePomoState().focusGuard || typeof window.fetch !== "function") {
      if (pomoGuardStatus) {
        pomoGuardStatus.textContent = isLocalApiHost
          ? "Focus Guard is off"
          : "Tab guard active (webcam guard requires PC start-focus-guard.bat)";
        pomoGuardStatus.className = "pomo-guard-status";
      }
      return;
    }

    fetch("http://127.0.0.1:8765/status", { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : null))
      .then((info) => {
        if (!info || typeof info !== "object") return;
        const threshold = Number(info.threshold) || FOCUS_AWAY_THRESHOLD_SEC;
        const awaySec = Number(info.awaySec) || 0;
        if (pomoGuardStatus) {
          if (!info.cameraOk) {
            pomoGuardStatus.textContent = `Cam error: ${info.reason || "unavailable"}`;
            pomoGuardStatus.className = "pomo-guard-status warn";
          } else if (info.state === "focused") {
            pomoGuardStatus.textContent = `Cam: FOCUSED (yaw ${info.yaw}°, pitch ${info.pitch}°)`;
            pomoGuardStatus.className = "pomo-guard-status connected";
          } else {
            pomoGuardStatus.textContent = `Cam: ${info.reason} (${Math.floor(awaySec)}/${threshold}s)`;
            pomoGuardStatus.className = "pomo-guard-status warn";
          }
        }

        if (!isFocusLockEnforced()) return;

        if (info.cameraOk && info.state === "focused") {
          camFocusedStreak += 1;
          if (focusLockActive && focusLockSource === "cam" && camFocusedStreak >= 2) {
            hideFocusLock();
            showToast("Good! Back in Focus mode 👍");
          }
        } else if (info.cameraOk && awaySec >= threshold) {
          camFocusedStreak = 0;
          if (!focusLockActive) {
            const title = info.state === "phone" ? "بتبص في الموبايل ولا إيه؟ 📱" : "ارجع بص على الشاشة! 👀";
            showFocusLock("cam", title, `${info.reason} · ${Math.floor(awaySec)}s / ${threshold}s`);
          } else if (focusLockSource === "cam" && focusLockMeta) {
            focusLockMeta.textContent = `${info.reason} · ${Math.floor(awaySec)}s / ${threshold}s`;
          }
        }
      })
      .catch(() => {
        if (pomoGuardStatus) {
          pomoGuardStatus.textContent = "Tab guard active · Run start-focus-guard.bat for webcam";
          pomoGuardStatus.className = "pomo-guard-status";
        }
      });
  }

  function startTabAwayCheck() {
    if (tabCheckTimer !== null) return;
    tabCheckTimer = setInterval(() => {
      if (!tabAwaySince || !isFocusLockEnforced()) {
        clearInterval(tabCheckTimer);
        tabCheckTimer = null;
        return;
      }
      const awaySec = (Date.now() - tabAwaySince) / 1000;
      if (awaySec >= FOCUS_AWAY_THRESHOLD_SEC && !focusLockActive) {
        showFocusLock("tab", "سيبت الـ Tab ليه يا هندسة؟ 🚨", `Switched tab / away for ${Math.floor(awaySec)}s`);
      } else if (focusLockActive && focusLockSource === "tab" && focusLockMeta) {
        focusLockMeta.textContent = `Switched tab / away for ${Math.floor(awaySec)}s`;
      }
    }, 1000);
  }

  if (pomoOptGuard) {
    pomoOptGuard.addEventListener("change", () => {
      const p = ensurePomoState();
      if (!pomoOptGuard.checked && p.mode === "focus" && p.running && p.focusGuard) {
        pomoOptGuard.checked = true;
        openFocusPwModal("Enter password to disable Focus Guard while focusing", () => {
          p.focusGuard = false;
          pomoOptGuard.checked = false;
          hideFocusLock();
          saveState();
          updatePomoUI();
          showToast("Focus Guard disabled.");
        });
        return;
      }
      p.focusGuard = pomoOptGuard.checked;
      if (!p.focusGuard) hideFocusLock();
      saveState();
      pollFocusGuardCamera();
    });
  }

  if (pomoTestLockBtn) {
    pomoTestLockBtn.addEventListener("click", () => {
      showFocusLock("test", "تجربة الـ Red Screen Alarm 🚨", "Hold Ctrl + J + K to snooze while holding · Password 1234 to close");
    });
  }

  if (focusLockBackBtn) {
    focusLockBackBtn.addEventListener("click", () => {
      tabAwaySince = 0;
      hideFocusLock();
      showToast("Back to studying! Keep going 💪");
    });
  }

  if (focusLockUnlockBtn) {
    focusLockUnlockBtn.addEventListener("click", () => {
      const val = focusLockPwInput ? focusLockPwInput.value.trim() : "";
      if (val === FOCUS_UNLOCK_PWD) {
        const p = ensurePomoState();
        p.running = false;
        p.endAt = 0;
        stopPomoInterval();
        hideFocusLock();
        saveState();
        updatePomoUI();
        showToast("Focus Mode paused (unlocked).");
      } else {
        playWrongPwBuzz();
        if (focusLockJoke) focusLockJoke.textContent = pickRandomJoke();
        if (focusLockPwError) {
          focusLockPwError.textContent = "Wrong password! ارجع ذاكر بقى 😂";
          focusLockPwError.classList.remove("hidden");
        }
      }
    });
  }

  if (focusLockPwInput && focusLockUnlockBtn) {
    focusLockPwInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter") focusLockUnlockBtn.click();
    });
  }

  if (focusPwCloseBtn) focusPwCloseBtn.addEventListener("click", closeFocusPwModal);
  if (focusPwCancelBtn) focusPwCancelBtn.addEventListener("click", closeFocusPwModal);
  if (focusPwConfirmBtn) {
    focusPwConfirmBtn.addEventListener("click", () => {
      const val = focusPwInput ? focusPwInput.value.trim() : "";
      if (val === FOCUS_UNLOCK_PWD) {
        const fn = pendingUnlockAction;
        closeFocusPwModal();
        if (typeof fn === "function") fn();
      } else {
        playWrongPwBuzz();
        if (focusPwJoke) focusPwJoke.textContent = pickRandomJoke();
        if (focusPwModalError) {
          focusPwModalError.textContent = "Wrong password! ركّز في المذاكرة 😂";
          focusPwModalError.classList.remove("hidden");
        }
      }
    });
  }
  if (focusPwInput && focusPwConfirmBtn) {
    focusPwInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter") focusPwConfirmBtn.click();
    });
  }

  window.addEventListener("blur", () => {
    heldSnoozeKeys.ctrl = false;
    heldSnoozeKeys.j = false;
    heldSnoozeKeys.k = false;
    updateSnoozeKeyUI();
    if (isFocusLockEnforced() && !tabAwaySince) {
      tabAwaySince = Date.now();
      startTabAwayCheck();
    }
  });

  window.addEventListener("focus", () => {
    if (tabAwaySince && !focusLockActive) {
      const awaySec = (Date.now() - tabAwaySince) / 1000;
      tabAwaySince = 0;
      if (awaySec >= FOCUS_AWAY_THRESHOLD_SEC && isFocusLockEnforced()) {
        showFocusLock("tab", "سيبت الـ Tab ليه يا هندسة؟ 🚨", `You were away for ${Math.floor(awaySec)}s`);
      } else if (awaySec >= 5 && isFocusLockEnforced()) {
        showToast(`Warning: away ${Math.floor(awaySec)}s (30s triggers Red Screen!)`);
      }
    }
  });

  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "hidden") {
      if (isFocusLockEnforced() && !tabAwaySince) {
        tabAwaySince = Date.now();
        startTabAwayCheck();
      }
    } else if (document.visibilityState === "visible" && tabAwaySince && !focusLockActive) {
      const awaySec = (Date.now() - tabAwaySince) / 1000;
      tabAwaySince = 0;
      if (awaySec >= FOCUS_AWAY_THRESHOLD_SEC && isFocusLockEnforced()) {
        showFocusLock("tab", "سيبت الـ Tab ليه يا هندسة؟ 🚨", `You were away for ${Math.floor(awaySec)}s`);
      } else if (awaySec >= 5 && isFocusLockEnforced()) {
        showToast(`Warning: away ${Math.floor(awaySec)}s (30s triggers Red Screen!)`);
      }
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.ctrlKey || e.key === "Control") heldSnoozeKeys.ctrl = true;
    const lower = String(e.key || "").toLowerCase();
    if (lower === "j" || e.code === "KeyJ") heldSnoozeKeys.j = true;
    if (lower === "k" || e.code === "KeyK") heldSnoozeKeys.k = true;
    updateSnoozeKeyUI();
  }, true);

  document.addEventListener("keyup", (e) => {
    if (!e.ctrlKey || e.key === "Control") heldSnoozeKeys.ctrl = false;
    const lower = String(e.key || "").toLowerCase();
    if (lower === "j" || e.code === "KeyJ") heldSnoozeKeys.j = false;
    if (lower === "k" || e.code === "KeyK") heldSnoozeKeys.k = false;
    updateSnoozeKeyUI();
  }, true);

  if (pomoMiniPlay) {
    pomoMiniPlay.addEventListener("click", (e) => {
      e.stopPropagation();
      if (isFocusLockEnforced()) {
        guardFocusAction("Enter password 1234 to pause Focus Mode early", pausePomo);
      } else {
        togglePomoRun();
      }
    });
  }
  if (pomoCloseBtn) {
    pomoCloseBtn.addEventListener("click", () => setPomoPanelOpen(false));
  }
  if (pomoStartBtn) {
    pomoStartBtn.addEventListener("click", () => {
      if (isFocusLockEnforced()) {
        guardFocusAction("Enter password 1234 to pause Focus Mode early", pausePomo);
      } else {
        togglePomoRun();
      }
    });
  }
  if (pomoResetBtn) {
    pomoResetBtn.addEventListener("click", () => {
      guardFocusAction("Enter password 1234 to reset Focus Mode early", resetPomo);
    });
  }
  if (pomoSkipBtn) {
    pomoSkipBtn.addEventListener("click", () => {
      guardFocusAction("Enter password 1234 to skip Focus Mode early", () => completePomoPhase(true));
    });
  }
  if (pomoPanel) {
    pomoPanel.querySelectorAll("[data-pomo-mode]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const nextMode = btn.getAttribute("data-pomo-mode");
        if (nextMode !== "focus" && isFocusLockEnforced()) {
          guardFocusAction("Enter password 1234 to leave Focus Mode early", () => switchPomoMode(nextMode));
        } else {
          switchPomoMode(nextMode);
        }
      });
    });
    pomoPanel.querySelectorAll("[data-pomo-preset]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const parts = (btn.getAttribute("data-pomo-preset") || "").split(",").map(Number);
        if (parts.length !== 3) return;
        const p = ensurePomoState();
        p.focusMin = clampInt(parts[0], 1, 120, 25);
        p.shortMin = clampInt(parts[1], 1, 30, 5);
        p.longMin = clampInt(parts[2], 1, 60, 15);
        if (!p.running) {
          p.remainingSec = pomoModeDurationSec(p, p.mode);
        }
        saveState();
        updatePomoUI();
      });
    });
  }

  function bindPomoDurationInput(inputEl, field, min, max, fallback) {
    if (!inputEl) return;
    inputEl.addEventListener("change", () => {
      const p = ensurePomoState();
      p[field] = clampInt(inputEl.value, min, max, fallback);
      if (field === "sessionsPerCycle" && p.cycleCount >= p.sessionsPerCycle) {
        p.cycleCount = p.sessionsPerCycle - 1;
      }
      if (!p.running && (
        (field === "focusMin" && p.mode === "focus") ||
        (field === "shortMin" && p.mode === "short") ||
        (field === "longMin" && p.mode === "long")
      )) {
        p.remainingSec = pomoModeDurationSec(p, p.mode);
      }
      saveState();
      updatePomoUI();
    });
  }

  bindPomoDurationInput(pomoInFocus, "focusMin", 1, 120, 25);
  bindPomoDurationInput(pomoInShort, "shortMin", 1, 30, 5);
  bindPomoDurationInput(pomoInLong, "longMin", 1, 60, 15);
  bindPomoDurationInput(pomoInCycle, "sessionsPerCycle", 2, 8, 4);

  if (pomoOptSound) {
    pomoOptSound.addEventListener("change", () => {
      ensurePomoState().sound = pomoOptSound.checked;
      saveState();
    });
  }
  if (pomoOptAuto) {
    pomoOptAuto.addEventListener("change", () => {
      ensurePomoState().autoStart = pomoOptAuto.checked;
      saveState();
    });
  }
  if (pomoTestSound) {
    pomoTestSound.addEventListener("click", () => {
      playPomoChime();
      showToast("Pomodoro chime tested.");
    });
  }

  document.addEventListener("click", (e) => {
    if (!pomoOpen || !pomoPanel) return;
    if (pomoPanel.contains(e.target)) return;
    if (pomoWidget && pomoWidget.contains(e.target)) return;
    setPomoPanelOpen(false);
  });

  // ---------------- GitHub Cloud Sync ----------------
  const btnCloudSync = document.getElementById("btn-cloud-sync");
  const cloudSyncDot = document.getElementById("cloud-sync-dot");
  const syncModal = document.getElementById("sync-modal");
  const syncCloseBtn = document.getElementById("sync-close");
  const syncStatusBox = document.getElementById("sync-status-box");
  const syncProviderEl = document.getElementById("sync-provider");
  const syncRepoFields = document.getElementById("sync-repo-fields");
  const syncOwnerEl = document.getElementById("sync-owner");
  const syncRepoEl = document.getElementById("sync-repo");
  const syncBranchEl = document.getElementById("sync-branch");
  const syncFilepathEl = document.getElementById("sync-filepath");
  const syncGistFields = document.getElementById("sync-gist-fields");
  const syncGistIdEl = document.getElementById("sync-gist-id");
  const btnCreateGist = document.getElementById("btn-create-gist");
  const syncTokenEl = document.getElementById("sync-token");
  const syncToggleTokenBtn = document.getElementById("sync-toggle-token");
  const syncOptAuto = document.getElementById("sync-opt-auto");
  const btnSyncSave = document.getElementById("btn-sync-save");
  const btnSyncMerge = document.getElementById("btn-sync-merge");
  const btnSyncPull = document.getElementById("btn-sync-pull");
  const btnSyncPush = document.getElementById("btn-sync-push");
  const btnCopyPhoneLink = document.getElementById("btn-copy-phone-link");
  const btnSyncDisconnect = document.getElementById("btn-sync-disconnect");

  function defaultCloudConfig() {
    return {
      provider: "github-file",
      owner: "mostafa-donia",
      repo: "ee241-progress",
      branch: "main",
      filePath: "ee241-progress.json",
      gistId: "",
      token: "",
      autoSync: true,
      lastSyncedAt: 0
    };
  }

  function normalizeCloudConfig(raw) {
    const base = defaultCloudConfig();
    const src = raw && typeof raw === "object" ? raw : {};
    return {
      provider: src.provider === "github-gist" ? "github-gist" : "github-file",
      owner: String(src.owner || base.owner).trim(),
      repo: String(src.repo || base.repo).trim(),
      branch: String(src.branch || base.branch).trim() || "main",
      filePath: String(src.filePath || base.filePath).trim().replace(/^\/+/, "") || "ee241-progress.json",
      gistId: String(src.gistId || "").trim(),
      token: String(src.token || "").trim(),
      autoSync: src.autoSync !== false,
      lastSyncedAt: Number(src.lastSyncedAt) || 0
    };
  }

  function loadCloudConfig() {
    try {
      const raw = localStorage.getItem(CLOUD_SYNC_KEY);
      if (!raw) return defaultCloudConfig();
      return normalizeCloudConfig(JSON.parse(raw));
    } catch (_err) {
      return defaultCloudConfig();
    }
  }

  let cloudConfig = loadCloudConfig();

  function saveCloudConfig(cfg) {
    cloudConfig = normalizeCloudConfig(cfg);
    try {
      localStorage.setItem(CLOUD_SYNC_KEY, JSON.stringify(cloudConfig));
    } catch (_err) {
      // ignore storage errors
    }
  }

  function isCloudConfigured(cfg) {
    const c = cfg || cloudConfig;
    if (!c || !c.token) return false;
    if (c.provider === "github-gist") return Boolean(c.gistId);
    return Boolean(c.owner && c.repo && c.filePath);
  }

  function utf8ToBase64(str) {
    if (typeof TextEncoder === "function") {
      const bytes = new TextEncoder().encode(str);
      let bin = "";
      for (let i = 0; i < bytes.length; i++) {
        bin += String.fromCharCode(bytes[i]);
      }
      return btoa(bin);
    }
    return btoa(unescape(encodeURIComponent(str)));
  }

  function base64ToUtf8(b64) {
    const clean = String(b64 || "").replace(/\s+/g, "");
    const bin = atob(clean);
    if (typeof TextDecoder === "function") {
      const bytes = new Uint8Array(bin.length);
      for (let i = 0; i < bin.length; i++) {
        bytes[i] = bin.charCodeAt(i);
      }
      return new TextDecoder("utf-8").decode(bytes);
    }
    return decodeURIComponent(escape(bin));
  }

  function toBase64Url(str) {
    return utf8ToBase64(str).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  }

  function fromBase64Url(b64url) {
    let s = String(b64url || "").replace(/-/g, "+").replace(/_/g, "/");
    while (s.length % 4) s += "=";
    return base64ToUtf8(s);
  }

  function setCloudStatus(kind, message) {
    if (cloudSyncDot) cloudSyncDot.setAttribute("data-state", kind);
    if (moreSyncDot) moreSyncDot.setAttribute("data-state", kind);
    if (syncStatusBox) {
      syncStatusBox.setAttribute("data-state", kind);
      syncStatusBox.textContent = message;
    }
  }

  function formatSyncTime(ts) {
    if (!ts) return "";
    try {
      return new Date(ts).toLocaleString();
    } catch (_err) {
      return "";
    }
  }

  function updateCloudProviderFields() {
    const isGist = syncProviderEl && syncProviderEl.value === "github-gist";
    if (syncRepoFields) syncRepoFields.classList.toggle("hidden", isGist);
    if (syncGistFields) syncGistFields.classList.toggle("hidden", !isGist);
  }

  function fillSyncFormFromConfig() {
    if (syncProviderEl) syncProviderEl.value = cloudConfig.provider;
    if (syncOwnerEl) syncOwnerEl.value = cloudConfig.owner;
    if (syncRepoEl) syncRepoEl.value = cloudConfig.repo;
    if (syncBranchEl) syncBranchEl.value = cloudConfig.branch;
    if (syncFilepathEl) syncFilepathEl.value = cloudConfig.filePath;
    if (syncGistIdEl) syncGistIdEl.value = cloudConfig.gistId;
    if (syncTokenEl) syncTokenEl.value = cloudConfig.token;
    if (syncOptAuto) syncOptAuto.checked = cloudConfig.autoSync;
    updateCloudProviderFields();
  }

  function readSyncFormIntoConfig() {
    return normalizeCloudConfig({
      provider: syncProviderEl ? syncProviderEl.value : "github-file",
      owner: syncOwnerEl ? syncOwnerEl.value : "mostafa-donia",
      repo: syncRepoEl ? syncRepoEl.value : "ee241-progress",
      branch: syncBranchEl ? syncBranchEl.value : "main",
      filePath: syncFilepathEl ? syncFilepathEl.value : "ee241-progress.json",
      gistId: syncGistIdEl ? syncGistIdEl.value : "",
      token: syncTokenEl ? syncTokenEl.value : "",
      autoSync: syncOptAuto ? syncOptAuto.checked : true,
      lastSyncedAt: cloudConfig.lastSyncedAt
    });
  }

  function setCloudModalOpen(open) {
    cloudSyncOpen = Boolean(open);
    if (syncModal) syncModal.classList.toggle("hidden", !cloudSyncOpen);
    if (cloudSyncOpen) {
      fillSyncFormFromConfig();
      if (!isCloudConfigured()) {
        setCloudStatus("idle", "Not connected — enter your GitHub token and press Save & Sync Now.");
      } else if (cloudConfig.lastSyncedAt) {
        const target = cloudConfig.provider === "github-gist"
          ? `Gist ${cloudConfig.gistId.slice(0, 8)}…`
          : `${cloudConfig.owner}/${cloudConfig.repo}/${cloudConfig.filePath}`;
        setCloudStatus("synced", `Connected to ${target} · Last synced ${formatSyncTime(cloudConfig.lastSyncedAt)}`);
      }
    }
  }

  function normalizeStateObject(raw) {
    const src = raw && typeof raw === "object" ? raw : {};
    return {
      completed: src.completed && typeof src.completed === "object" ? src.completed : {},
      notes: src.notes && typeof src.notes === "object" ? src.notes : {},
      practicedQuestions: src.practicedQuestions && typeof src.practicedQuestions === "object" ? src.practicedQuestions : {},
      lastVisited: src.lastVisited && typeof src.lastVisited === "object" ? src.lastVisited : { unitId: "sec1", page: 1 },
      theme: src.theme === "light" ? "light" : "dark",
      lang: src.lang === "ar" ? "ar" : "en",
      viewMode: ["split", "study", "original"].includes(src.viewMode) ? src.viewMode : "split",
      autoSync: src.autoSync !== false,
      pomodoro: normalizePomodoro(src.pomodoro),
      updatedAt: Number(src.updatedAt) || 0
    };
  }

  function mergeProgressStates(localRaw, remoteRaw) {
    const local = normalizeStateObject(localRaw);
    const remote = normalizeStateObject(remoteRaw);
    const remoteIsNewer = remote.updatedAt > local.updatedAt;

    const mergedCompleted = {};
    const unitKeys = new Set([...Object.keys(local.completed), ...Object.keys(remote.completed)]);
    for (const k of unitKeys) {
      const a = Array.isArray(local.completed[k]) ? local.completed[k] : [];
      const b = Array.isArray(remote.completed[k]) ? remote.completed[k] : [];
      const union = Array.from(new Set([...a, ...b].filter((n) => Number.isFinite(Number(n))).map(Number))).sort((x, y) => x - y);
      if (union.length) mergedCompleted[k] = union;
    }

    const mergedPracticed = {};
    const pqKeys = new Set([...Object.keys(local.practicedQuestions), ...Object.keys(remote.practicedQuestions)]);
    for (const k of pqKeys) {
      if (local.practicedQuestions[k] || remote.practicedQuestions[k]) {
        mergedPracticed[k] = true;
      }
    }

    const mergedNotes = {};
    const noteKeys = new Set([...Object.keys(local.notes), ...Object.keys(remote.notes)]);
    for (const k of noteKeys) {
      const lv = local.notes[k];
      const rv = remote.notes[k];
      if (lv !== undefined && rv === undefined) mergedNotes[k] = lv;
      else if (rv !== undefined && lv === undefined) mergedNotes[k] = rv;
      else mergedNotes[k] = remoteIsNewer ? rv : lv;
    }

    const lp = local.pomodoro;
    const rp = remote.pomodoro;
    const basePomo = remoteIsNewer ? rp : lp;
    const today = localDateKey();
    const lToday = lp.lastDate === today;
    const rToday = rp.lastDate === today;
    const mergedPomo = normalizePomodoro({
      ...basePomo,
      totalCompleted: Math.max(lp.totalCompleted || 0, rp.totalCompleted || 0),
      completedToday: lToday && rToday
        ? Math.max(lp.completedToday || 0, rp.completedToday || 0)
        : lToday ? lp.completedToday : rToday ? rp.completedToday : 0,
      focusMinutesToday: lToday && rToday
        ? Math.max(lp.focusMinutesToday || 0, rp.focusMinutesToday || 0)
        : lToday ? lp.focusMinutesToday : rToday ? rp.focusMinutesToday : 0,
      lastDate: today
    });

    const prefsSrc = remoteIsNewer ? remote : local;
    return {
      completed: mergedCompleted,
      notes: mergedNotes,
      practicedQuestions: mergedPracticed,
      lastVisited: prefsSrc.lastVisited || { unitId: "sec1", page: 1 },
      theme: prefsSrc.theme,
      lang: prefsSrc.lang,
      viewMode: prefsSrc.viewMode,
      autoSync: prefsSrc.autoSync,
      pomodoro: mergedPomo,
      updatedAt: Math.max(local.updatedAt, remote.updatedAt, Date.now())
    };
  }

  function githubHeaders(token) {
    return {
      Accept: "application/vnd.github+json",
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json"
    };
  }

  function encodeRepoFilePath(filePath) {
    return String(filePath || "")
      .split("/")
      .filter(Boolean)
      .map((seg) => encodeURIComponent(seg))
      .join("/");
  }

  async function cloudFetchRemote(cfg) {
    const c = cfg || cloudConfig;
    if (c.provider === "github-gist") {
      const resp = await fetch(`https://api.github.com/gists/${encodeURIComponent(c.gistId)}`, {
        headers: githubHeaders(c.token),
        cache: "no-store"
      });
      if (!resp.ok) {
        const errText = await resp.text().catch(() => "");
        throw new Error(`GitHub Gist GET failed (${resp.status})${errText ? ": " + errText.slice(0, 120) : ""}`);
      }
      const data = await resp.json();
      const files = data && data.files ? data.files : {};
      const fObj = files["ee241-progress.json"] || files[Object.keys(files)[0]];
      if (!fObj || !fObj.content) return { data: null, sha: "" };
      try {
        return { data: JSON.parse(fObj.content), sha: "" };
      } catch (_err) {
        return { data: null, sha: "" };
      }
    }

    const encodedPath = encodeRepoFilePath(c.filePath);
    const url = `https://api.github.com/repos/${encodeURIComponent(c.owner)}/${encodeURIComponent(c.repo)}/contents/${encodedPath}?ref=${encodeURIComponent(c.branch)}`;
    const resp = await fetch(url, {
      headers: githubHeaders(c.token),
      cache: "no-store"
    });
    if (resp.status === 404) {
      cloudSha = "";
      return { data: null, sha: "" };
    }
    if (!resp.ok) {
      const errText = await resp.text().catch(() => "");
      throw new Error(`GitHub GET failed (${resp.status})${errText ? ": " + errText.slice(0, 120) : ""}`);
    }
    const meta = await resp.json();
    cloudSha = meta.sha || "";
    if (!meta.content) return { data: null, sha: cloudSha };
    try {
      const text = base64ToUtf8(meta.content);
      return { data: JSON.parse(text), sha: cloudSha };
    } catch (_err) {
      return { data: null, sha: cloudSha };
    }
  }

  async function cloudWriteRemote(cfg, stateObj, shaOverride) {
    const c = cfg || cloudConfig;
    const contentText = JSON.stringify(stateObj, null, 2);

    if (c.provider === "github-gist") {
      const resp = await fetch(`https://api.github.com/gists/${encodeURIComponent(c.gistId)}`, {
        method: "PATCH",
        headers: githubHeaders(c.token),
        body: JSON.stringify({
          description: "EE 241 Study Tracker Progress Sync",
          files: { "ee241-progress.json": { content: contentText } }
        })
      });
      if (!resp.ok) {
        const errText = await resp.text().catch(() => "");
        throw new Error(`GitHub Gist PATCH failed (${resp.status})${errText ? ": " + errText.slice(0, 120) : ""}`);
      }
      return;
    }

    const encodedPath = encodeRepoFilePath(c.filePath);
    const url = `https://api.github.com/repos/${encodeURIComponent(c.owner)}/${encodeURIComponent(c.repo)}/contents/${encodedPath}`;
    const body = {
      message: "Sync EE 241 study progress",
      content: utf8ToBase64(contentText),
      branch: c.branch
    };
    const activeSha = shaOverride !== undefined ? shaOverride : cloudSha;
    if (activeSha) body.sha = activeSha;

    const resp = await fetch(url, {
      method: "PUT",
      headers: githubHeaders(c.token),
      body: JSON.stringify(body)
    });

    if (resp.status === 409) {
      const conflictErr = new Error("CONFLICT_409");
      conflictErr.isConflict = true;
      throw conflictErr;
    }
    if (!resp.ok) {
      const errText = await resp.text().catch(() => "");
      throw new Error(`GitHub PUT failed (${resp.status})${errText ? ": " + errText.slice(0, 120) : ""}`);
    }
    const result = await resp.json();
    cloudSha = (result && result.content && result.content.sha) || cloudSha;
  }

  function applySyncedState(nextState) {
    state = normalizeStateObject(nextState);
    saveState({ skipTimestamp: true, skipRemote: true });
    if (isLocalApiHost) pushStateToServer();
    applyTheme();
    syncPomoTicker();
    render();
  }

  async function cloudSmartMerge(silent) {
    if (!isCloudConfigured() || cloudSyncBusy) return;
    cloudSyncBusy = true;
    lastCloudCheckAt = Date.now();
    setCloudStatus("syncing", "Syncing with GitHub…");
    try {
      const remote = await cloudFetchRemote(cloudConfig);
      if (remote.data && typeof remote.data === "object" && Object.keys(remote.data).length > 0) {
        const merged = mergeProgressStates(state, remote.data);
        applySyncedState(merged);
      }
      try {
        await cloudWriteRemote(cloudConfig, state, remote.sha);
      } catch (writeErr) {
        if (writeErr && writeErr.isConflict) {
          const retryRemote = await cloudFetchRemote(cloudConfig);
          const mergedRetry = mergeProgressStates(state, retryRemote.data || {});
          applySyncedState(mergedRetry);
          await cloudWriteRemote(cloudConfig, state, retryRemote.sha);
        } else {
          throw writeErr;
        }
      }
      cloudConfig.lastSyncedAt = Date.now();
      saveCloudConfig(cloudConfig);
      setCloudStatus("synced", `Synced successfully · ${formatSyncTime(cloudConfig.lastSyncedAt)}`);
      if (!silent) showToast("GitHub progress merged & synced!");
    } catch (err) {
      const msg = err && err.message ? err.message : String(err);
      setCloudStatus("error", `Sync failed: ${msg}`);
      if (!silent) showToast(`Sync failed: ${msg}`);
    } finally {
      cloudSyncBusy = false;
    }
  }

  async function cloudPullOnly() {
    if (!isCloudConfigured() || cloudSyncBusy) return;
    cloudSyncBusy = true;
    setCloudStatus("syncing", "Pulling from GitHub…");
    try {
      const remote = await cloudFetchRemote(cloudConfig);
      if (!remote.data || Object.keys(remote.data).length === 0) {
        setCloudStatus("synced", "Remote file is empty — nothing pulled.");
        showToast("Remote progress file is empty.");
        return;
      }
      applySyncedState(remote.data);
      cloudConfig.lastSyncedAt = Date.now();
      saveCloudConfig(cloudConfig);
      setCloudStatus("synced", `Pulled from GitHub · ${formatSyncTime(cloudConfig.lastSyncedAt)}`);
      showToast("Pulled progress from GitHub!");
    } catch (err) {
      const msg = err && err.message ? err.message : String(err);
      setCloudStatus("error", `Pull failed: ${msg}`);
      showToast(`Pull failed: ${msg}`);
    } finally {
      cloudSyncBusy = false;
    }
  }

  async function cloudPushOnly(silent) {
    if (!isCloudConfigured() || cloudSyncBusy) return;
    cloudSyncBusy = true;
    lastCloudCheckAt = Date.now();
    setCloudStatus("syncing", "Pushing to GitHub…");
    try {
      if (!cloudSha && cloudConfig.provider === "github-file") {
        await cloudFetchRemote(cloudConfig);
      }
      try {
        await cloudWriteRemote(cloudConfig, state);
      } catch (writeErr) {
        if (writeErr && writeErr.isConflict) {
          const retryRemote = await cloudFetchRemote(cloudConfig);
          const merged = mergeProgressStates(state, retryRemote.data || {});
          applySyncedState(merged);
          await cloudWriteRemote(cloudConfig, state, retryRemote.sha);
        } else {
          throw writeErr;
        }
      }
      cloudConfig.lastSyncedAt = Date.now();
      saveCloudConfig(cloudConfig);
      setCloudStatus("synced", `Pushed to GitHub · ${formatSyncTime(cloudConfig.lastSyncedAt)}`);
      if (!silent) showToast("Pushed progress to GitHub!");
    } catch (err) {
      const msg = err && err.message ? err.message : String(err);
      setCloudStatus("error", `Push failed: ${msg}`);
      if (!silent) showToast(`Push failed: ${msg}`);
    } finally {
      cloudSyncBusy = false;
    }
  }

  function scheduleCloudPush() {
    if (!isCloudConfigured() || !cloudConfig.autoSync) return;
    clearTimeout(cloudSyncTimer);
    cloudSyncTimer = setTimeout(() => {
      cloudPushOnly(true);
    }, 1800);
  }

  function checkSyncHashImport() {
    const hash = String(window.location.hash || "");
    if (!hash.startsWith("#sync=")) return false;
    try {
      const payload = fromBase64Url(hash.slice("#sync=".length));
      const parsed = JSON.parse(payload);
      if (parsed && typeof parsed === "object" && parsed.token) {
        saveCloudConfig(parsed);
        cloudSha = "";
        try {
          window.history.replaceState(null, "", window.location.pathname + window.location.search);
        } catch (_err) {
          // ignore
        }
        showToast("GitHub sync configured!");
        return true;
      }
    } catch (_err) {
      showToast("Invalid phone sync setup link.");
    }
    return false;
  }

  async function createSecretGist() {
    const cfg = readSyncFormIntoConfig();
    if (!cfg.token) {
      setCloudStatus("error", "Enter a GitHub token with gist scope first.");
      return;
    }
    setCloudStatus("syncing", "Creating secret gist…");
    try {
      const resp = await fetch("https://api.github.com/gists", {
        method: "POST",
        headers: githubHeaders(cfg.token),
        body: JSON.stringify({
          description: "EE 241 Study Tracker Progress Sync",
          public: false,
          files: { "ee241-progress.json": { content: JSON.stringify(state, null, 2) } }
        })
      });
      if (!resp.ok) {
        const errText = await resp.text().catch(() => "");
        throw new Error(`Create Gist failed (${resp.status})${errText ? ": " + errText.slice(0, 120) : ""}`);
      }
      const created = await resp.json();
      cfg.provider = "github-gist";
      cfg.gistId = created.id || "";
      cfg.lastSyncedAt = Date.now();
      saveCloudConfig(cfg);
      fillSyncFormFromConfig();
      setCloudStatus("synced", `Secret Gist created (${cfg.gistId.slice(0, 8)}…) and synced!`);
      showToast("Secret Gist created & synced!");
    } catch (err) {
      const msg = err && err.message ? err.message : String(err);
      setCloudStatus("error", msg);
    }
  }

  if (btnCloudSync) btnCloudSync.addEventListener("click", () => setCloudModalOpen(true));
  if (syncCloseBtn) syncCloseBtn.addEventListener("click", () => setCloudModalOpen(false));
  if (syncModal) {
    syncModal.addEventListener("click", (e) => {
      if (e.target === syncModal) setCloudModalOpen(false);
    });
  }
  if (syncProviderEl) syncProviderEl.addEventListener("change", updateCloudProviderFields);
  if (syncToggleTokenBtn && syncTokenEl) {
    syncToggleTokenBtn.addEventListener("click", () => {
      const showing = syncTokenEl.type === "text";
      syncTokenEl.type = showing ? "password" : "text";
      syncToggleTokenBtn.textContent = showing ? "Show" : "Hide";
    });
  }
  if (btnCreateGist) btnCreateGist.addEventListener("click", createSecretGist);
  if (btnSyncSave) {
    btnSyncSave.addEventListener("click", () => {
      const cfg = readSyncFormIntoConfig();
      saveCloudConfig(cfg);
      cloudSha = "";
      if (!isCloudConfigured(cfg)) {
        setCloudStatus("error", "Please enter a valid token and repo/gist details.");
        return;
      }
      cloudSmartMerge(false);
    });
  }
  if (btnSyncMerge) {
    btnSyncMerge.addEventListener("click", () => {
      saveCloudConfig(readSyncFormIntoConfig());
      cloudSmartMerge(false);
    });
  }
  if (btnSyncPull) {
    btnSyncPull.addEventListener("click", () => {
      saveCloudConfig(readSyncFormIntoConfig());
      cloudPullOnly();
    });
  }
  if (btnSyncPush) {
    btnSyncPush.addEventListener("click", () => {
      saveCloudConfig(readSyncFormIntoConfig());
      cloudPushOnly(false);
    });
  }
  if (btnCopyPhoneLink) {
    btnCopyPhoneLink.addEventListener("click", () => {
      const cfg = readSyncFormIntoConfig();
      if (!isCloudConfigured(cfg)) {
        setCloudStatus("error", "Save a valid token first before copying the phone setup link.");
        return;
      }
      saveCloudConfig(cfg);
      const base =
        window.location.protocol === "https:" && hostname.endsWith("github.io")
          ? window.location.origin + window.location.pathname
          : GITHUB_PAGES_URL;
      const shareCfg = {
        provider: cfg.provider,
        owner: cfg.owner,
        repo: cfg.repo,
        branch: cfg.branch,
        filePath: cfg.filePath,
        gistId: cfg.gistId,
        token: cfg.token,
        autoSync: cfg.autoSync
      };
      const link = `${base}#sync=${toBase64Url(JSON.stringify(shareCfg))}`;
      if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
        navigator.clipboard
          .writeText(link)
          .then(() => showToast("Phone setup link copied! (Keep private — includes token)"))
          .catch(() => window.prompt("Copy this private phone setup link:", link));
      } else {
        window.prompt("Copy this private phone setup link:", link);
      }
    });
  }
  if (btnSyncDisconnect) {
    btnSyncDisconnect.addEventListener("click", () => {
      if (!window.confirm("Remove saved GitHub token and disconnect Cloud Sync on this device?")) return;
      try { localStorage.removeItem(CLOUD_SYNC_KEY); } catch (_err) {}
      cloudConfig = defaultCloudConfig();
      cloudSha = "";
      fillSyncFormFromConfig();
      setCloudStatus("idle", "Disconnected. Your local progress is still saved.");
      showToast("Cloud Sync disconnected.");
    });
  }

  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible" && isCloudConfigured() && cloudConfig.autoSync) {
      if (Date.now() - lastCloudCheckAt > 30000) {
        cloudSmartMerge(true);
      }
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (moreMenuOpen) {
        setMoreMenuOpen(false);
        return;
      }
      if (cloudSyncOpen) {
        setCloudModalOpen(false);
        return;
      }
      if (!lightbox.classList.contains("hidden")) {
        closeLightbox();
        return;
      }
      if (pomoOpen) {
        setPomoPanelOpen(false);
        return;
      }
    }
    const tag = document.activeElement ? document.activeElement.tagName : "";
    if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
    if (route.view !== "unit") return;

    const meta = getUnitMeta(route.unitId);
    if (!meta || meta.status !== "ready") return;

    if (e.key === "ArrowLeft" && route.page > 1) {
      e.preventDefault();
      openUnit(route.unitId, route.page - 1);
    } else if (e.key === "ArrowRight" && route.page < meta.pages) {
      e.preventDefault();
      openUnit(route.unitId, route.page + 1);
    } else if (e.key.toLowerCase() === "m") {
      const nextState = !isPageDone(route.unitId, route.page);
      const syncMsg = applyPageCompletionWithSync(route.unitId, route.page, nextState);
      renderUnitView();
      if (syncMsg) showToast(syncMsg);
    } else if (e.key.toLowerCase() === "o") {
      const order = ["split", "study", "original"];
      const idx = order.indexOf(state.viewMode);
      state.viewMode = order[(idx + 1) % order.length];
      saveState();
      renderUnitView();
    }
  });

  function setAppLang(nextLang) {
    state.lang = nextLang === "ar" ? "ar" : "en";
    saveState();
    applyLangUI();
    render();
  }

  if (btnLangEn) btnLangEn.addEventListener("click", () => setAppLang("en"));
  if (btnLangAr) btnLangAr.addEventListener("click", () => setAppLang("ar"));

  // Initialize
  headerCourseTitle.textContent = manifest.courseTitle || "Electric Circuits 2";
  headerInstructor.textContent = manifest.instructor || "Page-by-Page Study System";
  const importedFromHash = checkSyncHashImport();
  applyTheme();
  applyLangUI();
  syncPomoTicker();
  if (pomoOptGuard) pomoOptGuard.checked = ensurePomoState().focusGuard !== false;
  focusGuardPollTimer = setInterval(pollFocusGuardCamera, 1000);
  pollFocusGuardCamera();
  render();
  syncStateFromServer();
  if (isCloudConfigured()) {
    if (importedFromHash || cloudConfig.autoSync) {
      cloudSmartMerge(true);
    } else if (cloudConfig.lastSyncedAt) {
      setCloudStatus("synced", `Connected · Last synced ${formatSyncTime(cloudConfig.lastSyncedAt)}`);
    }
  } else {
    setCloudStatus("idle", "Not connected — add a GitHub token to sync across devices.");
  }

  if (
    "serviceWorker" in navigator &&
    (window.location.protocol === "https:" || hostname === "localhost" || hostname === "127.0.0.1")
  ) {
    try {
      navigator.serviceWorker.register("sw.js").catch(() => {});
    } catch (_err) {
      // ignore SW registration failure
    }
  }
})();
