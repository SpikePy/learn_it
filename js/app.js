/* ==========================================================================
   NetCraft Academy — Main Application Controller
   ========================================================================== */

(function () {
  const State = window.NetCraftState;
  const Lessons = window.NETCRAFT_LESSONS || [];
  const Exam = window.NETCRAFT_EXAM || [];
  const Cheatsheet = window.NETCRAFT_CHEATSHEET || [];

  const mainEl = document.getElementById("main-content");
  const breadcrumbEl = document.getElementById("topbar-breadcrumb");
  const sidebarEl = document.getElementById("sidebar");
  const overlayEl = document.getElementById("sidebar-overlay");

  function showToast(msg) {
    const t = document.getElementById("toast");
    if (!t) return;
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(t._timer);
    t._timer = setTimeout(() => t.classList.remove("show"), 2600);
  }

  function closeMobileSidebar() {
    sidebarEl.classList.remove("open");
    overlayEl.classList.remove("open");
  }

  function getStats() {
    const s = State.get();
    const totalLessons = Lessons.length;
    const completedCount = Object.keys(s.completedLessons || {}).length;
    let totalQuestions = 0;
    let correctQuestions = 0;
    let answeredQuestions = 0;
    Lessons.forEach((l) => {
      (l.quiz || []).forEach((q) => {
        totalQuestions++;
        const a = s.quizAnswers[q.id];
        if (a) {
          answeredQuestions++;
          if (a.isCorrect) correctQuestions++;
        }
      });
    });
    const labsDone = Object.values(s.labProgress || {}).filter((x) => x && x.completed).length;
    const pct = totalLessons ? Math.round((completedCount / totalLessons) * 100) : 0;
    return { totalLessons, completedCount, totalQuestions, correctQuestions, answeredQuestions, labsDone, pct };
  }

  function renderSidebar() {
    const s = State.get();
    const stats = getStats();

    document.getElementById("sidebar-progress-pct").textContent = `${stats.pct}%`;
    document.getElementById("sidebar-progress-fill").style.width = `${stats.pct}%`;
    document.getElementById("sidebar-lessons-count").textContent = `${stats.completedCount}/${stats.totalLessons} Module`;
    document.getElementById("sidebar-quiz-score").textContent = `${stats.correctQuestions}/${stats.totalQuestions} Quiz-Punkte`;

    const examBadge = document.getElementById("nav-exam-badge");
    if (s.examResult) {
      examBadge.textContent = s.examResult.passed ? `${s.examResult.score}/${s.examResult.total} ✓` : `${s.examResult.score}/${s.examResult.total}`;
      examBadge.classList.toggle("passed", Boolean(s.examResult.passed));
    } else {
      examBadge.textContent = "Offen";
      examBadge.classList.remove("passed");
    }

    // Highlight static nav buttons
    document.querySelectorAll(".sidebar-nav > .nav-item").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.view === s.currentView);
    });

    // Lesson nav list grouped by Phase
    const list = document.getElementById("lesson-nav-list");
    let lastPhase = "";
    list.innerHTML = Lessons.map((l) => {
      const done = Boolean(s.completedLessons[l.id]);
      const active = s.currentView === "lesson" && s.currentLessonId === l.id;
      const phaseHdr = l.phase && l.phase !== lastPhase ? `<div class="phase-group-label">${l.phase}</div>` : "";
      lastPhase = l.phase || lastPhase;
      const hrs = (l.durationMin / 60).toFixed(1).replace(".0", "");
      return `${phaseHdr}
        <button class="nav-item ${active ? "active" : ""} ${done ? "completed" : ""}" data-lesson-id="${l.id}">
          <span class="nav-num">${done ? "✓" : l.id}</span>
          <span class="nav-text">${l.shortTitle}</span>
          <span style="font-size:0.68rem;color:var(--text-muted);">${hrs}h</span>
        </button>
      `;
    }).join("");

    list.querySelectorAll("[data-lesson-id]").forEach((btn) => {
      btn.onclick = () => {
        State.setView("lesson", Number(btn.dataset.lessonId));
        closeMobileSidebar();
        renderCurrentView();
      };
    });
  }

  /* ========================================================================
     VIEW 1: DASHBOARD
     ======================================================================== */
  function renderDashboard() {
    const s = State.get();
    const stats = getStats();
    const totalMinutes = Lessons.reduce((sum, l) => sum + l.durationMin, 0);
    const nextLesson = Lessons.find((l) => !s.completedLessons[l.id]) || Lessons[0];

    breadcrumbEl.textContent = "Dashboard & Kursübersicht";

    mainEl.innerHTML = `
      <section class="hero-card">
        <div class="hero-content">
          <div class="hero-eyebrow">⚡ Tiefgehender ~${Math.round(totalMinutes / 60)}h Komplettkurs · Vom Einsteiger zum Profi</div>
          <h1>Netzwerke von Grund auf verstehen — vom Bit bis zur Cloud-App</h1>
          <p>Starte ganz ohne Vorwissen und arbeite dich durch <strong>${stats.totalLessons} tiefgehende Module</strong> in 5 Lernphasen: mit verständlichen Analogien, Schaubildern, <strong>${stats.totalLessons} interaktiven Animationen &amp; Labs</strong>, Windows-/Linux-Praxis und <strong>${stats.totalQuestions + Exam.length} Prüfungsfragen</strong>. Alles wird automatisch gespeichert.</p>
          <div class="hero-actions">
            <button class="btn btn-primary" id="hero-continue">
              ${stats.completedCount > 0 ? `▶ Weiter mit Modul ${nextLesson.id}` : "🚀 Jetzt mit Modul 1 starten"}
            </button>
            <button class="btn btn-outline" id="hero-exam">🏆 Abschlussprüfung (${Exam.length} Fragen)</button>
          </div>
        </div>
        <div class="hero-media">
          <img src="assets/images/hero-network.jpg" alt="Netzwerk-Visualisierung" />
        </div>
      </section>

      <section class="stats-grid">
        <div class="stat-card">
          <div class="stat-label">Module abgeschlossen</div>
          <div class="stat-value" style="color:var(--accent-cyan);">${stats.completedCount} / ${stats.totalLessons}</div>
          <div class="stat-sub">${stats.pct}% des Kurses erledigt</div>
        </div>
        <div class="stat-card">
          <div class="stat-label">Verständnistests</div>
          <div class="stat-value" style="color:var(--accent-emerald);">${stats.correctQuestions} / ${stats.totalQuestions}</div>
          <div class="stat-sub">${stats.answeredQuestions} Fragen beantwortet</div>
        </div>
        <div class="stat-card">
          <div class="stat-label">Interaktive Labs</div>
          <div class="stat-value" style="color:var(--accent-amber);">${stats.labsDone} / ${stats.totalLessons}</div>
          <div class="stat-sub">Animationen &amp; Trainer</div>
        </div>
        <div class="stat-card">
          <div class="stat-label">Deine Lernzeit</div>
          <div class="stat-value" style="color:var(--accent-violet);">${State.formatTime(s.timeSpentSeconds)}</div>
          <div class="stat-sub">Kursumfang: ~${Math.round(totalMinutes / 60)} Stunden</div>
        </div>
      </section>

      ${(() => {
        const wrongByLesson = Lessons.map((l) => ({
          lesson: l,
          wrongCount: l.quiz.filter((q) => s.quizAnswers[q.id] && !s.quizAnswers[q.id].isCorrect).length
        })).filter((x) => x.wrongCount > 0);
        if (!wrongByLesson.length) return "";
        return `
          <div class="callout warn" style="margin-bottom:24px;">
            <strong>🎯 Wissenslücken gezielt wiederholen</strong>
            Du hast aktuell noch offene falsche Antworten in ${wrongByLesson.length} Modul(en). Klicke direkt hinein, um sie nochmal zu knacken:
            <div class="review-pills">
              ${wrongByLesson.map((x) => `<button class="btn btn-outline btn-sm" data-open-lesson="${x.lesson.id}">Modul ${x.lesson.id}: ${x.lesson.shortTitle} (${x.wrongCount} offen)</button>`).join("")}
            </div>
          </div>
        `;
      })()}

      <div class="section-heading">
        <h2>📚 Komplett-Lehrplan (${stats.totalLessons} Module in 5 Phasen)</h2>
        <button class="btn btn-danger btn-sm" id="btn-reset-all">↺ Fortschritt zurücksetzen</button>
      </div>

      ${(() => {
        const phases = [];
        Lessons.forEach((l) => {
          const p = l.phase || "Module";
          let grp = phases.find((x) => x.name === p);
          if (!grp) { grp = { name: p, items: [] }; phases.push(grp); }
          grp.items.push(l);
        });
        return phases.map((grp) => {
          const pHrs = (grp.items.reduce((a, b) => a + b.durationMin, 0) / 60).toFixed(1).replace(".0", "");
          return `
            <div class="phase-banner">
              <h3>${grp.name}</h3>
              <span class="tag tag-cyan">${grp.items.length} Module · ~${pHrs} Std.</span>
            </div>
            <section class="lessons-grid">
              ${grp.items.map((l) => {
                const done = Boolean(s.completedLessons[l.id]);
                const qTotal = l.quiz.length;
                const qRight = l.quiz.filter((q) => s.quizAnswers[q.id]?.isCorrect).length;
                const labOk = Boolean(s.labProgress[l.lab.id]?.completed);
                const hrs = (l.durationMin / 60).toFixed(1).replace(".0", "");
                return `
                  <article class="lesson-card ${done ? "is-done" : ""}" data-open-lesson="${l.id}">
                    <div class="lesson-card-top">
                      <span class="lesson-pill">${done ? "✓ Abgeschlossen" : `Modul ${l.id} · ${l.category}`}</span>
                      <span class="lesson-duration">⏱ ~${hrs} Std.</span>
                    </div>
                    <h3>${l.title}</h3>
                    <p>${l.summary}</p>
                    <div class="lesson-card-meta">
                      <span>🧪 Lab: ${labOk ? "✓ Gelöst" : "Interaktiv"}</span>
                      <span>📝 Quiz: ${qRight}/${qTotal} richtig</span>
                    </div>
                  </article>
                `;
              }).join("")}
            </section>
          `;
        }).join("");
      })()}
    `;

    document.getElementById("hero-continue").onclick = () => {
      State.setView("lesson", nextLesson.id);
      renderCurrentView();
    };
    document.getElementById("hero-exam").onclick = () => {
      State.setView("exam");
      renderCurrentView();
    };
    document.getElementById("btn-reset-all").onclick = () => {
      if (confirm("Möchtest du wirklich deinen gesamten Lernfortschritt, alle Quiz-Antworten und Notizen zurücksetzen?")) {
        State.resetAll();
        showToast("Fortschritt wurde zurückgesetzt.");
        renderCurrentView();
      }
    };
    mainEl.querySelectorAll("[data-open-lesson]").forEach((card) => {
      card.onclick = () => {
        State.setView("lesson", Number(card.dataset.openLesson));
        renderCurrentView();
      };
    });
  }

  /* ========================================================================
     VIEW 2: LESSON VIEW (Theory + OS Practice + Interactive Lab + Quiz + Notes)
     ======================================================================== */
  function renderLesson(lessonId) {
    const lesson = Lessons.find((l) => l.id === lessonId) || Lessons[0];
    const s = State.get();
    const isDone = Boolean(s.completedLessons[lesson.id]);
    const labDone = Boolean(s.labProgress[lesson.lab.id]?.completed);
    const osPref = s.osPref || "linux";

    breadcrumbEl.textContent = `Modul ${lesson.id} / ${Lessons.length} — ${lesson.shortTitle}`;

    mainEl.innerHTML = `
      <header class="lesson-header">
        ${lesson.bannerImage ? `<img class="lesson-banner-img" src="${lesson.bannerImage}" alt="${lesson.title}" />` : ""}
        <div class="lesson-header-body">
          <div class="lesson-meta-row">
            <span class="tag tag-cyan">Modul ${lesson.id}</span>
            <span class="tag tag-violet">${lesson.category}</span>
            <span class="tag">⏱ ca. ${(lesson.durationMin / 60).toFixed(1).replace(".0", "")} Std.</span>
            ${isDone ? `<span class="tag tag-emerald">✓ Abgeschlossen</span>` : ""}
          </div>
          <h1>${lesson.title}</h1>
          <p class="lead">${lesson.summary}</p>
          <div class="learning-goals">
            <h4>🎯 Lernziele dieses Moduls</h4>
            <ul>${lesson.goals.map((g) => `<li>${g}</li>`).join("")}</ul>
          </div>
          <div class="toc-bar">
            ${lesson.sections.map((sec, si) => `<a class="toc-pill" href="#sec-${si}">${sec.title.split("—")[0].trim()}</a>`).join("")}
            <a class="toc-pill" href="#sec-practice">💻 Praxis (Win/Linux)</a>
            <a class="toc-pill" href="#sec-lab">🧪 Interaktives Lab</a>
            <a class="toc-pill" href="#sec-quiz">📝 Test (${lesson.quiz.length} Fragen)</a>
          </div>
        </div>
      </header>

      ${lesson.sections.map((sec, si) => `
        <section class="content-card" id="sec-${si}">
          <h2>${sec.title}</h2>
          ${sec.html}
        </section>
      `).join("")}

      <!-- Windows & Linux Practice Box -->
      <section class="content-card" id="sec-practice">
        <h2>💻 ${lesson.osPractice.title}</h2>
        <p>${lesson.osPractice.intro}</p>
        <div class="os-box">
          <div class="os-tabs">
            <div class="os-tab-group">
              <button class="os-tab-btn ${osPref === "linux" ? "active" : ""}" data-os-tab="linux">🐧 Linux (bash)</button>
              <button class="os-tab-btn ${osPref === "windows" ? "active" : ""}" data-os-tab="windows">🪟 Windows (CMD / PowerShell)</button>
            </div>
            <span style="font-size:0.74rem;color:#64748b;">Praxis-Befehle</span>
          </div>
          <div class="os-panel ${osPref === "linux" ? "active" : ""}" data-os-panel="linux">
            <pre><code>${escapeHtml(lesson.osPractice.linux.cmd)}</code></pre>
            <p style="margin:8px 0 0;font-size:0.88rem;color:var(--text-secondary);">${lesson.osPractice.linux.desc}</p>
          </div>
          <div class="os-panel ${osPref === "windows" ? "active" : ""}" data-os-panel="windows">
            <pre><code>${escapeHtml(lesson.osPractice.windows.cmd)}</code></pre>
            <p style="margin:8px 0 0;font-size:0.88rem;color:var(--text-secondary);">${lesson.osPractice.windows.desc}</p>
          </div>
        </div>
      </section>

      <!-- Interactive Lab / Animation -->
      <section class="lab-card" id="sec-lab">
        <div class="lab-header">
          <div>
            <span class="lab-badge">🧪 Interaktives Lab &amp; Animation</span>
            <h2 style="margin:8px 0 4px;font-size:1.3rem;">${lesson.lab.title}</h2>
            <p style="margin:0;font-size:0.9rem;color:var(--text-secondary);">${lesson.lab.subtitle}</p>
          </div>
          <span class="tag ${labDone ? "tag-emerald" : ""}" data-lab-status="${lesson.lab.id}">
            ${labDone ? "✓ Lab absolviert" : "Noch nicht getestet"}
          </span>
        </div>
        <div id="lesson-lab-mount"></div>
      </section>

      <!-- Quiz Section -->
      <section class="quiz-card" id="sec-quiz">
        <div class="quiz-header">
          <div>
            <h2 style="margin:0;font-size:1.3rem;">📝 Verständnis-Test (Modul ${lesson.id})</h2>
            <span style="font-size:0.84rem;color:var(--text-secondary);">Alle deine Antworten werden sofort gespeichert und ausgewertet.</span>
          </div>
          <div style="display:flex;align-items:center;gap:10px;">
            <strong id="lesson-quiz-tally" style="color:var(--accent-cyan);"></strong>
            <button class="btn btn-ghost btn-sm" id="btn-reset-quiz" title="Antworten dieses Moduls zurücksetzen">↺ Neu testen</button>
          </div>
        </div>
        <div id="lesson-quiz-container"></div>
      </section>

      <!-- Personal Notes -->
      <section class="content-card">
        <h2>🗒 Deine persönlichen Notizen (Modul ${lesson.id})</h2>
        <p style="font-size:0.86rem;color:var(--text-secondary);">Notiere dir Merksätze, eigene Befehle oder offene Fragen — wird automatisch lokal gespeichert.</p>
        <textarea id="lesson-notes" class="notes-textarea" placeholder="Hier deine Notizen zu Modul ${lesson.id} eingeben...">${escapeHtml(s.notes[lesson.id] || "")}</textarea>
      </section>

      <!-- Footer Navigation -->
      <div class="lesson-footer-nav">
        <div>
          ${lesson.id > 1 ? `<button class="btn btn-outline" id="btn-prev-lesson">← Modul ${lesson.id - 1}</button>` : `<button class="btn btn-outline" id="btn-back-dash">← Zum Dashboard</button>`}
        </div>
        <div style="display:flex;gap:10px;flex-wrap:wrap;">
          <button class="btn ${isDone ? "btn-outline" : "btn-emerald"}" id="btn-toggle-complete">
            ${isDone ? "✓ Als abgeschlossen markiert" : "✓ Modul als erledigt markieren"}
          </button>
          ${lesson.id < Lessons.length
            ? `<button class="btn btn-primary" id="btn-next-lesson">Weiter zu Modul ${lesson.id + 1} →</button>`
            : `<button class="btn btn-primary" id="btn-goto-exam">🏆 Zur Abschlussprüfung →</button>`}
        </div>
      </div>
    `;

    // OS tabs wiring
    mainEl.querySelectorAll("[data-os-tab]").forEach((btn) => {
      btn.onclick = () => {
        const target = btn.dataset.osTab;
        State.setOsPref(target);
        mainEl.querySelectorAll("[data-os-tab]").forEach((b) => b.classList.toggle("active", b.dataset.osTab === target));
        mainEl.querySelectorAll("[data-os-panel]").forEach((p) => p.classList.toggle("active", p.dataset.osPanel === target));
      };
    });

    // Mount interactive lab
    if (window.NetCraftLabs) {
      window.NetCraftLabs.renderLab(document.getElementById("lesson-lab-mount"), lesson.lab.id);
    }

    // Mount Quiz
    renderLessonQuiz(lesson);

    // Notes autosave
    const notesEl = document.getElementById("lesson-notes");
    let noteTimer = null;
    notesEl.addEventListener("input", () => {
      clearTimeout(noteTimer);
      noteTimer = setTimeout(() => State.setNote(lesson.id, notesEl.value), 300);
    });

    // Footer buttons
    const prevBtn = document.getElementById("btn-prev-lesson");
    if (prevBtn) prevBtn.onclick = () => { State.setView("lesson", lesson.id - 1); renderCurrentView(); };
    const backBtn = document.getElementById("btn-back-dash");
    if (backBtn) backBtn.onclick = () => { State.setView("dashboard"); renderCurrentView(); };
    const nextBtn = document.getElementById("btn-next-lesson");
    if (nextBtn) nextBtn.onclick = () => {
      if (!State.get().completedLessons[lesson.id]) State.markLessonComplete(lesson.id, true);
      State.setView("lesson", lesson.id + 1);
      renderCurrentView();
    };
    const examBtn = document.getElementById("btn-goto-exam");
    if (examBtn) examBtn.onclick = () => {
      if (!State.get().completedLessons[lesson.id]) State.markLessonComplete(lesson.id, true);
      State.setView("exam");
      renderCurrentView();
    };
    document.getElementById("btn-toggle-complete").onclick = () => {
      const currently = Boolean(State.get().completedLessons[lesson.id]);
      State.markLessonComplete(lesson.id, !currently);
      showToast(!currently ? `Modul ${lesson.id} abgeschlossen! 🎉` : `Markierung entfernt.`);
      renderCurrentView();
    };
    const resetQuizBtn = document.getElementById("btn-reset-quiz");
    if (resetQuizBtn) {
      resetQuizBtn.onclick = () => {
        State.clearQuizAnswers(lesson.quiz.map((q) => q.id));
        renderLessonQuiz(lesson);
        renderSidebar();
        showToast("Quiz-Antworten dieses Moduls zurückgesetzt.");
      };
    }
  }

  function renderLessonQuiz(lesson) {
    const container = document.getElementById("lesson-quiz-container");
    const tallyEl = document.getElementById("lesson-quiz-tally");

    function updateTally() {
      const s = State.get();
      const right = lesson.quiz.filter((q) => s.quizAnswers[q.id]?.isCorrect).length;
      tallyEl.textContent = `${right} / ${lesson.quiz.length} richtig`;
    }

    const s = State.get();
    container.innerHTML = lesson.quiz.map((q, idx) => {
      const saved = s.quizAnswers[q.id];
      const boxCls = saved ? (saved.isCorrect ? "answered-correct" : "answered-wrong") : "";

      if (q.type === "mc") {
        return `
          <div class="question-box ${boxCls}" data-qbox="${q.id}">
            <div class="question-title"><span class="question-num">Q${idx + 1}.</span><span>${q.question}</span></div>
            <div class="options-list">
              ${q.options.map((opt, oi) => {
                let cls = "";
                if (saved && saved.selected === oi) {
                  cls = saved.isCorrect ? "correct" : "wrong";
                }
                return `
                  <button class="option-btn ${cls}" data-qid="${q.id}" data-oi="${oi}">
                    <span class="option-letter">${String.fromCharCode(65 + oi)}</span>
                    <span>${opt}</span>
                  </button>
                `;
              }).join("")}
            </div>
            <div class="feedback-box ${saved ? "show " + (saved.isCorrect ? "ok" : "err") : ""}" data-qfb="${q.id}">
              ${saved ? `<strong>${saved.isCorrect ? "✓ Richtig!" : "✕ Leider falsch — probier's nochmal!"}</strong> ${q.explanation}` : ""}
            </div>
          </div>
        `;
      } else if (q.type === "match") {
        const rightChoices = q.pairs.map((p) => p.right).slice().sort();
        const savedMap = (saved && typeof saved.selected === "object") ? saved.selected : {};
        return `
          <div class="question-box ${boxCls}" data-qbox="${q.id}">
            <div class="question-title"><span class="question-num">Q${idx + 1}.</span><span>🧩 ${q.question}</span></div>
            <div class="match-grid">
              ${q.pairs.map((p, pi) => `
                <div class="match-row">
                  <div class="match-left">${p.left}</div>
                  <select class="match-select" data-match-q="${q.id}" data-match-i="${pi}">
                    <option value="">— Zuordnung wählen —</option>
                    ${rightChoices.map((rc) => `<option value="${escapeHtml(rc)}" ${savedMap[pi] === rc ? "selected" : ""}>${rc}</option>`).join("")}
                  </select>
                </div>
              `).join("")}
            </div>
            <button class="btn btn-primary btn-sm" data-mcheck="${q.id}">Zuordnung prüfen</button>
            <div class="feedback-box ${saved ? "show " + (saved.isCorrect ? "ok" : "err") : ""}" data-qfb="${q.id}">
              ${saved ? `<strong>${saved.isCorrect ? "✓ Alle Paare perfekt zugeordnet!" : "✕ Mindestens eine Zuordnung stimmt noch nicht!"}</strong> ${q.explanation}` : ""}
            </div>
          </div>
        `;
      } else {
        return `
          <div class="question-box ${boxCls}" data-qbox="${q.id}">
            <div class="question-title"><span class="question-num">Q${idx + 1}.</span><span>${q.question}</span></div>
            <div class="input-answer-row">
              <input class="text-input" data-qinput="${q.id}" placeholder="${q.placeholder || "Antwort eingeben..."}" value="${saved ? escapeHtml(String(saved.selected)) : ""}" />
              <button class="btn btn-primary btn-sm" data-qcheck="${q.id}">Prüfen</button>
            </div>
            <div class="feedback-box ${saved ? "show " + (saved.isCorrect ? "ok" : "err") : ""}" data-qfb="${q.id}">
              ${saved ? `<strong>${saved.isCorrect ? "✓ Richtig!" : "✕ Noch nicht ganz!"}</strong> ${q.explanation}` : ""}
            </div>
          </div>
        `;
      }
    }).join("");

    // Matching handlers
    container.querySelectorAll("[data-mcheck]").forEach((btn) => {
      btn.onclick = () => {
        const qid = btn.dataset.mcheck;
        const q = lesson.quiz.find((x) => x.id === qid);
        const selects = container.querySelectorAll(`[data-match-q="${qid}"]`);
        const userMap = {};
        let rightCount = 0;
        selects.forEach((sel) => {
          const i = Number(sel.dataset.matchI);
          userMap[i] = sel.value;
          if (sel.value === q.pairs[i].right) rightCount++;
        });
        const ok = rightCount === q.pairs.length;
        State.recordQuizAnswer(qid, userMap, ok);

        const box = container.querySelector(`[data-qbox="${qid}"]`);
        box.classList.toggle("answered-correct", ok);
        box.classList.toggle("answered-wrong", !ok);

        const fb = container.querySelector(`[data-qfb="${qid}"]`);
        fb.className = `feedback-box show ${ok ? "ok" : "err"}`;
        fb.innerHTML = `<strong>${ok ? "✓ Alle Paare perfekt zugeordnet!" : `✕ ${rightCount} von ${q.pairs.length} richtig — probier's nochmal!`}</strong> ${q.explanation}`;
        updateTally();
        renderSidebar();
      };
    });

    // MC handlers
    container.querySelectorAll("[data-qid]").forEach((btn) => {
      btn.onclick = () => {
        const qid = btn.dataset.qid;
        const oi = Number(btn.dataset.oi);
        const q = lesson.quiz.find((x) => x.id === qid);
        const ok = oi === q.correct;
        State.recordQuizAnswer(qid, oi, ok);

        const box = container.querySelector(`[data-qbox="${qid}"]`);
        box.classList.toggle("answered-correct", ok);
        box.classList.toggle("answered-wrong", !ok);
        box.querySelectorAll(".option-btn").forEach((b) => b.classList.remove("correct", "wrong", "selected"));
        btn.classList.add(ok ? "correct" : "wrong");

        const fb = container.querySelector(`[data-qfb="${qid}"]`);
        fb.className = `feedback-box show ${ok ? "ok" : "err"}`;
        fb.innerHTML = `<strong>${ok ? "✓ Richtig!" : "✕ Leider falsch — versuch es gerne nochmal!"}</strong> ${q.explanation}`;
        updateTally();
        renderSidebar();
      };
    });

    // Input handlers
    container.querySelectorAll("[data-qcheck]").forEach((btn) => {
      const checkInput = () => {
        const qid = btn.dataset.qcheck;
        const q = lesson.quiz.find((x) => x.id === qid);
        const inp = container.querySelector(`[data-qinput="${qid}"]`);
        const val = inp.value.trim();
        const ok = q.accepted.map((a) => a.toLowerCase()).includes(val.toLowerCase());
        State.recordQuizAnswer(qid, val, ok);

        const box = container.querySelector(`[data-qbox="${qid}"]`);
        box.classList.toggle("answered-correct", ok);
        box.classList.toggle("answered-wrong", !ok);

        const fb = container.querySelector(`[data-qfb="${qid}"]`);
        fb.className = `feedback-box show ${ok ? "ok" : "err"}`;
        fb.innerHTML = `<strong>${ok ? "✓ Perfekt!" : "✕ Noch nicht ganz!"}</strong> ${q.explanation}`;
        updateTally();
        renderSidebar();
      };
      btn.onclick = checkInput;
      const inp = container.querySelector(`[data-qinput="${btn.dataset.qcheck}"]`);
      if (inp) inp.addEventListener("keydown", (e) => { if (e.key === "Enter") checkInput(); });
    });

    updateTally();
  }

  /* ========================================================================
     VIEW 3: FINAL EXAM (20 Questions + Certificate)
     ======================================================================== */
  function renderExam() {
    const s = State.get();
    const prev = s.examResult;
    const draftAnswers = prev ? Object.assign({}, prev.answers) : {};

    const passScore = Math.ceil(Exam.length * 0.75);
    breadcrumbEl.textContent = `Abschlussprüfung (${Exam.length} Fragen)`;

    mainEl.innerHTML = `
      <div class="content-card">
        <h2>🏆 Große Abschlussprüfung — NetCraft Academy</h2>
        <p>Beantworte alle <strong>${Exam.length} Fragen</strong> quer durch alle 5 Lernphasen und 16 Module. Ab <strong>75% (${passScore} von ${Exam.length} Punkten)</strong> hast du bestanden und erhältst dein persönliches Zertifikat!</p>
        ${prev ? `
          <div class="callout ${prev.passed ? "tip" : "warn"}">
            <strong>Letztes Ergebnis: ${prev.score} / ${prev.total} Punkte (${Math.round((prev.score / prev.total) * 100)}%) — ${prev.passed ? "BESTANDEN 🎉" : "Noch nicht bestanden"}</strong>
            Du kannst die Prüfung jederzeit wiederholen, um dein Ergebnis zu verbessern.
          </div>
        ` : ""}
      </div>

      <div id="exam-questions">
        ${Exam.map((item, idx) => `
          <div class="question-box" id="ex-box-${item.id}">
            <div style="margin-bottom:6px;"><span class="tag tag-cyan">${item.topic}</span></div>
            <div class="question-title"><span class="question-num">${idx + 1}.</span><span>${item.q}</span></div>
            <div class="options-list">
              ${item.opts.map((opt, oi) => `
                <button class="option-btn ${draftAnswers[item.id] === oi ? "selected" : ""}" data-ex-q="${item.id}" data-ex-o="${oi}">
                  <span class="option-letter">${String.fromCharCode(65 + oi)}</span>
                  <span>${opt}</span>
                </button>
              `).join("")}
            </div>
          </div>
        `).join("")}
      </div>

      <div style="display:flex;gap:12px;align-items:center;margin:20px 0;">
        <button class="btn btn-primary" id="btn-submit-exam">✅ Prüfung auswerten &amp; speichern</button>
        <span id="exam-progress-hint" style="font-size:0.86rem;color:var(--text-secondary);"></span>
      </div>

      <div id="exam-result-area"></div>
    `;

    function updateHint() {
      const count = Object.keys(draftAnswers).length;
      document.getElementById("exam-progress-hint").textContent = `${count} von ${Exam.length} Fragen ausgewählt`;
    }

    mainEl.querySelectorAll("[data-ex-q]").forEach((btn) => {
      btn.onclick = () => {
        const qid = btn.dataset.exQ;
        const oi = Number(btn.dataset.exO);
        draftAnswers[qid] = oi;
        const box = document.getElementById(`ex-box-${qid}`);
        box.querySelectorAll(".option-btn").forEach((b) => b.classList.remove("selected"));
        btn.classList.add("selected");
        updateHint();
      };
    });

    function showResult(res) {
      const pct = Math.round((res.score / res.total) * 100);
      // Mark boxes
      Exam.forEach((item) => {
        const box = document.getElementById(`ex-box-${item.id}`);
        const chosen = res.answers[item.id];
        box.querySelectorAll(".option-btn").forEach((b, oi) => {
          b.classList.remove("correct", "wrong");
          if (oi === item.c) b.classList.add("correct");
          else if (oi === chosen && chosen !== item.c) b.classList.add("wrong");
        });
      });

      // Topic mastery breakdown
      const topicMap = {};
      Exam.forEach((item) => {
        if (!topicMap[item.topic]) topicMap[item.topic] = { right: 0, total: 0 };
        topicMap[item.topic].total++;
        if (res.answers[item.id] === item.c) topicMap[item.topic].right++;
      });
      const masteryHtml = `
        <div class="content-card" style="margin-top:16px;">
          <h3 style="margin-top:0;">📊 Auswertung nach Themengebieten</h3>
          <div class="mastery-grid">
            ${Object.entries(topicMap).map(([topic, t]) => {
              const tp = Math.round((t.right / t.total) * 100);
              const col = tp === 100 ? "var(--accent-emerald)" : tp >= 50 ? "var(--accent-amber)" : "var(--accent-rose)";
              return `
                <div class="mastery-item">
                  <div class="mastery-head"><span>${topic}</span><strong style="color:${col};">${t.right}/${t.total}</strong></div>
                  <div class="progress-track"><div style="width:${tp}%;height:100%;background:${col};border-radius:99px;"></div></div>
                </div>
              `;
            }).join("")}
          </div>
        </div>
      `;

      const area = document.getElementById("exam-result-area");
      area.innerHTML = masteryHtml + (res.passed ? `
        <div class="certificate-box">
          <div style="font-size:0.82rem;letter-spacing:0.15em;text-transform:uppercase;color:#f59e0b;font-weight:700;">NetCraft Academy · Abschlusszertifikat</div>
          <h2 style="margin:12px 0 8px;font-size:1.85rem;">🏆 Netzwerktechnik erfolgreich gemeistert!</h2>
          <p style="color:#cbd5e1;max-width:560px;margin:0 auto 18px;">
            Hiermit wird bestätigt, dass der 40-stündige Komplettkurs in Netzwerktechnik (16 Module: Grundlagen, OSI, Layer 1–2, Binärsystem, Subnetting, Routing/NAT, IPv6, TCP/UDP, DNS/DHCP, HTTP/TLS, VLANs, Security, Docker/Cloud, Windows/Linux &amp; Troubleshooting) erfolgreich bestanden wurde.
          </p>
          <div style="font-size:1.25rem;font-weight:800;color:#10b981;margin-bottom:14px;">
            Ergebnis: ${res.score} / ${res.total} Punkte (${pct}%)
          </div>
          <div style="font-size:0.82rem;color:#94a3b8;margin-bottom:18px;">
            Ausgestellt am ${new Date(res.completedAt || Date.now()).toLocaleDateString("de-DE")} · Lernzeit: ${State.formatTime(State.get().timeSpentSeconds)}
          </div>
          <button class="btn btn-primary no-print" onclick="window.print()">🖨 Zertifikat drucken / als PDF speichern</button>
        </div>
      ` : `
        <div class="callout danger">
          <strong>Ergebnis: ${res.score} / ${res.total} Punkte (${pct}%) — Du brauchst mindestens ${passScore} Punkte (75%).</strong>
          Die richtigen Antworten sind oben grün markiert. Wiederhole gerne die schwächeren Themengebiete oben und starte danach einen neuen Versuch!
        </div>
      `);
    }

    document.getElementById("btn-submit-exam").onclick = () => {
      if (Object.keys(draftAnswers).length < Exam.length) {
        if (!confirm(`Du hast erst ${Object.keys(draftAnswers).length} von ${Exam.length} Fragen beantwortet. Trotzdem auswerten?`)) return;
      }
      let score = 0;
      Exam.forEach((item) => { if (draftAnswers[item.id] === item.c) score++; });
      const res = { answers: Object.assign({}, draftAnswers), score, total: Exam.length, passed: score >= passScore };
      State.saveExamResult(res);
      showResult(res);
      renderSidebar();
      showToast(res.passed ? "Herzlichen Glückwunsch — Prüfung bestanden! 🏆" : `Ausgewertet: ${score}/${Exam.length} Punkte.`);
      document.getElementById("exam-result-area").scrollIntoView({ behavior: "smooth" });
    };

    updateHint();
    if (prev) showResult(prev);
  }

  /* ========================================================================
     VIEW 4: WINDOWS & LINUX CHEATSHEET
     ======================================================================== */
  function renderCheatsheet() {
    breadcrumbEl.textContent = "Windows & Linux Netzwerk-Spickzettel";
    mainEl.innerHTML = `
      <div class="content-card">
        <h2>⚡ Windows &amp; Linux Netzwerk-Spickzettel</h2>
        <p>Alle wichtigen Praxis-Befehle beider Betriebssysteme auf einen Blick — perfekt zum Nachschlagen im Alltag!</p>
        <input id="cs-filter" class="text-input" placeholder="🔍 Filtern (z. B. DNS, Port, Firewall, IP, ARP)..." style="width:100%;margin-bottom:14px;" />
        <div class="table-wrap">
          <table class="data-table">
            <thead><tr><th>Kategorie</th><th>Aufgabe</th><th>🐧 Linux</th><th>🪟 Windows</th></tr></thead>
            <tbody id="cs-tbody"></tbody>
          </table>
        </div>
      </div>
    `;

    function draw(query) {
      const q = (query || "").toLowerCase();
      const rows = Cheatsheet.filter((r) => !q || Object.values(r).some((v) => v.toLowerCase().includes(q)));
      document.getElementById("cs-tbody").innerHTML = rows.map((r) => `
        <tr>
          <td><span class="tag tag-cyan">${r.cat}</span></td>
          <td><strong>${r.task}</strong></td>
          <td><code>${escapeHtml(r.linux)}</code></td>
          <td><code>${escapeHtml(r.windows)}</code></td>
        </tr>
      `).join("");
    }
    document.getElementById("cs-filter").addEventListener("input", (e) => draw(e.target.value));
    draw("");
  }

  function escapeHtml(str) {
    return String(str).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  function renderCurrentView() {
    const s = State.get();
    renderSidebar();
    if (s.currentView === "lesson") renderLesson(s.currentLessonId);
    else if (s.currentView === "exam") renderExam();
    else if (s.currentView === "cheatsheet") renderCheatsheet();
    else renderDashboard();
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  /* ========================================================================
     GLOBAL EVENT LISTENERS & INITIALIZATION
     ======================================================================== */
  function init() {
    const s = State.get();
    document.documentElement.setAttribute("data-theme", s.theme || "dark");
    document.getElementById("btn-theme").textContent = s.theme === "light" ? "☀️" : "🌙";

    // Top-level sidebar navigation
    document.querySelectorAll(".sidebar-nav > .nav-item").forEach((btn) => {
      btn.onclick = () => {
        State.setView(btn.dataset.view);
        closeMobileSidebar();
        renderCurrentView();
      };
    });

    document.getElementById("brand-home").onclick = () => {
      State.setView("dashboard");
      closeMobileSidebar();
      renderCurrentView();
    };

    // Mobile menu
    document.getElementById("menu-toggle").onclick = () => {
      sidebarEl.classList.add("open");
      overlayEl.classList.add("open");
    };
    document.getElementById("sidebar-close").onclick = closeMobileSidebar;
    overlayEl.onclick = closeMobileSidebar;

    // Theme toggle
    document.getElementById("btn-theme").onclick = () => {
      State.toggleTheme();
      const t = State.get().theme;
      document.getElementById("btn-theme").textContent = t === "light" ? "☀️" : "🌙";
    };

    // Export / Import Backup
    document.getElementById("btn-export").onclick = () => {
      State.exportJSON();
      showToast("Backup als JSON-Datei heruntergeladen! 💾");
    };

    const fileInput = document.getElementById("import-file-input");
    document.getElementById("btn-import").onclick = () => fileInput.click();
    fileInput.onchange = (e) => {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          State.importJSON(reader.result);
          showToast("Fortschritt erfolgreich wiederhergestellt! 🎉");
          renderCurrentView();
        } catch (err) {
          alert("Fehler beim Laden der Datei: " + err.message);
        }
      };
      reader.readAsText(file);
      fileInput.value = "";
    };

    // Active learning timer (updates UI every second, persists every 15s)
    const timerEl = document.getElementById("topbar-timer");
    let tick = 0;
    timerEl.textContent = State.formatTime(State.get().timeSpentSeconds);
    setInterval(() => {
      if (document.hidden) return;
      tick++;
      timerEl.textContent = State.formatTime((State.get().timeSpentSeconds || 0) + (tick % 15));
      if (tick % 15 === 0) {
        State.addSeconds(15);
      }
    }, 1000);

    renderCurrentView();
  }

  document.addEventListener("DOMContentLoaded", init);
})();
