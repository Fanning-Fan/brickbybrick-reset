// BrickByBrick — Interactive Traffic Controller PWA Logic (v2)
// Connects Python Tutor (with preloaded snippets), Exercism, freeCodeCamp, CS50x, MDN & cppreference
(function () {
  const STORAGE_KEY = 'brickbybrick_state_v1';
  const DATA = window.ROADMAP_DATA;
  const LINKS = window.PLATFORM_LINKS_BY_DAY || {};

  const defaultState = {
    theme: 'dark',
    lang: 'cpp',          // 'cpp' | 'py' | 'js'
    streakSaver: false,   // false = 50m normal, true = 20m busy day
    currentDay: 1,        // 1..40
    daysProgress: {},
    gateChecks: {}
  };

  let state = loadState();

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return structuredClone(defaultState);
      return Object.assign(structuredClone(defaultState), JSON.parse(raw));
    } catch (_) {
      return structuredClone(defaultState);
    }
  }

  function saveState() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }

  function getDayRecord(dayNum) {
    if (!state.daysProgress[dayNum]) {
      state.daysProgress[dayNum] = {
        trace: false,
        code: false,
        log: false,
        done: false,
        coldPass: false,
        guess: '',
        assumed: '',
        actual: '',
        savedAt: ''
      };
    }
    return state.daysProgress[dayNum];
  }

  // Build runnable code & 1-click preloaded Python Tutor URL!
  function wrapForPythonTutor(dayObj, lang) {
    if (lang === 'py') {
      const code = dayObj.trace.py;
      return {
        displayCode: code,
        url: `https://pythontutor.com/render.html#code=${encodeURIComponent(code)}&cumulative=false&curInstr=0&heapPrimitives=nevernest&mode=display&origin=opt-frontend.js&py=3&rawInputLstJSON=%5B%5D&textReferences=false`
      };
    }
    if (lang === 'js') {
      // Convert simple Python/C++ trace to clean JS or show JS equivalent
      const jsCode = `// Step through in Python Tutor JavaScript Visualizer\n` +
        dayObj.trace.cpp
          .replace(/\bint\*\s+/g, 'let ')
          .replace(/\b(int|double|bool|char|size_t|string)\s+/g, 'let ')
          .replace(/cout\s*<<\s*(.+?);/g, (_, expr) => `console.log(${expr.replace(/\s*<<\s*/g, ', ')});`);
      return {
        displayCode: dayObj.trace.py, // readable dynamic-lang trace on card
        url: `https://pythontutor.com/javascript.html#code=${encodeURIComponent(jsCode)}&curInstr=0&mode=edit&origin=opt-frontend.js&py=js`
      };
    }
    // Default: C++ wrapped in full #include headers so Python Tutor compiles immediately in 1 click!
    const rawCpp = dayObj.trace.cpp;
    const hasMain = /\bint\s+main\s*\(/.test(rawCpp);
    const fullCpp = [
      '#include <iostream>',
      '#include <vector>',
      '#include <string>',
      '#include <unordered_map>',
      '#include <algorithm>',
      'using namespace std;',
      '',
      hasMain ? rawCpp : `int main() {\n  ${rawCpp.split('\n').join('\n  ')}\n  return 0;\n}`
    ].join('\n');

    return {
      displayCode: rawCpp,
      url: `https://pythontutor.com/cpp.html#code=${encodeURIComponent(fullCpp)}&curInstr=0&mode=display&origin=opt-frontend.js&py=cpp_g%2B%2B9.3.0&rawInputLstJSON=%5B%5D`
    };
  }

  function getExercismTrackSlug(lang) {
    if (lang === 'py') return 'python';
    if (lang === 'js') return 'javascript';
    return 'cpp';
  }

  // Toast helper
  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById('toast');
    el.textContent = msg;
    el.classList.remove('hidden');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.add('hidden'), 2400);
  }

  // Theme
  function applyTheme() {
    document.documentElement.setAttribute('data-theme', state.theme);
    const btn = document.getElementById('btn-theme-toggle');
    btn.textContent = state.theme === 'dark' ? '🌙' : '☀️';
    const meta = document.getElementById('meta-theme-color');
    if (meta) meta.setAttribute('content', state.theme === 'dark' ? '#09111a' : '#f2f7fb');
  }

  // Timer state
  let timerSeconds = 10 * 60;
  let activePresetIdx = 0;
  let timerInterval = null;

  function getPresetMinutes() {
    return state.streakSaver ? [5, 12, 3] : [10, 30, 10];
  }

  function formatMMSS(sec) {
    const m = Math.floor(sec / 60).toString().padStart(2, '0');
    const s = (sec % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  }

  function stopTimer() {
    if (timerInterval) {
      clearInterval(timerInterval);
      timerInterval = null;
    }
    document.getElementById('btn-timer-start').textContent = '▶ Start Timer';
  }

  function beepDone() {
    try {
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.value = 880;
      gain.gain.value = 0.15;
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      setTimeout(() => { osc.stop(); ctx.close(); }, 350);
    } catch (_) {}
  }

  function updatePresetButtons() {
    const mins = getPresetMinutes();
    const labels = [
      `1. Trace (${mins[0]}m)`,
      `2. Cold Code (${mins[1]}m)`,
      `3. Log Gap (${mins[2]}m)`
    ];
    ['preset-trace', 'preset-code', 'preset-log'].forEach((id, idx) => {
      const btn = document.getElementById(id);
      btn.textContent = labels[idx];
      btn.dataset.mins = mins[idx];
      btn.classList.toggle('active', idx === activePresetIdx);
    });
    if (!timerInterval) {
      timerSeconds = mins[activePresetIdx] * 60;
      document.getElementById('timer-display').textContent = formatMMSS(timerSeconds);
    }
  }

  function computeStats() {
    let doneCount = 0;
    let coldStreak = 0;
    for (let d = 1; d <= 40; d++) {
      const rec = state.daysProgress[d];
      if (rec && rec.done) {
        doneCount++;
        if (rec.coldPass) coldStreak++;
        else coldStreak = 0;
      }
    }
    let gatesPassed = 0;
    DATA.phases.forEach((p) => {
      const allTasks = p.checkpoint.tasks.every((_, i) => !!state.gateChecks[`p${p.id}_${i}`]);
      if (allTasks) gatesPassed++;
    });
    return { doneCount, coldStreak, gatesPassed };
  }

  function renderHeader() {
    const dayObj = DATA.days[state.currentDay - 1];
    const stats = computeStats();
    document.getElementById('header-phase-pill').textContent = `Phase ${dayObj.phase}`;
    document.getElementById('header-done-count').textContent = stats.doneCount;

    ['cpp', 'py', 'js'].forEach((l) => {
      const el = document.getElementById(`lang-${l}`);
      if (el) el.classList.toggle('active', state.lang === l);
    });

    const dockPt = document.getElementById('dock-pt');
    if (dockPt) {
      dockPt.href = state.lang === 'cpp'
        ? 'https://pythontutor.com/cpp.html'
        : state.lang === 'js'
          ? 'https://pythontutor.com/javascript.html'
          : 'https://pythontutor.com/python-compiler.html';
    }

    const modeBtn = document.getElementById('btn-streak-saver');
    const modeLbl = document.getElementById('mode-label');
    modeBtn.classList.toggle('saver-on', state.streakSaver);
    modeLbl.textContent = state.streakSaver ? 'Streak Saver (20m)' : 'Normal (50m)';
  }

  function renderToday() {
    const dayObj = DATA.days[state.currentDay - 1];
    const rec = getDayRecord(dayObj.day);
    const plat = LINKS[dayObj.day] || {};

    document.getElementById('today-kicker').textContent = `WEEK ${dayObj.week} • DAY ${dayObj.day} OF 40`;
    document.getElementById('today-title').textContent = dayObj.title;
    document.getElementById('btn-prev-day').disabled = state.currentDay <= 1;
    document.getElementById('btn-next-day').disabled = state.currentDay >= 40;

    if (state.streakSaver) {
      document.getElementById('badge-time-1').textContent = 'STEP 1 • 5 MIN • PYTHONTUTOR.COM';
      document.getElementById('badge-time-2').textContent = 'STEP 2 • 12 MIN (STREAK SAVER)';
      document.getElementById('badge-time-3').textContent = 'STEP 3 • 3 MIN';
    } else {
      document.getElementById('badge-time-1').textContent = 'STEP 1 • 10 MIN • PYTHONTUTOR.COM';
      document.getElementById('badge-time-2').textContent = 'STEP 2 • 30–35 MIN • EXERCISM / FCC';
      document.getElementById('badge-time-3').textContent = 'STEP 3 • 5–10 MIN';
    }

    // Step 1: Trace + Preloaded Python Tutor link
    const ptInfo = wrapForPythonTutor(dayObj, state.lang);
    document.getElementById('chk-step-trace').checked = !!rec.trace;
    document.getElementById('trace-prompt').textContent = dayObj.trace.prompt;
    document.getElementById('trace-code').textContent = ptInfo.displayCode;
    document.getElementById('input-trace-guess').value = rec.guess || '';
    document.getElementById('trace-expected').textContent = dayObj.trace.expected;
    document.getElementById('trace-explanation').textContent = dayObj.trace.explanation;
    document.getElementById('link-pythontutor-preload').href = ptInfo.url;
    document.getElementById('trace-feedback').classList.toggle('hidden', !rec.trace);

    // Step 2: Multi-Platform Drill Links (Exercism + freeCodeCamp/CS50x + MDN + cppreference)
    document.getElementById('chk-step-code').checked = !!rec.code;
    document.getElementById('drill-title').textContent = dayObj.drill.title;
    const fullTask = state.lang === 'cpp' ? dayObj.drill.cppTask : dayObj.drill.pyTask;
    document.getElementById('drill-task-text').textContent = state.streakSaver
      ? `⚡ 20-Min Streak-Saver Mini-Drill: ${dayObj.drill.streakSaver}`
      : fullTask;

    const track = getExercismTrackSlug(state.lang);
    const exUrl = plat.exSlug
      ? `https://exercism.org/tracks/${track}/exercises/${plat.exSlug}`
      : `https://exercism.org/tracks/${track}/exercises`;
    document.getElementById('link-exercism').href = exUrl;
    document.getElementById('lbl-exercism').textContent = `🏋️ ${plat.exName || 'Solve on Exercism'} ↗`;

    document.getElementById('link-fcc').href = plat.altUrl || dayObj.drill.url || 'https://www.freecodecamp.org/learn';
    document.getElementById('lbl-fcc').textContent = `🏕️ ${plat.altName || 'freeCodeCamp / CS50x'} ↗`;

    document.getElementById('link-mdn').href = plat.mdn || 'https://developer.mozilla.org/en-US/';
    const langDocEl = document.getElementById('link-cppref');
    if (state.lang === 'py') {
      langDocEl.href = 'https://docs.python.org/3/library/index.html';
      langDocEl.textContent = 'Python 3 Docs ↗';
    } else if (state.lang === 'js') {
      langDocEl.href = 'https://www.freecodecamp.org/news/tag/javascript/';
      langDocEl.textContent = 'fCC JS Guides ↗';
    } else {
      langDocEl.href = plat.cppDoc || 'https://en.cppreference.com/w/';
      langDocEl.textContent = 'cppreference ↗';
    }

    // Step 3: Gap Log
    document.getElementById('chk-step-log').checked = !!rec.log;
    document.getElementById('day-check-question').textContent = dayObj.checkQuestion;
    document.getElementById('input-assumed').value = rec.assumed || '';
    document.getElementById('input-actual').value = rec.actual || '';
    document.getElementById('chk-cold-pass').checked = !!rec.coldPass;

    const completeBtn = document.getElementById('btn-complete-day');
    completeBtn.textContent = rec.done
      ? `✅ Day ${dayObj.day} Completed (Tap to Update & Next)`
      : `🎉 Complete Day ${dayObj.day} & Save Log`;
  }

  function renderRoadmap() {
    const stats = computeStats();
    document.getElementById('stat-days-done').textContent = `${stats.doneCount}/40`;
    document.getElementById('stat-cold-streak').textContent = `${stats.coldStreak}`;
    document.getElementById('stat-gates-passed').textContent = `${stats.gatesPassed}/4`;
    document.getElementById('overall-progress-bar').style.width = `${Math.round((stats.doneCount / 40) * 100)}%`;

    const container = document.getElementById('roadmap-phases-container');
    container.innerHTML = '';

    DATA.phases.forEach((phase) => {
      const card = document.createElement('section');
      card.className = 'card phase-block';
      const phaseDays = DATA.days.filter((d) => d.phase === phase.id);
      const phaseDone = phaseDays.filter((d) => state.daysProgress[d.day]?.done).length;

      card.innerHTML = `
        <div class="section-tag">${phase.weeks} • ${phaseDone}/${phaseDays.length} DONE</div>
        <h2 class="step-title">${phase.title}</h2>
        <p class="phase-why">${phase.goal}</p>
        <div class="day-list" id="phase-days-${phase.id}"></div>
      `;
      container.appendChild(card);

      const listEl = card.querySelector(`#phase-days-${phase.id}`);
      phaseDays.forEach((d) => {
        const rec = state.daysProgress[d.day];
        const plat = LINKS[d.day] || {};
        const row = document.createElement('div');
        row.className = `day-row ${d.day === state.currentDay ? 'current' : ''} ${rec?.done ? 'done' : ''}`;
        row.innerHTML = `
          <div class="day-row-left">
            <span class="day-num-pill">D${d.day}</span>
            <div>
              <div class="day-row-title">${d.title}</div>
              <div style="font-size:0.72rem;color:var(--text-muted)">${plat.exName || ''} • ${plat.altName || ''}</div>
            </div>
          </div>
          <span>${rec?.done ? (rec.coldPass ? '❄️✅' : '✅') : '→'}</span>
        `;
        row.addEventListener('click', () => {
          state.currentDay = d.day;
          saveState();
          switchTab('view-today');
          renderAll();
          window.scrollTo({ top: 0, behavior: 'smooth' });
        });
        listEl.appendChild(row);
      });
    });
  }

  function renderCheckpoints() {
    const container = document.getElementById('checkpoints-container');
    container.innerHTML = '';

    DATA.phases.forEach((phase) => {
      const allPassed = phase.checkpoint.tasks.every((_, idx) => !!state.gateChecks[`p${phase.id}_${idx}`]);
      const card = document.createElement('section');
      card.className = 'card';
      card.innerHTML = `
        <div class="step-header">
          <div>
            <div class="section-tag">${phase.weeks}</div>
            <h2 class="step-title">${phase.checkpoint.title}</h2>
          </div>
          <span class="phase-pill">${allPassed ? '🏆 Cleared' : '🔒 Gate'}</span>
        </div>
        <p class="step-desc">${phase.checkpoint.rule}</p>
        <div class="gate-tasks"></div>
      `;
      const tasksBox = card.querySelector('.gate-tasks');
      phase.checkpoint.tasks.forEach((taskText, idx) => {
        const key = `p${phase.id}_${idx}`;
        const lbl = document.createElement('label');
        lbl.className = 'gate-task-item';
        lbl.innerHTML = `
          <input type="checkbox" ${state.gateChecks[key] ? 'checked' : ''} />
          <span>${taskText}</span>
        `;
        lbl.querySelector('input').addEventListener('change', (e) => {
          state.gateChecks[key] = e.target.checked;
          saveState();
          renderCheckpoints();
          renderHeader();
          showToast(e.target.checked ? 'Checkpoint item cleared!' : 'Updated checkpoint');
        });
        tasksBox.appendChild(lbl);
      });
      container.appendChild(card);
    });
  }

  function renderJournal() {
    const list = document.getElementById('gap-journal-list');
    const entries = Object.keys(state.daysProgress)
      .map((k) => ({ day: Number(k), ...state.daysProgress[k] }))
      .filter((r) => (r.assumed && r.assumed.trim()) || (r.actual && r.actual.trim()))
      .sort((a, b) => b.day - a.day);

    if (!entries.length) {
      list.innerHTML = `<div class="journal-item">No gap logs yet. Complete Day 1 Step 3 to record your first "Assumed vs. Actual" takeaway!</div>`;
      return;
    }

    list.innerHTML = entries
      .map((e) => {
        const dObj = DATA.days[e.day - 1];
        return `
          <div class="journal-item">
            <div class="journal-item-head">Day ${e.day}: ${dObj ? dObj.title : ''} ${e.coldPass ? '• ❄️ Cold Pass' : ''}</div>
            <div><strong>Assumed:</strong> ${escapeHtml(e.assumed || '—')}</div>
            <div><strong>Actual Rule:</strong> ${escapeHtml(e.actual || '—')}</div>
          </div>
        `;
      })
      .join('');
  }

  function escapeHtml(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  function switchTab(targetId) {
    document.querySelectorAll('.view-section').forEach((sec) => {
      sec.classList.toggle('hidden', sec.id !== targetId);
    });
    document.querySelectorAll('.nav-tab').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.target === targetId);
    });
  }

  function buildGrillPrompt(problemTitle, attemptText) {
    const langName = state.lang === 'cpp' ? 'C++' : state.lang === 'js' ? 'JavaScript' : 'Python';
    return [
      `[ZERO-AI-RESET SOCRATIC REVIEW — ${langName}]`,
      `Problem: ${problemTitle}`,
      ``,
      `Strict Rules for Antigravity:`,
      `1. Do NOT rewrite my code or give me the full solution.`,
      `2. Point out ONLY which line or assumption has a logic/boundary flaw.`,
      `3. Give me ONE small test input that breaks my current logic and ask me to trace it.`,
      ``,
      `My Cold Attempt / Failing Exercism or fCC Test:`,
      attemptText || '(Pasting my code below...)'
    ].join('\n');
  }

  async function copyText(txt, msg) {
    try {
      await navigator.clipboard.writeText(txt);
      showToast(msg);
    } catch (_) {
      showToast('Copy ready — paste into chat!');
    }
  }

  function renderAll() {
    applyTheme();
    renderHeader();
    updatePresetButtons();
    renderToday();
    renderRoadmap();
    renderCheckpoints();
    renderJournal();
  }

  // Event Listeners
  document.getElementById('btn-theme-toggle').addEventListener('click', () => {
    state.theme = state.theme === 'dark' ? 'light' : 'dark';
    saveState();
    applyTheme();
  });

  [
    { id: 'lang-cpp', code: 'cpp', label: 'Locked to C++ (UP CS + Exercism C++)' },
    { id: 'lang-py', code: 'py', label: 'Locked to Python (Exercism Python)' },
    { id: 'lang-js', code: 'js', label: 'Locked to JS (MDN + freeCodeCamp + Exercism JS)' }
  ].forEach(({ id, code, label }) => {
    const el = document.getElementById(id);
    if (el) {
      el.addEventListener('click', () => {
        state.lang = code;
        saveState();
        renderAll();
        showToast(label);
      });
    }
  });

  document.getElementById('btn-streak-saver').addEventListener('click', () => {
    state.streakSaver = !state.streakSaver;
    stopTimer();
    saveState();
    renderAll();
    showToast(state.streakSaver ? '⚡ 20-Min Streak Saver ON' : 'Normal 50-Min Session ON');
  });

  document.getElementById('btn-prev-day').addEventListener('click', () => {
    if (state.currentDay > 1) {
      state.currentDay--;
      saveState();
      renderAll();
    }
  });

  document.getElementById('btn-next-day').addEventListener('click', () => {
    if (state.currentDay < 40) {
      state.currentDay++;
      saveState();
      renderAll();
    }
  });

  ['preset-trace', 'preset-code', 'preset-log'].forEach((id, idx) => {
    document.getElementById(id).addEventListener('click', () => {
      stopTimer();
      activePresetIdx = idx;
      updatePresetButtons();
    });
  });

  document.getElementById('btn-timer-start').addEventListener('click', () => {
    const btn = document.getElementById('btn-timer-start');
    if (timerInterval) {
      stopTimer();
      return;
    }
    btn.textContent = '⏸ Pause';
    timerInterval = setInterval(() => {
      if (timerSeconds > 0) {
        timerSeconds--;
        document.getElementById('timer-display').textContent = formatMMSS(timerSeconds);
      } else {
        stopTimer();
        beepDone();
        showToast('⏰ Time block finished!');
      }
    }, 1000);
  });

  document.getElementById('btn-timer-reset').addEventListener('click', () => {
    stopTimer();
    timerSeconds = getPresetMinutes()[activePresetIdx] * 60;
    document.getElementById('timer-display').textContent = formatMMSS(timerSeconds);
  });

  document.getElementById('btn-reveal-trace').addEventListener('click', () => {
    const guess = document.getElementById('input-trace-guess').value.trim();
    if (!guess) {
      showToast('Type your output prediction first — even a rough guess!');
      document.getElementById('input-trace-guess').focus();
      return;
    }
    const rec = getDayRecord(state.currentDay);
    rec.guess = guess;
    rec.trace = true;
    saveState();
    renderToday();
    showToast('Now tap Python Tutor to watch memory step-by-step!');
  });

  ['trace', 'code', 'log'].forEach((key) => {
    document.getElementById(`chk-step-${key}`).addEventListener('change', (e) => {
      const rec = getDayRecord(state.currentDay);
      rec[key] = e.target.checked;
      saveState();
    });
  });

  document.getElementById('chk-cold-pass').addEventListener('change', (e) => {
    const rec = getDayRecord(state.currentDay);
    rec.coldPass = e.target.checked;
    saveState();
  });

  document.getElementById('btn-quick-grill').addEventListener('click', () => {
    const dayObj = DATA.days[state.currentDay - 1];
    const plat = LINKS[dayObj.day] || {};
    const prompt = buildGrillPrompt(`Day ${dayObj.day}: ${plat.exName || dayObj.drill.title}`, '');
    copyText(prompt, '🛡️ Safe AI Grill Prompt copied!');
  });

  document.getElementById('btn-copy-custom-grill').addEventListener('click', () => {
    const prob = document.getElementById('grill-problem').value.trim() || `Day ${state.currentDay} Drill`;
    const code = document.getElementById('grill-code').value.trim();
    copyText(buildGrillPrompt(prob, code), '📋 Custom Socratic Prompt copied!');
  });

  document.getElementById('btn-complete-day').addEventListener('click', () => {
    const rec = getDayRecord(state.currentDay);
    rec.guess = document.getElementById('input-trace-guess').value.trim();
    rec.assumed = document.getElementById('input-assumed').value.trim();
    rec.actual = document.getElementById('input-actual').value.trim();
    rec.coldPass = document.getElementById('chk-cold-pass').checked;
    rec.trace = true;
    rec.code = true;
    rec.log = true;
    rec.done = true;
    rec.savedAt = new Date().toISOString();

    if (state.currentDay < 40) {
      const finishedDay = state.currentDay;
      state.currentDay++;
      saveState();
      renderAll();
      window.scrollTo({ top: 0, behavior: 'smooth' });
      showToast(`🔥 Day ${finishedDay} logged! Ready for Day ${state.currentDay}.`);
    } else {
      saveState();
      renderAll();
      showToast('🏆 All 40 Days Completed!');
    }
  });

  document.getElementById('btn-export-json').addEventListener('click', () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `brickbybrick-progress-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('Progress JSON downloaded!');
  });

  document.querySelectorAll('.nav-tab').forEach((btn) => {
    btn.addEventListener('click', () => {
      switchTab(btn.dataset.target);
      renderAll();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  });

  let deferredPrompt = null;
  const installBtn = document.getElementById('btn-install-pwa');
  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredPrompt = e;
    installBtn.classList.remove('hidden');
  });

  installBtn.addEventListener('click', async () => {
    if (!deferredPrompt) return;
    deferredPrompt.prompt();
    await deferredPrompt.userChoice;
    deferredPrompt = null;
    installBtn.classList.add('hidden');
  });

  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    });
  }

  renderAll();
})();
