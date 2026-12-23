/* =====================================================================
   نظام حفظ المتن والمراجعة والتاسك اليومية مع الربط التراكمي
   - يستخرج تلقائيًّا الأبيات الموثّقة الموجودة في المذكرة (الشاطبية ١–٢٠٣+ والدرة ١–٢٩+)
   - يحدّد المستخدم التاسك اليومي: عدد أبيات الشاطبية وعدد أبيات الدرة
   - يحدّد المقطع (من بيت إلى بيت)، وتكرار كل بيت، وتكرار الربط
   - يُولّد تلقائيًّا تسلسل الحفظ: ١٠٠ → ١٠١ → ربط (١٠٠–١٠١) → ١٠٢ → ربط (١٠٠–١٠٢)...
   - يدعم نوعين للربط: تراكمي (من أول المقطع) أو ثنائي (كل بيت مع سابقه)
   - أزرار تسجيل القراءة: (+١)، (+٢)، (+٥)، (-١)، ووضع التسميع (إظهار/إخفاء جزئي/إخفاء كامل)
   - يحفظ السجل والتاسك اليومية والأبيات المحفوظة في localStorage
   ===================================================================== */

(function () {
  const CFG_KEY = "sd_hifz_cfg_v1";
  const LOG_KEY = "sd_hifz_log_v1";

  function todayStr() {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  }
  function toArNum(n) {
    return String(n).replace(/\d/g, d => "٠١٢٣٤٥٦٧٨٩"[d]);
  }
  function fromArNum(s) {
    return parseInt(String(s || "").replace(/[٠-٩]/g, d => "٠١٢٣٤٥٦٧٨٩".indexOf(d)).replace(/[^\d]/g, ""), 10);
  }

  function loadCfg() {
    const def = { shatDaily: 3, durrahDaily: 2, verseReps: 10, linkReps: 5, linkMode: "cumulative", book: "shatibiyyah", from: 100, to: 102 };
    try { return Object.assign(def, JSON.parse(localStorage.getItem(CFG_KEY) || "{}")); }
    catch { return def; }
  }
  function saveCfg(c) { try { localStorage.setItem(CFG_KEY, JSON.stringify(c)); } catch {} }

  function loadLog() {
    try {
      const l = JSON.parse(localStorage.getItem(LOG_KEY) || "{}");
      return {
        shatMemorized: l.shatMemorized || [],   // array of verse numbers
        durrahMemorized: l.durrahMemorized || [],
        daily: l.daily || {},                   // date -> { shat: [], durrah: [], reps: 0 }
        streak: l.streak || 0,
        lastDate: l.lastDate || ""
      };
    } catch {
      return { shatMemorized: [], durrahMemorized: [], daily: {}, streak: 0, lastDate: "" };
    }
  }
  function saveLog(l) { try { localStorage.setItem(LOG_KEY, JSON.stringify(l)); } catch {} }

  // استخراج الأبيات الموثقة تلقائيًّا من أبواب المذكرة
  let CACHE = null;
  function extractVerses() {
    if (CACHE) return CACHE;
    const shat = new Map();
    const durrah = new Map();
    const temp = document.createElement("div");

    (window.SD_CHAPTERS || []).forEach(ch => {
      (ch.sections || []).forEach(sec => {
        if (!sec.html) return;
        temp.innerHTML = sec.html;
        temp.querySelectorAll(".verse-block").forEach(block => {
          const isDurrah = block.classList.contains("durrah");
          const target = isDurrah ? durrah : shat;
          block.querySelectorAll(".verse-row").forEach(row => {
            const numEl = row.querySelector(".verse-num");
            const hems = row.querySelectorAll(".hemistich");
            if (!numEl || hems.length < 2) return;
            const n = fromArNum(numEl.textContent);
            const h1 = hems[0].textContent.trim();
            const h2 = hems[1].textContent.trim();
            // تجاهل الأسطر المختصرة بين قوسين
            if (!n || h1.startsWith("(") || h2.startsWith("(") || h2.includes("...")) return;
            if (!target.has(n)) {
              target.set(n, { num: n, h1, h2, chTitle: ch.shortTitle || ch.title });
            }
          });
        });
      });
    });

    const sortMap = m => Array.from(m.values()).sort((a, b) => a.num - b.num);
    CACHE = { shatibiyyah: sortMap(shat), durrah: sortMap(durrah) };
    return CACHE;
  }

  function getVersesInRange(book, from, to) {
    const list = extractVerses()[book] || [];
    const lo = Math.min(from, to), hi = Math.max(from, to);
    return list.filter(v => v.num >= lo && v.num <= hi);
  }

  // بناء خطوات جلسة الحفظ والربط
  function buildPlan(verses, verseReps, linkReps, linkMode) {
    const steps = [];
    for (let i = 0; i < verses.length; i++) {
      // خطوة حفظ البيت الحالي منفردًا
      steps.push({
        type: "single",
        title: `حفظ البيت ${toArNum(verses[i].num)}`,
        verses: [verses[i]],
        targetReps: Math.max(1, verseReps),
        doneReps: 0
      });
      // خطوة الربط (تبدأ من البيت الثاني فصاعدًا)
      if (i > 0 && linkReps > 0) {
        const group = (linkMode === "pair") ? [verses[i - 1], verses[i]] : verses.slice(0, i + 1);
        const label = group.length === 2
          ? `ربط البيتين (${toArNum(group[0].num)} — ${toArNum(group[1].num)})`
          : `ربط الأبيات (${toArNum(group[0].num)} إلى ${toArNum(group[group.length - 1].num)})`;
        steps.push({
          type: "link",
          title: label,
          verses: group,
          targetReps: Math.max(1, linkReps),
          doneReps: 0
        });
      }
    }
    return steps;
  }

  function markMemorized(book, verses) {
    const log = loadLog();
    const t = todayStr();
    log.daily[t] = log.daily[t] || { shat: [], durrah: [], reps: 0 };
    const memKey = book === "durrah" ? "durrahMemorized" : "shatMemorized";
    const dayKey = book === "durrah" ? "durrah" : "shat";
    verses.forEach(v => {
      if (!log[memKey].includes(v.num)) log[memKey].push(v.num);
      if (!log.daily[t][dayKey].includes(v.num)) log.daily[t][dayKey].push(v.num);
    });
    log[memKey].sort((a, b) => a - b);

    if (log.lastDate !== t) {
      const y = new Date(); y.setDate(y.getDate() - 1);
      const yStr = `${y.getFullYear()}-${String(y.getMonth() + 1).padStart(2, "0")}-${String(y.getDate()).padStart(2, "0")}`;
      log.streak = (log.lastDate === yStr) ? (log.streak + 1) : 1;
      log.lastDate = t;
    } else if (log.streak === 0) {
      log.streak = 1;
    }
    saveLog(log);
  }

  function addRepStat(n) {
    const log = loadLog();
    const t = todayStr();
    log.daily[t] = log.daily[t] || { shat: [], durrah: [], reps: 0 };
    log.daily[t].reps += n;
    saveLog(log);
  }

  function maskText(txt, mode) {
    if (mode === "show") return txt;
    if (mode === "full") return `<span class="hz-hidden-bar">اضغط لإظهار الشطر للتأكد من حفظك</span>`;
    // إخفاء جزئي: إظهار أول كلمة فقط
    const words = txt.split(/\s+/);
    return `<strong>${words[0]}</strong> ` + words.slice(1).map(() => "ـــــ").join(" ");
  }

  function getNextUnmemorized(book, count) {
    const all = extractVerses()[book] || [];
    const log = loadLog();
    const mem = new Set(book === "durrah" ? log.durrahMemorized : log.shatMemorized);
    const nexts = all.filter(v => !mem.has(v.num));
    if (!nexts.length) return { from: all[0]?.num || 1, to: all[Math.min(count - 1, all.length - 1)]?.num || 1 };
    const start = nexts[0].num;
    const slice = nexts.slice(0, Math.max(1, count));
    return { from: start, to: slice[slice.length - 1].num };
  }

  const STATE = {
    mode: "setup",    // setup | session | review
    sub: "daily",     // daily | saved
    plan: [],
    stepIdx: 0,
    hideMode: "show", // show | partial | full
    sessionVerses: [],
    sessionBook: "shatibiyyah"
  };

  function updateSidebarBadge() {
    const badge = document.getElementById("hifzBadge");
    if (!badge) return;
    const cfg = loadCfg();
    const log = loadLog();
    const t = todayStr();
    const td = log.daily[t] || { shat: [], durrah: [] };
    const done = td.shat.length + td.durrah.length;
    const goal = cfg.shatDaily + cfg.durrahDaily;
    badge.textContent = `${toArNum(done)}/${toArNum(goal)}`;
  }

  function render(container) {
    const cfg = loadCfg();
    const log = loadLog();
    const all = extractVerses();
    const t = todayStr();
    const td = log.daily[t] || { shat: [], durrah: [], reps: 0 };
    updateSidebarBadge();

    // ---------- وضع الجلسة النشطة (الحفظ والربط) ----------
    if (STATE.mode === "session") {
      renderSession(container);
      return;
    }

    // ---------- وضع مراجعة الأبيات المحفوظة ----------
    if (STATE.mode === "review") {
      renderSavedReview(container);
      return;
    }

    const shatPct = cfg.shatDaily ? Math.min(100, Math.round((td.shat.length / cfg.shatDaily) * 100)) : 0;
    const durrahPct = cfg.durrahDaily ? Math.min(100, Math.round((td.durrah.length / cfg.durrahDaily) * 100)) : 0;
    const previewVerses = getVersesInRange(cfg.book, cfg.from, cfg.to);
    const previewPlan = buildPlan(previewVerses, cfg.verseReps, cfg.linkReps, cfg.linkMode);

    container.innerHTML = `
      <div class="chapter-header">
        <div class="chapter-kicker">محفّظ المتن التفاعلي • التكرار والربط التراكمي</div>
        <h1>📖 حفظ ومراجعة متن الشاطبية والدرة</h1>
        <p style="margin:0;color:var(--muted)">حدّد وردك اليومي من المتنَين، واختر المقطع وتكرار كل بيت وتكرار الربط؛ وسيقودك النظام خطوةً بخطوة مع عدّاد قراءة وتسميع غيبًا.</p>
      </div>

      <!-- لوحة التاسك اليومي -->
      <div class="hz-daily-grid">
        <div class="hz-daily-card">
          <div class="hz-daily-top">
            <span class="hz-daily-title">تاسك الشاطبية اليومي</span>
            <div class="hz-stepper">
              <button type="button" data-step="shatDaily:-1">−</button>
              <strong>${toArNum(cfg.shatDaily)} أبيات</strong>
              <button type="button" data-step="shatDaily:1">+</button>
            </div>
          </div>
          <div class="hz-prog-row">
            <span>حفظت اليوم: <strong>${toArNum(td.shat.length)}</strong> من ${toArNum(cfg.shatDaily)}</span>
            <div class="progress-bar"><div class="progress-fill" style="width:${shatPct}%"></div></div>
          </div>
          <button class="btn btn-outline hz-mini-btn" id="hzQuickShat">ابدأ ورد الشاطبية التلقائي ←</button>
        </div>

        <div class="hz-daily-card durrah-accent">
          <div class="hz-daily-top">
            <span class="hz-daily-title">تاسك الدرة اليومي</span>
            <div class="hz-stepper">
              <button type="button" data-step="durrahDaily:-1">−</button>
              <strong>${toArNum(cfg.durrahDaily)} أبيات</strong>
              <button type="button" data-step="durrahDaily:1">+</button>
            </div>
          </div>
          <div class="hz-prog-row">
            <span>حفظت اليوم: <strong>${toArNum(td.durrah.length)}</strong> من ${toArNum(cfg.durrahDaily)}</span>
            <div class="progress-bar"><div class="progress-fill" style="width:${durrahPct}%"></div></div>
          </div>
          <button class="btn btn-outline hz-mini-btn" id="hzQuickDurrah">ابدأ ورد الدرة التلقائي ←</button>
        </div>

        <div class="hz-daily-card stat-accent">
          <div class="hz-stat-line"><span>إجمالي محفوظك</span><strong>${toArNum(log.shatMemorized.length)} شاطبية • ${toArNum(log.durrahMemorized.length)} درة</strong></div>
          <div class="hz-stat-line"><span>تكراراتك اليوم</span><strong>${toArNum(td.reps)} مرة</strong></div>
          <div class="hz-stat-line"><span>سلسلة الحفظ</span><strong>🔥 ${toArNum(log.streak)} يوم</strong></div>
          <button class="btn btn-green hz-mini-btn" id="hzReviewSavedBtn">مراجعة وتسميع المحفوظ غيبًا</button>
        </div>
      </div>

      <!-- إعداد مقطع الحفظ المخصص -->
      <section class="section-card">
        <h2>اضبط مقطع الحفظ والتكرار والربط</h2>
        <div class="hz-form">
          <label class="fc-field">
            <span>المتن</span>
            <select id="hzBook">
              <option value="shatibiyyah" ${cfg.book === "shatibiyyah" ? "selected" : ""}>متن الشاطبية (${toArNum(all.shatibiyyah.length)} بيتًا متاحًا للحفظ)</option>
              <option value="durrah" ${cfg.book === "durrah" ? "selected" : ""}>متن الدرة المضية (${toArNum(all.durrah.length)} بيتًا متاحًا للحفظ)</option>
            </select>
          </label>
          <label class="fc-field">
            <span>من البيت رقم</span>
            <input type="number" id="hzFrom" value="${cfg.from}" min="1" max="1173">
          </label>
          <label class="fc-field">
            <span>إلى البيت رقم</span>
            <input type="number" id="hzTo" value="${cfg.to}" min="1" max="1173">
          </label>
          <label class="fc-field">
            <span>تكرار كل بيت منفردًا</span>
            <div class="hz-stepper wide">
              <button type="button" data-step="verseReps:-1">−</button>
              <strong>${toArNum(cfg.verseReps)} مرات</strong>
              <button type="button" data-step="verseReps:1">+</button>
            </div>
          </label>
          <label class="fc-field">
            <span>تكرار الربط بين الأبيات</span>
            <div class="hz-stepper wide">
              <button type="button" data-step="linkReps:-1">−</button>
              <strong>${toArNum(cfg.linkReps)} مرات</strong>
              <button type="button" data-step="linkReps:1">+</button>
            </div>
          </label>
          <label class="fc-field">
            <span>طريقة الربط</span>
            <select id="hzLinkMode">
              <option value="cumulative" ${cfg.linkMode === "cumulative" ? "selected" : ""}>تراكمي (١٠٠–١٠١ ثم ١٠٠–١٠٢ ثم ١٠٠–١٠٣...)</option>
              <option value="pair" ${cfg.linkMode === "pair" ? "selected" : ""}>ثنائي (١٠٠–١٠١ ثم ١٠١–١٠٢ ثم ١٠٢–١٠٣...)</option>
            </select>
          </label>
        </div>

        <div class="hz-presets">
          <span>اختيار سريع:</span>
          <button class="btn btn-outline hz-preset" data-b="shatibiyyah" data-f="1" data-t="4">الخطبة (١–٤)</button>
          <button class="btn btn-outline hz-preset" data-b="shatibiyyah" data-f="95" data-t="99">الاستعاذة (٩٥–٩٩)</button>
          <button class="btn btn-outline hz-preset" data-b="shatibiyyah" data-f="100" data-t="105">البسملة (١٠٠–١٠٥)</button>
          <button class="btn btn-outline hz-preset" data-b="shatibiyyah" data-f="183" data-t="188">الهمزتان (١٨٣–١٨٨)</button>
          <button class="btn btn-outline hz-preset" data-b="durrah" data-f="1" data-t="9">مقدمة الدرة (١–٩)</button>
          <button class="btn btn-outline hz-preset" data-b="durrah" data-f="18" data-t="21">هاء الكناية (١٨–٢١)</button>
          <button class="btn btn-outline hz-preset" data-b="durrah" data-f="23" data-t="26">الهمزتان والمكرّر (٢٣–٢٦)</button>
        </div>

        ${previewVerses.length ? `
          <div class="def-box" style="margin-top:0.9rem">
            جاهز! المقطع يضمّ <strong>${toArNum(previewVerses.length)} أبيات</strong> (${previewVerses.map(v => toArNum(v.num)).join("، ")}) — سيتم ترتيبها لك في <strong>${toArNum(previewPlan.length)} خطوات</strong> (حفظ + ربط).
          </div>
          <div class="hz-plan-preview">
            ${previewPlan.map((st, idx) => `
              <span class="hz-step-chip ${st.type === "link" ? "is-link" : ""}">
                ${toArNum(idx + 1)}. ${st.title} (${toArNum(st.targetReps)}×)
              </span>
            `).join("")}
          </div>
        ` : `<div class="warn-box">لا توجد أبيات محفوظة في هذا النطاق داخل المذكرة الحالية. اختر أرقامًا من المتاح (الشاطبية: ١–٢٠٣، ٢٢٠–٢٢١، ٢٢٦، ٢٣٩، ٣١٣، ٣٩٩–٤٠٠ | الدرة: ١–٢٩، ٣٥–٣٧، ٤٦).</div>`}

        <div style="margin-top:1rem;display:flex;gap:0.6rem;flex-wrap:wrap">
          <button class="btn btn-primary" id="hzStartBtn" style="font-size:1rem;padding:0.6rem 1.4rem" ${previewVerses.length ? "" : "disabled"}>
            ▶ ابدأ جلسة الحفظ والربط الآن
          </button>
          <button class="btn btn-outline" id="hzResetLogBtn" style="color:var(--copper)">↺ مسح سجل الحفظ</button>
        </div>
      </section>
    `;

    // ربط أزرار الزيادة والنقصان
    container.querySelectorAll("[data-step]").forEach(btn => {
      btn.addEventListener("click", () => {
        const [k, delta] = btn.dataset.step.split(":");
        const c = loadCfg();
        const min = (k === "linkReps") ? 0 : 1;
        const max = (k === "shatDaily" || k === "durrahDaily") ? 30 : 50;
        c[k] = Math.max(min, Math.min(max, (c[k] || 0) + parseInt(delta, 10)));
        saveCfg(c);
        render(container);
      });
    });

    container.querySelector("#hzBook").addEventListener("change", e => {
      const c = loadCfg();
      c.book = e.target.value;
      const rng = getNextUnmemorized(c.book, c.book === "durrah" ? c.durrahDaily : c.shatDaily);
      c.from = rng.from; c.to = rng.to;
      saveCfg(c);
      render(container);
    });
    container.querySelector("#hzFrom").addEventListener("change", e => {
      const c = loadCfg(); c.from = Math.max(1, parseInt(e.target.value, 10) || 1); saveCfg(c); render(container);
    });
    container.querySelector("#hzTo").addEventListener("change", e => {
      const c = loadCfg(); c.to = Math.max(1, parseInt(e.target.value, 10) || 1); saveCfg(c); render(container);
    });
    container.querySelector("#hzLinkMode").addEventListener("change", e => {
      const c = loadCfg(); c.linkMode = e.target.value; saveCfg(c); render(container);
    });

    container.querySelectorAll(".hz-preset").forEach(btn => {
      btn.addEventListener("click", () => {
        const c = loadCfg();
        c.book = btn.dataset.b;
        c.from = parseInt(btn.dataset.f, 10);
        c.to = parseInt(btn.dataset.t, 10);
        saveCfg(c);
        render(container);
      });
    });

    container.querySelector("#hzQuickShat").addEventListener("click", () => {
      const c = loadCfg();
      const rng = getNextUnmemorized("shatibiyyah", c.shatDaily);
      c.book = "shatibiyyah"; c.from = rng.from; c.to = rng.to;
      saveCfg(c);
      startSession(container);
    });
    container.querySelector("#hzQuickDurrah").addEventListener("click", () => {
      const c = loadCfg();
      const rng = getNextUnmemorized("durrah", c.durrahDaily);
      c.book = "durrah"; c.from = rng.from; c.to = rng.to;
      saveCfg(c);
      startSession(container);
    });

    container.querySelector("#hzStartBtn").addEventListener("click", () => startSession(container));
    container.querySelector("#hzReviewSavedBtn").addEventListener("click", () => {
      STATE.mode = "review";
      STATE.hideMode = "partial";
      render(container);
    });
    container.querySelector("#hzResetLogBtn").addEventListener("click", () => {
      if (confirm("هل تريد مسح سجل الأبيات المحفوظة وإحصائيات الحفظ؟")) {
        localStorage.removeItem(LOG_KEY);
        render(container);
      }
    });
  }

  function startSession(container) {
    const cfg = loadCfg();
    const verses = getVersesInRange(cfg.book, cfg.from, cfg.to);
    if (!verses.length) return;
    STATE.sessionBook = cfg.book;
    STATE.sessionVerses = verses;
    STATE.plan = buildPlan(verses, cfg.verseReps, cfg.linkReps, cfg.linkMode);
    STATE.stepIdx = 0;
    STATE.hideMode = "show";
    STATE.mode = "session";
    renderSession(container);
  }

  function renderSession(container) {
    if (STATE.stepIdx >= STATE.plan.length) {
      markMemorized(STATE.sessionBook, STATE.sessionVerses);
      updateSidebarBadge();
      container.innerHTML = `
        <section class="section-card" style="text-align:center;padding:2.5rem 1.5rem">
          <div style="font-size:2.8rem">🌟</div>
          <h2 style="border:none;margin-bottom:0.3rem">هنيئًا لك! أتممتَ حفظ وربط المقطع بالكامل</h2>
          <p>تم تسجيل <strong>${toArNum(STATE.sessionVerses.length)} أبيات</strong> من <strong>${STATE.sessionBook === "durrah" ? "الدرة المضية" : "الشاطبية"}</strong> في سجلّك اليومي بنجاح.</p>
          <div style="display:flex;justify-content:center;gap:0.6rem;flex-wrap:wrap;margin-top:1.1rem">
            <button class="btn btn-green" id="hzTestNowBtn">اختبر تسميعها غيبًا الآن</button>
            <button class="btn btn-primary" id="hzBackSetupBtn">العودة لجدول التاسك اليومي</button>
          </div>
        </section>
      `;
      container.querySelector("#hzBackSetupBtn").addEventListener("click", () => { STATE.mode = "setup"; render(container); });
      container.querySelector("#hzTestNowBtn").addEventListener("click", () => { STATE.mode = "review"; STATE.hideMode = "full"; render(container); });
      return;
    }

    const st = STATE.plan[STATE.stepIdx];
    const isDurrah = STATE.sessionBook === "durrah";
    const pct = Math.round((st.doneReps / st.targetReps) * 100);
    const overallPct = Math.round((STATE.stepIdx / STATE.plan.length) * 100);

    container.innerHTML = `
      <div class="fc-session-bar">
        <button class="btn btn-outline" id="hzExitBtn">← إنهاء الجلسة</button>
        <div class="fc-session-prog">
          <span>خطوة ${toArNum(STATE.stepIdx + 1)} من ${toArNum(STATE.plan.length)}</span>
          <div class="progress-bar" style="width:140px"><div class="progress-fill" style="width:${overallPct}%"></div></div>
        </div>
        <span class="fc-badge-cat" style="${st.type === "link" ? "background:var(--green-bg);color:var(--green);border-color:var(--green-border)" : ""}">
          ${st.type === "link" ? "🔗 خطوة ربط" : "🎯 حفظ بيت منفرد"}
        </span>
      </div>

      <section class="section-card hz-session-card ${isDurrah ? "is-durrah" : ""}">
        <div class="hz-step-header">
          <h2 style="border:none;margin:0;padding:0">${st.title}</h2>
          <div class="hz-hide-group">
            <button class="sub-tab ${STATE.hideMode === "show" ? "active" : ""}" data-hm="show">👁️ إظهار كامل</button>
            <button class="sub-tab ${STATE.hideMode === "partial" ? "active" : ""}" data-hm="partial">✨ أول كلمة</button>
            <button class="sub-tab ${STATE.hideMode === "full" ? "active" : ""}" data-hm="full">🙈 تسميع غيبًا</button>
          </div>
        </div>

        <div class="verse-block ${isDurrah ? "durrah" : "shatibiyyah"}" style="margin:1.1rem 0">
          <div class="verse-label">
            <span>${isDurrah ? "متن الدرة المضية" : "متن الشاطبية"}</span>
            <span>${st.verses.length === 1 ? `البيت ${toArNum(st.verses[0].num)}` : `الأبيات ${toArNum(st.verses[0].num)} — ${toArNum(st.verses[st.verses.length - 1].num)}`}</span>
          </div>
          <div class="verse-list">
            ${st.verses.map(v => `
              <div class="verse-row hz-verse-big" data-reveal-row>
                <span class="verse-num">${toArNum(v.num)}</span>
                <span class="hemistich">${maskText(v.h1, STATE.hideMode)}</span>
                <span class="hemistich">${maskText(v.h2, STATE.hideMode)}</span>
              </div>
            `).join("")}
          </div>
        </div>

        <!-- عدّاد التكرار التفاعلي -->
        <div class="hz-counter-box">
          <div class="hz-counter-display">
            <strong id="hzRepNow">${toArNum(st.doneReps)}</strong>
            <span>/ ${toArNum(st.targetReps)}</span>
          </div>
          <div class="progress-bar" style="height:12px;margin:0.65rem 0 1rem">
            <div class="progress-fill" style="width:${Math.min(100, pct)}%;background:${st.type === "link" ? "var(--copper)" : "var(--green)"}"></div>
          </div>
          <div class="hz-tap-buttons">
            <button class="btn hz-tap-main" id="hzAdd1">+١ قرأتُ مرة</button>
            <button class="btn btn-green hz-tap-sub" id="hzAdd2">+٢ مرّتان</button>
            <button class="btn btn-outline hz-tap-sub" id="hzAdd5">+٥</button>
            <button class="btn btn-outline hz-tap-sub" id="hzSub1">−١ تراجع</button>
          </div>
          <div class="hz-nav-steps">
            <button class="btn btn-outline" id="hzPrevStep" ${STATE.stepIdx === 0 ? "disabled" : ""}>→ الخطوة السابقة</button>
            <button class="btn ${st.doneReps >= st.targetReps ? "btn-primary" : "btn-outline"}" id="hzNextStep">
              ${STATE.stepIdx === STATE.plan.length - 1 ? "✓ إنهاء وتسجيل الحفظ" : "الانتقال للخطوة التالية ←"}
            </button>
          </div>
        </div>
      </section>

      <!-- خريطة التسلسل الكامل أسفل البطاقة -->
      <div class="hz-plan-preview">
        ${STATE.plan.map((p, idx) => `
          <button type="button" class="hz-step-chip ${p.type === "link" ? "is-link" : ""} ${idx === STATE.stepIdx ? "is-current" : ""} ${idx < STATE.stepIdx ? "is-done" : ""}" data-jump="${idx}">
            ${idx < STATE.stepIdx ? "✓ " : ""}${p.title}
          </button>
        `).join("")}
      </div>
    `;

    function addReps(delta) {
      const next = Math.max(0, st.doneReps + delta);
      if (delta > 0) addRepStat(delta);
      st.doneReps = next;
      // إذا اكتمل العدد المطلوب، انتقال تلقائي بعد لحظة قصيرة ليكون الإحساس سلسًا!
      if (delta > 0 && st.doneReps >= st.targetReps && STATE.stepIdx < STATE.plan.length - 1) {
        renderSession(container);
        setTimeout(() => {
          if (STATE.mode === "session" && st === STATE.plan[STATE.stepIdx] && st.doneReps >= st.targetReps) {
            STATE.stepIdx += 1;
            STATE.hideMode = "show";
            renderSession(container);
          }
        }, 550);
        return;
      }
      renderSession(container);
    }

    container.querySelector("#hzAdd1").addEventListener("click", () => addReps(1));
    container.querySelector("#hzAdd2").addEventListener("click", () => addReps(2));
    container.querySelector("#hzAdd5").addEventListener("click", () => addReps(5));
    container.querySelector("#hzSub1").addEventListener("click", () => addReps(-1));

    container.querySelector("#hzExitBtn").addEventListener("click", () => { STATE.mode = "setup"; render(container); });
    container.querySelector("#hzPrevStep").addEventListener("click", () => { if (STATE.stepIdx > 0) { STATE.stepIdx -= 1; renderSession(container); } });
    container.querySelector("#hzNextStep").addEventListener("click", () => { STATE.stepIdx += 1; STATE.hideMode = "show"; renderSession(container); });

    container.querySelectorAll("[data-hm]").forEach(b => {
      b.addEventListener("click", () => { STATE.hideMode = b.dataset.hm; renderSession(container); });
    });
    container.querySelectorAll("[data-jump]").forEach(b => {
      b.addEventListener("click", () => { STATE.stepIdx = parseInt(b.dataset.jump, 10); renderSession(container); });
    });
    // الضغط على الشطر المخفي يكشفه مؤقتًا
    container.querySelectorAll("[data-reveal-row]").forEach((row, ri) => {
      if (STATE.hideMode !== "show") {
        row.style.cursor = "pointer";
        row.title = "اضغط لإظهار البيت كاملًا";
        row.addEventListener("click", () => {
          const v = st.verses[ri];
          const hs = row.querySelectorAll(".hemistich");
          if (hs.length >= 2) { hs[0].textContent = v.h1; hs[1].textContent = v.h2; }
        });
      }
    });
  }

  function renderSavedReview(container) {
    const log = loadLog();
    const all = extractVerses();
    const shatSaved = all.shatibiyyah.filter(v => log.shatMemorized.includes(v.num));
    const durrahSaved = all.durrah.filter(v => log.durrahMemorized.includes(v.num));

    container.innerHTML = `
      <div class="fc-session-bar">
        <button class="btn btn-outline" id="hzBackFromRev">← العودة للحفظ والتاسك اليومي</button>
        <div class="hz-hide-group">
          <button class="sub-tab ${STATE.hideMode === "show" ? "active" : ""}" data-hm="show">👁️ إظهار</button>
          <button class="sub-tab ${STATE.hideMode === "partial" ? "active" : ""}" data-hm="partial">✨ أول كلمة</button>
          <button class="sub-tab ${STATE.hideMode === "full" ? "active" : ""}" data-hm="full">🙈 إخفاء للتسميع</button>
        </div>
      </div>

      <section class="section-card">
        <h2>مراجعة الأبيات المحفوظة — الشاطبية (${toArNum(shatSaved.length)}) والدرة (${toArNum(durrahSaved.length)})</h2>
        <p style="color:var(--muted);font-size:0.88rem">اضغط على أي بيت مخفي لإظهاره والتأكد من صحة تسميعك!</p>
        ${(!shatSaved.length && !durrahSaved.length) ? `<div class="warn-box">لم تُسجّل أي أبيات محفوظة بعد — ابدأ جلسة حفظ وسيُضاف كل مقطع تلقائيًّا هنا!</div>` : ""}
        ${shatSaved.length ? `
          <div class="verse-block shatibiyyah">
            <div class="verse-label"><span>محفوظات الشاطبية</span><span>${toArNum(shatSaved.length)} بيتًا</span></div>
            <div class="verse-list">
              ${shatSaved.map(v => `
                <div class="verse-row" data-rbook="shatibiyyah" data-rnum="${v.num}" style="cursor:pointer">
                  <span class="verse-num">${toArNum(v.num)}</span>
                  <span class="hemistich">${maskText(v.h1, STATE.hideMode)}</span>
                  <span class="hemistich">${maskText(v.h2, STATE.hideMode)}</span>
                </div>
              `).join("")}
            </div>
          </div>
        ` : ""}
        ${durrahSaved.length ? `
          <div class="verse-block durrah">
            <div class="verse-label"><span>محفوظات الدرة المضية</span><span>${toArNum(durrahSaved.length)} بيتًا</span></div>
            <div class="verse-list">
              ${durrahSaved.map(v => `
                <div class="verse-row" data-rbook="durrah" data-rnum="${v.num}" style="cursor:pointer">
                  <span class="verse-num">${toArNum(v.num)}</span>
                  <span class="hemistich">${maskText(v.h1, STATE.hideMode)}</span>
                  <span class="hemistich">${maskText(v.h2, STATE.hideMode)}</span>
                </div>
              `).join("")}
            </div>
          </div>
        ` : ""}
      </section>
    `;

    container.querySelector("#hzBackFromRev").addEventListener("click", () => { STATE.mode = "setup"; render(container); });
    container.querySelectorAll("[data-hm]").forEach(b => {
      b.addEventListener("click", () => { STATE.hideMode = b.dataset.hm; renderSavedReview(container); });
    });
    container.querySelectorAll("[data-rnum]").forEach(row => {
      row.addEventListener("click", () => {
        const book = row.dataset.rbook;
        const num = parseInt(row.dataset.rnum, 10);
        const v = (all[book] || []).find(x => x.num === num);
        if (!v) return;
        const hs = row.querySelectorAll(".hemistich");
        hs[0].textContent = v.h1; hs[1].textContent = v.h2;
      });
    });
  }

  window.SD_HIFZ = { render, updateSidebarBadge, extractVerses };
})();
