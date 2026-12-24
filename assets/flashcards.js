/* =====================================================================
   محرّك الفلاش كاردز اليومي (تكرار متباعد مبسّط SM-2)
   - يعمل أوفلاين بالكامل ويحفظ التقدّم والسلسلة اليومية في localStorage
   - يجمع: بطاقات الفلاش كاردز المخصّصة + أسئلة الباب الأساسية + التحريرات
   - يدعم اختصارات لوحة المفاتيح: Space للقلب، 1/2/3/4 للتقييم
   ===================================================================== */

(function () {
  const STORE_KEY = "sd_srs_v1";
  const STATS_KEY = "sd_srs_stats_v1";
  const DAILY_NEW_LIMIT = 10;
  const DAILY_OLD_LIMIT = 15;
  const DAILY_TOTAL_LIMIT = DAILY_NEW_LIMIT + DAILY_OLD_LIMIT;
  const LEECH_THRESHOLD = 4;
  const DAY_NAMES_AR = ["الأحد", "الإثنين", "الثلاثاء", "الأربعاء", "الخميس", "الجمعة", "السبت"];

  function stripHtml(s) {
    return String(s || "").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
  }

  function todayStr() {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  }
  function addDays(days) {
    const d = new Date();
    d.setDate(d.getDate() + days);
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

  function loadSRS() {
    try { return JSON.parse(localStorage.getItem(STORE_KEY) || "{}"); }
    catch { return {}; }
  }
  function saveSRS(obj) {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(obj)); } catch {}
  }
  function loadStats() {
    const t = todayStr();
    try {
      const s = JSON.parse(localStorage.getItem(STATS_KEY) || "{}");
      const sameDay = s.todayDate === t;
      return {
        streak: s.streak || 0,
        lastDate: s.lastDate || "",
        reviewedToday: sameDay ? (s.reviewedToday || 0) : 0,
        newToday: sameDay ? (s.newToday || 0) : 0,
        oldToday: sameDay ? (s.oldToday || 0) : 0,
        bonusNew: sameDay ? (s.bonusNew || 0) : 0,
        todayDate: t
      };
    } catch {
      return { streak: 0, lastDate: "", reviewedToday: 0, newToday: 0, oldToday: 0, bonusNew: 0, todayDate: t };
    }
  }
  function saveStats(st) {
    try { localStorage.setItem(STATS_KEY, JSON.stringify(st)); } catch {}
  }

  function recordReviewStat(isNewCard, rating) {
    const t = todayStr();
    const st = loadStats();
    if (st.lastDate !== t) {
      const yesterday = new Date();
      yesterday.setDate(yesterday.getDate() - 1);
      const yStr = `${yesterday.getFullYear()}-${String(yesterday.getMonth() + 1).padStart(2, "0")}-${String(yesterday.getDate()).padStart(2, "0")}`;
      st.streak = (st.lastDate === yStr) ? (st.streak + 1) : 1;
      st.lastDate = t;
    } else if (st.streak === 0) {
      st.streak = 1;
    }
    if (rating !== 1) {
      st.reviewedToday += 1;
      if (isNewCard) st.newToday += 1;
      else st.oldToday += 1;
    }
    st.todayDate = t;
    saveStats(st);
  }

  // خوارزمية SM-2 المبسطة
  function applyRating(cardId, rating) {
    // rating: 1=again, 2=hard, 3=good, 4=easy
    const srs = loadSRS();
    const prev = srs[cardId];
    const isNewCard = !prev || (prev.reps === 0 && !prev.everLearned);
    const cur = prev || { reps: 0, interval: 0, ease: 2.5, due: todayStr(), lapses: 0, everLearned: false };
    if (rating === 1) {
      cur.reps = 0;
      cur.interval = 0;
      cur.ease = Math.max(1.3, cur.ease - 0.2);
      cur.due = todayStr();
      cur.lapses = (cur.lapses || 0) + 1;
    } else if (rating === 2) {
      cur.interval = cur.reps === 0 ? 1 : Math.max(1, Math.round(cur.interval * 1.2));
      cur.reps += 1;
      cur.everLearned = true;
      cur.ease = Math.max(1.3, cur.ease - 0.15);
      cur.due = addDays(cur.interval);
    } else if (rating === 3) {
      if (cur.reps === 0) cur.interval = 1;
      else if (cur.reps === 1) cur.interval = 3;
      else cur.interval = Math.round(cur.interval * cur.ease);
      cur.reps += 1;
      cur.everLearned = true;
      cur.due = addDays(cur.interval);
    } else if (rating === 4) {
      if (cur.reps === 0) cur.interval = 4;
      else if (cur.reps === 1) cur.interval = 7;
      else cur.interval = Math.round(cur.interval * cur.ease * 1.3);
      cur.reps += 1;
      cur.everLearned = true;
      cur.ease = Math.min(3.2, cur.ease + 0.15);
      cur.due = addDays(cur.interval);
    }
    cur.updatedAt = Date.now();
    srs[cardId] = cur;
    saveSRS(srs);
    recordReviewStat(isNewCard, rating);
    return cur;
  }

  function nextLabel(cardId, rating) {
    const srs = loadSRS();
    const cur = srs[cardId] || { reps: 0, interval: 0, ease: 2.5 };
    if (rating === 1) return "الآن / إعادة";
    if (rating === 2) return (cur.reps === 0 ? 1 : Math.max(1, Math.round(cur.interval * 1.2))) + " يوم";
    if (rating === 3) {
      if (cur.reps === 0) return "يوم واحد";
      if (cur.reps === 1) return "٣ أيام";
      return toArNum(Math.round(cur.interval * cur.ease)) + " يوم";
    }
    if (cur.reps === 0) return "٤ أيام";
    if (cur.reps === 1) return "٧ أيام";
    return toArNum(Math.round(cur.interval * cur.ease * 1.3)) + " يوم";
  }

  // تجميع كل البطاقات من جميع الأبواب المكتملة
  function getAllCards(chapterFilter, catFilter) {
    const cards = [];
    const ready = (window.SD_CHAPTERS || []).filter(c => c.status === "ready");
    ready.forEach(ch => {
      if (chapterFilter && chapterFilter !== "all" && ch.id !== chapterFilter) return;

      // 1) بطاقات الفلاش كاردز المخصصة
      (ch.flashcards || []).forEach((fc, i) => {
        const cat = fc.cat || "قاعدة";
        if (catFilter && catFilter !== "all" && cat !== catFilter) return;
        cards.push({
          id: `${ch.id}:fc:${i}`,
          chId: ch.id,
          chNum: ch.num,
          chTitle: ch.shortTitle || ch.title,
          cat,
          front: fc.f,
          back: fc.b,
          ref: fc.ref || ""
        });
      });

      // 2) تحويل الأسئلة الأساسية لبطاقات مراجعة
      (ch.basicQA || []).forEach((qa, i) => {
        const cat = "سؤال أساسي";
        if (catFilter && catFilter !== "all" && cat !== catFilter) return;
        cards.push({
          id: `${ch.id}:qa:${i}`,
          chId: ch.id,
          chNum: ch.num,
          chTitle: ch.shortTitle || ch.title,
          cat,
          front: qa.q,
          back: qa.a,
          ref: qa.ref || ""
        });
      });

      // 3) تحويل التطبيقات والتحريرات لبطاقات
      if (ch.bank && ch.bank.applied) {
        ch.bank.applied.forEach((ap, i) => {
          const cat = ap.type || "تطبيق وتحرير";
          if (catFilter && catFilter !== "all" && cat !== catFilter) return;
          cards.push({
            id: `${ch.id}:ap:${i}`,
            chId: ch.id,
            chNum: ch.num,
            chTitle: ch.shortTitle || ch.title,
            cat,
            front: ap.q,
            back: ap.a,
            ref: ap.ref || ""
          });
        });
      }
    });
    return cards;
  }

  function getDueCards(allCards) {
    const srs = loadSRS();
    const t = todayStr();
    return allCards.filter(c => !srs[c.id] || srs[c.id].due <= t);
  }

  function getMasteredCount(allCards) {
    const srs = loadSRS();
    return allCards.filter(c => srs[c.id] && srs[c.id].interval >= 7).length;
  }

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function getCategories(cards) {
    const s = new Set(cards.map(c => c.cat));
    return Array.from(s);
  }

  function isCardLearned(srs, cardId) {
    const e = srs[cardId];
    return Boolean(e && (e.reps >= 1 || e.everLearned));
  }

  function getLeeches(cards) {
    const srs = loadSRS();
    const list = cards || getAllCards("all", "all");
    return list
      .filter(c => (srs[c.id] && (srs[c.id].lapses || 0) >= LEECH_THRESHOLD))
      .map(c => Object.assign({}, c, { _lapses: srs[c.id].lapses || 0 }))
      .sort((a, b) => b._lapses - a._lapses);
  }

  function getForecast(daysCount, pool) {
    const n = Math.max(1, daysCount || 7);
    const srs = loadSRS();
    const cards = pool || getAllCards("all", "all");
    const today = todayStr();
    const buckets = [];
    const indexByDate = {};
    for (let i = 0; i < n; i++) {
      const dt = new Date();
      dt.setDate(dt.getDate() + i);
      const ds = `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, "0")}-${String(dt.getDate()).padStart(2, "0")}`;
      const label = i === 0 ? "اليوم" : (i === 1 ? "غدًا" : DAY_NAMES_AR[dt.getDay()]);
      indexByDate[ds] = i;
      buckets.push({ date: ds, label, count: 0, overdue: 0 });
    }
    cards.forEach(c => {
      const e = srs[c.id];
      if (!isCardLearned(srs, c.id)) return;
      if (!e || !e.due) return;
      if (e.due <= today) {
        buckets[0].count += 1;
        if (e.due < today) buckets[0].overdue += 1;
      } else if (Object.prototype.hasOwnProperty.call(indexByDate, e.due)) {
        buckets[indexByDate[e.due]].count += 1;
      }
    });
    const maxCount = Math.max(1, ...buckets.map(b => b.count));
    const total = buckets.reduce((s, b) => s + b.count, 0);
    return { days: buckets, maxCount, total };
  }

  function renderForecastHTML(forecast, title) {
    if (!forecast || !forecast.days || !forecast.days.length) return "";
    return `
      <div class="forecast-box">
        <div class="forecast-head">
          <span>${escapeHtml(title || "📅 توقّع المراجعات خلال ٧ أيام")}</span>
          <span class="forecast-total">الإجمالي: <strong>${toArNum(forecast.total)}</strong> مراجعة متوقّعة</span>
        </div>
        <div class="forecast-bars">
          ${forecast.days.map((b, i) => {
            const hPct = b.count ? Math.max(10, Math.round((b.count / forecast.maxCount) * 100)) : 4;
            return `
              <div class="forecast-col ${i === 0 ? "is-today" : ""}" title="${escapeHtml(b.date)}: ${b.count} مراجعة${b.overdue ? ` (متأخرة: ${b.overdue})` : ""}">
                <span class="forecast-count">${toArNum(b.count)}</span>
                <div class="forecast-bar-track">
                  <div class="forecast-bar ${b.count === 0 ? "is-empty" : ""}" style="height:${hPct}%"></div>
                </div>
                <span class="forecast-lbl">${escapeHtml(b.label)}</span>
              </div>
            `;
          }).join("")}
        </div>
      </div>
    `;
  }

  // ---------- بناء خطة اليوم التسلسلية (١٠ جديدة + ١٥ مراجعة = ٢٥ بطاقة) ----------
  function splitDailyPool(pool) {
    const srs = loadSRS();
    const t = todayStr();
    const oldDue = [];
    const newSeq = [];
    pool.forEach(c => {
      const e = srs[c.id];
      if (!e || (e.reps === 0 && !e.everLearned)) {
        newSeq.push(Object.assign({}, c, { _isNew: true }));
      } else if (e.due <= t) {
        oldDue.push(Object.assign({}, c, { _isNew: false, _due: e.due }));
      }
    });
    oldDue.sort((a, b) => (a._due || "").localeCompare(b._due || ""));
    return { oldDue, newSeq };
  }

  function buildDailyQueue(pool, extraNewCount) {
    const st = loadStats();
    const { oldDue, newSeq } = splitDailyPool(pool);
    const oldLeft = Math.max(0, DAILY_OLD_LIMIT - st.oldToday);
    const newAllowed = DAILY_NEW_LIMIT + (st.bonusNew || 0);
    const newLeft = extraNewCount ? extraNewCount : Math.max(0, newAllowed - st.newToday);
    const pickedOld = extraNewCount ? [] : oldDue.slice(0, oldLeft);
    const pickedNew = newSeq.slice(0, newLeft);
    return {
      queue: pickedOld.concat(pickedNew),
      pickedOldCount: pickedOld.length,
      pickedNewCount: pickedNew.length,
      totalOldDue: oldDue.length,
      totalNewLeft: newSeq.length
    };
  }

  // ---------- متتبّع التقدّم التسلسلي للأبواب (المقدمة ← الأبواب ← الفرش) ----------
  function getProgressSummary() {
    const srs = loadSRS();
    const st = loadStats();
    const ready = (window.SD_CHAPTERS || []).filter(c => c.status === "ready");
    const chapters = ready.map(ch => {
      const cards = getAllCards(ch.id, "all");
      const total = cards.length;
      const done = cards.filter(c => isCardLearned(srs, c.id)).length;
      const pct = total ? Math.round((done / total) * 100) : 0;
      const status = (total > 0 && done >= total) ? "done" : (done > 0 ? "in_progress" : "upcoming");
      return {
        id: ch.id,
        num: ch.num,
        title: ch.shortTitle || ch.title,
        total,
        done,
        pct,
        status
      };
    });

    const completedChapters = chapters.filter(c => c.status === "done");
    const inProgress = chapters.filter(c => c.status === "in_progress");
    const upcoming = chapters.filter(c => c.status === "upcoming");
    const current = inProgress[0] || upcoming[0] || null;
    const next = current
      ? (chapters.slice(chapters.indexOf(current) + 1).find(c => c.status !== "done") || null)
      : null;

    const totalCards = chapters.reduce((s, c) => s + c.total, 0);
    const totalDone = chapters.reduce((s, c) => s + c.done, 0);
    const overallPct = totalCards ? Math.round((totalDone / totalCards) * 100) : 0;

    return {
      chapters,
      completedCount: completedChapters.length,
      totalChapters: chapters.length,
      completedNames: completedChapters.map(c => c.title),
      current,
      next,
      totalCards,
      totalDone,
      overallPct,
      today: {
        newDone: st.newToday,
        oldDone: st.oldToday,
        totalDone: st.reviewedToday,
        newLimit: DAILY_NEW_LIMIT + (st.bonusNew || 0),
        oldLimit: DAILY_OLD_LIMIT,
        dailyLimit: DAILY_TOTAL_LIMIT + (st.bonusNew || 0),
        streak: st.streak
      }
    };
  }

  function renderTrackerHTML(summary) {
    const cur = summary.current;
    const nxt = summary.next;
    const donePreview = summary.completedNames.slice(0, 4).join("، ") +
      (summary.completedNames.length > 4 ? ` (+${toArNum(summary.completedNames.length - 4)})` : "");

    return `
      <section class="tracker-card no-print">
        <div class="tracker-head">
          <h3 class="tracker-title">📊 متتبّع مسارك في المتنين (الشاطبية والدرة)</h3>
          <span class="tracker-today-pill">اليوم: ${toArNum(summary.today.newDone)}/${toArNum(summary.today.newLimit)} جديدة + ${toArNum(summary.today.oldDone)}/${toArNum(summary.today.oldLimit)} مراجعة = ${toArNum(summary.today.totalDone)}/${toArNum(summary.today.dailyLimit)}</span>
        </div>

        <div class="tracker-summary-row">
          <div class="tracker-kpi">
            <div class="tracker-kpi-label">أتممتَ من الأبواب</div>
            <div class="tracker-kpi-val is-done">${toArNum(summary.completedCount)} / ${toArNum(summary.totalChapters)} بابًا</div>
          </div>
          <div class="tracker-kpi">
            <div class="tracker-kpi-label">إجمالي المحفوظ من المتنين</div>
            <div class="tracker-kpi-val">${toArNum(summary.overallPct)}% (${toArNum(summary.totalDone)}/${toArNum(summary.totalCards)})</div>
          </div>
          <div class="tracker-kpi">
            <div class="tracker-kpi-label">الباب الحالي</div>
            <div class="tracker-kpi-val is-cur">${cur ? `${escapeHtml(cur.title)} (${toArNum(cur.pct)}%)` : "أتممتَ الكل! 🎉"}</div>
          </div>
        </div>

        ${cur ? `
          <div class="tracker-bar-wrap">
            <div class="tracker-bar-meta">
              <span>تقدّمك في: ${escapeHtml(cur.title)}</span>
              <span>${toArNum(cur.pct)}% (${toArNum(cur.done)} / ${toArNum(cur.total)} بطاقة)</span>
            </div>
            <div class="tracker-bar"><div class="tracker-bar-fill" style="width:${cur.pct}%"></div></div>
            <div class="tracker-next-line">التالي بعد إتمامه: <strong>${nxt ? `${escapeHtml(nxt.num)} — ${escapeHtml(nxt.title)}` : "ختام الموسوعة 🎉"}</strong></div>
          </div>
        ` : ""}
        ${summary.completedCount ? `<div class="tracker-done-list">✓ أنهيت: ${escapeHtml(donePreview)}</div>` : ""}

        <div class="tracker-chips" id="fcTrackerChips">
          ${summary.chapters.map(ch => {
            const cls = ch.status === "done" ? "is-done" : (cur && ch.id === cur.id ? "is-current" : (nxt && ch.id === nxt.id ? "is-next" : ""));
            const label = ch.status === "done" ? `✓ ${ch.num} ${ch.title}` : `${ch.num} ${ch.title}${ch.pct ? ` (${toArNum(ch.pct)}%)` : ""}`;
            return `<button type="button" class="tracker-chip ${cls}" data-fc-jump-ch="${ch.id}" title="${escapeHtml(ch.title)}: ${ch.done}/${ch.total}">${escapeHtml(label)}</button>`;
          }).join("")}
        </div>
        ${renderForecastHTML(getForecast(7), "📅 توقّع مراجعات المتنين خلال ٧ أيام")}
      </section>
    `;
  }

  // حالة الجلسة النشطة
  const SESSION = {
    chapterFilter: "all",
    catFilter: "all",
    limit: "daily25", // "daily25" = 10 new + 15 old sequential | 10 | 20 | 35 | 0
    cramMode: false, // مراجعة حرّة لكل البطاقات
    queue: [],
    doneInSession: 0,
    flipped: false,
    active: false,
    inlineContainer: null,
    isStandalone: false,
    leechToast: "",
    lastUndo: null
  };

  function startSession(opts) {
    const pool = getAllCards(SESSION.chapterFilter, SESSION.catFilter);
    if (SESSION.cramMode) {
      let source = shuffle(pool);
      const lim = SESSION.limit === "daily25" ? DAILY_TOTAL_LIMIT : SESSION.limit;
      SESSION.queue = lim === 0 ? source : source.slice(0, lim);
    } else if (opts.extraNew) {
      const st = loadStats();
      st.bonusNew = (st.bonusNew || 0) + opts.extraNew;
      saveStats(st);
      SESSION.queue = buildDailyQueue(pool, opts.extraNew).queue;
    } else if (SESSION.limit === "daily25") {
      SESSION.queue = buildDailyQueue(pool, 0).queue;
    } else {
      const source = shuffle(getDueCards(pool));
      SESSION.queue = SESSION.limit === 0 ? source : source.slice(0, SESSION.limit);
    }
    SESSION.doneInSession = 0;
    SESSION.flipped = false;
    SESSION.leechToast = "";
    SESSION.lastUndo = null;
    SESSION.active = true;
    renderCurrentDeck(opts.container, opts.isStandalone);
  }

  function renderCurrentDeck(container, isStandalone) {
    SESSION.inlineContainer = container;
    SESSION.isStandalone = isStandalone;
    updateDueBadge();

    const allInScope = getAllCards(SESSION.chapterFilter, SESSION.catFilter);
    const dueInScope = getDueCards(allInScope);
    const leechesInScope = getLeeches(allInScope);
    const dailyPlan = buildDailyQueue(allInScope, 0);
    const mastered = getMasteredCount(allInScope);
    const stats = loadStats();
    const revToday = stats.reviewedToday;
    const summary = isStandalone ? getProgressSummary() : null;

    // شاشة التهيئة لو مفيش جلسة نشطة
    if (!SESSION.active) {
      const ready = (window.SD_CHAPTERS || []).filter(c => c.status === "ready");
      const allCats = getCategories(getAllCards(SESSION.chapterFilter, "all"));
      const plannedCount = SESSION.cramMode
        ? (SESSION.limit === "daily25" ? Math.min(DAILY_TOTAL_LIMIT, allInScope.length) : (SESSION.limit || allInScope.length))
        : (SESSION.limit === "daily25" ? dailyPlan.queue.length : Math.min(SESSION.limit || dueInScope.length, dueInScope.length));

      container.innerHTML = `
        ${isStandalone ? `
          <div class="chapter-header">
            <div class="chapter-kicker">خطة ٢٥ بطاقة يوميًّا (١٠ جديدة تسلسليًّا + ١٥ مراجعة قديمة) • SM-2</div>
            <h1>⚡ الفلاش كاردز اليومية والمراجعة المكثّفة</h1>
            <p style="margin:0;color:var(--muted)">تبدأ تلقائيًّا بأوّل ١٠ بطاقات جديدة بالترتيب (المقدمة ثم الباب التالي فالتالي) مع ١٥ مراجعة قديمة مستحقّة، وتتابع نسبة إنجازك في كل باب.</p>
          </div>
        ` : ""}

        <div class="fc-stats-grid">
          <div class="fc-stat"><div class="fc-stat-num">${toArNum(dailyPlan.pickedNewCount)} + ${toArNum(dailyPlan.pickedOldCount)}</div><div class="fc-stat-label">خطة الآن (جديدة + مراجعة)</div></div>
          <div class="fc-stat accent-copper"><div class="fc-stat-num">${toArNum(dueInScope.length)}</div><div class="fc-stat-label">مستحقّة + جديدة</div></div>
          <div class="fc-stat accent-green"><div class="fc-stat-num">${toArNum(mastered)}</div><div class="fc-stat-label">متقَنة (٧+ أيام)</div></div>
          <div class="fc-stat"><div class="fc-stat-num">${toArNum(revToday)}</div><div class="fc-stat-label">راجعتَ اليوم</div></div>
          <div class="fc-stat"><div class="fc-stat-num">🔥 ${toArNum(stats.streak)}</div><div class="fc-stat-label">أيام متتالية</div></div>
        </div>

        ${summary ? renderTrackerHTML(summary) : ""}

        <section class="section-card">
          <h2>جهّز جلستك اليومية</h2>
          <div class="fc-controls">
            ${isStandalone ? `
              <label class="fc-field">
                <span>الباب</span>
                <select id="fcChFilter">
                  <option value="all" ${SESSION.chapterFilter === "all" ? "selected" : ""}>جميع الأبواب (الترتيب التسلسلي)</option>
                  ${ready.map(c => `<option value="${c.id}" ${SESSION.chapterFilter === c.id ? "selected" : ""}>${c.num} — ${c.shortTitle || c.title}</option>`).join("")}
                </select>
              </label>
            ` : ""}
            <label class="fc-field">
              <span>نوع البطاقة</span>
              <select id="fcCatFilter">
                <option value="all" ${SESSION.catFilter === "all" ? "selected" : ""}>كل الأنواع (${toArNum(allInScope.length)})</option>
                ${allCats.map(cat => `<option value="${cat}" ${SESSION.catFilter === cat ? "selected" : ""}>${cat}</option>`).join("")}
              </select>
            </label>
            <label class="fc-field">
              <span>نظام الجلسة</span>
              <select id="fcLimit">
                <option value="daily25" ${SESSION.limit === "daily25" ? "selected" : ""}>٢٥ يوميًّا (١٠ جديدة + ١٥ مراجعة — تسلسلي)</option>
                <option value="10" ${SESSION.limit === 10 ? "selected" : ""}>١٠ بطاقات (عشوائية)</option>
                <option value="20" ${SESSION.limit === 20 ? "selected" : ""}>٢٠ بطاقة (عشوائية)</option>
                <option value="35" ${SESSION.limit === 35 ? "selected" : ""}>٣٥ بطاقة (مكثّفة)</option>
                <option value="0" ${SESSION.limit === 0 ? "selected" : ""}>الكل دفعة واحدة</option>
              </select>
            </label>
            <label class="fc-check">
              <input type="checkbox" id="fcCram" ${SESSION.cramMode ? "checked" : ""}>
              <span>وضع المراجعة الحرّة (كل البطاقات حتى غير المستحقة اليوم)</span>
            </label>
          </div>
          <div class="fc-start-row">
            <button class="btn btn-primary" id="fcStartBtn" ${plannedCount ? "" : "disabled"}>
              ▶ ابدأ الجلسة (${toArNum(plannedCount)} بطاقة${SESSION.limit === "daily25" && !SESSION.cramMode ? ` • ${toArNum(dailyPlan.pickedNewCount)} جديدة + ${toArNum(dailyPlan.pickedOldCount)} مراجعة` : ""})
            </button>
            ${(!SESSION.cramMode && dailyPlan.totalNewLeft > 0) ? `<button class="btn btn-green" id="fcMoreNewBtn">+١٠ جديدة (دراسة إضافية)</button>` : ""}
            ${leechesInScope.length ? `<button class="btn btn-outline leech-btn" id="fcDrillLeechesBtn">⚠️ الكلمات الصعبة (${toArNum(leechesInScope.length)})</button>` : ""}
            <button class="btn btn-outline" id="fcPrintDeckBtn">🖨️ طباعة البطاقات (قصّ ومذاكرة)</button>
            <button class="btn btn-outline" id="fcResetBtn" style="color:var(--copper)">↺ إعادة تصفير الجدولة</button>
          </div>
          ${(!SESSION.cramMode && SESSION.limit === "daily25" && !dailyPlan.queue.length) ? `<div class="def-box" style="margin-top:0.85rem">ما شاء الله! أنهيت خطة اليوم (<strong>${toArNum(stats.newToday)}</strong> جديدة + <strong>${toArNum(stats.oldToday)}</strong> مراجعة). اضغط <strong>«+١٠ جديدة»</strong> إن أردت التقدّم أكثر، أو عُد غدًا لمراجعة ١٥ قديمة + ١٠ جديدة!</div>` : ""}
          ${(!SESSION.cramMode && SESSION.limit !== "daily25" && !dueInScope.length) ? `<div class="def-box" style="margin-top:0.85rem">ما شاء الله! أنهيت جميع البطاقات المستحقة اليوم في هذا النطاق. يمكنك تفعيل <strong>«وضع المراجعة الحرّة»</strong> لو أردت الاستزادة.</div>` : ""}
          <p class="fc-hint">اختصارات لوحة المفاتيح أثناء الجلسة: <strong>Space</strong> لقلب البطاقة • <strong>١</strong> إعادة • <strong>٢</strong> صعب • <strong>٣</strong> جيد • <strong>٤</strong> سهل.</p>
        </section>
      `;

      const chSel = container.querySelector("#fcChFilter");
      if (chSel) chSel.addEventListener("change", () => { SESSION.chapterFilter = chSel.value; renderCurrentDeck(container, isStandalone); });
      container.querySelector("#fcCatFilter").addEventListener("change", e => { SESSION.catFilter = e.target.value; renderCurrentDeck(container, isStandalone); });
      container.querySelector("#fcLimit").addEventListener("change", e => {
        SESSION.limit = e.target.value === "daily25" ? "daily25" : parseInt(e.target.value, 10);
        renderCurrentDeck(container, isStandalone);
      });
      container.querySelector("#fcCram").addEventListener("change", e => { SESSION.cramMode = e.target.checked; renderCurrentDeck(container, isStandalone); });
      container.querySelector("#fcStartBtn").addEventListener("click", () => startSession({ container, isStandalone }));
      const mn = container.querySelector("#fcMoreNewBtn");
      if (mn) mn.addEventListener("click", () => startSession({ container, isStandalone, extraNew: 10 }));
      const dl = container.querySelector("#fcDrillLeechesBtn");
      if (dl) dl.addEventListener("click", () => {
        if (!leechesInScope.length) return;
        SESSION.queue = leechesInScope.slice();
        SESSION.doneInSession = 0;
        SESSION.flipped = false;
        SESSION.active = true;
        SESSION.leechToast = "";
        renderCurrentDeck(container, isStandalone);
      });
      container.querySelector("#fcPrintDeckBtn").addEventListener("click", () => printFlashcards(allInScope));
      container.querySelector("#fcResetBtn").addEventListener("click", () => {
        if (confirm("هل تريد فعلًا تصفير جدولة جميع البطاقات والبدء من جديد؟")) {
          localStorage.removeItem(STORE_KEY);
          localStorage.removeItem(STATS_KEY);
          renderCurrentDeck(container, isStandalone);
        }
      });
      container.querySelectorAll("[data-fc-jump-ch]").forEach(btn => {
        btn.addEventListener("click", () => {
          SESSION.chapterFilter = btn.dataset.fcJumpCh;
          renderCurrentDeck(container, isStandalone);
        });
      });
      return;
    }

    // شاشة انتهاء الجلسة
    if (!SESSION.queue.length) {
      const sumDone = isStandalone ? getProgressSummary() : null;
      container.innerHTML = `
        <section class="section-card" style="text-align:center;padding:2.2rem 1.5rem">
          <div style="font-size:2.6rem">🎉</div>
          <h2 style="border:none;margin-bottom:0.3rem">بارك الله فيك! أنهيت الجلسة بنجاح</h2>
          <p>راجعتَ في هذه الجلسة <strong>${toArNum(SESSION.doneInSession)}</strong> بطاقة • حصيلة اليوم: <strong>${toArNum(stats.newToday)}</strong> جديدة + <strong>${toArNum(stats.oldToday)}</strong> مراجعة = <strong>${toArNum(revToday)}</strong> (سلسلة الأيام: <strong>${toArNum(stats.streak)}</strong>).</p>
          ${sumDone && sumDone.current ? `<p style="color:var(--muted)">أتممتَ <strong>${toArNum(sumDone.completedCount)}</strong> بابًا • الحالي: <strong>${escapeHtml(sumDone.current.title)} (${toArNum(sumDone.current.pct)}%)</strong>${sumDone.next ? ` • التالي: <strong>${escapeHtml(sumDone.next.title)}</strong>` : ""}</p>` : ""}
          <div style="display:flex;justify-content:center;gap:0.6rem;flex-wrap:wrap;margin-top:1rem">
            ${SESSION.lastUndo ? `<button class="btn btn-outline fc-undo-btn" id="fcUndoBtn">↶ تراجع عن آخر بطاقة (Z)</button>` : ""}
            ${dailyPlan.totalNewLeft > 0 ? `<button class="btn btn-green" id="fcSessionMoreNew">+١٠ بطاقات جديدة (زيادة اليوم)</button>` : ""}
            <button class="btn btn-primary" id="fcNewBtn">العودة للمتتبّع والإعدادات</button>
          </div>
        </section>
      `;
      const ubDone = container.querySelector("#fcUndoBtn");
      if (ubDone) ubDone.addEventListener("click", undoLastRating);
      const sm = container.querySelector("#fcSessionMoreNew");
      if (sm) sm.addEventListener("click", () => startSession({ container, isStandalone, extraNew: 10 }));
      container.querySelector("#fcNewBtn").addEventListener("click", () => {
        SESSION.active = false;
        renderCurrentDeck(container, isStandalone);
      });
      return;
    }

    // البطاقة الحالية
    const card = SESSION.queue[0];
    const total = SESSION.doneInSession + SESSION.queue.length;
    const pct = total ? Math.round((SESSION.doneInSession / total) * 100) : 0;
    const kindTag = card._isNew === true
      ? `<span class="fc-tag-new">جديدة</span>`
      : (card._isNew === false ? `<span class="fc-tag-old">مراجعة قديمة</span>` : "");

    container.innerHTML = `
      <div class="fc-session-bar">
        <div style="display:flex;gap:0.35rem;align-items:center">
          <button class="btn btn-outline" id="fcExitBtn">← إنهاء الجلسة</button>
          ${SESSION.lastUndo ? `<button class="btn btn-outline fc-undo-btn" id="fcUndoBtn" title="تراجع عن آخر تقييم (Z)">↶ تراجع</button>` : ""}
        </div>
        <div class="fc-session-prog">
          <span>تقدّم الجلسة: ${toArNum(SESSION.doneInSession)} / ${toArNum(total)}</span>
          <div class="progress-bar" style="width:160px"><div class="progress-fill" style="width:${pct}%"></div></div>
        </div>
        <div style="display:flex;gap:0.35rem;align-items:center">${kindTag}<span class="fc-badge-cat">${card.cat}</span></div>
      </div>
      ${SESSION.leechToast ? `<div class="fc-leech-toast">${escapeHtml(SESSION.leechToast)}</div>` : ""}

      <div class="fc-stage">
        <div class="fc-card ${SESSION.flipped ? "is-flipped" : ""}" id="fcCardEl" role="button" tabindex="0">
          <div class="fc-face fc-front">
            <div class="fc-meta">الباب ${card.chNum} — ${card.chTitle} • <span>${card.cat}</span></div>
            <div class="fc-content">${card.front}</div>
            <div class="fc-tap-hint">اضغط على البطاقة أو زر المسافة (Space) لإظهار الجواب</div>
          </div>
          <div class="fc-face fc-back">
            <div class="fc-meta">الإجابة النموذجية • <span>الباب ${card.chNum} — ${card.chTitle}</span></div>
            <div class="fc-content fc-back-text">${card.back}</div>
            ${card.ref ? `<div class="fc-ref">المرجع: ${card.ref}</div>` : ""}
            <div class="fc-note-box" data-stop-flip="1">
              <label for="fcCardNoteIn">📝 ملاحظتي الخاصة (تُحفظ وتتزامن مع السحابة):</label>
              <div class="fc-note-row">
                <input type="text" id="fcCardNoteIn" value="${escapeHtml(window.SD_UTILS && window.SD_UTILS.getCardNote ? window.SD_UTILS.getCardNote(`m:${card.id}`) : "")}" placeholder="اكتب تنبيه الشيخ أو رابط حفظ خاص بك...">
                <button type="button" class="btn btn-outline mem-xs-btn" id="fcSaveNoteBtn">حفظ</button>
              </div>
            </div>
          </div>
        </div>
      </div>
      ${SESSION.flipped ? `<div class="fc-swipe-hint no-print">على الموبايل: اسحب يمينًا = <strong>جيد ✓</strong> • يسارًا = <strong>إعادة ↺</strong></div>` : ""}

      <div class="fc-rating-bar ${SESSION.flipped ? "" : "hidden"}" id="fcRatingBar">
        <button class="rate-btn r-again" data-rate="1"><strong>١ • إعادة</strong><small>${nextLabel(card.id, 1)}</small></button>
        <button class="rate-btn r-hard" data-rate="2"><strong>٢ • صعب</strong><small>${nextLabel(card.id, 2)}</small></button>
        <button class="rate-btn r-good" data-rate="3"><strong>٣ • جيد</strong><small>${nextLabel(card.id, 3)}</small></button>
        <button class="rate-btn r-easy" data-rate="4"><strong>٤ • سهل جدًّا</strong><small>${nextLabel(card.id, 4)}</small></button>
      </div>
      ${!SESSION.flipped ? `<div style="text-align:center;margin-top:0.9rem"><button class="btn btn-primary" id="fcFlipBtn">↻ إظهار الإجابة</button></div>` : ""}
    `;

    const doFlip = () => {
      SESSION.flipped = !SESSION.flipped;
      const el = container.querySelector("#fcCardEl");
      if (el) el.classList.toggle("is-flipped", SESSION.flipped);
      const rb = container.querySelector("#fcRatingBar");
      if (rb) rb.classList.toggle("hidden", !SESSION.flipped);
      const fb = container.querySelector("#fcFlipBtn");
      if (fb) fb.parentElement.classList.toggle("hidden", SESSION.flipped);
    };

    const cardEl = container.querySelector("#fcCardEl");
    cardEl.addEventListener("click", e => {
      if (e.target && e.target.closest && e.target.closest('[data-stop-flip="1"]')) return;
      doFlip();
    });
    const noteSaveBtn = container.querySelector("#fcSaveNoteBtn");
    const noteInput = container.querySelector("#fcCardNoteIn");
    if (noteSaveBtn && noteInput) {
      const saveNote = () => {
        if (window.SD_UTILS && window.SD_UTILS.setCardNote) {
          window.SD_UTILS.setCardNote(`m:${card.id}`, noteInput.value);
          if (window.SD_UTILS.toast) window.SD_UTILS.toast("📝 تم حفظ ملاحظتك على البطاقة!", "ok", 1800);
        }
      };
      noteSaveBtn.addEventListener("click", saveNote);
      noteInput.addEventListener("keydown", e => { if (e.key === "Enter") { e.preventDefault(); saveNote(); } });
    }
    // إيماءات السحب على الموبايل (يمين = جيد | يسار = إعادة)
    let swX = 0, swY = 0, swActive = false;
    cardEl.addEventListener("touchstart", e => {
      if (!SESSION.flipped || !e.touches || !e.touches[0]) return;
      if (e.target && e.target.closest && e.target.closest('[data-stop-flip="1"]')) return;
      swX = e.touches[0].clientX; swY = e.touches[0].clientY; swActive = true;
    }, { passive: true });
    cardEl.addEventListener("touchend", e => {
      if (!swActive || !SESSION.flipped || !e.changedTouches || !e.changedTouches[0]) return;
      swActive = false;
      const dx = e.changedTouches[0].clientX - swX;
      const dy = e.changedTouches[0].clientY - swY;
      if (Math.abs(dx) < 80 || Math.abs(dy) > Math.abs(dx)) return;
      rateCurrent(dx > 0 ? 3 : 1);
    }, { passive: true });
    const fb = container.querySelector("#fcFlipBtn");
    if (fb) fb.addEventListener("click", doFlip);

    container.querySelector("#fcExitBtn").addEventListener("click", () => {
      SESSION.active = false;
      SESSION.leechToast = "";
      SESSION.lastUndo = null;
      renderCurrentDeck(container, isStandalone);
    });
    const ub = container.querySelector("#fcUndoBtn");
    if (ub) ub.addEventListener("click", undoLastRating);

    container.querySelectorAll(".rate-btn").forEach(btn => {
      btn.addEventListener("click", () => rateCurrent(parseInt(btn.dataset.rate, 10)));
    });
  }

  function undoLastRating() {
    const u = SESSION.lastUndo;
    if (!u || !SESSION.active) return;
    const srs = loadSRS();
    if (u.hadPrevSRS) srs[u.card.id] = u.prevSRS;
    else delete srs[u.card.id];
    saveSRS(srs);
    saveStats(u.prevStats);
    if (u.reinsertedPos !== null && u.reinsertedPos >= 0 && u.reinsertedPos < SESSION.queue.length && SESSION.queue[u.reinsertedPos] === u.card) {
      SESSION.queue.splice(u.reinsertedPos, 1);
    }
    SESSION.queue.unshift(u.card);
    SESSION.doneInSession = u.doneBefore;
    SESSION.flipped = true;
    SESSION.leechToast = "";
    SESSION.lastUndo = null;
    if (window.SD_UTILS && window.SD_UTILS.toast) window.SD_UTILS.toast("↶ تم التراجع عن آخر تقييم.", "ok", 2000);
    renderCurrentDeck(SESSION.inlineContainer, SESSION.isStandalone);
  }

  function rateCurrent(rating) {
    if (!SESSION.active || !SESSION.queue.length) return;
    const card = SESSION.queue.shift();
    const srsBefore = loadSRS();
    const hadPrevSRS = Object.prototype.hasOwnProperty.call(srsBefore, card.id);
    const prevSRS = hadPrevSRS ? Object.assign({}, srsBefore[card.id]) : null;
    const prevStats = Object.assign({}, loadStats());
    const doneBefore = SESSION.doneInSession;
    const updated = applyRating(card.id, rating);
    SESSION.leechToast = "";
    if (rating === 1 && (updated.lapses || 0) >= LEECH_THRESHOLD) {
      const qClean = stripHtml(card.front).slice(0, 72);
      const title = `بطاقة متكررة الخطأ (${card.chTitle}): ${qClean}${qClean.length >= 72 ? "…" : ""}`;
      const note = `رُصدت تلقائيًّا بعد ${toArNum(updated.lapses)} أخطاء — تحتاج تركيزًا وتثبيتًا`;
      if (window.SD_PLANNER && window.SD_PLANNER.addLeechTask) {
        window.SD_PLANNER.addLeechTask(`matn:${card.id}`, title, note, "flashcards");
      }
      SESSION.leechToast = `⚠️ رُصدت بطاقة صعبة (${toArNum(updated.lapses)} أخطاء) وأُضيفت تلقائيًّا إلى مهامك للتثبيت!`;
    }
    let reinsertedPos = null;
    if (rating === 1) {
      // إعادة إدراج البطاقة بعد ٣ بطاقات في نفس الجلسة
      reinsertedPos = Math.min(3, SESSION.queue.length);
      SESSION.queue.splice(reinsertedPos, 0, card);
    } else {
      SESSION.doneInSession += 1;
    }
    SESSION.lastUndo = { card, hadPrevSRS, prevSRS, prevStats, doneBefore, reinsertedPos };
    SESSION.flipped = false;
    renderCurrentDeck(SESSION.inlineContainer, SESSION.isStandalone);
  }

  function printFlashcards(cards) {
    const printAllEl = document.getElementById("printAllContainer");
    const html = `
      <div class="print-fc-header">
        <h1>بطاقات المراجعة اليومية (فلاش كاردز) — الشاطبية والدرة</h1>
        <p>إجمالي البطاقات: ${toArNum(cards.length)} بطاقة • يمكنك طباعة هذه الصفحات وقصّ البطاقات للمذاكرة اليومية.</p>
      </div>
      <div class="print-fc-grid">
        ${cards.map(c => `
          <div class="print-fc-item">
            <div class="print-fc-meta">الباب ${c.chNum} • ${c.cat}</div>
            <div class="print-fc-q">${c.front}</div>
            <div class="print-fc-a"><strong>ج:</strong> ${c.back}</div>
          </div>
        `).join("")}
      </div>
    `;
    printAllEl.innerHTML = html;
    document.body.classList.remove("print-study-only");
    document.body.classList.add("print-all-mode");
    setTimeout(() => window.print(), 150);
  }

  function updateDueBadge() {
    const el = document.getElementById("dueBadge");
    if (!el) return;
    const plan = buildDailyQueue(getAllCards("all", "all"), 0);
    el.textContent = toArNum(plan.queue.length);
  }

  // اختصارات لوحة المفاتيح
  document.addEventListener("keydown", e => {
    if (!SESSION.active || !SESSION.inlineContainer || !document.body.contains(SESSION.inlineContainer)) return;
    if (["INPUT", "TEXTAREA", "SELECT"].includes((e.target || {}).tagName)) return;
    if (e.code === "Space") {
      e.preventDefault();
      SESSION.flipped = !SESSION.flipped;
      const el = SESSION.inlineContainer.querySelector("#fcCardEl");
      if (el) el.classList.toggle("is-flipped", SESSION.flipped);
      const rb = SESSION.inlineContainer.querySelector("#fcRatingBar");
      if (rb) rb.classList.toggle("hidden", !SESSION.flipped);
      const fb = SESSION.inlineContainer.querySelector("#fcFlipBtn");
      if (fb) fb.parentElement.classList.toggle("hidden", SESSION.flipped);
    } else if (SESSION.flipped && ["1", "2", "3", "4"].includes(e.key)) {
      rateCurrent(parseInt(e.key, 10));
    } else if ((e.key === "z" || e.key === "Z" || e.key === "ئ") && SESSION.lastUndo) {
      e.preventDefault();
      undoLastRating();
    }
  });

  window.SD_FLASH = {
    getAllCards,
    getDueCards,
    getMasteredCount,
    getProgressSummary,
    buildDailyQueue,
    getLeeches,
    getForecast,
    renderForecastHTML,
    updateDueBadge,
    renderStandalone(container) {
      SESSION.active = false;
      SESSION.chapterFilter = "all";
      SESSION.catFilter = "all";
      SESSION.limit = "daily25";
      renderCurrentDeck(container, true);
    },
    renderForChapter(container, chId) {
      SESSION.active = false;
      SESSION.chapterFilter = chId;
      SESSION.catFilter = "all";
      SESSION.limit = "daily25";
      renderCurrentDeck(container, false);
    }
  };
})();
