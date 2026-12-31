/* ==========================================================================
   NetCraft Academy — Persistent State Manager (localStorage + JSON Export/Import)
   ========================================================================== */

window.NetCraftState = (function () {
  const STORAGE_KEY = "netcraft_course_state_v1";

  const defaultState = () => ({
    version: 1,
    currentView: "dashboard", // 'dashboard' | 'lesson' | 'exam' | 'cheatsheet'
    currentLessonId: 1,
    completedLessons: {},     // { [lessonId]: ISOString }
    quizAnswers: {},          // { [questionId]: { selected, isCorrect, attempts, updatedAt } }
    labProgress: {},          // { [labId]: { completed: bool, details: any } }
    notes: {},                // { [lessonId]: string }
    examResult: null,         // { answers: {}, score, total, passed, completedAt }
    timeSpentSeconds: 0,
    theme: "dark",
    osPref: "linux",          // 'linux' | 'windows'
    lastSavedAt: null
  });

  let state = loadState();
  const listeners = new Set();

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultState();
      const parsed = JSON.parse(raw);
      return Object.assign(defaultState(), parsed);
    } catch (err) {
      console.warn("State konnte nicht geladen werden, verwende Standard:", err);
      return defaultState();
    }
  }

  function persist(silent) {
    state.lastSavedAt = new Date().toISOString();
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      if (!silent) flashSaveIndicator();
    } catch (err) {
      console.error("Fehler beim Speichern in localStorage:", err);
    }
    listeners.forEach((fn) => {
      try { fn(state); } catch (e) { console.error(e); }
    });
  }

  function flashSaveIndicator() {
    const el = document.getElementById("save-status");
    if (!el) return;
    el.classList.add("saving");
    const label = el.querySelector("span:last-child");
    if (label) label.textContent = "Speichere...";
    clearTimeout(el._t);
    el._t = setTimeout(() => {
      el.classList.remove("saving");
      if (label) label.textContent = "Gespeichert ✓";
    }, 350);
  }

  return {
    get() {
      return state;
    },
    subscribe(fn) {
      listeners.add(fn);
      return () => listeners.delete(fn);
    },
    setView(view, lessonId) {
      state.currentView = view;
      if (lessonId != null) state.currentLessonId = Number(lessonId);
      persist(true);
    },
    toggleTheme() {
      state.theme = state.theme === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", state.theme);
      persist(true);
    },
    setOsPref(os) {
      state.osPref = os === "windows" ? "windows" : "linux";
      persist(true);
    },
    recordQuizAnswer(questionId, selected, isCorrect) {
      const prev = state.quizAnswers[questionId];
      state.quizAnswers[questionId] = {
        selected,
        isCorrect: Boolean(isCorrect),
        attempts: prev ? prev.attempts + 1 : 1,
        updatedAt: new Date().toISOString()
      };
      persist(false);
    },
    clearQuizAnswers(questionIds) {
      (questionIds || []).forEach((id) => { delete state.quizAnswers[id]; });
      persist(false);
    },
    markLessonComplete(lessonId, isComplete) {
      if (isComplete) {
        state.completedLessons[lessonId] = new Date().toISOString();
      } else {
        delete state.completedLessons[lessonId];
      }
      persist(false);
    },
    setLabProgress(labId, completed, details) {
      const prev = state.labProgress[labId] || {};
      state.labProgress[labId] = {
        completed: Boolean(completed || prev.completed),
        details: details !== undefined ? details : prev.details,
        updatedAt: new Date().toISOString()
      };
      persist(false);
    },
    setNote(lessonId, text) {
      state.notes[lessonId] = text;
      persist(false);
    },
    saveExamResult(result) {
      state.examResult = Object.assign({}, result, {
        completedAt: new Date().toISOString()
      });
      persist(false);
    },
    addSeconds(sec) {
      state.timeSpentSeconds = (state.timeSpentSeconds || 0) + sec;
      persist(true);
    },
    exportJSON() {
      const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      const dateStr = new Date().toISOString().slice(0, 10);
      a.href = url;
      a.download = `netcraft-fortschritt-${dateStr}.json`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    },
    importJSON(rawText) {
      const parsed = JSON.parse(rawText);
      if (typeof parsed !== "object" || !parsed || typeof parsed.quizAnswers !== "object") {
        throw new Error("Ungültiges Backup-Format.");
      }
      state = Object.assign(defaultState(), parsed);
      document.documentElement.setAttribute("data-theme", state.theme || "dark");
      persist(false);
    },
    resetAll() {
      state = defaultState();
      document.documentElement.setAttribute("data-theme", state.theme);
      persist(false);
    },
    formatTime(totalSeconds) {
      const s = Math.max(0, Math.floor(totalSeconds || 0));
      const h = Math.floor(s / 3600);
      const m = Math.floor((s % 3600) / 60);
      const rem = s % 60;
      const pad = (n) => String(n).padStart(2, "0");
      return h > 0 ? `${h}h ${pad(m)}m` : `${pad(m)}:${pad(rem)}`;
    }
  };
})();
