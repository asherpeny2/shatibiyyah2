/* =====================================================================
   منطق التطبيق التفاعلي لمذكرة الشاطبية والدرة
   - يعمل أوفلاين بالكامل (file://)
   - بحث عربي ذكي يتجاهل التشكيل وتنوع الهمزات
   - ٣ أوضاع لكل باب: الشرح والخرائط | التدريبات الأساسية | البنك المكثّف
   - طباعة نظيفة كـ PDF (شرح فقط / كامل الباب / كل الجزء)
   ===================================================================== */

(function () {
  const STATE = {
    view: "home",          // home | flashcards | issue-map | symbols-ref | sources | chapter
    chapterId: null,
    tab: "study",          // study | basic | bank
    bankSub: "cards",      // cards | mcq | applied
    completed: loadCompleted(),
    fontSize: loadFontSize(),
    mcqAnswers: {}         // `${chId}:${idx}` -> chosenIndex
  };

  function loadCompleted() {
    try { return JSON.parse(localStorage.getItem("sd_completed") || "[]"); }
    catch { return []; }
  }
  function saveCompleted() {
    try { localStorage.setItem("sd_completed", JSON.stringify(STATE.completed)); }
    catch {}
  }
  function loadFontSize() {
    try { return parseInt(localStorage.getItem("sd_fontsize") || "16", 10); }
    catch { return 16; }
  }
  function saveFontSize(sz) {
    try { localStorage.setItem("sd_fontsize", String(sz)); }
    catch {}
  }

  // تطبيع النص العربي للبحث
  function normalizeAr(str) {
    return (str || "")
      .replace(/[\u064B-\u065F\u0670\u0640]/g, "") // تشكيل وتطويل
      .replace(/[أإآٱ]/g, "ا")
      .replace(/ى/g, "ي")
      .replace(/ة/g, "ه")
      .replace(/ؤ/g, "و")
      .replace(/ئ/g, "ي")
      .replace(/<[^>]+>/g, " ")
      .replace(/\s+/g, " ")
      .trim()
      .toLowerCase();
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

  function getChapterById(id) {
    return (window.SD_CHAPTERS || []).find(c => c.id === id) || null;
  }

  function getReadyChapters() {
    return (window.SD_CHAPTERS || []).filter(c => c.status === "ready");
  }

  // ---------- بناء القائمة الجانبية ----------
  function renderSidebar() {
    const nav = document.getElementById("chapterNav");
    const ready = getReadyChapters();
    const doneCount = ready.filter(c => STATE.completed.includes(c.id)).length;
    const pct = ready.length ? Math.round((doneCount / ready.length) * 100) : 0;

    document.getElementById("progressText").textContent = `${toArNum(pct)}% (${toArNum(doneCount)}/${toArNum(ready.length)})`;
    document.getElementById("progressFill").style.width = `${pct}%`;

    document.querySelectorAll(".quick-btn").forEach(btn => {
      btn.classList.toggle("active", STATE.view === btn.dataset.view);
    });
    document.querySelectorAll(".mbn-btn").forEach(btn => {
      btn.classList.toggle("active", STATE.view === btn.dataset.mbnView);
    });
    if (window.SD_FLASH && window.SD_FLASH.updateDueBadge) {
      window.SD_FLASH.updateDueBadge();
    }
    if (window.SD_BUHUR_FLASH && window.SD_BUHUR_FLASH.updateDueBadge) {
      window.SD_BUHUR_FLASH.updateDueBadge();
    }
    if (window.SD_MEMORIZE && window.SD_MEMORIZE.updateBadge) {
      window.SD_MEMORIZE.updateBadge();
    }
    if (window.SD_PLANNER && window.SD_PLANNER.updateBadge) {
      window.SD_PLANNER.updateBadge();
    }
    if (window.SD_PREFS && window.SD_PREFS.applyChrome) {
      window.SD_PREFS.applyChrome();
    }

    const groups = [
      { key: "part1", title: "الجزء الأول — الأصول (مكتمل)" },
      { key: "part2", title: "الجزء الثاني — باقي الأصول (مكتمل)" },
      { key: "part3", title: "الجزء الثالث — فرش الحروف (قيد التوثيق)" }
    ];

    nav.innerHTML = groups.map(g => {
      const items = (window.SD_CHAPTERS || []).filter(c => c.part === g.key);
      if (!items.length) return "";
      return `
        <div class="nav-group-title">${g.title}</div>
        ${items.map(c => {
          const isActive = STATE.view === "chapter" && STATE.chapterId === c.id;
          const isDone = STATE.completed.includes(c.id);
          const badge = c.status === "ready"
            ? (isDone ? `<span class="nav-badge done">✓</span>` : "")
            : `<span class="nav-badge soon">قريبًا</span>`;
          return `
            <button class="nav-item ${isActive ? "active" : ""} ${c.status !== "ready" ? "planned" : ""}" data-ch="${c.id}">
              <span class="nav-num">${c.num}</span>
              <span class="nav-title">${c.shortTitle || c.title}</span>
              ${badge}
            </button>
          `;
        }).join("")}
      `;
    }).join("");

    nav.querySelectorAll(".nav-item").forEach(btn => {
      btn.addEventListener("click", () => {
        openChapter(btn.dataset.ch, "study");
        if (window.innerWidth <= 900) {
          document.querySelector(".layout").classList.add("sidebar-collapsed");
        }
      });
    });
  }

  // ---------- عرض الشاشة الرئيسية ----------
  function renderHome() {
    const ready = getReadyChapters();
    const totalBasic = ready.reduce((s, c) => s + ((c.basicQA || []).length), 0);
    const totalMcq = ready.reduce((s, c) => s + ((c.bank && c.bank.mcq ? c.bank.mcq.length : 0)), 0);
    const totalEssay = ready.reduce((s, c) => s + ((c.bank && c.bank.applied ? c.bank.applied.length : 0)), 0);
    const totalCards = window.SD_FLASH ? window.SD_FLASH.getAllCards("all", "all").length : 0;
    const dueCards = window.SD_FLASH && window.SD_FLASH.buildDailyQueue ? window.SD_FLASH.buildDailyQueue(window.SD_FLASH.getAllCards("all", "all"), 0).queue.length : (window.SD_FLASH ? window.SD_FLASH.getDueCards(window.SD_FLASH.getAllCards("all", "all")).length : 0);
    const bhDue = window.SD_BUHUR_FLASH && window.SD_BUHUR_FLASH.buildDailyQueue ? window.SD_BUHUR_FLASH.buildDailyQueue(window.SD_BUHUR_FLASH.getAllCards("all", "all"), 0).queue.length : (window.SD_BUHUR_FLASH ? window.SD_BUHUR_FLASH.getDueCards(window.SD_BUHUR_FLASH.getAllCards("all", "all")).length : 0);
    const matnSum = window.SD_FLASH && window.SD_FLASH.getProgressSummary ? window.SD_FLASH.getProgressSummary() : null;
    const bhSum = window.SD_BUHUR_FLASH && window.SD_BUHUR_FLASH.getProgressSummary ? window.SD_BUHUR_FLASH.getProgressSummary() : null;

    // بيانات «رحلة اليوم الموحّدة» + الكلمات الصعبة + توقّع ٧ أيام
    const nowDt = new Date();
    const tStr = `${nowDt.getFullYear()}-${String(nowDt.getMonth() + 1).padStart(2, "0")}-${String(nowDt.getDate()).padStart(2, "0")}`;
    let pomSessionsToday = 0;
    let memRepsToday = 0;
    let memRevToday = 0;
    let faraidRepsToday = 0;
    let faraidHabitDone = false;
    let usulHabitDone = false;
    try {
      const pl = JSON.parse(localStorage.getItem("sd_planner_v1") || "{}");
      if (pl.pomodoro && pl.pomodoro.date === tStr) pomSessionsToday = pl.pomodoro.sessionsToday || 0;
      (pl.habits || []).forEach(h => {
        if ((h.id === "h_faraid" || h.autoType === "mem_faraid") && h.doneDate === tStr) faraidHabitDone = true;
        if ((h.id === "h_usul_reader" || h.autoType === "usul_reader") && h.doneDate === tStr) usulHabitDone = true;
      });
    } catch {}
    try {
      const ms = JSON.parse(localStorage.getItem("sd_mem_state_v1") || "{}");
      if (ms.stats && ms.stats.todayDate === tStr) {
        memRepsToday = ms.stats.repsToday || 0;
        memRevToday = ms.stats.reviewsToday || 0;
      }
    } catch {}
    try {
      const fr = JSON.parse(localStorage.getItem("sd_faraid_mem_v1") || "{}");
      if (fr.stats && fr.stats.todayDate === tStr) faraidRepsToday = fr.stats.repsToday || 0;
    } catch {}
    const readerNames = ["نافع", "ابن كثير", "أبو عمرو", "ابن عامر", "عاصم", "حمزة", "الكسائي", "أبو جعفر", "يعقوب", "خلف العاشر"];
    const todayReaderName = readerNames[Math.floor(Date.now() / 86400000) % readerNames.length];
    const matnDoneToday = matnSum ? (matnSum.today.totalDone || 0) : 0;
    const bhDoneToday = bhSum ? (bhSum.today.totalDone || 0) : 0;
    const showView = id => !window.SD_PREFS || window.SD_PREFS.isViewOn(id);
    const showHome = id => !window.SD_PREFS || window.SD_PREFS.isHomeOn(id);
    const prefCur = window.SD_PREFS ? window.SD_PREFS.loadPrefs() : { preset: "all" };
    const prefHidden = window.SD_PREFS ? window.SD_PREFS.getHiddenCount() : 0;

    const guidedStepsAll = [
      { key: "pom", view: "planner", icon: "⏱️", title: "جلسة تركيز (Pomodoro)", meta: pomSessionsToday ? `${toArNum(pomSessionsToday)} جلسة اليوم` : "ابدأ ٣٠ د تركيز", done: pomSessionsToday > 0 },
      { key: "mem", view: "memorize", icon: "📿", title: "حفظ المتن اليومي", meta: memRepsToday ? `${toArNum(memRepsToday)} تكرار اليوم` : "التكرار التراكمي", done: memRepsToday > 0 },
      { key: "rev", view: "memorize", icon: "🔁", title: "ورد المراجعة اليومي", meta: memRevToday ? `${toArNum(memRevToday)} مراجعة اليوم` : "تثبيت ما حُفظ", done: memRevToday > 0 },
      { key: "faraid", view: "faraid", icon: "📜", title: "الفرائد الحسان (٥ أبيات)", meta: faraidRepsToday ? `${toArNum(faraidRepsToday)} تكرار اليوم` : "عدّ الآي • ٥ أبيات", done: faraidRepsToday > 0 || faraidHabitDone },
      { key: "usul", view: "usul-readers", icon: "👤", title: `أصول قارئ: ${todayReaderName}`, meta: "جديد + مراجعة بالشاهد", done: usulHabitDone },
      { key: "matn", view: "flashcards", icon: "⚡", title: "فلاش كاردز المتنين", meta: `${toArNum(matnDoneToday)} / ٢٥ بطاقة`, done: matnDoneToday >= 25 },
      { key: "buhur", view: "buhur-flash", icon: "🌊", title: "فلاش كاردز البحور", meta: `${toArNum(bhDoneToday)} / ٢٥ بطاقة`, done: bhDoneToday >= 25 }
    ];
    const guidedSteps = guidedStepsAll.filter(st => showView(st.view));
    const guidedDoneCount = guidedSteps.filter(s => s.done).length;
    const guidedPct = Math.round((guidedDoneCount / guidedSteps.length) * 100);
    const nextStep = guidedSteps.find(s => !s.done) || null;
    const matnLeeches = (window.SD_FLASH && window.SD_FLASH.getLeeches) ? window.SD_FLASH.getLeeches().length : 0;
    const bhLeeches = (window.SD_BUHUR_FLASH && window.SD_BUHUR_FLASH.getLeeches) ? window.SD_BUHUR_FLASH.getLeeches().length : 0;
    let combinedForecastHtml = "";
    if (window.SD_FLASH && window.SD_FLASH.getForecast && window.SD_FLASH.renderForecastHTML) {
      const fM = window.SD_FLASH.getForecast(7);
      const fB = (window.SD_BUHUR_FLASH && window.SD_BUHUR_FLASH.getForecast) ? window.SD_BUHUR_FLASH.getForecast(7) : null;
      const mergedDays = fM.days.map((d, i) => {
        const bCount = fB && fB.days[i] ? fB.days[i].count : 0;
        const bOver = fB && fB.days[i] ? fB.days[i].overdue : 0;
        return { date: d.date, label: d.label, count: d.count + bCount, overdue: d.overdue + bOver };
      });
      const maxC = Math.max(1, ...mergedDays.map(x => x.count));
      const totalC = mergedDays.reduce((s, x) => s + x.count, 0);
      if (totalC > 0) {
        combinedForecastHtml = window.SD_FLASH.renderForecastHTML({ days: mergedDays, maxCount: maxC, total: totalC }, "📅 توقّع مراجعاتك المجمّعة (المتنين + البحور) خلال ٧ أيام");
      }
    }

    const authUser = (window.SD_AUTH && window.SD_AUTH.getCurrentUser) ? window.SD_AUTH.getCurrentUser() : { mode: "guest" };
    const totalLearnedAll = (matnSum ? matnSum.totalDone : 0) + (bhSum ? bhSum.totalDone : 0);
    let showBackupRemind = false;
    if (authUser.mode === "guest" && totalLearnedAll >= 10) {
      try {
        const last = parseInt(localStorage.getItem("sd_backup_remind_ts") || "0", 10) || 0;
        if (Date.now() - last > 7 * 24 * 60 * 60 * 1000) showBackupRemind = true;
      } catch {}
    }

    let showOnboard = false;
    try { showOnboard = localStorage.getItem("sd_onboard_done_v1") !== "1"; } catch {}

    const main = document.getElementById("mainContent");
    main.innerHTML = `
      ${showOnboard ? `
        <section class="onboard-card no-print" id="sdOnboardCard">
          <div class="onboard-head">
            <div>
              <h2>👋 أهلًا بك! اختر مستواك الآن لنوجّهك لأفضل بداية (١٠ ثوانٍ)</h2>
              <p>يختفي هذا المربّع بعد اختيارك، وتستطيع التنقّل بين كل الأقسام في أي وقت.</p>
            </div>
            <button type="button" class="icon-btn" id="sdOnboardSkipBtn" aria-label="تخطّي">✕</button>
          </div>
          <div class="onboard-grid">
            <button type="button" class="onboard-opt" data-onb="beginner">
              <span class="onb-ico">🌱</span>
              <strong>مبتدئ — أبدأ من الصفر</strong>
              <small>افتح المدخل والرموز + ٢٥ بطاقة يوميًّا</small>
            </button>
            <button type="button" class="onboard-opt" data-onb="memorizing">
              <span class="onb-ico">📖</span>
              <strong>أحفظ حاليًا</strong>
              <small>حدّد آخر بيت وصلت إليه وابدأ ورد اليوم</small>
            </button>
            <button type="button" class="onboard-opt" data-onb="reviewing">
              <span class="onb-ico">🏆</span>
              <strong>أراجع للختم / الامتحان</strong>
              <small>افتح مختصر ليلة الامتحان والاختبار التشخيصي</small>
            </button>
          </div>
        </section>
      ` : ""}
      ${showBackupRemind ? `
        <div class="backup-remind-bar" id="sdBackupRemindBar">
          <span>💡 أنت تذاكر أوفلاين كزائر ولديك <strong>${toArNum(totalLearnedAll)}</strong> بطاقة محفوظة — صدّر نسخة احتياطية أو سجّل حسابًا مجانيًّا لتأمين تقدّمك!</span>
          <div style="display:flex;gap:0.4rem;flex-wrap:wrap">
            <button type="button" class="btn btn-green mem-xs-btn" id="sdBrExportBtn">⬇️ تصدير JSON</button>
            <button type="button" class="btn btn-primary mem-xs-btn" id="sdBrLoginBtn">☁️ تسجيل</button>
            <button type="button" class="btn btn-outline mem-xs-btn" id="sdBrLaterBtn">لاحقًا</button>
          </div>
        </div>
      ` : ""}
      <section class="hero">
        <div class="hero-kicker">جامعة الأزهر • كلية القرآن الكريم للقراءات وعلومها</div>
        <div class="hero-tag">القراءات المتواترة نظريًّا • الشرح الشامل المبسّط والتدريبات</div>
        <h1>الشاطبيّة والدُّرّة</h1>
        <div class="hero-sub">من مقدّمتَي المتنَين كاملتين إلى نهاية الأصول والفرش — جزء بجزء</div>
        <div class="hero-verse">«وَسَمَّيْتُهَا حِرْزَ الْأَمَانِي تَيَمُّنًا • وَوَجْهَ التَّهَانِي فَاهْنِهِ مُتَقَبِّلَا»</div>
        <div class="hero-verse-ref">الشاطبية، البيت ٧٠</div>
        <div class="hero-sources">
          في ضوء <strong>«تقريب المعاني في شرح الشاطبية»</strong> و<strong>«إيضاح المعاني في شرح الدرة»</strong>،
          و<strong>«تقريب الشاطبية»</strong> و<strong>«تقريب الدرة»</strong> للدكتور إيهاب أحمد فكري،
          و<strong>«البحور الزاخرة والبدور الزاهرة»</strong> للشيخ عبد الفتاح القاضي.
        </div>
        <div class="hero-actions">
          ${showView("memorize") ? `<button class="btn btn-green" data-view-jump="memorize">📿 حفظ ومراجعة المتن</button>` : ""}
          ${showView("flashcards") ? `<button class="btn btn-outline" data-view-jump="flashcards">⚡ فلاش كاردز المتنين (${toArNum(dueCards)})</button>` : ""}
          ${showView("buhur-flash") ? `<button class="btn btn-outline" data-view-jump="buhur-flash">🌊 فلاش كاردز البحور (${toArNum(bhDue)})</button>` : ""}
          ${showView("buhur") ? `<button class="btn btn-outline" data-view-jump="buhur">📖 البحور الزاخرة (ربع بربع)</button>` : ""}
          ${showView("planner") ? `<button class="btn btn-outline" data-view-jump="planner" style="background:#fff8ed;border-color:#e6d7be;color:#7c5624">🎯 خطتي اليومية وبومودورو</button>` : ""}
          ${showView("halaqah") ? `<button class="btn btn-outline" data-view-jump="halaqah" style="background:#f0f6fb;border-color:#c6d9ea;color:#13293d">🏫 الحلقات والعَرض</button>` : ""}
          ${showView("analytics") ? `<button class="btn btn-outline" data-view-jump="analytics" style="background:#faf5ff;border-color:#ddd0ee;color:#52317a">🎓 الاختبار والشهادة</button>` : ""}
          ${showView("explorer") ? `<button class="btn btn-outline" data-view-jump="explorer" style="background:#f2faf7;border-color:#b8decb;color:#1b5e46">🔍 باحث القراء والملخّص</button>` : ""}
          ${showView("usul-readers") ? `<button class="btn btn-outline" data-view-jump="usul-readers" style="background:#fff8ed;border-color:#e6cfa4;color:#7c5624">👤 أصول كل قارئ</button>` : ""}
          ${showView("faraid") ? `<button class="btn btn-outline" data-view-jump="faraid" style="background:#fef6f1;border-color:#ecc8b6;color:#9a3412">📜 الفرائد الحسان (عدّ الآي)</button>` : ""}
          ${showView("tahrirat") ? `<button class="btn btn-outline" data-view-jump="tahrirat" style="background:#f4f7fb;border-color:#bfd0e3;color:#1e3a5f">⚖️ إتحاف البرية</button>` : ""}
          ${prefHidden === 0 ? `<button class="btn btn-primary" data-open="ch01">ابدأ من المدخل ←</button>` : ""}
        </div>
        <div class="prefs-home-bar">
          <span>${prefHidden > 0 ? `عرض مخصّص ومبسّط (مخفي ${toArNum(prefHidden)} قسمًا)` : "أغلب الاستخدام من التليفون؟ بسّط شاشتك واختر اللي محتاجه فقط:"}</span>
          <div style="display:flex;gap:0.4rem;flex-wrap:wrap">
            ${prefCur.preset !== "simple" ? `<button type="button" class="btn btn-green mem-xs-btn" id="homeQuickSimpleBtn">📱 بسيط للموبايل</button>` : ""}
            <button type="button" class="btn btn-outline mem-xs-btn" id="homeOpenPrefsBtn">⚙️ خصّص شاشتي</button>
          </div>
        </div>
      </section>

      ${showHome("stats") ? `
      <div class="legend-strip">
        <span class="legend-pill"><i class="dot dot-green"></i> التعريفات باللون الأخضر</span>
        <span class="legend-pill"><i class="dot dot-copper"></i> الفروق والقيود والتنبيهات بالنحاسي</span>
        <span class="legend-pill"><i class="dot dot-shat"></i> شواهد الشاطبية بالأزرق الهادئ</span>
        <span class="legend-pill"><i class="dot dot-durrah"></i> شواهد الدرة بالبيج الدافئ</span>
      </div>

      <div class="stats-grid">
        <div class="stat-card"><div class="stat-num">${toArNum(totalCards)}</div><div class="stat-label">بطاقة فلاش كاردز يومية (SM-2)</div></div>
        <div class="stat-card"><div class="stat-num">${toArNum(totalMcq)}</div><div class="stat-label">سؤال اختيار من متعدد (تصحيح فوري)</div></div>
        <div class="stat-card"><div class="stat-num">${toArNum(totalBasic)}</div><div class="stat-label">سؤال تدريبي أساسي بإجابة نموذجية</div></div>
        <div class="stat-card"><div class="stat-num">${toArNum(totalEssay)}</div><div class="stat-label">تطبيق قرآني وسؤال مقالي وتحرير</div></div>
      </div>
      ` : ""}

      ${showHome("guided") && guidedSteps.length ? `
      <section class="guided-flow-card">
        <div class="guided-flow-head">
          <div>
            <h2 class="guided-flow-title">🧭 رحلة اليوم الموحّدة (Guided Today's Flow)</h2>
            <p class="guided-flow-sub">${nextStep ? `الخطوة التالية المقترحة: <strong>${nextStep.icon} ${nextStep.title}</strong>` : "ما شاء الله! أتممتَ جميع خطوات ورد اليوم 🎉"}</p>
          </div>
          <span class="tracker-today-pill">${toArNum(guidedDoneCount)} / ${toArNum(guidedSteps.length)} (${toArNum(guidedPct)}%)</span>
        </div>
        <div class="tracker-bar" style="margin:0.55rem 0 0.9rem">
          <div class="tracker-bar-fill" style="width:${guidedPct}%;background:linear-gradient(90deg,var(--green),#2a8a6c)"></div>
        </div>
        <div class="guided-steps">
          ${guidedSteps.map((st, idx) => `
            <button type="button" class="guided-step ${st.done ? "is-done" : ""} ${nextStep && nextStep.key === st.key ? "is-next" : ""}" data-view-jump="${st.view}">
              <span class="guided-step-num">${st.done ? "✓" : toArNum(idx + 1)}</span>
              <span class="guided-step-body">
                <strong>${st.icon} ${st.title}</strong>
                <small>${st.meta}</small>
              </span>
            </button>
          `).join("")}
        </div>
        ${(matnLeeches > 0 || bhLeeches > 0) ? `
          <div class="leech-alert-row">
            <span class="leech-alert-label">⚠️ بطاقات صعبة متكررة الخطأ (أُضيفت تلقائيًّا لمهامك):</span>
            ${matnLeeches > 0 && showView("flashcards") ? `<button type="button" class="leech-pill" data-view-jump="flashcards">المتنين: ${toArNum(matnLeeches)} بطاقة</button>` : ""}
            ${bhLeeches > 0 && showView("buhur-flash") ? `<button type="button" class="leech-pill" data-view-jump="buhur-flash">البحور: ${toArNum(bhLeeches)} كلمة</button>` : ""}
          </div>
        ` : ""}
        ${showHome("forecast") ? combinedForecastHtml : ""}
      </section>
      ` : ""}

      ${showHome("trackers") && ((matnSum && showView("flashcards")) || (bhSum && showView("buhur-flash"))) ? `
        <div class="tracker-home-grid">
          ${matnSum && showView("flashcards") ? `
            <div class="tracker-card" style="margin-bottom:0">
              <div class="tracker-head">
                <h3 class="tracker-title">⚡ متتبّع المتنين (٢٥/يوم)</h3>
                <span class="tracker-today-pill">اليوم: ${toArNum(matnSum.today.newDone)}/${toArNum(matnSum.today.newLimit)} جديدة + ${toArNum(matnSum.today.oldDone)}/${toArNum(matnSum.today.oldLimit)} مراجعة</span>
              </div>
              <div class="tracker-bar-wrap">
                <div class="tracker-bar-meta">
                  <span>${matnSum.current ? escapeHtml(matnSum.current.title) : "أتممتَ الكل! 🎉"}</span>
                  <span>${matnSum.current ? `${toArNum(matnSum.current.pct)}%` : "١٠٠%"}</span>
                </div>
                <div class="tracker-bar"><div class="tracker-bar-fill" style="width:${matnSum.current ? matnSum.current.pct : 100}%"></div></div>
                <div class="tracker-next-line">أنهيت <strong>${toArNum(matnSum.completedCount)} / ${toArNum(matnSum.totalChapters)}</strong> بابًا${matnSum.next ? ` • التالي: <strong>${escapeHtml(matnSum.next.title)}</strong>` : ""}</div>
              </div>
              <div class="tracker-actions">
                <button class="btn btn-primary" style="padding:0.38rem 0.85rem;font-size:0.83rem" data-view-jump="flashcards">▶ تابع جلسة المتنين (${toArNum(dueCards)})</button>
              </div>
            </div>
          ` : ""}
          ${bhSum && showView("buhur-flash") ? `
            <div class="tracker-card is-buhur" style="margin-bottom:0">
              <div class="tracker-head">
                <h3 class="tracker-title">🌊 متتبّع البحور (٢٥/يوم)</h3>
                <span class="tracker-today-pill">اليوم: ${toArNum(bhSum.today.newDone)}/${toArNum(bhSum.today.newLimit)} جديدة + ${toArNum(bhSum.today.oldDone)}/${toArNum(bhSum.today.oldLimit)} مراجعة</span>
              </div>
              <div class="tracker-bar-wrap">
                <div class="tracker-bar-meta">
                  <span>${bhSum.current ? `${escapeHtml(bhSum.current.shortLabel)} — ${escapeHtml(bhSum.current.surahRange)}` : "أتممتَ الكل! 🎉"}</span>
                  <span>${bhSum.current ? `${toArNum(bhSum.current.pct)}%` : "١٠٠%"}</span>
                </div>
                <div class="tracker-bar"><div class="tracker-bar-fill" style="width:${bhSum.current ? bhSum.current.pct : 100}%"></div></div>
                <div class="tracker-next-line">أنهيت <strong>${toArNum(bhSum.completedCount)} / ${toArNum(bhSum.totalQuarters)}</strong> ربعًا${bhSum.next ? ` • التالي: <strong>${escapeHtml(bhSum.next.shortLabel)}</strong>` : ""}</div>
              </div>
              <div class="tracker-actions">
                <button class="btn btn-green" style="padding:0.38rem 0.85rem;font-size:0.83rem" data-view-jump="buhur-flash">▶ تابع جلسة البحور (${toArNum(bhDue)})</button>
              </div>
            </div>
          ` : ""}
        </div>
      ` : ""}

      ${showHome("toc") ? `
      <section class="section-card">
        <h2>فهرس أبواب الأصول الكاملة — ٢١ بابًا مكتملًا</h2>
        <p>كل باب يحتوي على <strong>٣ تبويبات</strong>: <span class="t-def">الشرح والخرائط والجداول</span>، ثم <strong>التدريبات الأساسية</strong>، ثم <strong>البنك المكثّف والفلاش كاردز</strong> (بطاقات يومية SM-2 + اختيار من متعدد بتصحيح فوري + تطبيقات وتحريرات).</p>
        <div class="toc-grid">
          ${ready.map(c => `
            <button class="toc-card" data-open="${c.id}">
              <div class="toc-card-num">الباب ${c.num} ${STATE.completed.includes(c.id) ? "• ✓ تمت المذاكرة" : ""}</div>
              <div class="toc-card-title">${c.title}</div>
              <div class="toc-card-meta">${c.shatRange ? `الشاطبية: ${c.shatRange}` : ""}${c.shatRange && c.durrahRange ? " | " : ""}${c.durrahRange ? `الدرة: ${c.durrahRange}` : ""}</div>
            </button>
          `).join("")}
        </div>
      </section>
      ` : ""}

      ${showHome("completeBanner") ? `
      <section class="section-card">
        <h2>الحمد لله: اكتمال الموسوعة الشاملة — ١٠٠% (الأصول + الفرش + البحور + التكبير والمخارج!)</h2>
        <p>أتممنا بحمد الله وتوفيقه جميع <strong>أبواب الأصول (٢١ بابًا)</strong>، و<strong>جميع سور القرآن الكريم (١١٤/١١٤ سورة: الفاتحة ← الناس — ٣٠/٣٠ جزءًا كاملًا!)</strong> في <strong>فرش الحروف (الأبواب ٢٢–١٥٤)</strong>، و<strong>باب التكبير ومخارج الحروف وصفاتها (الباب ١٥٥)</strong>، و<strong>«البحور الزاخرة» (٢٧٩ ربعًا ومقطعًا كاملة مع المدغم والممال!)</strong> بضابط كارت مستقل لكل كلمة خلافية ودليل الأصل + دليل المخالفة.</p>
        <div class="toc-grid">
          ${(window.SD_CHAPTERS || []).filter(c => c.status !== "ready").map(c => `
            <div class="toc-card planned">
              <div class="toc-card-num">${c.num} • قريبًا</div>
              <div class="toc-card-title">${c.title}</div>
              <div class="toc-card-meta">${c.shatRange ? `الشاطبية: ${c.shatRange}` : ""}${c.durrahRange ? ` | الدرة: ${c.durrahRange}` : ""}</div>
            </div>
          `).join("")}
        </div>
      </section>
      ` : ""}
    `;

    main.querySelectorAll("[data-open]").forEach(el => {
      el.addEventListener("click", () => openChapter(el.dataset.open, "study"));
    });
    main.querySelectorAll("[data-view-jump]").forEach(el => {
      el.addEventListener("click", () => openView(el.dataset.viewJump));
    });
    const hpBtn = main.querySelector("#homeOpenPrefsBtn");
    if (hpBtn) hpBtn.addEventListener("click", () => { if (window.SD_PREFS) window.SD_PREFS.openModal(); });
    const hsBtn = main.querySelector("#homeQuickSimpleBtn");
    if (hsBtn) hsBtn.addEventListener("click", () => { if (window.SD_PREFS) window.SD_PREFS.applyPreset("simple"); });
    const brExp = main.querySelector("#sdBrExportBtn");
    if (brExp) brExp.addEventListener("click", () => {
      if (window.SD_AUTH && window.SD_AUTH.exportCurrentUser) window.SD_AUTH.exportCurrentUser();
      try { localStorage.setItem("sd_backup_remind_ts", String(Date.now())); } catch {}
      const bar = main.querySelector("#sdBackupRemindBar"); if (bar) bar.remove();
    });
    const brLog = main.querySelector("#sdBrLoginBtn");
    if (brLog) brLog.addEventListener("click", () => { if (window.SD_AUTH) window.SD_AUTH.openModal("register"); });
    const brLat = main.querySelector("#sdBrLaterBtn");
    if (brLat) brLat.addEventListener("click", () => {
      try { localStorage.setItem("sd_backup_remind_ts", String(Date.now())); } catch {}
      const bar = main.querySelector("#sdBackupRemindBar"); if (bar) bar.remove();
    });
    const onbSkip = main.querySelector("#sdOnboardSkipBtn");
    if (onbSkip) onbSkip.addEventListener("click", () => {
      try { localStorage.setItem("sd_onboard_done_v1", "1"); } catch {}
      const card = main.querySelector("#sdOnboardCard"); if (card) card.remove();
    });
    main.querySelectorAll("[data-onb]").forEach(btn => btn.addEventListener("click", () => {
      try { localStorage.setItem("sd_onboard_done_v1", "1"); } catch {}
      const mode = btn.dataset.onb;
      if (mode === "beginner") openChapter("ch01", "study");
      else if (mode === "memorizing") openView("memorize");
      else if (mode === "reviewing") openView("analytics");
    }));
  }

  // ---------- صفحة أين أجد المسألة؟ ----------
  function renderIssueMap() {
    const main = document.getElementById("mainContent");
    const rows = window.SD_ISSUE_MAP || [];
    main.innerHTML = `
      <div class="chapter-header">
        <div class="chapter-kicker">دليل الاستخدام السريع</div>
        <h1>أين أجد المسألة؟</h1>
        <p style="margin:0;color:var(--muted)">اضغط على أي مسألة للانتقال المباشر إلى موضع شرحها.</p>
      </div>
      <section class="section-card">
        <div class="table-wrap">
          <table>
            <thead>
              <tr><th>الباب</th><th>القاعدة أو الشاهد</th><th>تطبيق</th><th>مقارنة أو استثناء</th></tr>
            </thead>
            <tbody>
              ${rows.map(r => `
                <tr>
                  <td class="td-key">${r.bab}</td>
                  <td><button class="table-link" data-open="${r.ch}">${r.rule}</button></td>
                  <td><button class="table-link" data-open="${r.ch}">${r.app}</button></td>
                  <td><button class="table-link" data-open="${r.ch}">${r.diff}</button></td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      </section>
    `;
    main.querySelectorAll("[data-open]").forEach(el => {
      el.addEventListener("click", () => openChapter(el.dataset.open, "study"));
    });
  }

  // ---------- مرجع الرموز السريع ----------
  function renderSymbolsRef() {
    const main = document.getElementById("mainContent");
    main.innerHTML = `
      <div class="chapter-header">
        <div class="chapter-kicker">مرجع سريع للمذاكرة</div>
        <h1>خريطة رموز الشاطبية والدرة</h1>
        <p style="margin:0;color:var(--muted)">جمعتُ لك رموز القراء العشرة الفردية والجماعية في صفحة واحدة لتراجعها قبل أي باب.</p>
      </div>

      <section class="section-card">
        <h2>أولًا: الرموز الفردية في الشاطبية (أبج دهز حطي كلم نصع فضق رست)</h2>
        <div class="table-wrap">
          <table>
            <thead><tr><th>المجموعة</th><th>الإمام</th><th>الراوي الأول</th><th>الراوي الثاني</th><th>البلد</th></tr></thead>
            <tbody>
              <tr><td class="td-key">أبج</td><td><span class="sym">أ</span> نافع</td><td><span class="sym">ب</span> قالون</td><td><span class="sym">ج</span> ورش</td><td>المدينة</td></tr>
              <tr><td class="td-key">دهز</td><td><span class="sym">د</span> ابن كثير</td><td><span class="sym">هـ</span> البزّي</td><td><span class="sym">ز</span> قنبل</td><td>مكة</td></tr>
              <tr><td class="td-key">حطي</td><td><span class="sym">ح</span> أبو عمرو</td><td><span class="sym">ط</span> الدوري عنه</td><td><span class="sym">ي</span> السوسي</td><td>البصرة</td></tr>
              <tr><td class="td-key">كلم</td><td><span class="sym">ك</span> ابن عامر</td><td><span class="sym">ل</span> هشام</td><td><span class="sym">م</span> ابن ذكوان</td><td>الشام</td></tr>
              <tr><td class="td-key">نصع</td><td><span class="sym">ن</span> عاصم</td><td><span class="sym">ص</span> شعبة</td><td><span class="sym">ع</span> حفص</td><td>الكوفة</td></tr>
              <tr><td class="td-key">فضق</td><td><span class="sym">ف</span> حمزة</td><td><span class="sym">ض</span> خلف عنه</td><td><span class="sym">ق</span> خلّاد</td><td>الكوفة</td></tr>
              <tr><td class="td-key">رست</td><td><span class="sym">ر</span> الكسائي</td><td><span class="sym">س</span> أبو الحارث</td><td><span class="sym">ت</span> الدوري عنه</td><td>الكوفة</td></tr>
            </tbody>
          </table>
        </div>
        <div class="warn-box">تنبيه مهم: لا تخلط بين <span class="sym">ط</span> و<span class="sym">ت</span> و<span class="sym">ع</span>! فالطاء والتاء لحفص الدُّوري عن أبي عمرو والكسائي، أما العين فلحفص بن سليمان عن عاصم.</div>
      </section>

      <section class="section-card">
        <h2>ثانيًا: رموز الاجتماع الحرفية والكلمية في الشاطبية</h2>
        <div class="table-wrap">
          <table>
            <thead><tr><th>الحرف (ثخذ ظغش)</th><th>مدلوله</th><th>الكلمة</th><th>مدلولها</th></tr></thead>
            <tbody>
              <tr><td><span class="sym">ث</span></td><td>الكوفيون الثلاثة (عاصم، حمزة، الكسائي)</td><td><strong>صُحْبَة</strong></td><td>حمزة، الكسائي، شعبة</td></tr>
              <tr><td><span class="sym">خ</span></td><td>السبعة إلا نافعًا</td><td><strong>صِحَاب</strong></td><td>حمزة، الكسائي، حفص</td></tr>
              <tr><td><span class="sym">ذ</span></td><td>الكوفيون وابن عامر</td><td><strong>عَمَّ</strong></td><td>نافع وابن عامر</td></tr>
              <tr><td><span class="sym">ظ</span></td><td>الكوفيون وابن كثير</td><td><strong>سَمَا</strong></td><td>نافع، ابن كثير، أبو عمرو</td></tr>
              <tr><td><span class="sym">غ</span></td><td>الكوفيون وأبو عمرو</td><td><strong>حَقّ</strong></td><td>ابن كثير وأبو عمرو</td></tr>
              <tr><td><span class="sym">ش</span></td><td>حمزة والكسائي</td><td><strong>نَفَر</strong></td><td>ابن كثير، أبو عمرو، ابن عامر</td></tr>
              <tr><td>—</td><td>—</td><td><strong>حَرَمِيّ</strong></td><td>نافع وابن كثير</td></tr>
              <tr><td>—</td><td>—</td><td><strong>حِصْن</strong></td><td>نافع والكوفيون</td></tr>
            </tbody>
          </table>
        </div>
      </section>

      <section class="section-card">
        <h2>ثالثًا: رموز القراء الثلاثة في الدرة وأصولهم في الشاطبية</h2>
        <div class="table-wrap">
          <table>
            <thead><tr><th>المجموعة</th><th>الإمام</th><th>الراوي الأول</th><th>الراوي الثاني</th><th>أصله في الشاطبية</th></tr></thead>
            <tbody>
              <tr><td class="td-key">أبج</td><td><span class="sym sym-d">أ</span> أبو جعفر</td><td><span class="sym sym-d">ب</span> ابن وردان</td><td><span class="sym sym-d">ج</span> ابن جمّاز</td><td>نافع (قالون وورش)</td></tr>
              <tr><td class="td-key">حطي</td><td><span class="sym sym-d">ح</span> يعقوب</td><td><span class="sym sym-d">ط</span> رويس</td><td><span class="sym sym-d">ي</span> روح</td><td>أبو عمرو (الدوري والسوسي)</td></tr>
              <tr><td class="td-key">فضق</td><td><span class="sym sym-d">ف</span> خلف العاشر</td><td><span class="sym sym-d">ض</span> إسحاق</td><td><span class="sym sym-d">ق</span> إدريس</td><td>حمزة (خلف وخلّاد)</td></tr>
            </tbody>
          </table>
        </div>
        <div class="warn-box">قبل فك أي رمز، اسأل نفسك: <strong>هل البيت من الشاطبية أم من الدرة؟</strong> لأن الحاء في الشاطبية لأبي عمرو وفي الدرة ليعقوب، والطاء في الشاطبية للدوري وفي الدرة لرويس، والفاء في الشاطبية لحمزة وفي الدرة لخلف العاشر.</div>
      </section>
    `;
  }

  // ---------- صفحة المصادر والمنهج ----------
  function renderSources() {
    const main = document.getElementById("mainContent");
    main.innerHTML = `
      <div class="chapter-header">
        <div class="chapter-kicker">التوثيق والمنهج العلمي</div>
        <h1>المصادر المعتمدة ومنهج الإعداد</h1>
      </div>
      <section class="section-card">
        <h2>المصادر الأساسية</h2>
        <ul>
          <li><strong>متن حرز الأماني ووجه التهاني (الشاطبية):</strong> الإمام أبو القاسم القاسم بن فيرّه الشاطبي (ت ٥٩٠ هـ) — ١١٧٣ بيتًا. أُثبتت الأبيات كاملة دون اختصار في المقدمة والأبواب.</li>
          <li><strong>متن الدرة المضية في القراءات الثلاث المتممة للعشر:</strong> الإمام محمد بن محمد ابن الجزري (ت ٨٣٣ هـ) — ٢٤٠/٢٤١ بيتًا بحسب الطبعة، مع مراعاة أصل كل إمام وقيد السكوت والمخالفة.</li>
          <li><strong>تقريب الشاطبية:</strong> د. إيهاب أحمد فكري — استُلهم منه أسلوب التبسيط، والتركيز على لبّ علم القراءات دون إطالة في الاستطرادات النحوية واللغوية، وترتيب القواعد في جداول مباشرة.</li>
          <li><strong>تقريب الدرة (خرائط الأصول):</strong> د. إيهاب أحمد فكري — استُلهم منه بناء خرائط الأصول المقارنة لبيان موافقة كل إمام من الثلاثة لأصله ومواضع مخالفته.</li>
          <li><strong>الوافي في شرح الشاطبية:</strong> الشيخ عبد الفتاح عبد الغني القاضي — في شرح الأبيات، وفك الرموز، ومواطن الجهر والإسرار والاستئناف بالاستعاذة، والقيود والأضداد.</li>
          <li><strong>الإيضاح لمتن الدرة:</strong> الشيخ عبد الفتاح عبد الغني القاضي — في بيان اصطلاح ابن الجزري، وصور المخالفة الثلاث، ومواضع انفراد يعقوب ورويس وأبي جعفر وخلف العاشر.</li>
          <li><strong>غاية المريد في علم التجويد:</strong> الشيخ عطية قابل نصر — في أوجه الابتداء بالاستعاذة والبسملة والوقف بالروم والإشمام.</li>
        </ul>
        <div class="warn-box">ملاحظة علمية وتنبيه على التلقي: هذا الشرح النظري يُعين على الفهم والاستذكار والمراجعة، لكن كيفيات الأداء الصوتي — كالتسهيل بين بين، وإشمام الصاد صوت الزاي، والروم، والإشمام في الإدغام والوقف — لا تُضبط إلا بالمشافهة والعرض على شيخ متقن. كما يُرجع إلى التحريرات والضبط الصفي عند جمع القراءات من الشاطبية والدرة.</div>
      </section>
      <section class="section-card">
        <h2>طريقة الاستخدام والطباعة كـ PDF</h2>
        <ol>
          <li>من داخل أي باب يمكنك التبديل بين <strong>٣ تبويبات</strong>: الشرح والخرائط فقط، أو التدريبات الأساسية، أو البنك المكثّف (اختيار من متعدد بتصحيح فوري + تطبيقات وتحريرات).</li>
          <li>اضغط زر <strong>«طباعة / PDF»</strong> في الشريط العلوي، واختر ما تريد طباعته (شرح فقط / شرح + أسئلة / كامل الجزء الأول)، ثم في نافذة الطباعة اختر <strong>Save as PDF / حفظ بتنسيق PDF</strong> وتأكد من تفعيل خيار <strong>Background graphics / رسومات الخلفية</strong> لتظهر الألوان الخضراء والنحاسية والجداول كما هي.</li>
          <li>تقدّمك في المذاكرة يُحفظ تلقائيًا في متصفحك على نفس الجهاز.</li>
        </ol>
      </section>
    `;
  }

  // ---------- عرض باب كامل ----------
  function renderChapterSections(ch) {
    return (ch.sections || []).map(sec => `
      <section class="section-card">
        <h2>${sec.title}</h2>
        ${sec.html}
      </section>
    `).join("");
  }

  function renderBasicQA(ch) {
    const list = ch.basicQA || [];
    if (!list.length) return `<section class="section-card"><p>لا توجد تدريبات مسجلة لهذا الباب بعد.</p></section>`;
    return `
      <div class="qa-section">
        <div class="qa-toolbar">
          <strong>التدريبات الأساسية للباب (${toArNum(list.length)} أسئلة بإجابات نموذجية)</strong>
          <div style="display:flex;gap:0.4rem">
            <button class="btn btn-outline js-expand-all">إظهار جميع الإجابات</button>
            <button class="btn btn-outline js-collapse-all">إخفاء الإجابات</button>
          </div>
        </div>
        ${list.map((q, i) => `
          <div class="qa-card">
            <div class="qa-head">
              <span class="qa-num">س ${toArNum(i + 1)}</span>
              <span class="qa-q">${q.q}</span>
            </div>
            <button class="qa-toggle no-print" type="button">عرض الإجابة النموذجية</button>
            <div class="qa-ans hidden">
              <div><strong>الجواب:</strong> ${q.a}</div>
              ${q.ref ? `<div class="qa-ref">المرجع: ${q.ref}</div>` : ""}
            </div>
          </div>
        `).join("")}
      </div>
    `;
  }

  function renderBank(ch) {
    const bank = ch.bank || {};
    const mcqs = bank.mcq || [];
    const applied = bank.applied || [];
    const chCards = window.SD_FLASH ? window.SD_FLASH.getAllCards(ch.id, "all").length : 0;

    let html = `
      <div class="bank-section">
        <div class="sub-tabs no-print">
          <button class="sub-tab ${STATE.bankSub === "cards" ? "active" : ""}" data-sub="cards">🃏 فلاش كاردز الباب (${toArNum(chCards)})</button>
          <button class="sub-tab ${STATE.bankSub === "mcq" ? "active" : ""}" data-sub="mcq">✅ اختيار من متعدد (${toArNum(mcqs.length)})</button>
          <button class="sub-tab ${STATE.bankSub === "applied" ? "active" : ""}" data-sub="applied">📝 مقالي وتطبيقات وتحريرات (${toArNum(applied.length)})</button>
        </div>
        <div id="bankSubContent">
    `;

    if (STATE.bankSub === "cards") {
      html += `<div id="chapterFlashMount"></div>`;
    } else if (STATE.bankSub === "mcq") {
      if (!mcqs.length) {
        html += `<section class="section-card"><p>لا توجد أسئلة اختيار من متعدد لهذا الباب بعد.</p></section>`;
      } else {
        const answered = mcqs.filter((_, i) => STATE.mcqAnswers[`${ch.id}:${i}`] !== undefined).length;
        const correct = mcqs.filter((m, i) => STATE.mcqAnswers[`${ch.id}:${i}`] === m.ans).length;
        html += `
          <div class="score-banner">
            <span>اختيار من متعدد — تصحيح فوري</span>
            <div style="display:flex;align-items:center;gap:0.65rem;flex-wrap:wrap">
              <span class="js-mcq-score">النتيجة: ${toArNum(correct)} من ${toArNum(answered)} مُجاب (الإجمالي ${toArNum(mcqs.length)})</span>
              <button class="btn btn-outline js-reset-mcq" style="padding:0.2rem 0.6rem;font-size:0.78rem">↺ إعادة الحل</button>
            </div>
          </div>
          ${mcqs.map((m, i) => {
            const picked = STATE.mcqAnswers[`${ch.id}:${i}`];
            const isAnswered = picked !== undefined;
            return `
              <div class="mcq-card" data-mcq-idx="${i}">
                <div class="qa-head">
                  <span class="qa-num">س ${toArNum(i + 1)}</span>
                  <span class="qa-q">${m.q}</span>
                </div>
                <div class="mcq-options">
                  ${m.opts.map((opt, oi) => {
                    let cls = "mcq-opt";
                    if (isAnswered) {
                      if (oi === m.ans) cls += " correct";
                      else if (oi === picked) cls += " wrong";
                    }
                    return `<button class="${cls}" data-opt="${oi}" ${isAnswered ? "disabled" : ""}>${opt}</button>`;
                  }).join("")}
                </div>
                <div class="mcq-explain ${isAnswered ? "" : "hidden"}">
                  <strong>التوضيح:</strong> ${m.exp || ""}
                </div>
              </div>
            `;
          }).join("")}
        `;
      }
    } else {
      if (!applied.length) {
        html += `<section class="section-card"><p>لا توجد أسئلة تطبيقية لهذا الباب بعد.</p></section>`;
      } else {
        html += `
          <div class="qa-toolbar">
            <strong>أسئلة مقالية وتطبيقات قرآنية وتحريرات (${toArNum(applied.length)})</strong>
            <div style="display:flex;gap:0.4rem">
              <button class="btn btn-outline js-expand-all">إظهار الحلول</button>
              <button class="btn btn-outline js-collapse-all">إخفاء الحلول</button>
            </div>
          </div>
          ${applied.map((q, i) => `
            <div class="qa-card">
              <div class="qa-head">
                <span class="qa-num">${q.type || "تطبيق"} ${toArNum(i + 1)}</span>
                <span class="qa-q">${q.q}</span>
              </div>
              <button class="qa-toggle no-print" type="button">عرض الحل والتحرير</button>
              <div class="qa-ans hidden">
                <div>${q.a}</div>
                ${q.ref ? `<div class="qa-ref">المرجع: ${q.ref}</div>` : ""}
              </div>
            </div>
          `).join("")}
        `;
      }
    }
    html += `</div></div>`;
    return html;
  }

  function renderChapter() {
    const ch = getChapterById(STATE.chapterId);
    const main = document.getElementById("mainContent");
    if (!ch) { renderHome(); return; }

    if (ch.status !== "ready") {
      main.innerHTML = `
        <div class="soon-box">
          <div class="chapter-kicker">${ch.num} • الجزء القادم</div>
          <h2>${ch.title}</h2>
          <p>${ch.shatRange ? `الشاطبية: ${ch.shatRange}` : ""} ${ch.durrahRange ? ` | الدرة: ${ch.durrahRange}` : ""}</p>
          <p>هذا الباب مهيّأ في خطة المذكرة الشاملة — أخبرني متى تريد توليد الجزء الثاني (من الهمزتين من كلمتين حتى نهاية الأصول) لأضيفه مباشرة بنفس التنسيق والتدريبات.</p>
          <button class="btn btn-primary" data-go-home>العودة للفهرس</button>
        </div>
      `;
      main.querySelector("[data-go-home]").addEventListener("click", () => openView("home"));
      return;
    }

    const ready = getReadyChapters();
    const idx = ready.findIndex(c => c.id === ch.id);
    const prev = idx > 0 ? ready[idx - 1] : null;
    const next = idx < ready.length - 1 ? ready[idx + 1] : null;
    const isDone = STATE.completed.includes(ch.id);
    const basicCount = (ch.basicQA || []).length;
    const bankCount = ((ch.bank && ch.bank.mcq ? ch.bank.mcq.length : 0) + (ch.bank && ch.bank.applied ? ch.bank.applied.length : 0) + (ch.flashcards ? ch.flashcards.length : 0));

    let bodyHtml = "";
    if (STATE.tab === "study") {
      bodyHtml = renderChapterSections(ch);
    } else if (STATE.tab === "basic") {
      bodyHtml = renderBasicQA(ch);
    } else {
      bodyHtml = renderBank(ch);
    }

    // عند الطباعة الشاملة للباب الواحد نُلحق الأسئلة مخفية عن الشاشة ظاهرة بالطباعة
    const printExtra = STATE.tab === "study"
      ? `<div class="only-print-extra" style="display:none">${renderBasicQA(ch)}${renderBank(ch)}</div>`
      : "";

    main.innerHTML = `
      <header class="chapter-header">
        <div class="chapter-kicker">الباب ${ch.num} • ${ch.kicker || "القراءات المتواترة نظريًّا"}</div>
        <h1>${ch.title}</h1>
        <div class="chapter-meta">
          ${ch.shatRange ? `<span>الشاطبية: ${ch.shatRange}</span>` : ""}
          ${ch.durrahRange ? `<span>الدرة: ${ch.durrahRange}</span>` : ""}
          ${ch.sources ? `<span>المصادر: ${ch.sources}</span>` : ""}
        </div>
        <div class="chapter-actions no-print">
          <div class="mode-tabs">
            <button class="tab-btn ${STATE.tab === "study" ? "active" : ""}" data-tab="study">📖 الشرح والخرائط والجداول</button>
            <button class="tab-btn ${STATE.tab === "basic" ? "active" : ""}" data-tab="basic">✅ التدريبات الأساسية <span class="tab-count">${toArNum(basicCount)}</span></button>
            <button class="tab-btn ${STATE.tab === "bank" ? "active" : ""}" data-tab="bank">⚡ البنك المكثّف والفلاش كاردز <span class="tab-count">${toArNum(bankCount)}</span></button>
          </div>
          <button class="btn ${isDone ? "btn-green" : "btn-outline"}" id="toggleDoneBtn">
            ${isDone ? "✓ تمت مذاكرة الباب" : "تحديد كمكتمل"}
          </button>
        </div>
      </header>

      <div id="chapterBody">${bodyHtml}</div>
      ${printExtra}

      <div class="chapter-pager no-print">
        ${prev ? `<button class="btn btn-outline" data-open="${prev.id}">→ السابق: ${prev.shortTitle || prev.title}</button>` : `<span></span>`}
        ${next ? `<button class="btn btn-primary" data-open="${next.id}">التالي: ${next.shortTitle || next.title} ←</button>` : `<button class="btn btn-green" data-go-home>العودة للفهرس الرئيسي</button>`}
      </div>
    `;

    // ربط التبويبات
    main.querySelectorAll(".tab-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        STATE.tab = btn.dataset.tab;
        renderChapter();
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    });

    // تحديد مكتمل
    document.getElementById("toggleDoneBtn").addEventListener("click", () => {
      const i = STATE.completed.indexOf(ch.id);
      if (i >= 0) STATE.completed.splice(i, 1);
      else STATE.completed.push(ch.id);
      saveCompleted();
      renderSidebar();
      renderChapter();
    });

    // أزرار الأسئلة + التبويبات الفرعية للبنك + تركيب الفلاش كاردز
    bindQAControls(main, ch);
    main.querySelectorAll(".sub-tab").forEach(st => {
      st.addEventListener("click", () => {
        STATE.bankSub = st.dataset.sub;
        renderChapter();
      });
    });
    const resetMcq = main.querySelector(".js-reset-mcq");
    if (resetMcq) {
      resetMcq.addEventListener("click", () => {
        (ch.bank.mcq || []).forEach((_, i) => delete STATE.mcqAnswers[`${ch.id}:${i}`]);
        renderChapter();
      });
    }
    const fcMount = main.querySelector("#chapterFlashMount");
    if (fcMount && window.SD_FLASH) {
      window.SD_FLASH.renderForChapter(fcMount, ch.id);
    }

    // التنقل بين الأبواب
    main.querySelectorAll("[data-open]").forEach(el => {
      el.addEventListener("click", () => openChapter(el.dataset.open, "study"));
    });
    const homeBtn = main.querySelector("[data-go-home]");
    if (homeBtn) homeBtn.addEventListener("click", () => openView("home"));
  }

  function bindQAControls(container, ch) {
    container.querySelectorAll(".qa-toggle").forEach(btn => {
      btn.addEventListener("click", () => {
        const ans = btn.nextElementSibling;
        const hidden = ans.classList.toggle("hidden");
        btn.textContent = hidden ? "عرض الإجابة النموذجية" : "إخفاء الإجابة";
      });
    });
    container.querySelectorAll(".js-expand-all").forEach(btn => {
      btn.addEventListener("click", () => {
        const wrap = btn.closest(".qa-section") || btn.parentElement.parentElement.parentElement;
        wrap.querySelectorAll(".qa-ans").forEach(a => a.classList.remove("hidden"));
        wrap.querySelectorAll(".qa-toggle").forEach(t => t.textContent = "إخفاء الإجابة");
      });
    });
    container.querySelectorAll(".js-collapse-all").forEach(btn => {
      btn.addEventListener("click", () => {
        const wrap = btn.closest(".qa-section") || btn.parentElement.parentElement.parentElement;
        wrap.querySelectorAll(".qa-ans").forEach(a => a.classList.add("hidden"));
        wrap.querySelectorAll(".qa-toggle").forEach(t => t.textContent = "عرض الإجابة النموذجية");
      });
    });

    // تصحيح فوري للاختيار من متعدد
    container.querySelectorAll(".mcq-card").forEach(card => {
      const idx = parseInt(card.dataset.mcqIdx, 10);
      const mcq = ch.bank.mcq[idx];
      card.querySelectorAll(".mcq-opt").forEach(optBtn => {
        optBtn.addEventListener("click", () => {
          const picked = parseInt(optBtn.dataset.opt, 10);
          STATE.mcqAnswers[`${ch.id}:${idx}`] = picked;
          card.querySelectorAll(".mcq-opt").forEach(b => {
            const oi = parseInt(b.dataset.opt, 10);
            b.disabled = true;
            if (oi === mcq.ans) b.classList.add("correct");
            else if (oi === picked) b.classList.add("wrong");
          });
          card.querySelector(".mcq-explain").classList.remove("hidden");

          // تحديث شريط النتيجة
          const mcqs = ch.bank.mcq;
          const answered = mcqs.filter((_, i) => STATE.mcqAnswers[`${ch.id}:${i}`] !== undefined).length;
          const correct = mcqs.filter((m, i) => STATE.mcqAnswers[`${ch.id}:${i}`] === m.ans).length;
          const scoreEl = container.querySelector(".js-mcq-score");
          if (scoreEl) {
            scoreEl.textContent = `النتيجة: ${toArNum(correct)} من ${toArNum(answered)} مُجاب (الإجمالي ${toArNum(mcqs.length)})`;
          }
        });
      });
    });
  }

  // ---------- التنقل العام ----------
  function openView(view) {
    STATE.view = view;
    STATE.chapterId = null;
    if (view !== "memorize" && window.SD_MEMORIZE && window.SD_MEMORIZE.deactivate) {
      window.SD_MEMORIZE.deactivate();
    }
    if (view !== "buhur-flash" && window.SD_BUHUR_FLASH && window.SD_BUHUR_FLASH.deactivate) {
      window.SD_BUHUR_FLASH.deactivate();
    }
    if (view !== "planner" && window.SD_PLANNER && window.SD_PLANNER.deactivate) {
      window.SD_PLANNER.deactivate();
    }
    if (view !== "halaqah" && window.SD_HALAQAH && window.SD_HALAQAH.deactivate) {
      window.SD_HALAQAH.deactivate();
    }
    if (view !== "analytics" && window.SD_ANALYTICS && window.SD_ANALYTICS.deactivate) {
      window.SD_ANALYTICS.deactivate();
    }
    if (view !== "explorer" && window.SD_EXPLORER && window.SD_EXPLORER.deactivate) {
      window.SD_EXPLORER.deactivate();
    }
    if (view !== "usul-readers" && window.SD_USUL_READERS && window.SD_USUL_READERS.deactivate) {
      window.SD_USUL_READERS.deactivate();
    }
    if (view !== "faraid" && window.SD_FARAID && window.SD_FARAID.deactivate) {
      window.SD_FARAID.deactivate();
    }
    if (view !== "tahrirat" && window.SD_TAHRIRAT && window.SD_TAHRIRAT.deactivate) {
      window.SD_TAHRIRAT.deactivate();
    }
    renderSidebar();
    try {
      const targetHash = `#${view}`;
      if (location.hash !== targetHash) history.replaceState(null, "", targetHash);
    } catch {}
    const main = document.getElementById("mainContent");
    if (view === "home") renderHome();
    else if (view === "planner" && window.SD_PLANNER) window.SD_PLANNER.render(main);
    else if (view === "halaqah" && window.SD_HALAQAH) window.SD_HALAQAH.render(main);
    else if (view === "analytics" && window.SD_ANALYTICS) window.SD_ANALYTICS.render(main);
    else if (view === "explorer" && window.SD_EXPLORER) window.SD_EXPLORER.render(main);
    else if (view === "usul-readers" && window.SD_USUL_READERS) window.SD_USUL_READERS.render(main);
    else if (view === "faraid" && window.SD_FARAID) window.SD_FARAID.render(main);
    else if (view === "tahrirat" && window.SD_TAHRIRAT) window.SD_TAHRIRAT.render(main);
    else if (view === "memorize" && window.SD_MEMORIZE) window.SD_MEMORIZE.render(main);
    else if (view === "buhur" && window.SD_BUHUR_UI) window.SD_BUHUR_UI.render(main);
    else if (view === "buhur-flash" && window.SD_BUHUR_FLASH) window.SD_BUHUR_FLASH.renderStandalone(main);
    else if (view === "flashcards" && window.SD_FLASH) window.SD_FLASH.renderStandalone(main);
    else if (view === "issue-map") renderIssueMap();
    else if (view === "symbols-ref") renderSymbolsRef();
    else if (view === "sources") renderSources();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function openChapter(id, tab) {
    STATE.view = "chapter";
    STATE.chapterId = id;
    STATE.tab = tab || "study";
    if (window.SD_MEMORIZE && window.SD_MEMORIZE.deactivate) {
      window.SD_MEMORIZE.deactivate();
    }
    if (window.SD_BUHUR_FLASH && window.SD_BUHUR_FLASH.deactivate) {
      window.SD_BUHUR_FLASH.deactivate();
    }
    if (window.SD_PLANNER && window.SD_PLANNER.deactivate) {
      window.SD_PLANNER.deactivate();
    }
    if (window.SD_HALAQAH && window.SD_HALAQAH.deactivate) {
      window.SD_HALAQAH.deactivate();
    }
    if (window.SD_ANALYTICS && window.SD_ANALYTICS.deactivate) {
      window.SD_ANALYTICS.deactivate();
    }
    if (window.SD_EXPLORER && window.SD_EXPLORER.deactivate) {
      window.SD_EXPLORER.deactivate();
    }
    if (window.SD_USUL_READERS && window.SD_USUL_READERS.deactivate) {
      window.SD_USUL_READERS.deactivate();
    }
    if (window.SD_FARAID && window.SD_FARAID.deactivate) {
      window.SD_FARAID.deactivate();
    }
    if (window.SD_TAHRIRAT && window.SD_TAHRIRAT.deactivate) {
      window.SD_TAHRIRAT.deactivate();
    }
    renderSidebar();
    try {
      const targetHash = `#ch:${id}`;
      if (location.hash !== targetHash) history.replaceState(null, "", targetHash);
    } catch {}
    renderChapter();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // ---------- البحث الذكي ----------
  function buildSearchIndex() {
    const docs = [];
    getReadyChapters().forEach(ch => {
      (ch.sections || []).forEach(sec => {
        const plain = sec.html.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
        docs.push({
          chId: ch.id,
          tab: "study",
          meta: `الباب ${ch.num} • ${ch.shortTitle || ch.title}`,
          title: sec.title,
          text: plain,
          norm: normalizeAr(sec.title + " " + plain)
        });
      });
      (ch.basicQA || []).forEach((q, i) => {
        const plain = (q.q + " " + q.a).replace(/<[^>]+>/g, " ");
        docs.push({
          chId: ch.id,
          tab: "basic",
          meta: `سؤال أساسي ${toArNum(i + 1)} • ${ch.shortTitle || ch.title}`,
          title: q.q.replace(/<[^>]+>/g, ""),
          text: plain,
          norm: normalizeAr(plain)
        });
      });
      (ch.flashcards || []).forEach((fc, i) => {
        const plain = (fc.f + " " + fc.b).replace(/<[^>]+>/g, " ");
        docs.push({
          chId: ch.id,
          tab: "bank",
          meta: `فلاش كارد ${toArNum(i + 1)} • ${fc.cat || "قاعدة"} • ${ch.shortTitle || ch.title}`,
          title: fc.f.replace(/<[^>]+>/g, ""),
          text: plain,
          norm: normalizeAr(plain)
        });
      });
      if (ch.bank && ch.bank.mcq) {
        ch.bank.mcq.forEach((m, i) => {
          const plain = (m.q + " " + m.opts.join(" ") + " " + (m.exp || "")).replace(/<[^>]+>/g, " ");
          docs.push({
            chId: ch.id,
            tab: "bank",
            meta: `اختيار من متعدد ${toArNum(i + 1)} • ${ch.shortTitle || ch.title}`,
            title: m.q.replace(/<[^>]+>/g, ""),
            text: plain,
            norm: normalizeAr(plain)
          });
        });
      }
    });
    return docs;
  }

  function setupSearch() {
    const input = document.getElementById("searchInput");
    const box = document.getElementById("searchResults");
    let index = null;
    let debounceTimer = null;

    const getIndex = () => {
      if (!index) index = buildSearchIndex();
      return index;
    };

    input.addEventListener("focus", () => { getIndex(); });
    input.addEventListener("input", () => {
      if (debounceTimer) clearTimeout(debounceTimer);
      debounceTimer = setTimeout(() => {
        const q = normalizeAr(input.value);
        if (q.length < 2) { box.classList.add("hidden"); return; }
        const hits = getIndex().filter(d => d.norm.includes(q)).slice(0, 14);
        if (!hits.length) {
          box.innerHTML = `<div class="search-empty">لا توجد نتائج مطابقة لـ «${escapeHtml(input.value)}»</div>`;
        } else {
          box.innerHTML = hits.map(h => `
            <button class="search-item" data-ch="${h.chId}" data-tab="${h.tab}">
              <div class="search-item-meta">${h.meta}</div>
              <div class="search-item-title">${h.title}</div>
              <div class="search-item-snippet">${escapeHtml(h.text.slice(0, 110))}...</div>
            </button>
          `).join("");
          box.querySelectorAll(".search-item").forEach(item => {
            item.addEventListener("click", () => {
              openChapter(item.dataset.ch, item.dataset.tab);
              box.classList.add("hidden");
              input.value = "";
            });
          });
        }
        box.classList.remove("hidden");
      }, 120);
    });

    document.addEventListener("click", e => {
      if (!e.target.closest(".topbar-search")) box.classList.add("hidden");
    });
    document.addEventListener("keydown", e => {
      if (e.key === "Escape") {
        box.classList.add("hidden");
        const pd = document.getElementById("printDropdown");
        if (pd) pd.classList.add("hidden");
      }
    });
  }

  // ---------- الطباعة PDF ----------
  function doPrint(mode) {
    document.getElementById("printDropdown").classList.add("hidden");
    document.body.classList.remove("print-study-only", "print-all-mode");
    const printAllEl = document.getElementById("printAllContainer");

    if (mode === "chapter-study") {
      if (STATE.view === "chapter" && STATE.tab !== "study") {
        STATE.tab = "study";
        renderChapter();
      }
      document.body.classList.add("print-study-only");
      setTimeout(() => window.print(), 100);
    } else if (mode === "chapter-full") {
      if (STATE.view === "chapter") {
        const ch = getChapterById(STATE.chapterId);
        if (ch && ch.status === "ready") {
          printAllEl.innerHTML = buildPrintableChapter(ch, true);
          document.body.classList.add("print-all-mode");
          setTimeout(() => window.print(), 120);
          return;
        }
      }
      window.print();
    } else if (mode === "all-study" || mode === "all-full") {
      const includeQA = mode === "all-full";
      const ready = getReadyChapters();
      const cover = `
        <div class="print-chapter-break">
          <div class="hero" style="margin-top:4rem">
            <div class="hero-kicker">جامعة الأزهر • كلية القرآن الكريم للقراءات وعلومها</div>
            <div class="hero-tag">القراءات المتواترة نظريًّا • الشرح الشامل المبسّط والتدريبات</div>
            <h1>الشاطبيّة والدُّرّة</h1>
            <div class="hero-sub">الموسوعة الكاملة: الأصول (٢١ بابًا) وفرش الحروف (١١٤ سورة) والبحور الزاخرة (٢٧٩ ربعًا)</div>
            <div class="hero-verse">«وَسَمَّيْتُهَا حِرْزَ الْأَمَانِي تَيَمُّنًا • وَوَجْهَ التَّهَانِي فَاهْنِهِ مُتَقَبِّلَا»</div>
            <div class="hero-verse-ref">الشاطبية، البيت ٧٠</div>
            <div class="hero-sources">
              في ضوء «تقريب الشاطبية» و«تقريب الدرة» للدكتور إيهاب أحمد فكري، و«الوافي» و«الإيضاح» للشيخ عبد الفتاح القاضي.
            </div>
          </div>
          <div class="legend-strip">
            <span class="legend-pill"><i class="dot dot-green"></i> التعريفات بالأخضر</span>
            <span class="legend-pill"><i class="dot dot-copper"></i> الفروق والقيود بالنحاسي</span>
          </div>
        </div>
      `;
      printAllEl.innerHTML = cover + ready.map(ch => buildPrintableChapter(ch, includeQA)).join("");
      document.body.classList.add("print-all-mode");
      setTimeout(() => window.print(), 200);
    }
  }

  function buildPrintableChapter(ch, includeQA) {
    let html = `
      <div class="print-chapter-break">
        <div class="chapter-header">
          <div class="chapter-kicker">الباب ${ch.num} • القراءات المتواترة نظريًّا</div>
          <h1>${ch.title}</h1>
          <div class="chapter-meta">
            ${ch.shatRange ? `<span>الشاطبية: ${ch.shatRange}</span>` : ""}
            ${ch.durrahRange ? `<span>الدرة: ${ch.durrahRange}</span>` : ""}
          </div>
        </div>
        ${renderChapterSections(ch)}
    `;
    if (includeQA) {
      if ((ch.basicQA || []).length) {
        html += `<div class="section-card"><h2>التدريبات الأساسية والإجابات النموذجية</h2>${ch.basicQA.map((q, i) => `
          <div class="qa-card">
            <div class="qa-head"><span class="qa-num">س ${toArNum(i + 1)}</span><span class="qa-q">${q.q}</span></div>
            <div class="qa-ans"><strong>الجواب:</strong> ${q.a}${q.ref ? `<div class="qa-ref">المرجع: ${q.ref}</div>` : ""}</div>
          </div>
        `).join("")}</div>`;
      }
      if (ch.bank && ((ch.bank.mcq || []).length || (ch.bank.applied || []).length)) {
        html += `<div class="section-card"><h2>البنك المكثّف والتطبيقات</h2>`;
        (ch.bank.mcq || []).forEach((m, i) => {
          html += `<div class="qa-card">
            <div class="qa-head"><span class="qa-num">اختيار ${toArNum(i + 1)}</span><span class="qa-q">${m.q}</span></div>
            <div style="font-size:0.85rem;margin-top:0.35rem">${m.opts.map((o, oi) => oi === m.ans ? `<strong>✓ ${o}</strong>` : o).join(" &nbsp;|&nbsp; ")}</div>
            ${m.exp ? `<div class="qa-ref">${m.exp}</div>` : ""}
          </div>`;
        });
        (ch.bank.applied || []).forEach((q, i) => {
          html += `<div class="qa-card">
            <div class="qa-head"><span class="qa-num">${q.type || "تطبيق"} ${toArNum(i + 1)}</span><span class="qa-q">${q.q}</span></div>
            <div class="qa-ans">${q.a}${q.ref ? `<div class="qa-ref">المرجع: ${q.ref}</div>` : ""}</div>
          </div>`;
        });
        html += `</div>`;
      }
    }
    html += `</div>`;
    return html;
  }

  // ---------- التهيئة ----------
  function init() {
    document.documentElement.style.setProperty("--base-size", STATE.fontSize + "px");

    if (window.innerWidth <= 900) {
      document.querySelector(".layout").classList.add("sidebar-collapsed");
    }

    document.getElementById("sidebarToggle").addEventListener("click", () => {
      document.querySelector(".layout").classList.toggle("sidebar-collapsed");
    });
    document.getElementById("goHome").addEventListener("click", () => openView("home"));

    document.querySelectorAll(".quick-btn[data-view]").forEach(btn => {
      btn.addEventListener("click", () => {
        openView(btn.dataset.view);
        if (window.innerWidth <= 900) {
          document.querySelector(".layout").classList.add("sidebar-collapsed");
        }
      });
    });
    const prefsSideBtn = document.getElementById("prefsSideBtn");
    if (prefsSideBtn) {
      prefsSideBtn.addEventListener("click", () => {
        if (window.SD_PREFS) window.SD_PREFS.openModal();
      });
    }

    document.getElementById("fontInc").addEventListener("click", () => {
      STATE.fontSize = Math.min(22, STATE.fontSize + 1);
      saveFontSize(STATE.fontSize);
      document.documentElement.style.setProperty("--base-size", STATE.fontSize + "px");
    });
    document.getElementById("fontDec").addEventListener("click", () => {
      STATE.fontSize = Math.max(13, STATE.fontSize - 1);
      saveFontSize(STATE.fontSize);
      document.documentElement.style.setProperty("--base-size", STATE.fontSize + "px");
    });

    // الوضع الليلي / النهاري (محفوظ محليًا)
    const palBtn = document.getElementById("paletteBtn");
    if (palBtn) palBtn.addEventListener("click", () => { if (window.SD_PALETTE) window.SD_PALETTE.open(); });

    const themeBtn = document.getElementById("themeToggle");
    const applyTheme = mode => {
      const isDark = mode === "dark";
      document.documentElement.classList.toggle("theme-dark", isDark);
      if (themeBtn) {
        themeBtn.textContent = isDark ? "☀️" : "🌙";
        themeBtn.title = isDark ? "التبديل إلى الوضع النهاري" : "التبديل إلى الوضع الليلي";
      }
      const metaTheme = document.querySelector('meta[name="theme-color"]');
      if (metaTheme) metaTheme.setAttribute("content", isDark ? "#0d1b28" : "#13293d");
    };
    let savedTheme = "";
    try { savedTheme = localStorage.getItem("sd_theme") || ""; } catch {}
    if (!savedTheme && window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches) {
      savedTheme = "dark";
    }
    applyTheme(savedTheme || "light");
    if (themeBtn) {
      themeBtn.addEventListener("click", () => {
        const next = document.documentElement.classList.contains("theme-dark") ? "light" : "dark";
        try { localStorage.setItem("sd_theme", next); } catch {}
        applyTheme(next);
      });
    }

    // شريط التنقل السفلي للموبايل والآيباد + مخصِّص الشاشة البسيط
    if (window.SD_PREFS && window.SD_PREFS.init) {
      window.SD_PREFS.init({
        openView,
        getCurrentView: () => STATE.view,
        onChange: () => { if (STATE.view === "home") renderHome(); }
      });
    } else {
      document.querySelectorAll(".mbn-btn").forEach(btn => {
        btn.addEventListener("click", () => { openView(btn.dataset.mbnView); });
      });
    }

    // زر تثبيت التطبيق (PWA Install Prompt)
    let deferredInstallPrompt = null;
    const installBtn = document.getElementById("pwaInstallBtn");
    window.addEventListener("beforeinstallprompt", e => {
      e.preventDefault();
      deferredInstallPrompt = e;
      if (installBtn) installBtn.classList.remove("hidden");
    });
    if (installBtn) {
      installBtn.addEventListener("click", async () => {
        if (!deferredInstallPrompt) return;
        deferredInstallPrompt.prompt();
        try { await deferredInstallPrompt.userChoice; } catch {}
        deferredInstallPrompt = null;
        installBtn.classList.add("hidden");
      });
    }

    const printBtn = document.getElementById("printBtn");
    const printDrop = document.getElementById("printDropdown");
    printBtn.addEventListener("click", e => {
      e.stopPropagation();
      printDrop.classList.toggle("hidden");
    });
    printDrop.querySelectorAll("button").forEach(b => {
      b.addEventListener("click", () => doPrint(b.dataset.printMode));
    });
    document.addEventListener("click", e => {
      if (!e.target.closest(".print-menu")) printDrop.classList.add("hidden");
    });

    window.addEventListener("afterprint", () => {
      document.body.classList.remove("print-study-only", "print-all-mode");
    });

    setupSearch();
    renderSidebar();
    // فتح نفس القسم المحفوظ في الرابط (#hash) عند التحديث أو حفظ إشارة مرجعية
    const h = (location.hash || "").replace(/^#/, "");
    const knownViews = ["home", "memorize", "flashcards", "buhur-flash", "buhur", "planner", "halaqah", "analytics", "explorer", "usul-readers", "faraid", "tahrirat", "issue-map", "symbols-ref", "sources"];
    if (h.startsWith("ch:") && getChapterById(h.slice(3))) {
      openChapter(h.slice(3), "study");
    } else if (knownViews.includes(h) && h !== "home") {
      openView(h);
    } else {
      renderHome();
    }
  }

  document.addEventListener("DOMContentLoaded", init);
})();
