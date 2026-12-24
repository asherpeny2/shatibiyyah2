/* =====================================================================
   قسم «حفظ ومراجعة إتحاف البرية بتحريرات الشاطبية»
   للشيخ حسن خلف الحسيني — رحمه الله (الافتراضي: ١٣٢ بيتًا — قابل للتعديل)
   - نفس طريقة سُلّم التكرار التراكمي للشاطبية والدرة والفرائد الحسان:
     البيت ١ وحده ← البيت ٢ وحده ← الربط ١+٢ ← البيت ٣ وحده ← ١+٢+٣ معًا
   - يعمل فورًا كعدّاد مرافق لنسختك الورقية، ويدعم إضافة نصوص الأبيات
     بصيغة (رقم | الشطر الأول * الشطر الثاني) للتسميع بالإخفاء والاستماع (TTS).
   - حفظ محلي أوفلاين (sd_tahrirat_mem_v1) + مزامنة تلقائية مع Supabase!
   ===================================================================== */

(function () {
  const STORE_KEY = "sd_tahrirat_mem_v1";
  const DEFAULT_TOTAL = 132;

  function toArNum(n) {
    return window.SD_UTILS ? window.SD_UTILS.toArNum(n) : String(n).replace(/\d/g, d => "٠١٢٣٤٥٦٧٨٩"[d]);
  }
  function escapeHtml(s) {
    return window.SD_UTILS ? window.SD_UTILS.escapeHtml(s) : String(s || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  function todayStr() {
    return window.SD_UTILS ? window.SD_UTILS.todayStr() : new Date().toISOString().slice(0, 10);
  }
  function clampInt(v, min, max, fb) {
    const n = parseInt(v, 10);
    return isNaN(n) ? fb : Math.max(min, Math.min(max, n));
  }

  function defaultData() {
    return {
      total: DEFAULT_TOTAL,
      reached: 0,
      status: {},      // "1" -> { state: "memorized"|"mastered"|"weak", reps, lastDate }
      customTexts: {}, // "1" -> { h1, h2 }
      prefs: {
        start: 1,
        count: 5,
        perVerseReps: 5,
        linkReps: 3,
        dailyRevCount: 30,
        dailyRevCursor: 1,
        customRevInput: "",
        customRevPerReps: 3,
        customRevLinkReps: 3,
        ttsRate: 0.9,
        sound: true
      },
      stats: {
        todayDate: todayStr(),
        repsToday: 0,
        reviewsToday: 0,
        sessions: 0
      },
      updatedAt: 0
    };
  }

  function loadData() {
    const def = defaultData();
    try {
      const raw = JSON.parse(localStorage.getItem(STORE_KEY) || "null");
      if (!raw || typeof raw !== "object") return def;
      // دعم احتياطي في حال وجود نسخة أقدم بصيغة المسارين
      const src = (raw.tracks && raw.tracks.shat) ? raw.tracks.shat : raw;
      const total = clampInt(src.total, 1, 500, DEFAULT_TOTAL);
      return {
        total,
        reached: clampInt(src.reached, 0, total, 0),
        status: src.status && typeof src.status === "object" ? src.status : {},
        customTexts: src.customTexts && typeof src.customTexts === "object" ? src.customTexts : {},
        prefs: Object.assign({}, def.prefs, raw.prefs || {}, (raw.tracks && raw.tracks.shat) ? {
          start: clampInt(src.start, 1, total, 1),
          count: clampInt(src.count, 1, 20, 5),
          dailyRevCount: clampInt(src.dailyRevCount, 1, total, 30),
          dailyRevCursor: clampInt(src.dailyRevCursor, 1, total, 1)
        } : {}),
        stats: Object.assign({}, def.stats, raw.stats || {}),
        updatedAt: raw.updatedAt || 0
      };
    } catch { return def; }
  }

  function saveData(d) {
    d.updatedAt = Date.now();
    try { localStorage.setItem(STORE_KEY, JSON.stringify(d)); } catch {}
  }

  function bumpStat(repsDelta, revDelta, sessionDone) {
    const d = loadData();
    const t = todayStr();
    if (d.stats.todayDate !== t) {
      d.stats.todayDate = t;
      d.stats.repsToday = 0;
      d.stats.reviewsToday = 0;
    }
    d.stats.repsToday += repsDelta || 0;
    d.stats.reviewsToday += revDelta || 0;
    if (sessionDone) d.stats.sessions += 1;
    saveData(d);
  }

  function playChime(kind) {
    const d = loadData();
    if (!d.prefs.sound) return;
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      const ctx = new AC();
      const notes = kind === "finish" ? [523.25, 659.25, 783.99] : [587.33, 880];
      notes.forEach((f, i) => {
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = "sine";
        osc.frequency.value = f;
        g.gain.setValueAtTime(0.0001, ctx.currentTime + i * 0.11);
        g.gain.exponentialRampToValueAtTime(0.08, ctx.currentTime + i * 0.11 + 0.02);
        g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + i * 0.11 + 0.28);
        osc.connect(g);
        g.connect(ctx.destination);
        osc.start(ctx.currentTime + i * 0.11);
        osc.stop(ctx.currentTime + i * 0.11 + 0.3);
      });
      setTimeout(() => { try { ctx.close(); } catch {} }, 750);
    } catch {}
  }

  function speakText(text, rate) {
    if (!("speechSynthesis" in window)) return;
    try {
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.lang = "ar-SA";
      u.rate = rate || 0.9;
      window.speechSynthesis.speak(u);
    } catch {}
  }

  function parseVerseNums(raw, total) {
    const arMap = { "٠": "0", "١": "1", "٢": "2", "٣": "3", "٤": "4", "٥": "5", "٦": "6", "٧": "7", "٨": "8", "٩": "9" };
    const clean = String(raw || "")
      .replace(/[٠-٩]/g, ch => arMap[ch] || ch)
      .replace(/[،؛;/|]+/g, ",")
      .replace(/[–—ـ]/g, "-");
    const nums = new Set();
    clean.split(/[\s,]+/).filter(Boolean).forEach(tok => {
      const m = tok.match(/^(\d+)-(\d+)$/);
      if (m) {
        const a = Math.max(1, Math.min(total, parseInt(m[1], 10)));
        const b = Math.max(1, Math.min(total, parseInt(m[2], 10)));
        const lo = Math.min(a, b);
        const hi = Math.min(Math.max(a, b), lo + 40);
        for (let i = lo; i <= hi; i++) nums.add(i);
      } else if (/^\d+$/.test(tok)) {
        const n = parseInt(tok, 10);
        if (n >= 1 && n <= total) nums.add(n);
      }
    });
    return Array.from(nums).sort((a, b) => a - b);
  }

  function getVerseObj(d, n) {
    const ct = d.customTexts[String(n)];
    if (ct && (ct.h1 || ct.h2)) {
      return { num: n, h1: ct.h1 || "", h2: ct.h2 || "", hasText: true };
    }
    return {
      num: n,
      h1: `البيت ${toArNum(n)} من إتحاف البرية (تحريرات الشاطبية)`,
      h2: "اقرأ البيت من نسختك ثم سجّل التكرار أدناه (أو أضف نصّه في تبويب «إضافة الأبيات»)",
      hasText: false
    };
  }

  function buildLadder(nums, perV, linkR) {
    const d = loadData();
    const verses = nums.map(n => getVerseObj(d, n));
    const steps = [];
    for (let i = 0; i < verses.length; i++) {
      const v = verses[i];
      steps.push({
        type: "solo",
        verses: [v],
        target: perV,
        title: `إتحاف البرية — البيت ${toArNum(v.num)} وحده`,
        sub: `كرّر هذا البيت ${toArNum(perV)} مرات لإتقانه`
      });
      if (i >= 1) {
        const group = verses.slice(0, i + 1);
        const lbl = `${toArNum(group[0].num)}–${toArNum(group[group.length - 1].num)}`;
        steps.push({
          type: "link",
          verses: group,
          target: linkR,
          title: i === 1 ? `الربط: البيتان معًا (${lbl})` : `الربط التراكمي: ${toArNum(group.length)} أبيات معًا (${lbl})`,
          sub: `اجمع الأبيات السابقة واقرأها متصلة ${toArNum(linkR)} مرات`
        });
      }
    }
    return steps;
  }

  const UI = {
    container: null,
    active: false,
    tab: "new", // new | rev | texts
    mode: "setup", // setup | ladder | done
    ladder: null,
    source: "new", // new | daily | custom
    feedback: "",
    displayMode: "full" // full | first | hide
  };

  function startLadder(nums, perV, linkR, source) {
    const steps = buildLadder(nums, clampInt(perV, 1, 50, 5), clampInt(linkR, 1, 50, 3));
    if (!steps.length) return;
    UI.source = source || "new";
    UI.displayMode = "full";
    UI.ladder = { steps, stepIdx: 0, rep: 0, totalDone: 0, nums };
    UI.mode = "ladder";
    UI.feedback = "";
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function advanceStep() {
    const L = UI.ladder;
    if (!L) return;
    if (L.stepIdx < L.steps.length - 1) {
      L.stepIdx += 1;
      L.rep = 0;
      playChime("step");
      render();
    } else {
      const d = loadData();
      const t = todayStr();
      L.nums.forEach(n => {
        const k = String(n);
        const cur = d.status[k] || { state: "memorized", reps: 0, lastDate: "" };
        cur.reps = (cur.reps || 0) + (UI.source === "new" ? d.prefs.perVerseReps : d.prefs.customRevPerReps);
        cur.lastDate = t;
        if (cur.state !== "mastered") cur.state = "memorized";
        d.status[k] = cur;
      });
      if (UI.source === "new" && L.nums.length) {
        const mx = Math.max(...L.nums);
        if (mx > d.reached) d.reached = mx;
        d.prefs.start = Math.min(d.total, mx + 1);
      }
      if (UI.source === "daily" && L.nums.length && d.reached > 0) {
        const mx = Math.max(...L.nums);
        d.prefs.dailyRevCursor = mx >= d.reached ? 1 : mx + 1;
      }
      saveData(d);
      bumpStat(0, UI.source === "new" ? 0 : L.nums.length, true);
      playChime("finish");
      UI.mode = "done";
      render();
    }
  }

  function renderVerseHtml(v, mode) {
    if (!v.hasText || mode === "full") {
      return `
        <div class="verse-row">
          <span class="verse-num">${toArNum(v.num)}</span>
          <span class="hemistich">${escapeHtml(v.h1)}</span>
          <span class="hemistich">${escapeHtml(v.h2)}</span>
        </div>
      `;
    }
    if (mode === "hide") {
      return `
        <div class="verse-row">
          <span class="verse-num">${toArNum(v.num)}</span>
          <span class="hemistich" style="opacity:0.45">•••••••••••</span>
          <span class="hemistich" style="opacity:0.45">•••••••••••</span>
        </div>
      `;
    }
    const fw = t => {
      const w = String(t || "").trim().split(/\s+/);
      return w.length ? `${escapeHtml(w[0])} ${w.slice(1).map(() => "ـــ").join(" ")}` : "—";
    };
    return `
      <div class="verse-row">
        <span class="verse-num">${toArNum(v.num)}</span>
        <span class="hemistich">${fw(v.h1)}</span>
        <span class="hemistich">${fw(v.h2)}</span>
      </div>
    `;
  }

  function renderLadder() {
    const L = UI.ladder;
    const step = L.steps[L.stepIdx];
    const stepPct = Math.round((L.rep / step.target) * 100);
    const overallPct = Math.round((L.stepIdx / L.steps.length) * 100);
    const speakStr = step.verses.filter(v => v.hasText).map(v => `${v.h1}. ${v.h2}`).join(". ");

    return `
      <div class="fc-session-bar">
        <button type="button" class="btn btn-outline mem-sm-btn" id="trExitBtn">→ إنهاء</button>
        <div class="fc-session-prog">
          <span>خطوة ${toArNum(L.stepIdx + 1)} / ${toArNum(L.steps.length)}</span>
          <div class="progress-bar" style="width:140px"><div class="progress-fill" style="width:${overallPct}%"></div></div>
        </div>
        <span class="bh-ayah-tag">${step.type === "link" ? "🔗 ربط تراكمي" : "🎯 بيت مفرد"}</span>
      </div>

      <section class="mem-stage-card is-shat">
        <h2 style="margin:0 0 0.25rem;text-align:center;color:var(--navy)">${escapeHtml(step.title)}</h2>
        <p style="margin:0 0 0.8rem;text-align:center;color:var(--muted)">${escapeHtml(step.sub)}</p>

        <div class="mem-quick-pills" style="justify-content:center;margin-bottom:0.75rem">
          <button type="button" class="mem-chip ${UI.displayMode === "full" ? "active" : ""}" data-tr-dmode="full">👁 كامل</button>
          <button type="button" class="mem-chip ${UI.displayMode === "first" ? "active" : ""}" data-tr-dmode="first">💡 أول كلمة</button>
          <button type="button" class="mem-chip ${UI.displayMode === "hide" ? "active" : ""}" data-tr-dmode="hide">🙈 مخفي للتسميع</button>
          ${speakStr ? `<button type="button" class="btn btn-outline mem-xs-btn" id="trTtsBtn">🔊 استمع</button>` : ""}
        </div>

        <div class="verse-block shat">
          <div class="verse-list">
            ${step.verses.map(v => renderVerseHtml(v, UI.displayMode)).join("")}
          </div>
        </div>

        <div style="text-align:center;margin:1rem 0 0.5rem">
          <div style="font-size:2.1rem;font-weight:800;color:var(--navy)">${toArNum(L.rep)} / ${toArNum(step.target)}</div>
          <div class="tracker-bar" style="max-width:360px;margin:0.45rem auto"><div class="tracker-bar-fill" style="width:${stepPct}%;background:linear-gradient(90deg,var(--navy),var(--green))"></div></div>
        </div>

        <div class="mem-start-actions" style="justify-content:center;margin-top:0.85rem">
          <button type="button" class="btn btn-outline" id="trDecBtn" ${L.rep === 0 ? "disabled" : ""}>− تراجع</button>
          <button type="button" class="btn btn-green mem-btn-lg" id="trTapBtn">✓ قرأته مرّة (Space)</button>
          <button type="button" class="btn btn-primary" id="trSkipBtn">⏭ التالي</button>
        </div>
      </section>
    `;
  }

  function renderNewTab(d) {
    const p = d.prefs;
    const nums = [];
    for (let i = p.start; i < p.start + p.count && i <= d.total; i++) nums.push(i);
    const plan = buildLadder(nums, p.perVerseReps, p.linkReps);
    const totalReps = plan.reduce((s, x) => s + x.target, 0);
    const pct = Math.round((d.reached / d.total) * 100);
    const addedTexts = Object.keys(d.customTexts).length;

    return `
      ${d.reached >= d.total ? `
        <section class="section-card pl-grad-banner">
          <h2 style="border:none;padding:0;margin:0;color:var(--green)">🎓 مبارك ختم إتحاف البرية (${toArNum(d.total)}/${toArNum(d.total)} بيتًا)! تحوّلت تلقائيًّا إلى خطة المراجعة الدورية.</h2>
        </section>
      ` : ""}

      <section class="section-card">
        <div class="mem-sec-head">
          <h2>١) أين وصلت في إتحاف البرية (بتحريرات الشاطبية)؟</h2>
          <span class="tracker-today-pill">${toArNum(d.reached)} / ${toArNum(d.total)} (${toArNum(pct)}%)</span>
        </div>
        <div class="tracker-bar" style="margin:0.45rem 0 0.85rem"><div class="tracker-bar-fill" style="width:${pct}%"></div></div>
        <div class="fc-controls" style="align-items:flex-end">
          <label class="fc-field"><span>آخر بيت حفظته (وصلت إلى)</span><input type="number" min="0" max="${d.total}" id="trReachedIn" value="${d.reached}"></label>
          <label class="fc-field"><span>البداية من البيت</span><input type="number" min="1" max="${d.total}" id="trStartIn" value="${p.start}"></label>
          <label class="fc-field"><span>عدد الأبيات</span><input type="number" min="1" max="20" id="trCountIn" value="${p.count}"></label>
          <button type="button" class="btn btn-primary" id="trSaveReachedBtn">💾 حفظ وتحديث مستواي</button>
        </div>
        <div class="mem-quick-pills" style="margin-top:0.55rem">
          <span class="mem-pills-lbl">عدد الأبيات:</span>
          ${[1, 2, 3, 4, 5].map(n => `<button type="button" class="mem-chip ${p.count === n ? "active" : ""}" data-tr-count="${n}">${toArNum(n)}</button>`).join("")}
          <span style="margin-right:auto;font-size:0.8rem;color:var(--muted)">النصوص المضافة: <strong>${toArNum(addedTexts)}</strong> / ${toArNum(d.total)}</span>
        </div>
        <details style="margin-top:0.65rem">
          <summary style="cursor:pointer;font-size:0.82rem;color:var(--muted)">⚙️ تعديل إجمالي أبيات نسختك (الافتراضي ١٣٢ بيتًا)</summary>
          <div class="fc-controls" style="margin-top:0.45rem;align-items:flex-end">
            <label class="fc-field" style="max-width:170px"><span>إجمالي الأبيات في طبعتك</span><input type="number" min="1" max="500" id="trTotalIn" value="${d.total}"></label>
            <button type="button" class="btn btn-outline mem-xs-btn" id="trSaveTotalBtn">حفظ العدد</button>
          </div>
        </details>
      </section>

      <section class="section-card">
        <h2>٢) عدد التكرارات والربط التراكمي</h2>
        <div class="mem-reps-grid">
          <div class="mem-rep-box">
            <label class="fc-field"><span>تكرار كل بيت <strong>وحده</strong></span><input type="number" min="1" max="50" id="trPerRepsIn" value="${p.perVerseReps}"></label>
            <div class="mem-quick-pills">${[3, 5, 7, 10, 15].map(n => `<button type="button" class="mem-chip ${p.perVerseReps === n ? "active" : ""}" data-tr-per="${n}">${toArNum(n)}</button>`).join("")}</div>
          </div>
          <div class="mem-rep-box">
            <label class="fc-field"><span>تكرار <strong>الربط التراكمي</strong></span><input type="number" min="1" max="50" id="trLinkRepsIn" value="${p.linkReps}"></label>
            <div class="mem-quick-pills">${[2, 3, 5, 7].map(n => `<button type="button" class="mem-chip ${p.linkReps === n ? "active" : ""}" data-tr-link="${n}">${toArNum(n)}</button>`).join("")}</div>
          </div>
        </div>
        <div class="def-box" style="margin-top:0.8rem">
          خطة الجلسة: <strong>${toArNum(nums.length)}</strong> أبيات (${nums.length ? `${toArNum(nums[0])}–${toArNum(nums[nums.length - 1])}` : "—"}) •
          <strong>${toArNum(plan.length)}</strong> خطوة • إجمالي التكرار: <strong>${toArNum(totalReps)}</strong> مرّة.
        </div>
        <div class="fc-start-row" style="margin-top:0.8rem">
          <button type="button" class="btn btn-green mem-btn-lg" id="trStartNewBtn" ${nums.length ? "" : "disabled"}>▶ ابدأ جلسة حفظ إتحاف البرية</button>
        </div>
      </section>
    `;
  }

  function renderRevTab(d) {
    const p = d.prefs;
    const revStart = d.reached > 0 ? Math.min(d.reached, p.dailyRevCursor || 1) : 1;
    const revEnd = d.reached > 0 ? Math.min(d.reached, revStart + (p.dailyRevCount || 30) - 1) : 0;
    return `
      <section class="section-card">
        <h2>🔁 ورد المراجعة اليومي (إتحاف البرية)</h2>
        <div class="fc-controls" style="align-items:flex-end">
          <label class="fc-field"><span>آخر بيت حفظته</span><input type="number" min="0" max="${d.total}" id="trRevReachedIn" value="${d.reached}"></label>
          <label class="fc-field"><span>عدد أبيات المراجعة يوميًّا</span><input type="number" min="1" max="${d.total}" id="trDailyRevCountIn" value="${p.dailyRevCount || 30}"></label>
          <button type="button" class="btn btn-green" id="trStartDailyRevBtn">🔁 ابدأ ورد المراجعة ${d.reached > 0 ? `(${toArNum(revStart)}–${toArNum(revEnd)})` : ""}</button>
        </div>
      </section>

      <section class="section-card">
        <h2>🎯 مراجعة مخصّصة للأبيات المنسية بالربط التراكمي</h2>
        <p style="margin-top:0;color:var(--muted)">اكتب أرقام الأبيات اللي نسيتها (مثال: <code>5, 12, 30-34</code>) وسيبني لك سُلّم تكرار وربط مثل الحفظ الجديد تمامًا.</p>
        <div class="fc-controls" style="align-items:flex-end">
          <label class="fc-field" style="flex:1;min-width:190px"><span>أرقام الأبيات</span><input type="text" id="trCustomInput" value="${escapeHtml(p.customRevInput || "")}" placeholder="مثال: 5, 12, 30-34"></label>
          <label class="fc-field" style="width:110px"><span>تكرار البيت</span><input type="number" min="1" max="30" id="trCustomPerIn" value="${p.customRevPerReps || 3}"></label>
          <label class="fc-field" style="width:110px"><span>تكرار الربط</span><input type="number" min="1" max="30" id="trCustomLinkIn" value="${p.customRevLinkReps || 3}"></label>
        </div>
        <div class="fc-start-row" style="margin-top:0.7rem">
          <button type="button" class="btn btn-primary" id="trStartCustomBtn">🎯 ابدأ المراجعة المخصّصة بالربط</button>
          <button type="button" class="btn btn-outline" id="trPinTaskBtn">📌 أضف لقائمة مهامي</button>
        </div>
      </section>
    `;
  }

  function renderTextsTab(d) {
    const entries = Object.keys(d.customTexts).map(Number).filter(n => n >= 1 && n <= d.total).sort((a, b) => a - b);
    return `
      <section class="section-card">
        <h2>➕ إضافة نصوص أبيات إتحاف البرية (اختياري — تُحفظ على جهازك والسحابة)</h2>
        <p style="margin-top:0;color:var(--muted)">تستطيع الحفظ فورًا بالعدّاد المرافق لنسختك الورقية؛ وإن أردت ظهور النص والتسميع بالإخفاء والاستماع الصوتي، أضف الأبيات هنا بيتًا بيتًا أو دفعة واحدة بالصيغة: <code>رقم | الشطر الأول * الشطر الثاني</code> (سطر لكل بيت).</p>
        <form id="trBulkForm" class="auth-form">
          <textarea id="trBulkInput" rows="5" placeholder="1 | الشطر الأول * الشطر الثاني&#10;2 | ..." style="width:100%;font-family:var(--font-verse);font-size:1.05rem;padding:0.65rem;border:1.5px solid var(--border);border-radius:10px"></textarea>
          <div class="fc-start-row" style="margin-top:0.5rem">
            <button type="submit" class="btn btn-primary">💾 حفظ الأبيات المضافة</button>
          </div>
        </form>
      </section>

      <section class="section-card">
        <h2>الأبيات المضافة نصًّا (${toArNum(entries.length)} / ${toArNum(d.total)})</h2>
        ${entries.length ? `
          <div class="pl-list">
            ${entries.map(n => {
              const ct = d.customTexts[String(n)];
              return `
                <div class="pl-item">
                  <div style="flex:1">
                    <strong>بيت ${toArNum(n)}:</strong>
                    <span style="font-family:var(--font-verse);font-size:1.05rem">${escapeHtml(ct.h1)} * ${escapeHtml(ct.h2)}</span>
                  </div>
                  <button type="button" class="table-link" style="color:#b91c1c;font-size:0.78rem" data-tr-del-txt="${n}">حذف</button>
                </div>
              `;
            }).join("")}
          </div>
        ` : `<div class="fc-hint">لم تضف نصوص أبيات بعد — يعمل معك العدّاد التراكمي للكتاب الورقي مباشرةً في تبويب «الحفظ الجديد»!</div>`}
      </section>
    `;
  }

  function render(container) {
    if (container) UI.container = container;
    if (!UI.container) return;
    UI.active = true;
    const d = loadData();
    const t = todayStr();
    const repsToday = d.stats.todayDate === t ? (d.stats.repsToday || 0) : 0;

    let body = "";
    if (UI.mode === "ladder" && UI.ladder) {
      body = renderLadder();
    } else if (UI.mode === "done" && UI.ladder) {
      body = `
        <section class="section-card" style="text-align:center;padding:2.2rem 1.2rem">
          <div style="font-size:2.6rem">🎉</div>
          <h2 style="border:none;margin-bottom:0.25rem">بارك الله فيك! أنهيت جلسة إتحاف البرية</h2>
          <p>وصلتَ الآن إلى البيت <strong>${toArNum(d.reached)} / ${toArNum(d.total)}</strong> (${toArNum(Math.round((d.reached / d.total) * 100))}%).</p>
          <div class="fc-start-row" style="justify-content:center">
            <button type="button" class="btn btn-primary" id="trBackSetupBtn">العودة لمتابعة الحفظ</button>
          </div>
        </section>
      `;
    } else {
      body = `
        <div class="sub-tabs no-print" style="margin-bottom:0.85rem">
          <button type="button" class="sub-tab ${UI.tab === "new" ? "active" : ""}" data-tr-tab="new">📿 الحفظ الجديد (التكرار التراكمي)</button>
          <button type="button" class="sub-tab ${UI.tab === "rev" ? "active" : ""}" data-tr-tab="rev">🔁 المراجعة اليومية والمخصّصة</button>
          <button type="button" class="sub-tab ${UI.tab === "texts" ? "active" : ""}" data-tr-tab="texts">➕ إضافة نصوص الأبيات (${toArNum(Object.keys(d.customTexts).length)})</button>
        </div>
        ${UI.feedback ? `<div class="def-box" style="margin-bottom:0.75rem">${escapeHtml(UI.feedback)}</div>` : ""}
        ${UI.tab === "new" ? renderNewTab(d) : (UI.tab === "rev" ? renderRevTab(d) : renderTextsTab(d))}
      `;
    }

    UI.container.innerHTML = `
      <header class="chapter-header no-print">
        <div class="chapter-kicker">منظومة الشيخ حسن خلف الحسيني • تحريرات الشاطبية • نفس طريقة الشاطبية والدرة</div>
        <h1>⚖️ إتحاف البرية بتحريرات الشاطبية</h1>
        <p style="margin:0.25rem 0 0;color:var(--muted)">حفظ ومراجعة بالتكرار التراكمي والربط: الأول وحده ← الثاني وحده ← الأول والثاني معًا... • وصلت إلى: <strong>${toArNum(d.reached)} / ${toArNum(d.total)}</strong> • تكرارات اليوم: <strong>${toArNum(repsToday)}</strong>.</p>
      </header>
      ${body}
    `;

    bindEvents();
  }

  function bindEvents() {
    const c = UI.container;
    if (!c) return;
    const d = loadData();

    c.querySelectorAll("[data-tr-tab]").forEach(b => b.addEventListener("click", () => { UI.tab = b.dataset.trTab; UI.feedback = ""; render(); }));
    const bs = c.querySelector("#trBackSetupBtn");
    if (bs) bs.addEventListener("click", () => { UI.mode = "setup"; render(); });

    const sr = c.querySelector("#trSaveReachedBtn");
    if (sr) sr.addEventListener("click", () => {
      const rIn = c.querySelector("#trReachedIn");
      const sIn = c.querySelector("#trStartIn");
      const cIn = c.querySelector("#trCountIn");
      d.reached = clampInt(rIn && rIn.value, 0, d.total, d.reached);
      d.prefs.start = clampInt(sIn && sIn.value, 1, d.total, Math.min(d.total, d.reached + 1));
      d.prefs.count = clampInt(cIn && cIn.value, 1, 20, d.prefs.count);
      saveData(d);
      UI.feedback = `✓ تم تحديث مستواك في إتحاف البرية إلى البيت ${toArNum(d.reached)}!`;
      render();
    });

    const st = c.querySelector("#trSaveTotalBtn");
    if (st) st.addEventListener("click", () => {
      const tIn = c.querySelector("#trTotalIn");
      d.total = clampInt(tIn && tIn.value, 1, 500, DEFAULT_TOTAL);
      d.reached = Math.min(d.reached, d.total);
      d.prefs.start = Math.min(d.prefs.start, d.total);
      d.prefs.dailyRevCursor = Math.min(d.prefs.dailyRevCursor || 1, d.total);
      saveData(d);
      UI.feedback = `✓ تم حفظ إجمالي الأبيات: ${toArNum(d.total)} بيتًا.`;
      render();
    });

    c.querySelectorAll("[data-tr-count]").forEach(b => b.addEventListener("click", () => { d.prefs.count = parseInt(b.dataset.trCount, 10); saveData(d); render(); }));
    c.querySelectorAll("[data-tr-per]").forEach(b => b.addEventListener("click", () => { d.prefs.perVerseReps = parseInt(b.dataset.trPer, 10); saveData(d); render(); }));
    c.querySelectorAll("[data-tr-link]").forEach(b => b.addEventListener("click", () => { d.prefs.linkReps = parseInt(b.dataset.trLink, 10); saveData(d); render(); }));

    const prIn = c.querySelector("#trPerRepsIn");
    if (prIn) prIn.addEventListener("change", () => { d.prefs.perVerseReps = clampInt(prIn.value, 1, 50, 5); saveData(d); render(); });
    const lrIn = c.querySelector("#trLinkRepsIn");
    if (lrIn) lrIn.addEventListener("change", () => { d.prefs.linkReps = clampInt(lrIn.value, 1, 50, 3); saveData(d); render(); });

    const sn = c.querySelector("#trStartNewBtn");
    if (sn) sn.addEventListener("click", () => {
      const s = clampInt((c.querySelector("#trStartIn") || {}).value, 1, d.total, d.prefs.start);
      const cnt = clampInt((c.querySelector("#trCountIn") || {}).value, 1, 20, d.prefs.count);
      d.prefs.start = s; d.prefs.count = cnt; saveData(d);
      const nums = [];
      for (let i = s; i < s + cnt && i <= d.total; i++) nums.push(i);
      startLadder(nums, d.prefs.perVerseReps, d.prefs.linkReps, "new");
    });

    const dr = c.querySelector("#trStartDailyRevBtn");
    if (dr) dr.addEventListener("click", () => {
      const rIn = c.querySelector("#trRevReachedIn");
      const cntIn = c.querySelector("#trDailyRevCountIn");
      d.reached = clampInt(rIn && rIn.value, 0, d.total, d.reached);
      d.prefs.dailyRevCount = clampInt(cntIn && cntIn.value, 1, d.total, 30);
      saveData(d);
      if (d.reached <= 0) { UI.feedback = "حدّد أولًا «آخر بيت حفظته» في إتحاف البرية."; render(); return; }
      const stN = Math.min(d.reached, d.prefs.dailyRevCursor || 1);
      const enN = Math.min(d.reached, stN + d.prefs.dailyRevCount - 1);
      const nums = []; for (let i = stN; i <= enN; i++) nums.push(i);
      startLadder(nums.slice(0, 40), 1, 1, "daily");
    });

    const sc = c.querySelector("#trStartCustomBtn");
    if (sc) sc.addEventListener("click", () => {
      const raw = (c.querySelector("#trCustomInput") || {}).value || "";
      const perR = clampInt((c.querySelector("#trCustomPerIn") || {}).value, 1, 30, 3);
      const lnkR = clampInt((c.querySelector("#trCustomLinkIn") || {}).value, 1, 30, 3);
      d.prefs.customRevInput = raw; d.prefs.customRevPerReps = perR; d.prefs.customRevLinkReps = lnkR; saveData(d);
      const nums = parseVerseNums(raw, d.total);
      if (!nums.length) { UI.feedback = "اكتب رقم بيت واحد على الأقل (مثال: 5, 12, 30-34)."; render(); return; }
      startLadder(nums, perR, lnkR, "custom");
    });

    const pt = c.querySelector("#trPinTaskBtn");
    if (pt) pt.addEventListener("click", () => {
      const raw = ((c.querySelector("#trCustomInput") || {}).value || "").trim();
      if (!raw || !window.SD_PLANNER || !window.SD_PLANNER.addLeechTask) return;
      window.SD_PLANNER.addLeechTask(`tahrirat:${raw}`, `أبيات منسية — إتحاف البرية: ${raw}`, "تحريرات الشاطبية — تكرار وربط", "tahrirat");
      UI.feedback = `✓ تمت إضافة الأبيات (${raw}) لقائمة مهامك!`;
      render();
    });

    const bf = c.querySelector("#trBulkForm");
    if (bf) bf.addEventListener("submit", e => {
      e.preventDefault();
      const raw = (c.querySelector("#trBulkInput") || {}).value || "";
      let added = 0;
      raw.split(/\r?\n/).forEach(line => {
        const m = line.trim().match(/^([0-9٠-٩]+)\s*[|\-:：]\s*(.+)$/);
        if (!m) return;
        const arMap = { "٠": "0", "١": "1", "٢": "2", "٣": "3", "٤": "4", "٥": "5", "٦": "6", "٧": "7", "٨": "8", "٩": "9" };
        const n = parseInt(m[1].replace(/[٠-٩]/g, ch => arMap[ch] || ch), 10);
        if (!n || n < 1 || n > d.total) return;
        const parts = m[2].split("*").map(s => s.trim());
        d.customTexts[String(n)] = { h1: parts[0] || "", h2: parts[1] || "" };
        added += 1;
      });
      saveData(d);
      UI.feedback = added ? `✓ تم حفظ ${toArNum(added)} بيتًا في إتحاف البرية!` : "تأكّد من الصيغة: رقم | الشطر الأول * الشطر الثاني";
      render();
    });
    c.querySelectorAll("[data-tr-del-txt]").forEach(b => b.addEventListener("click", () => {
      delete d.customTexts[b.dataset.trDelTxt];
      saveData(d);
      render();
    }));

    // مشغّل السلّم
    const ex = c.querySelector("#trExitBtn");
    if (ex) ex.addEventListener("click", () => { UI.mode = "setup"; UI.ladder = null; render(); });
    c.querySelectorAll("[data-tr-dmode]").forEach(b => b.addEventListener("click", () => { UI.displayMode = b.dataset.trDmode; render(); }));
    const tap = c.querySelector("#trTapBtn");
    if (tap) tap.addEventListener("click", () => {
      if (!UI.ladder) return;
      const step = UI.ladder.steps[UI.ladder.stepIdx];
      UI.ladder.rep += 1;
      UI.ladder.totalDone += 1;
      bumpStat(1, 0, false);
      if (UI.ladder.rep >= step.target) advanceStep();
      else render();
    });
    const dec = c.querySelector("#trDecBtn");
    if (dec) dec.addEventListener("click", () => {
      if (UI.ladder && UI.ladder.rep > 0) { UI.ladder.rep -= 1; render(); }
    });
    const sk = c.querySelector("#trSkipBtn");
    if (sk) sk.addEventListener("click", advanceStep);
    const tts = c.querySelector("#trTtsBtn");
    if (tts && UI.ladder) tts.addEventListener("click", () => {
      const step = UI.ladder.steps[UI.ladder.stepIdx];
      const str = step.verses.filter(v => v.hasText).map(v => `${v.h1}. ${v.h2}`).join(". ");
      if (str) speakText(str, d.prefs.ttsRate || 0.9);
    });
  }

  document.addEventListener("keydown", e => {
    if (!UI.active || UI.mode !== "ladder" || !UI.container || !document.body.contains(UI.container)) return;
    if (["INPUT", "TEXTAREA", "SELECT"].includes((e.target || {}).tagName)) return;
    if (e.code === "Space") {
      e.preventDefault();
      const b = UI.container.querySelector("#trTapBtn");
      if (b) b.click();
    } else if (e.key === "Backspace") {
      e.preventDefault();
      const b = UI.container.querySelector("#trDecBtn");
      if (b && !b.disabled) b.click();
    }
  });

  window.SD_TAHRIRAT = {
    render(container) {
      UI.active = true;
      render(container);
    },
    deactivate() {
      UI.active = false;
      try { if ("speechSynthesis" in window) window.speechSynthesis.cancel(); } catch {}
    }
  };
})();
