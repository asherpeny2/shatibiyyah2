/* =====================================================================
   قسم «خطتي اليومية ومؤقّت التركيز (Pomodoro) والأهداف والألقاب»
   - مؤقّت بومودورو مرن (٢٥ / ٣٠ / ٤٠ / ٥٠ / ٦٠ أو أي مدة) + استراحة + جرس تنبيه
   - عادات يومية مرنة (اليوم فقط / فترة مخصّصة من تاريخ إلى تاريخ / مستمرة دائمًا)
     مع عدّاد التكرار بجانب كل عادة: (الشهر الحالي | الفترة المخصّصة | السنة الحالية | الإجمالي)
   - تحويل تلقائي إلى «خطة المراجعة المستمرة» بمجرد ختم الشاطبية أو الدرة أو البحور!
   - أهداف مخصّصة + نظام ترقية وألقاب (مبتدئ ← مثابر ← مجتهد ← بطل / Hero ← فارس ← متقِن ← شيخ)
     ويظهر اللقب بجانب اسم المستخدم في الشريط العلوي!
   - محفوظ أوفلاين في localStorage (sd_planner_v1) ومُزامَن تلقائيًّا مع Supabase!
   ===================================================================== */

(function () {
  const STORE_KEY = "sd_planner_v1";
  const BASE_TITLE = document.title;

  const RANKS = [
    { min: 0, icon: "🌱", ar: "مبتدئ", en: "Starter" },
    { min: 50, icon: "📖", ar: "طالب مثابر", en: "Dedicated" },
    { min: 150, icon: "⚡", ar: "مجتهد", en: "Achiever" },
    { min: 400, icon: "🏅", ar: "بطل الحفظ", en: "Hero" },
    { min: 800, icon: "🔥", ar: "فارس القراءات", en: "Champion" },
    { min: 1500, icon: "💎", ar: "متقِن", en: "Master" },
    { min: 3000, icon: "👑", ar: "شيخ المقرئين", en: "Legend" }
  ];

  function todayStr() {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  }
  function toArNum(n) {
    return String(n).replace(/\d/g, d => "٠١٢٣٤٥٦٧٨٩"[d]);
  }
  function escapeHtml(s) {
    return String(s || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }
  function clampInt(val, min, max, fallback) {
    const n = parseInt(val, 10);
    if (isNaN(n)) return fallback;
    return Math.max(min, Math.min(max, n));
  }
  function uid(prefix) {
    return `${prefix}_${Date.now()}_${Math.floor(Math.random() * 10000)}`;
  }

  function defaultData() {
    const t = todayStr();
    const ym = t.slice(0, 7);
    return {
      date: t,
      statsFrom: `${ym}-01`,
      statsTo: t,
      habits: [
        { id: "h_shat", title: "حفظ الشاطبية (ورد يومي)", autoType: "mem_shat", mode: "forever", startDate: t, endDate: "", doneDate: "", history: [] },
        { id: "h_durrah", title: "حفظ الدرة (ورد يومي)", autoType: "mem_durrah", mode: "forever", startDate: t, endDate: "", doneDate: "", history: [] },
        { id: "h_faraid", title: "حفظ الفرائد الحسان (٥ أبيات يوميًّا)", autoType: "mem_faraid", mode: "forever", startDate: t, endDate: "", doneDate: "", history: [] },
        { id: "h_usul_reader", title: "أصول قارئ يوميًّا (قارئ جديد + مراجعة)", autoType: "usul_reader", mode: "forever", startDate: t, endDate: "", doneDate: "", history: [] },
        { id: "h_meaning", title: "فهم معاني المتنين (٢٥ بطاقة يوميًّا)", autoType: "fc_matn", mode: "forever", startDate: t, endDate: "", doneDate: "", history: [] },
        { id: "h_buhur", title: "البحور الزاخرة (٢٥ بطاقة يوميًّا)", autoType: "fc_buhur", mode: "forever", startDate: t, endDate: "", doneDate: "", history: [] }
      ],
      tasks: [],
      goals: [
        { id: "g_shat_intro", title: "إتمام مقدمة الشاطبية (٩٤ بيتًا)", targetDate: "", done: false, autoKey: "shat_94" },
        { id: "g_durrah_intro", title: "إتمام مقدمة الدرة وأصولها (٩ أبيات)", targetDate: "", done: false, autoKey: "durrah_9" },
        { id: "g_shat_half", title: "بلوغ ٥٠% من متن الشاطبية (٥٨٧ بيتًا)", targetDate: "", done: false, autoKey: "shat_587" },
        { id: "g_buhur_100", title: "إتقان ١٠٠ بطاقة في البحور الزاخرة", targetDate: "", done: false, autoKey: "buhur_100" },
        { id: "g_shat_all", title: "ختم متن الشاطبية كاملًا (١١٧٣ بيتًا) ← التحوّل للمراجعة", targetDate: "", done: false, autoKey: "shat_1173" },
        { id: "g_durrah_all", title: "ختم متن الدرة كاملًا (٢٤١ بيتًا) ← التحوّل للمراجعة", targetDate: "", done: false, autoKey: "durrah_241" }
      ],
      pomodoro: {
        studyMin: 30,
        breakMin: 10,
        label: "حفظ ومراجعة المتن",
        date: t,
        sessionsToday: 0,
        minutesToday: 0,
        totalSessions: 0
      }
    };
  }

  function normalizeHabit(h) {
    const t = todayStr();
    const hist = Array.isArray(h.history) ? h.history.slice() : [];
    if (h.doneDate && !hist.includes(h.doneDate)) hist.push(h.doneDate);
    return {
      id: h.id || uid("h"),
      title: h.title || "",
      autoType: h.autoType || "",
      mode: h.mode === "today" || h.mode === "range" ? h.mode : "forever",
      startDate: h.startDate || t,
      endDate: h.endDate || "",
      doneDate: h.doneDate || "",
      history: Array.from(new Set(hist)).sort()
    };
  }

  function loadData() {
    let d;
    const def = defaultData();
    try {
      const raw = JSON.parse(localStorage.getItem(STORE_KEY) || "null");
      if (raw && typeof raw === "object") {
        d = {
          date: raw.date || todayStr(),
          statsFrom: raw.statsFrom || def.statsFrom,
          statsTo: raw.statsTo || todayStr(),
          habits: (Array.isArray(raw.habits) && raw.habits.length ? raw.habits : def.habits).map(normalizeHabit),
          tasks: Array.isArray(raw.tasks) ? raw.tasks : [],
          goals: Array.isArray(raw.goals) && raw.goals.length ? raw.goals : def.goals,
          pomodoro: Object.assign({}, def.pomodoro, raw.pomodoro || {})
        };
      } else {
        d = def;
      }
    } catch {
      d = def;
    }
    const t = todayStr();
    // ترقية تلقائية للمستخدمين القدامى: إضافة عادتَي (أصول قارئ يوميًا) و(الفرائد الحسان ٥ أبيات يوميًا) إن لم توجد
    if (!d.habits.some(h => h.id === "h_faraid" || h.autoType === "mem_faraid")) {
      d.habits.push({ id: "h_faraid", title: "حفظ الفرائد الحسان (٥ أبيات يوميًّا)", autoType: "mem_faraid", mode: "forever", startDate: t, endDate: "", doneDate: "", history: [] });
    }
    if (!d.habits.some(h => h.id === "h_usul_reader" || h.autoType === "usul_reader")) {
      d.habits.push({ id: "h_usul_reader", title: "أصول قارئ يوميًّا (قارئ جديد + مراجعة)", autoType: "usul_reader", mode: "forever", startDate: t, endDate: "", doneDate: "", history: [] });
    }
    if (d.pomodoro.date !== t) {
      d.pomodoro.date = t;
      d.pomodoro.sessionsToday = 0;
      d.pomodoro.minutesToday = 0;
    }
    return d;
  }

  function saveData(d) {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(d)); } catch {}
    updateBadge();
    if (window.SD_AUTH && window.SD_AUTH.refreshTopbar) window.SD_AUTH.refreshTopbar();
  }

  // ---------- حساب الختم والتحوّل التلقائي لخطة المراجعة ----------
  function getGraduationStatus() {
    let shatReached = 0;
    let durrahReached = 0;
    let buhurDone = 0;
    let buhurTotal = 0;
    let matnLearned = 0;
    let buhurLearned = 0;
    try {
      const mem = JSON.parse(localStorage.getItem("sd_mem_state_v1") || "{}");
      shatReached = (mem.reached && mem.reached.shat) || 0;
      durrahReached = (mem.reached && mem.reached.durrah) || 0;
    } catch {}
    try {
      const srs = JSON.parse(localStorage.getItem("sd_srs_v1") || "{}");
      matnLearned = Object.values(srs).filter(e => e && (e.reps >= 1 || e.everLearned)).length;
    } catch {}
    try {
      const bh = JSON.parse(localStorage.getItem("sd_bh_srs_v1") || "{}");
      buhurLearned = Object.values(bh).filter(e => e && (e.reps >= 1 || e.everLearned)).length;
      if (window.SD_BUHUR_FLASH && window.SD_BUHUR_FLASH.getProgressSummary) {
        const bs = window.SD_BUHUR_FLASH.getProgressSummary();
        buhurDone = bs.completedCount || 0;
        buhurTotal = bs.totalQuarters || 0;
      }
    } catch {}

    let faraidReached = 0;
    try {
      const fr = JSON.parse(localStorage.getItem("sd_faraid_mem_v1") || "{}");
      faraidReached = fr.reached || 0;
    } catch {}

    return {
      shatReached,
      durrahReached,
      faraidReached,
      matnLearned,
      buhurLearned,
      buhurDone,
      buhurTotal,
      shatGraduated: shatReached >= 1173,
      durrahGraduated: durrahReached >= 241,
      faraidGraduated: faraidReached >= 130,
      buhurGraduated: buhurTotal > 0 && buhurDone >= buhurTotal
    };
  }

  function isGoalAchieved(g, grad) {
    if (g.done) return true;
    if (g.autoKey === "shat_94") return grad.shatReached >= 94;
    if (g.autoKey === "durrah_9") return grad.durrahReached >= 9;
    if (g.autoKey === "shat_587") return grad.shatReached >= 587;
    if (g.autoKey === "buhur_100") return grad.buhurLearned >= 100;
    if (g.autoKey === "shat_1173") return grad.shatReached >= 1173;
    if (g.autoKey === "durrah_241") return grad.durrahReached >= 241;
    return false;
  }

  // ---------- نظام النقاط والألقاب (Starter → Hero → Champion → Master → Legend) ----------
  function computeRank(dOpt) {
    const d = dOpt || loadData();
    const grad = getGraduationStatus();
    const habitCompletions = d.habits.reduce((s, h) => s + (h.history ? h.history.length : 0), 0);
    const goalsDone = d.goals.filter(g => isGoalAchieved(g, grad)).length;
    const pomTotal = d.pomodoro.totalSessions || d.pomodoro.sessionsToday || 0;

    const points =
      grad.matnLearned +
      grad.buhurLearned +
      (grad.shatReached + grad.durrahReached) * 2 +
      habitCompletions * 5 +
      pomTotal * 10 +
      goalsDone * 25;

    let current = RANKS[0];
    let next = null;
    for (let i = 0; i < RANKS.length; i++) {
      if (points >= RANKS[i].min) {
        current = RANKS[i];
        next = RANKS[i + 1] || null;
      }
    }
    const pctToNext = next
      ? Math.min(100, Math.round(((points - current.min) / (next.min - current.min)) * 100))
      : 100;
    return { points, current, next, pctToNext, goalsDone, totalGoals: d.goals.length, habitCompletions };
  }

  function getRankBadge() {
    try {
      const r = computeRank();
      return `${r.current.icon} ${r.current.ar}`;
    } catch {
      return "";
    }
  }

  // ---------- حساب تكرارات كل عادة (الشهر / الفترة المخصّصة / السنة / الإجمالي) ----------
  function isHabitActiveToday(h, t) {
    if (h.mode === "today") return (h.startDate || t) === t;
    if (h.mode === "range") {
      if (h.startDate && t < h.startDate) return false;
      if (h.endDate && t > h.endDate) return false;
      return true;
    }
    return true; // forever
  }

  function getHabitStats(h, rangeFrom, rangeTo) {
    const t = todayStr();
    const ym = t.slice(0, 7);
    const yr = t.slice(0, 4);
    const hist = Array.isArray(h.history) ? h.history : [];
    let monthCount = 0;
    let yearCount = 0;
    let customCount = 0;
    const cf = h.mode === "range" ? (h.startDate || rangeFrom) : rangeFrom;
    const ct = h.mode === "range" ? (h.endDate || rangeTo || t) : (rangeTo || t);

    hist.forEach(ds => {
      if (ds.startsWith(ym)) monthCount += 1;
      if (ds.startsWith(yr)) yearCount += 1;
      if ((!cf || ds >= cf) && (!ct || ds <= ct)) customCount += 1;
    });
    return { monthCount, yearCount, customCount, total: hist.length, cf, ct };
  }

  function addForgottenAbyatTask(matn, rangeText, note) {
    const d = loadData();
    const label = matn === "durrah" ? "الدرة" : "الشاطبية";
    const cleanRange = String(rangeText || "").trim();
    if (!cleanRange) return null;
    const task = {
      id: uid("fg"),
      title: `أبيات منسية — ${label}: ${cleanRange}`,
      repeat: "once",
      done: false,
      doneDate: "",
      kind: "forgotten",
      matn: matn === "durrah" ? "durrah" : "shat",
      range: cleanRange,
      note: String(note || "").trim(),
      createdAt: todayStr()
    };
    d.tasks.unshift(task);
    saveData(d);
    return task;
  }

  function addLeechTask(leechId, title, note, sourceView) {
    const d = loadData();
    const existing = d.tasks.find(x => x.leechId === leechId);
    if (existing) {
      if (existing.done || (note && note !== existing.note)) {
        existing.done = false;
        existing.doneDate = "";
        existing.note = String(note || existing.note || "").trim();
        saveData(d);
        updateBadge();
      }
      return existing;
    }
    const task = {
      id: uid("lch"),
      leechId: String(leechId || ""),
      title: String(title || "بطاقة صعبة تحتاج تثبيتًا").trim(),
      repeat: "once",
      done: false,
      doneDate: "",
      kind: "forgotten",
      sourceView: sourceView || "flashcards",
      note: String(note || "").trim(),
      createdAt: todayStr()
    };
    d.tasks.unshift(task);
    saveData(d);
    updateBadge();
    return task;
  }

  function isDoneToday(item, t) {
    if (item.repeat === "once") return !!item.done;
    return item.doneDate === t;
  }

  function getLiveAutoHint(autoType, grad) {
    const t = todayStr();
    try {
      if (autoType === "fc_matn") {
        const s = JSON.parse(localStorage.getItem("sd_srs_stats_v1") || "{}");
        if (s.todayDate === t) return `${toArNum(s.reviewedToday || 0)}/٢٥`;
      } else if (autoType === "fc_buhur") {
        if (grad.buhurGraduated) return "🎓 خطة مراجعة";
        const s = JSON.parse(localStorage.getItem("sd_bh_stats_v1") || "{}");
        if (s.todayDate === t) return `${toArNum(s.reviewedToday || 0)}/٢٥`;
      } else if (autoType === "mem_shat") {
        if (grad.shatGraduated) return "🎓 خطة مراجعة";
      } else if (autoType === "mem_durrah") {
        if (grad.durrahGraduated) return "🎓 خطة مراجعة";
      } else if (autoType === "mem_faraid") {
        if (grad.faraidGraduated) return "🎓 خطة مراجعة";
        const fr = JSON.parse(localStorage.getItem("sd_faraid_mem_v1") || "{}");
        return `${toArNum(fr.reached || 0)}/١٣٠ بيتًا`;
      } else if (autoType === "usul_reader") {
        const names = ["نافع", "ابن كثير", "أبو عمرو", "ابن عامر", "عاصم", "حمزة", "الكسائي", "أبو جعفر", "يعقوب", "خلف العاشر"];
        const dayIdx = Math.floor(Date.now() / 86400000) % names.length;
        const ur = JSON.parse(localStorage.getItem("sd_reader_usul_v1") || "{}");
        const okCnt = Object.values(ur).filter(v => v === "ok").length;
        return `قارئ اليوم: ${names[dayIdx]} • متقَن: ${toArNum(okCnt)}/١٩٠`;
      }
    } catch {}
    return "";
  }

  // ---------- صوت تنبيه بومودورو ----------
  function playBell(isBreak) {
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      const ctx = new AC();
      const notes = isBreak ? [659.25, 523.25, 392] : [440, 554.37, 659.25, 880];
      notes.forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sine";
        osc.frequency.value = freq;
        gain.gain.setValueAtTime(0.0001, ctx.currentTime + i * 0.16);
        gain.gain.exponentialRampToValueAtTime(0.11, ctx.currentTime + i * 0.16 + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + i * 0.16 + 0.38);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(ctx.currentTime + i * 0.16);
        osc.stop(ctx.currentTime + i * 0.16 + 0.42);
      });
      setTimeout(() => { try { ctx.close(); } catch {} }, 1200);
    } catch {}
  }

  function notifyUser(title, body) {
    if ("Notification" in window && Notification.permission === "granted") {
      try { new Notification(title, { body }); } catch {}
    }
  }

  // ---------- مؤقّت بومودورو ----------
  const TIMER = {
    phase: "study",
    running: false,
    remainingSec: 30 * 60,
    totalSec: 30 * 60,
    intervalId: null,
    bannerMsg: ""
  };

  const UI = {
    container: null,
    active: false,
    taskFilter: "all",
    newHabitMode: "forever",
    editingHabitId: null,
    feedback: ""
  };

  function formatTime(sec) {
    const s = Math.max(0, Math.floor(sec));
    const mm = String(Math.floor(s / 60)).padStart(2, "0");
    const ss = String(s % 60).padStart(2, "0");
    return `${mm}:${ss}`;
  }

  function syncTimerDisplay() {
    document.title = TIMER.running
      ? `${formatTime(TIMER.remainingSec)} ${TIMER.phase === "study" ? "📚" : "☕"} — الشاطبية والدرة`
      : BASE_TITLE;
    if (!UI.active || !UI.container) return;
    const tEl = UI.container.querySelector("#pomTimeText");
    const fEl = UI.container.querySelector("#pomBarFill");
    if (tEl) tEl.textContent = formatTime(TIMER.remainingSec);
    if (fEl) {
      const pct = TIMER.totalSec ? Math.min(100, Math.round(((TIMER.totalSec - TIMER.remainingSec) / TIMER.totalSec) * 100)) : 0;
      fEl.style.width = `${pct}%`;
    }
  }

  function finishPhase(autoSwitch) {
    const d = loadData();
    if (TIMER.intervalId) { clearInterval(TIMER.intervalId); TIMER.intervalId = null; }
    TIMER.running = false;
    if (TIMER.phase === "study") {
      d.pomodoro.sessionsToday += 1;
      d.pomodoro.totalSessions = (d.pomodoro.totalSessions || 0) + 1;
      d.pomodoro.minutesToday += clampInt(d.pomodoro.studyMin, 1, 180, 30);
      saveData(d);
      playBell(true);
      TIMER.bannerMsg = `🎉 أحسنت! أنهيت جلسة المذاكرة (${toArNum(d.pomodoro.studyMin)} دقيقة) — خُذ استراحة ${toArNum(d.pomodoro.breakMin)} دقائق!`;
      notifyUser("أنهيت جلسة المذاكرة 🎉", `خُذ استراحة ${d.pomodoro.breakMin} دقائق الآن.`);
      if (autoSwitch !== false) {
        TIMER.phase = "break";
        TIMER.totalSec = clampInt(d.pomodoro.breakMin, 1, 60, 10) * 60;
        TIMER.remainingSec = TIMER.totalSec;
      }
    } else {
      playBell(false);
      TIMER.bannerMsg = "⏰ انتهت الاستراحة! جاهز لجلسة مذاكرة جديدة؟";
      notifyUser("انتهت الاستراحة ⏰", "جاهز لجلسة مذاكرة وتركيز جديدة!");
      if (autoSwitch !== false) {
        TIMER.phase = "study";
        TIMER.totalSec = clampInt(d.pomodoro.studyMin, 1, 180, 30) * 60;
        TIMER.remainingSec = TIMER.totalSec;
      }
    }
    syncTimerDisplay();
    if (UI.active) render();
  }

  function startTimer() {
    if (TIMER.running) return;
    if ("Notification" in window && Notification.permission === "default") {
      try { Notification.requestPermission().catch(() => {}); } catch {}
    }
    TIMER.bannerMsg = "";
    TIMER.running = true;
    TIMER.intervalId = setInterval(() => {
      TIMER.remainingSec -= 1;
      if (TIMER.remainingSec <= 0) finishPhase(true);
      else syncTimerDisplay();
    }, 1000);
    syncTimerDisplay();
    if (UI.active) render();
  }

  function pauseTimer() {
    if (TIMER.intervalId) { clearInterval(TIMER.intervalId); TIMER.intervalId = null; }
    TIMER.running = false;
    syncTimerDisplay();
    if (UI.active) render();
  }

  function resetTimer(toPhase) {
    pauseTimer();
    const d = loadData();
    if (toPhase) TIMER.phase = toPhase;
    const min = TIMER.phase === "study" ? clampInt(d.pomodoro.studyMin, 1, 180, 30) : clampInt(d.pomodoro.breakMin, 1, 60, 10);
    TIMER.totalSec = min * 60;
    TIMER.remainingSec = TIMER.totalSec;
    TIMER.bannerMsg = "";
    syncTimerDisplay();
    if (UI.active) render();
  }

  function updateBadge() {
    const el = document.getElementById("plannerBadge");
    if (!el) return;
    const d = loadData();
    const t = todayStr();
    const habitsLeft = d.habits.filter(h => isHabitActiveToday(h, t) && h.doneDate !== t).length;
    const tasksLeft = d.tasks.filter(tk => !isDoneToday(tk, t)).length;
    el.textContent = toArNum(habitsLeft + tasksLeft);
  }

  // ---------- الرندر ----------
  function render(container) {
    if (container) UI.container = container;
    if (!UI.container) return;
    UI.active = true;

    const d = loadData();
    const t = todayStr();
    const grad = getGraduationStatus();
    const rank = computeRank(d);

    const activeHabits = d.habits.filter(h => isHabitActiveToday(h, t));
    const habitsDone = activeHabits.filter(h => h.doneDate === t).length;
    const habitsPct = activeHabits.length ? Math.round((habitsDone / activeHabits.length) * 100) : 0;
    const timerPct = TIMER.totalSec ? Math.min(100, Math.round(((TIMER.totalSec - TIMER.remainingSec) / TIMER.totalSec) * 100)) : 0;

    const forgottenCount = d.tasks.filter(tk => tk.kind === "forgotten" && !isDoneToday(tk, t)).length;
    const filteredTasks = d.tasks.filter(tk => {
      const done = isDoneToday(tk, t);
      if (UI.taskFilter === "forgotten") return tk.kind === "forgotten";
      if (UI.taskFilter === "daily") return tk.repeat === "daily";
      if (UI.taskFilter === "once") return tk.repeat === "once" && tk.kind !== "forgotten";
      if (UI.taskFilter === "done") return done;
      return true;
    });

    const userName = (() => {
      try {
        const u = window.SD_AUTH && window.SD_AUTH.getCurrentUser ? window.SD_AUTH.getCurrentUser() : null;
        if (u && u.profile && u.profile.full_name) return u.profile.full_name;
        if (u && u.user && u.user.user_metadata && u.user.user_metadata.full_name) return u.user.user_metadata.full_name;
      } catch {}
      return "طالب العلم";
    })();

    UI.container.innerHTML = `
      <header class="chapter-header">
        <div class="chapter-kicker">خطة اليوم والعادات والأهداف والألقاب ومؤقّت التركيز</div>
        <h1>🎯 خطتي اليومية ومؤقّت التركيز (Pomodoro)</h1>
        <p style="margin:0.25rem 0 0;color:var(--muted)">تابع عاداتك بالشهر والسنة والفترة المخصّصة، وحقّق أهدافك لترتقي في الألقاب، وتتحوّل كل خطة تلقائيًّا إلى <strong>خطة مراجعة مستمرة</strong> فور الختم!</p>
      </header>

      <!-- ١) بطاقة اللقب والمستوى والأوسمة -->
      <section class="section-card pl-rank-card">
        <div class="mem-sec-head">
          <div>
            <div style="font-size:0.8rem;color:var(--muted);font-weight:700">لقبك الحالي بجانب اسمك:</div>
            <h2 style="border:none;margin:0.15rem 0 0;padding:0;font-size:1.35rem">${escapeHtml(userName)} <span class="pl-rank-badge">${rank.current.icon} ${rank.current.ar} (${rank.current.en})</span></h2>
          </div>
          <div style="text-align:left">
            <div class="fc-stat-num" style="color:var(--copper)">${toArNum(rank.points)} نقطة</div>
            <div style="font-size:0.78rem;color:var(--muted);font-weight:700">${rank.next ? `متبقٍ ${toArNum(rank.next.min - rank.points)} للترقية إلى ${rank.next.icon} ${rank.next.ar}` : "أعلى رتبة! ما شاء الله 🎉"}</div>
          </div>
        </div>
        <div class="tracker-bar" style="margin:0.65rem 0 0.55rem">
          <div class="tracker-bar-fill" style="width:${rank.pctToNext}%;background:linear-gradient(90deg,var(--copper),#d97706)"></div>
        </div>
        <div class="mem-quick-pills">
          ${RANKS.map(rk => `<span class="tracker-chip ${rank.points >= rk.min ? "is-done" : ""}">${rk.icon} ${rk.ar} (${toArNum(rk.min)})</span>`).join("")}
        </div>
      </section>

      <!-- تنبيه التحوّل التلقائي لخطة المراجعة عند الختم -->
      ${(grad.shatGraduated || grad.durrahGraduated || grad.faraidGraduated || grad.buhurGraduated) ? `
        <section class="section-card pl-grad-banner">
          <h2 style="border:none;padding:0;margin:0 0 0.35rem;color:var(--green)">🎓 مبارك الختم! تحوّلت الخطط المكتملة تلقائيًّا إلى خطة مراجعة مستمرة</h2>
          <p style="margin:0;color:var(--navy)">
            ${grad.shatGraduated ? `✓ <strong>الشاطبية (١١٧٣/١١٧٣)</strong> ← الآن في وضع <strong>المراجعة الدورية!</strong><br>` : ""}
            ${grad.durrahGraduated ? `✓ <strong>الدرة (٢٤١/٢٤١)</strong> ← الآن في وضع <strong>المراجعة الدورية!</strong><br>` : ""}
            ${grad.faraidGraduated ? `✓ <strong>الفرائد الحسان (١٣٠/١٣٠)</strong> ← الآن في وضع <strong>المراجعة الدورية!</strong><br>` : ""}
            ${grad.buhurGraduated ? `✓ <strong>البحور الزاخرة (${toArNum(grad.buhurDone)}/${toArNum(grad.buhurTotal)})</strong> ← الآن في وضع <strong>المراجعة الدورية!</strong>` : ""}
          </p>
        </section>
      ` : ""}

      <!-- ٢) مؤقّت بومودورو -->
      <section class="section-card pom-card ${TIMER.phase === "break" ? "is-break" : "is-study"}">
        <div class="mem-sec-head">
          <h2>⏱️ مؤقّت المذاكرة (Pomodoro)</h2>
          <div class="mem-quick-pills">
            <span class="mem-pill ${TIMER.phase === "break" ? "copper" : "green"}">${TIMER.phase === "break" ? "☕ وقت استراحة" : "📚 وقت مذاكرة"}</span>
            <span class="mem-pill shat">اليوم: <strong>${toArNum(d.pomodoro.sessionsToday)}</strong> جلسات • <strong>${toArNum(d.pomodoro.minutesToday)}</strong> دقيقة</span>
          </div>
        </div>
        ${TIMER.bannerMsg ? `<div class="def-box" style="margin-bottom:0.85rem;font-weight:700">${escapeHtml(TIMER.bannerMsg)}</div>` : ""}
        <div class="pom-grid">
          <div class="pom-clock-box">
            <div class="pom-time" id="pomTimeText">${formatTime(TIMER.remainingSec)}</div>
            <div class="pom-sub">${escapeHtml(TIMER.phase === "study" ? d.pomodoro.label : "استراحة قصيرة — قُم وتمدّد واشرب ماءً")}</div>
            <div class="tracker-bar" style="width:100%;max-width:340px;margin:0.75rem auto 0">
              <div class="tracker-bar-fill" id="pomBarFill" style="width:${timerPct}%"></div>
            </div>
            <div class="pom-btns">
              ${TIMER.running
                ? `<button type="button" class="btn btn-outline" id="pomPauseBtn">⏸ إيقاف مؤقت</button>`
                : `<button type="button" class="btn btn-primary" id="pomStartBtn">▶ ابدأ ${TIMER.phase === "study" ? "المذاكرة" : "الاستراحة"}</button>`}
              <button type="button" class="btn btn-outline" id="pomResetBtn">↺ إعادة</button>
              <button type="button" class="btn btn-outline" id="pomSwitchBtn">⏭ ${TIMER.phase === "study" ? "انتقل للاستراحة" : "انتقل للمذاكرة"}</button>
            </div>
          </div>
          <div class="pom-settings">
            <label class="fc-field">
              <span>ماذا تذاكر الآن؟</span>
              <input type="text" id="pomLabelInput" value="${escapeHtml(d.pomodoro.label)}" placeholder="مثال: حفظ الشاطبية / مراجعة البحور">
            </label>
            <div class="mem-fields-row" style="margin-top:0.65rem">
              <label class="fc-field"><span>مدة المذاكرة (دقيقة)</span><input type="number" min="1" max="180" id="pomStudyMin" value="${d.pomodoro.studyMin}"></label>
              <label class="fc-field"><span>مدة الاستراحة (دقيقة)</span><input type="number" min="1" max="60" id="pomBreakMin" value="${d.pomodoro.breakMin}"></label>
            </div>
            <div class="mem-quick-pills" style="margin-top:0.55rem">
              <span class="mem-pills-lbl">مذاكرة:</span>
              ${[25, 30, 40, 50, 60].map(m => `<button type="button" class="mem-chip ${d.pomodoro.studyMin === m ? "active" : ""}" data-pom-study="${m}">${toArNum(m)} د</button>`).join("")}
            </div>
            <div class="mem-quick-pills" style="margin-top:0.4rem">
              <span class="mem-pills-lbl">استراحة:</span>
              ${[5, 10, 15, 20].map(m => `<button type="button" class="mem-chip ${d.pomodoro.breakMin === m ? "active" : ""}" data-pom-break="${m}">${toArNum(m)} د</button>`).join("")}
            </div>
          </div>
        </div>
      </section>

      <!-- ٣) قائمة العادات اليومية + عدّاد التكرارات (الشهر / الفترة / السنة) -->
      <section class="section-card">
        <div class="mem-sec-head">
          <h2>✅ العادات اليومية (${toArNum(habitsDone)} / ${toArNum(activeHabits.length)} لليوم)</h2>
          <span class="tracker-today-pill">${toArNum(habitsPct)}% اليوم</span>
        </div>
        <div class="tracker-bar" style="margin-bottom:0.8rem">
          <div class="tracker-bar-fill" style="width:${habitsPct}%;background:linear-gradient(90deg,var(--green),#2a8a6c)"></div>
        </div>

        <div class="fc-controls" style="margin-bottom:0.75rem;background:var(--bg);padding:0.55rem 0.75rem;border-radius:10px;border:1px solid var(--border)">
          <span style="font-size:0.82rem;font-weight:700;color:var(--navy);align-self:center">📅 فترة حساب الإحصائيات المخصّصة:</span>
          <label class="fc-field" style="flex-direction:row;align-items:center;gap:0.35rem"><span>من</span><input type="date" id="plStatsFrom" value="${escapeHtml(d.statsFrom)}"></label>
          <label class="fc-field" style="flex-direction:row;align-items:center;gap:0.35rem"><span>إلى</span><input type="date" id="plStatsTo" value="${escapeHtml(d.statsTo)}"></label>
        </div>

        <div class="pl-list">
          ${d.habits.map(h => {
            const activeToday = isHabitActiveToday(h, t);
            const done = h.doneDate === t;
            const hint = h.autoType ? getLiveAutoHint(h.autoType, grad) : "";
            const hs = getHabitStats(h, d.statsFrom, d.statsTo);
            const displayTitle = (h.autoType === "mem_shat" && grad.shatGraduated)
              ? "مراجعة الشاطبية (تحوّلت تلقائيًّا بعد الختم!)"
              : (h.autoType === "mem_durrah" && grad.durrahGraduated)
                ? "مراجعة الدرة (تحوّلت تلقائيًّا بعد الختم!)"
                : (h.autoType === "mem_faraid" && grad.faraidGraduated)
                  ? "مراجعة الفرائد الحسان (تحوّلت تلقائيًّا بعد الختم!)"
                  : (h.autoType === "fc_buhur" && grad.buhurGraduated)
                    ? "مراجعة البحور الزاخرة (تحوّلت تلقائيًّا بعد الختم!)"
                    : h.title;
            const modeLbl = h.mode === "today" ? `اليوم فقط (${h.startDate})` : h.mode === "range" ? `فترة: ${h.startDate} ← ${h.endDate || "مفتوح"}` : "دائمًا";
            const isEditing = UI.editingHabitId === h.id;
            return `
              <div class="pl-item ${done ? "is-done" : ""} ${activeToday ? "" : "is-inactive"}">
                <div style="flex:1;min-width:210px">
                  <label class="pl-check-label">
                    <input type="checkbox" data-toggle-habit="${escapeHtml(h.id)}" ${done ? "checked" : ""}>
                    <span><strong>${escapeHtml(displayTitle)}</strong></span>
                  </label>
                  <div class="pl-habit-stats">
                    <span class="bh-ayah-tag">${escapeHtml(modeLbl)}</span>
                    ${hint ? `<span class="mem-pill green" style="font-size:0.72rem;padding:0.08rem 0.45rem">${escapeHtml(hint)}</span>` : ""}
                    <span class="pl-stat-chip">الشهر: <strong>${toArNum(hs.monthCount)}</strong></span>
                    <span class="pl-stat-chip">الفترة: <strong>${toArNum(hs.customCount)}</strong></span>
                    <span class="pl-stat-chip">السنة: <strong>${toArNum(hs.yearCount)}</strong></span>
                    <span class="pl-stat-chip">الكل: <strong>${toArNum(hs.total)}</strong></span>
                  </div>
                </div>
                <div class="pl-item-right">
                  <button type="button" class="table-link" style="font-size:0.78rem" data-edit-habit="${escapeHtml(h.id)}">${isEditing ? "إغلاق" : "⏱ المدة"}</button>
                  <button type="button" class="table-link" style="color:#b91c1c;font-size:0.78rem" data-del-habit="${escapeHtml(h.id)}">حذف</button>
                </div>
                ${isEditing ? `
                  <div class="pl-habit-mode-row">
                    <select data-hmode-sel="${escapeHtml(h.id)}" class="pl-select">
                      <option value="forever" ${h.mode === "forever" ? "selected" : ""}>♾️ مستمرّة دائمًا</option>
                      <option value="today" ${h.mode === "today" ? "selected" : ""}>1️⃣ اليوم فقط</option>
                      <option value="range" ${h.mode === "range" ? "selected" : ""}>📅 فترة مخصّصة (من / إلى)</option>
                    </select>
                    <label><span>من</span> <input type="date" data-hstart="${escapeHtml(h.id)}" value="${escapeHtml(h.startDate || t)}"></label>
                    <label><span>إلى</span> <input type="date" data-hend="${escapeHtml(h.id)}" value="${escapeHtml(h.endDate || "")}"></label>
                    <button type="button" class="btn btn-primary mem-xs-btn" data-save-hmode="${escapeHtml(h.id)}">حفظ</button>
                  </div>
                ` : ""}
              </div>
            `;
          }).join("")}
        </div>

        <form id="plAddHabitForm" class="pl-forgot-box" style="margin-top:0.85rem;background:var(--bg);border-color:var(--border);border-right-color:var(--green)">
          <div style="font-weight:800;color:var(--green);margin-bottom:0.45rem">+ إضافة عادة يومية جديدة</div>
          <div class="fc-controls" style="align-items:flex-end">
            <label class="fc-field" style="flex:1;min-width:190px">
              <span>اسم العادة</span>
              <input type="text" id="plNewHabitTitle" placeholder="مثال: سماع ورد المتن / تلاوة جزء" required>
            </label>
            <label class="fc-field">
              <span>المدة</span>
              <select id="plNewHabitMode">
                <option value="forever" ${UI.newHabitMode === "forever" ? "selected" : ""}>♾️ مستمرّة دائمًا</option>
                <option value="today" ${UI.newHabitMode === "today" ? "selected" : ""}>1️⃣ اليوم فقط</option>
                <option value="range" ${UI.newHabitMode === "range" ? "selected" : ""}>📅 فترة مخصّصة</option>
              </select>
            </label>
            ${UI.newHabitMode === "range" ? `
              <label class="fc-field"><span>من تاريخ</span><input type="date" id="plNewHabitStart" value="${t}"></label>
              <label class="fc-field"><span>إلى تاريخ</span><input type="date" id="plNewHabitEnd" value="${t}"></label>
            ` : ""}
            <button type="submit" class="btn btn-green">+ إضافة العادة</button>
          </div>
        </form>
      </section>

      <!-- ٤) أهدافي والإنجازات (+٢٥ نقطة لكل هدف) -->
      <section class="section-card">
        <div class="mem-sec-head">
          <h2>🏆 أهدافي (${toArNum(rank.goalsDone)} / ${toArNum(rank.totalGoals)} مُنجَز)</h2>
          <span class="tracker-today-pill">كل هدف مُنجَز = +٢٥ نقطة نحو اللقب التالي!</span>
        </div>
        <div class="pl-list">
          ${d.goals.map(g => {
            const done = isGoalAchieved(g, grad);
            return `
              <div class="pl-item pl-goal-item ${done ? "is-done" : ""}">
                <label class="pl-check-label">
                  <input type="checkbox" data-toggle-goal="${escapeHtml(g.id)}" ${done ? "checked" : ""} ${g.autoKey && done ? "disabled" : ""}>
                  <span><strong>${done ? "🏆 " : "🎯 "}${escapeHtml(g.title)}</strong>${g.targetDate ? ` <small style="color:var(--muted)">(${escapeHtml(g.targetDate)})</small>` : ""}</span>
                </label>
                <div class="pl-item-right">
                  ${g.autoKey ? `<span class="bh-ayah-tag">${done ? "تحقّق تلقائيًّا ✓" : "تلقائي"}</span>` : `<button type="button" class="table-link" style="color:#b91c1c;font-size:0.78rem" data-del-goal="${escapeHtml(g.id)}">حذف</button>`}
                </div>
              </div>
            `;
          }).join("")}
        </div>
        <form id="plAddGoalForm" class="pl-add-row">
          <input type="text" id="plNewGoalTitle" placeholder="أضف هدفًا شخصيًّا (مثال: حفظ سورة البقرة فرشًا خلال شهر)..." required>
          <input type="date" id="plNewGoalDate" class="pl-select">
          <button type="submit" class="btn btn-primary">+ إضافة هدف</button>
        </form>
      </section>

      <!-- ٥) المهام اليومية والأبيات المنسية -->
      <section class="section-card">
        <div class="mem-sec-head">
          <h2>📌 المهام اليومية والأبيات المنسية ${forgottenCount ? `<span class="mem-pill copper" style="margin-right:0.4rem">منسيّة: ${toArNum(forgottenCount)}</span>` : ""}</h2>
        </div>
        ${UI.feedback ? `<div class="def-box" style="margin-bottom:0.75rem">${escapeHtml(UI.feedback)}</div>` : ""}
        <form id="plAddForgottenForm" class="pl-forgot-box">
          <div style="font-weight:800;color:var(--copper);margin-bottom:0.45rem">⚠️ ميّز أبياتًا نسيتها وأضفها للمهام (من بيت إلى بيت)</div>
          <div class="fc-controls" style="align-items:flex-end">
            <label class="fc-field">
              <span>المتن</span>
              <select id="plFgMatn"><option value="shat">الشاطبية</option><option value="durrah">الدرة</option></select>
            </label>
            <label class="fc-field" style="width:110px"><span>من بيت</span><input type="number" min="1" max="1173" id="plFgFrom" required placeholder="مثال: 40"></label>
            <label class="fc-field" style="width:110px"><span>إلى بيت</span><input type="number" min="1" max="1173" id="plFgTo" placeholder="مثال: 45"></label>
            <label class="fc-field" style="flex:1;min-width:170px"><span>ملاحظة (اختياري)</span><input type="text" id="plFgNote" placeholder="مثال: نسيت ترتيب الرموز"></label>
            <button type="submit" class="btn btn-primary">📌 أضف للمهام</button>
          </div>
        </form>
        <form id="plAddTaskForm" class="pl-add-row" style="margin-top:0.75rem">
          <input type="text" id="plNewTaskTitle" placeholder="أضف مهمة أخرى (مثال: مراجعة باب الإدغام)..." required>
          <select id="plNewTaskRepeat" class="pl-select">
            <option value="daily">🔄 يومية متكررة</option>
            <option value="once">1️⃣ مرة واحدة</option>
          </select>
          <button type="submit" class="btn btn-outline">+ إضافة مهمة</button>
        </form>
        <div class="mem-quick-pills" style="margin:0.85rem 0 0.6rem">
          ${[
            ["all", `الكل (${toArNum(d.tasks.length)})`],
            ["forgotten", `⚠️ أبيات منسية`],
            ["daily", `🔄 متكررة يوميًّا`],
            ["once", `1️⃣ مرة واحدة`],
            ["done", `✓ مكتملة`]
          ].map(([k, lbl]) => `<button type="button" class="mem-chip ${UI.taskFilter === k ? "active" : ""}" data-pl-filter="${k}">${lbl}</button>`).join("")}
        </div>
        ${filteredTasks.length ? `
          <div class="pl-list">
            ${filteredTasks.map(tk => {
              const done = isDoneToday(tk, t);
              const isFg = tk.kind === "forgotten";
              return `
                <div class="pl-item ${done ? "is-done" : ""} ${isFg ? "is-forgotten" : ""}">
                  <label class="pl-check-label">
                    <input type="checkbox" data-toggle-task="${escapeHtml(tk.id)}" ${done ? "checked" : ""}>
                    <span><strong>${isFg ? "⚠️ " : ""}${escapeHtml(tk.title)}</strong>${tk.note ? `<small style="display:block;color:var(--muted)">${escapeHtml(tk.note)}</small>` : ""}</span>
                  </label>
                  <div class="pl-item-right">
                    <button type="button" class="tracker-chip ${tk.repeat === "daily" ? "is-next" : ""}" data-toggle-repeat="${escapeHtml(tk.id)}">${tk.repeat === "daily" ? "🔄 يومية" : "1️⃣ مرة واحدة"}</button>
                    ${isFg ? `<button type="button" class="btn btn-green mem-xs-btn" data-drill-task="${escapeHtml(tk.id)}">${tk.sourceView ? "🎯 راجع البطاقة" : "🎯 تدرّب بالربط"}</button>` : ""}
                    <button type="button" class="table-link" style="color:#b91c1c;font-size:0.78rem" data-del-task="${escapeHtml(tk.id)}">حذف</button>
                  </div>
                </div>
              `;
            }).join("")}
          </div>
        ` : `<div class="fc-hint">لا توجد مهام في هذا التصنيف بعد.</div>`}
      </section>
    `;

    bindEvents();
    updateBadge();
  }

  function bindEvents() {
    const c = UI.container;
    if (!c) return;
    const d = loadData();
    const t = todayStr();

    // بومودورو
    const sb = c.querySelector("#pomStartBtn");
    if (sb) sb.addEventListener("click", startTimer);
    const pb = c.querySelector("#pomPauseBtn");
    if (pb) pb.addEventListener("click", pauseTimer);
    const rb = c.querySelector("#pomResetBtn");
    if (rb) rb.addEventListener("click", () => resetTimer());
    const swb = c.querySelector("#pomSwitchBtn");
    if (swb) swb.addEventListener("click", () => resetTimer(TIMER.phase === "study" ? "break" : "study"));
    const lbl = c.querySelector("#pomLabelInput");
    if (lbl) lbl.addEventListener("change", () => { d.pomodoro.label = lbl.value.trim() || "مذاكرة وتركيز"; saveData(d); });
    const sMin = c.querySelector("#pomStudyMin");
    if (sMin) sMin.addEventListener("change", () => { d.pomodoro.studyMin = clampInt(sMin.value, 1, 180, 30); saveData(d); if (!TIMER.running && TIMER.phase === "study") resetTimer("study"); else render(); });
    const bMin = c.querySelector("#pomBreakMin");
    if (bMin) bMin.addEventListener("change", () => { d.pomodoro.breakMin = clampInt(bMin.value, 1, 60, 10); saveData(d); if (!TIMER.running && TIMER.phase === "break") resetTimer("break"); else render(); });
    c.querySelectorAll("[data-pom-study]").forEach(btn => btn.addEventListener("click", () => { d.pomodoro.studyMin = parseInt(btn.dataset.pomStudy, 10); saveData(d); resetTimer("study"); }));
    c.querySelectorAll("[data-pom-break]").forEach(btn => btn.addEventListener("click", () => { d.pomodoro.breakMin = parseInt(btn.dataset.pomBreak, 10); saveData(d); if (TIMER.phase === "break" && !TIMER.running) resetTimer("break"); else render(); }));

    // فترة حساب الإحصائيات المخصّصة
    const sf = c.querySelector("#plStatsFrom");
    if (sf) sf.addEventListener("change", () => { d.statsFrom = sf.value; saveData(d); render(); });
    const stTo = c.querySelector("#plStatsTo");
    if (stTo) stTo.addEventListener("change", () => { d.statsTo = stTo.value; saveData(d); render(); });

    // العادات اليومية + سجل التكرار + تعديل المدة
    c.querySelectorAll("[data-toggle-habit]").forEach(chk => chk.addEventListener("change", () => {
      const h = d.habits.find(x => x.id === chk.dataset.toggleHabit);
      if (!h) return;
      h.history = Array.isArray(h.history) ? h.history : [];
      if (chk.checked) {
        h.doneDate = t;
        if (!h.history.includes(t)) h.history.push(t);
      } else {
        h.doneDate = "";
        h.history = h.history.filter(x => x !== t);
      }
      saveData(d);
      render();
    }));
    c.querySelectorAll("[data-edit-habit]").forEach(btn => btn.addEventListener("click", () => {
      const id = btn.dataset.editHabit;
      UI.editingHabitId = UI.editingHabitId === id ? null : id;
      render();
    }));
    c.querySelectorAll("[data-save-hmode]").forEach(btn => btn.addEventListener("click", () => {
      const id = btn.dataset.saveHmode;
      const h = d.habits.find(x => x.id === id);
      if (!h) return;
      const sel = c.querySelector(`[data-hmode-sel="${id}"]`);
      const stIn = c.querySelector(`[data-hstart="${id}"]`);
      const enIn = c.querySelector(`[data-hend="${id}"]`);
      h.mode = sel ? sel.value : "forever";
      h.startDate = (stIn && stIn.value) || t;
      h.endDate = (enIn && enIn.value) || "";
      UI.editingHabitId = null;
      saveData(d);
      render();
    }));
    c.querySelectorAll("[data-del-habit]").forEach(btn => btn.addEventListener("click", () => {
      d.habits = d.habits.filter(x => x.id !== btn.dataset.delHabit);
      saveData(d);
      render();
    }));
    const nhm = c.querySelector("#plNewHabitMode");
    if (nhm) nhm.addEventListener("change", () => { UI.newHabitMode = nhm.value; render(); });
    const ahf = c.querySelector("#plAddHabitForm");
    if (ahf) ahf.addEventListener("submit", e => {
      e.preventDefault();
      const title = c.querySelector("#plNewHabitTitle").value.trim();
      if (!title) return;
      const mode = UI.newHabitMode || "forever";
      const sDate = (c.querySelector("#plNewHabitStart") || {}).value || t;
      const eDate = (c.querySelector("#plNewHabitEnd") || {}).value || "";
      d.habits.push({ id: uid("h"), title, autoType: "", mode, startDate: sDate, endDate: mode === "range" ? eDate : "", doneDate: "", history: [] });
      UI.newHabitMode = "forever";
      saveData(d);
      render();
    });

    // الأهداف
    c.querySelectorAll("[data-toggle-goal]").forEach(chk => chk.addEventListener("change", () => {
      const g = d.goals.find(x => x.id === chk.dataset.toggleGoal);
      if (!g) return;
      g.done = chk.checked;
      saveData(d);
      render();
    }));
    c.querySelectorAll("[data-del-goal]").forEach(btn => btn.addEventListener("click", () => {
      d.goals = d.goals.filter(x => x.id !== btn.dataset.delGoal);
      saveData(d);
      render();
    }));
    const agf = c.querySelector("#plAddGoalForm");
    if (agf) agf.addEventListener("submit", e => {
      e.preventDefault();
      const title = c.querySelector("#plNewGoalTitle").value.trim();
      const targetDate = c.querySelector("#plNewGoalDate").value || "";
      if (!title) return;
      d.goals.push({ id: uid("g"), title, targetDate, done: false });
      saveData(d);
      render();
    });

    // الأبيات المنسية
    const fgf = c.querySelector("#plAddForgottenForm");
    if (fgf) fgf.addEventListener("submit", e => {
      e.preventDefault();
      const matn = c.querySelector("#plFgMatn").value;
      const fromN = clampInt(c.querySelector("#plFgFrom").value, 1, 1173, 0);
      const toRaw = c.querySelector("#plFgTo").value;
      const toN = toRaw ? clampInt(toRaw, 1, 1173, fromN) : fromN;
      const note = c.querySelector("#plFgNote").value.trim();
      if (!fromN) return;
      const range = fromN === toN ? String(fromN) : `${Math.min(fromN, toN)}-${Math.max(fromN, toN)}`;
      addForgottenAbyatTask(matn, range, note);
      UI.feedback = `✓ تمت إضافة الأبيات (${range}) في ${matn === "durrah" ? "الدرة" : "الشاطبية"} إلى قائمة مهامك!`;
      render();
    });

    // المهام العادية
    const atf = c.querySelector("#plAddTaskForm");
    if (atf) atf.addEventListener("submit", e => {
      e.preventDefault();
      const title = c.querySelector("#plNewTaskTitle").value.trim();
      const repeat = c.querySelector("#plNewTaskRepeat").value;
      if (!title) return;
      d.tasks.unshift({ id: uid("tk"), title, repeat, done: false, doneDate: "", kind: "general", createdAt: t });
      UI.feedback = "✓ تمت إضافة المهمة.";
      saveData(d);
      render();
    });
    c.querySelectorAll("[data-pl-filter]").forEach(btn => btn.addEventListener("click", () => { UI.taskFilter = btn.dataset.plFilter; UI.feedback = ""; render(); }));
    c.querySelectorAll("[data-toggle-task]").forEach(chk => chk.addEventListener("change", () => {
      const tk = d.tasks.find(x => x.id === chk.dataset.toggleTask);
      if (!tk) return;
      if (tk.repeat === "once") tk.done = chk.checked;
      else tk.doneDate = chk.checked ? t : "";
      saveData(d);
      render();
    }));
    c.querySelectorAll("[data-toggle-repeat]").forEach(btn => btn.addEventListener("click", () => {
      const tk = d.tasks.find(x => x.id === btn.dataset.toggleRepeat);
      if (!tk) return;
      tk.repeat = tk.repeat === "daily" ? "once" : "daily";
      saveData(d);
      render();
    }));
    c.querySelectorAll("[data-del-task]").forEach(btn => btn.addEventListener("click", () => {
      d.tasks = d.tasks.filter(x => x.id !== btn.dataset.delTask);
      saveData(d);
      render();
    }));
    c.querySelectorAll("[data-drill-task]").forEach(btn => btn.addEventListener("click", () => {
      const tk = d.tasks.find(x => x.id === btn.dataset.drillTask);
      if (!tk) return;
      if (tk.sourceView === "flashcards" || tk.sourceView === "buhur-flash") {
        const navBtn = document.querySelector(`[data-view="${tk.sourceView}"]`);
        if (navBtn) navBtn.click();
        return;
      }
      if (window.SD_MEMORIZE && window.SD_MEMORIZE.setCustomReview) {
        window.SD_MEMORIZE.setCustomReview(tk.matn || "shat", tk.range || "");
      }
      const memBtn = document.querySelector('[data-view="memorize"]');
      if (memBtn) memBtn.click();
    }));
  }

  window.SD_PLANNER = {
    render,
    deactivate() { UI.active = false; },
    updateBadge,
    addForgottenAbyatTask,
    addLeechTask,
    computeRank,
    getRankBadge,
    getGraduationStatus
  };
})();
