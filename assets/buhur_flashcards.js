/* =====================================================================
   محرّك الفلاش كاردز اليومي الخاص بـ «البحور الزاخرة في شواهد البدور الزاهرة»
   - نظام تكرار متباعد مستقل SM-2 (مفصول عن فلاش كاردز المتنين!)
   - كل بطاقة تعرض في الإجابة: القراءات العشر + الدليل من الشاطبية والدرة + مفتاح الفهم
   - تصفية حسب: الربع | النوع (فرش / أصول) | المستحقّة اليوم فقط
   - اختصارات: Space للقلب، 1/2/3/4 للتقييم
   - حفظ محلي أوفلاين (localStorage) + طباعة البطاقات PDF
   ===================================================================== */

(function () {
  const STORE_KEY = "sd_bh_srs_v1";
  const STATS_KEY = "sd_bh_stats_v1";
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

  function normCardPart(str) {
    return String(str || "")
      .replace(/<[^>]+>/g, " ")
      .replace(/[\u064B-\u065F\u0670\u0640]/g, "")
      .replace(/[أإآٱ]/g, "ا")
      .replace(/ى/g, "ي")
      .replace(/ة/g, "ه")
      .replace(/[﴿﴾«»\s\-–—:,،.()\[\]]+/g, "")
      .trim()
      .toLowerCase();
  }
  // بصمة ثابتة قصيرة (FNV-1a 32-bit) حتى لا تتغيّر هوية الكارت عند إضافة/فصل كروت في الربع
  function stableCardId(qId, item) {
    const raw = `${qId}|${item.kind || ""}|${normCardPart(item.ayah)}|${normCardPart(item.word)}`;
    let h = 2166136261;
    for (let i = 0; i < raw.length; i++) {
      h ^= raw.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return `bhs:${qId}:${(h >>> 0).toString(16)}`;
  }

  let migratedLegacy = false;
  function migrateLegacyIds(srs) {
    if (migratedLegacy) return srs;
    migratedLegacy = true;
    const qs = getQuarters();
    if (!qs.length) return srs;
    let changed = false;
    qs.forEach(q => {
      (q.items || []).forEach((it, idx) => {
        const oldId = `bh:${q.id}:${idx}`;
        if (Object.prototype.hasOwnProperty.call(srs, oldId)) {
          const newId = stableCardId(q.id, it);
          if (!Object.prototype.hasOwnProperty.call(srs, newId)) {
            srs[newId] = srs[oldId];
          }
          delete srs[oldId];
          changed = true;
        }
      });
    });
    if (changed) saveSRS(srs);
    return srs;
  }

  function loadSRS() {
    try {
      const obj = JSON.parse(localStorage.getItem(STORE_KEY) || "{}");
      return migrateLegacyIds(obj && typeof obj === "object" ? obj : {});
    } catch { return {}; }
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
      const y = new Date();
      y.setDate(y.getDate() - 1);
      const yStr = `${y.getFullYear()}-${String(y.getMonth() + 1).padStart(2, "0")}-${String(y.getDate()).padStart(2, "0")}`;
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

  function applyRating(cardId, rating) {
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
    if (rating === 2) return toArNum(cur.reps === 0 ? 1 : Math.max(1, Math.round(cur.interval * 1.2))) + " يوم";
    if (rating === 3) {
      if (cur.reps === 0) return "يوم واحد";
      if (cur.reps === 1) return "٣ أيام";
      return toArNum(Math.round(cur.interval * cur.ease)) + " يوم";
    }
    if (cur.reps === 0) return "٤ أيام";
    if (cur.reps === 1) return "٧ أيام";
    return toArNum(Math.round(cur.interval * cur.ease * 1.3)) + " يوم";
  }

  function getQuarters() {
    return Array.isArray(window.SD_BUHUR_QUARTERS) ? window.SD_BUHUR_QUARTERS : [];
  }

  function getAllCards(quarterFilter, kindFilter) {
    const cards = [];
    getQuarters().forEach(q => {
      if (quarterFilter && quarterFilter !== "all" && q.id !== quarterFilter) return;
      (q.items || []).forEach(it => {
        if (kindFilter && kindFilter !== "all" && it.kind !== kindFilter) return;
        cards.push({
          id: stableCardId(q.id, it),
          qId: q.id,
          qBadge: q.badge,
          qTitle: q.title,
          kind: it.kind,
          kindLabel: it.kind === "farsh" ? "فرش" : (it.kind === "idgham" ? "إدغام" : (it.kind === "imalah" ? "إمالة" : "أصل")),
          ayah: it.ayah,
          word: it.word,
          readings: it.readings,
          shatRef: it.shatRef || "الشاطبية",
          shatVerse: it.shatVerse || "—",
          durrahRef: it.durrahRef || "الدرة",
          durrahVerse: it.durrahVerse || "—",
          key: it.key || ""
        });
      });
    });
    return cards;
  }

  function getDueCards(cards) {
    const srs = loadSRS();
    const t = todayStr();
    return cards.filter(c => !srs[c.id] || srs[c.id].due <= t);
  }
  function getMasteredCount(cards) {
    const srs = loadSRS();
    return cards.filter(c => srs[c.id] && srs[c.id].interval >= 7).length;
  }
  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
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
      <div class="forecast-box is-buhur">
        <div class="forecast-head">
          <span>${escapeHtml(title || "📅 توقّع مراجعات البحور خلال ٧ أيام")}</span>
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

  function getProgressSummary() {
    const srs = loadSRS();
    const st = loadStats();
    const quarters = getQuarters().map((q, idx) => {
      const items = q.items || [];
      const total = items.length;
      let done = 0;
      items.forEach(it => {
        if (isCardLearned(srs, stableCardId(q.id, it))) done += 1;
      });
      const pct = total ? Math.round((done / total) * 100) : 0;
      const status = (total > 0 && done >= total) ? "done" : (done > 0 ? "in_progress" : "upcoming");
      return {
        id: q.id,
        order: idx + 1,
        badge: q.badge || `ربع ${toArNum(idx + 1)}`,
        shortLabel: q.quarterNum ? `ربع ${toArNum(q.quarterNum)}` : (q.surahRange || q.title),
        surahRange: q.surahRange || "",
        title: q.title || "",
        total,
        done,
        pct,
        status
      };
    });

    const completedQuarters = quarters.filter(q => q.status === "done");
    const inProgress = quarters.filter(q => q.status === "in_progress");
    const upcoming = quarters.filter(q => q.status === "upcoming");
    const current = inProgress[0] || upcoming[0] || null;
    const next = current
      ? (quarters.slice(quarters.indexOf(current) + 1).find(q => q.status !== "done") || null)
      : null;

    const totalCards = quarters.reduce((s, q) => s + q.total, 0);
    const totalDone = quarters.reduce((s, q) => s + q.done, 0);
    const overallPct = totalCards ? Math.round((totalDone / totalCards) * 100) : 0;

    return {
      quarters,
      completedCount: completedQuarters.length,
      totalQuarters: quarters.length,
      completedLabels: completedQuarters.map(q => q.shortLabel),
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
    const donePreview = summary.completedLabels.slice(0, 6).join("، ") +
      (summary.completedLabels.length > 6 ? ` (+${toArNum(summary.completedLabels.length - 6)})` : "");

    return `
      <section class="tracker-card is-buhur no-print">
        <div class="tracker-head">
          <h3 class="tracker-title">📊 متتبّع مسارك في البحور الزاخرة (ربعًا بربع)</h3>
          <span class="tracker-today-pill">اليوم: ${toArNum(summary.today.newDone)}/${toArNum(summary.today.newLimit)} جديدة + ${toArNum(summary.today.oldDone)}/${toArNum(summary.today.oldLimit)} مراجعة = ${toArNum(summary.today.totalDone)}/${toArNum(summary.today.dailyLimit)}</span>
        </div>

        <div class="tracker-summary-row">
          <div class="tracker-kpi">
            <div class="tracker-kpi-label">الأرباع المكتملة</div>
            <div class="tracker-kpi-val is-done">${toArNum(summary.completedCount)} / ${toArNum(summary.totalQuarters)} ربعًا</div>
          </div>
          <div class="tracker-kpi">
            <div class="tracker-kpi-label">إجمالي الشواهد المحفوظة</div>
            <div class="tracker-kpi-val">${toArNum(summary.overallPct)}% (${toArNum(summary.totalDone)}/${toArNum(summary.totalCards)})</div>
          </div>
          <div class="tracker-kpi">
            <div class="tracker-kpi-label">الربع الحالي</div>
            <div class="tracker-kpi-val is-cur">${cur ? `${escapeHtml(cur.shortLabel)} (${toArNum(cur.pct)}%)` : "أتممتَ الكل! 🎉"}</div>
          </div>
        </div>

        ${cur ? `
          <div class="tracker-bar-wrap">
            <div class="tracker-bar-meta">
              <span>تقدّمك في: ${escapeHtml(cur.badge)} — ${escapeHtml(cur.surahRange)}</span>
              <span>${toArNum(cur.pct)}% (${toArNum(cur.done)} / ${toArNum(cur.total)} بطاقة)</span>
            </div>
            <div class="tracker-bar"><div class="tracker-bar-fill" style="width:${cur.pct}%"></div></div>
            <div class="tracker-next-line">التالي بعده: <strong>${nxt ? `${escapeHtml(nxt.badge)} (${escapeHtml(nxt.surahRange)})` : "ختام المصحف الشريف 🎉"}</strong></div>
          </div>
        ` : ""}
        ${summary.completedCount ? `<div class="tracker-done-list">✓ أنهيت: ${escapeHtml(donePreview)}</div>` : ""}

        <div class="tracker-chips">
          ${summary.quarters.map(q => {
            const cls = q.status === "done" ? "is-done" : (cur && q.id === cur.id ? "is-current" : (nxt && q.id === nxt.id ? "is-next" : ""));
            const label = q.status === "done" ? `✓ ${q.shortLabel}` : `${q.shortLabel}${q.pct ? ` (${toArNum(q.pct)}%)` : ""}`;
            return `<button type="button" class="tracker-chip ${cls}" data-bh-jump-q="${q.id}" title="${escapeHtml(q.badge)} — ${escapeHtml(q.surahRange)}: ${q.done}/${q.total}">${escapeHtml(label)}</button>`;
          }).join("")}
        </div>
        ${renderForecastHTML(getForecast(7), "📅 توقّع مراجعات البحور خلال ٧ أيام")}
      </section>
    `;
  }

  const SESSION = {
    container: null,
    activeView: false,
    inSession: false,
    quarterFilter: "all",
    kindFilter: "all",
    mode: "daily25", // daily25 | dueAll | all
    queue: [],
    totalInSession: 0,
    doneInSession: 0,
    flipped: false,
    leechToast: "",
    lastUndo: null
  };

  function renderView(container) {
    if (container) SESSION.container = container;
    if (!SESSION.container) return;
    SESSION.activeView = true;

    const allAll = getAllCards("all", "all");
    const filtered = getAllCards(SESSION.quarterFilter, SESSION.kindFilter);
    const due = getDueCards(filtered);
    const leeches = getLeeches(filtered);
    const dailyPlan = buildDailyQueue(filtered, 0);
    const mastered = getMasteredCount(allAll);
    const st = loadStats();
    const reviewedToday = st.reviewedToday;
    const summary = getProgressSummary();
    const plannedCount = SESSION.mode === "daily25"
      ? dailyPlan.queue.length
      : (SESSION.mode === "dueAll" ? due.length : filtered.length);

    let html = `
      <header class="chapter-header">
        <div class="chapter-kicker">خطة ٢٥ بطاقة يوميًّا (١٠ جديدة تسلسليًّا + ١٥ مراجعة قديمة) • SM-2</div>
        <h1>🌊 فلاش كاردز البحور الزاخرة اليومية</h1>
        <p style="margin:0.25rem 0 0;color:var(--muted)">مراجعة يومية مرتّبة <strong>ربعًا بربع</strong> لشواهد <strong>«البحور الزاخرة»</strong>: ١٠ بطاقات جديدة بالترتيب + ١٥ مراجعة قديمة مستحقّة، مع <strong>الدليل الحرفي من الشاطبية والدرة</strong>.</p>
      </header>

      <div class="fc-stats-grid">
        <div class="fc-stat accent-copper"><div class="fc-stat-num">${toArNum(dailyPlan.pickedNewCount)} + ${toArNum(dailyPlan.pickedOldCount)}</div><div class="fc-stat-label">خطة الآن (جديدة + مراجعة)</div></div>
        <div class="fc-stat accent-green"><div class="fc-stat-num">${toArNum(mastered)}</div><div class="fc-stat-label">متقنة (٧+ أيام)</div></div>
        <div class="fc-stat"><div class="fc-stat-num">${toArNum(reviewedToday)}</div><div class="fc-stat-label">مُراجعة اليوم</div></div>
        <div class="fc-stat"><div class="fc-stat-num">🔥 ${toArNum(st.streak || 0)}</div><div class="fc-stat-label">سلسلة الأيام</div></div>
      </div>

      ${!SESSION.inSession ? renderTrackerHTML(summary) : ""}
    `;

    if (!SESSION.inSession) {
      html += `
        <section class="section-card">
          <h2>إعداد جلسة مراجعة البحور الزاخرة</h2>
          <div class="fc-controls">
            <label class="fc-field">
              <span>الربع</span>
              <select id="bhFcQuarter">
                <option value="all" ${SESSION.quarterFilter === "all" ? "selected" : ""}>جميع الأرباع (الترتيب التسلسلي • ${toArNum(allAll.length)} بطاقة)</option>
                ${getQuarters().map(q => `<option value="${q.id}" ${SESSION.quarterFilter === q.id ? "selected" : ""}>${escapeHtml(q.badge)} — ${escapeHtml(q.surahRange)} (${toArNum((q.items || []).length)})</option>`).join("")}
              </select>
            </label>
            <label class="fc-field">
              <span>النوع</span>
              <select id="bhFcKind">
                <option value="all" ${SESSION.kindFilter === "all" ? "selected" : ""}>الكل (فرش + أصول + مدغم + ممال)</option>
                <option value="farsh" ${SESSION.kindFilter === "farsh" ? "selected" : ""}>فرش الحروف فقط</option>
                <option value="usul" ${SESSION.kindFilter === "usul" ? "selected" : ""}>الأصول فقط</option>
                <option value="idgham" ${SESSION.kindFilter === "idgham" ? "selected" : ""}>المدغم فقط</option>
                <option value="imalah" ${SESSION.kindFilter === "imalah" ? "selected" : ""}>الممال فقط</option>
              </select>
            </label>
            <label class="fc-field">
              <span>نظام الجلسة</span>
              <select id="bhFcMode">
                <option value="daily25" ${SESSION.mode === "daily25" ? "selected" : ""}>٢٥ يوميًّا (١٠ جديدة + ١٥ مراجعة — تسلسلي)</option>
                <option value="dueAll" ${SESSION.mode === "dueAll" ? "selected" : ""}>كل المستحقّة اليوم (${toArNum(due.length)})</option>
                <option value="all" ${SESSION.mode === "all" ? "selected" : ""}>مراجعة حرّة لكل النطاق (${toArNum(filtered.length)})</option>
              </select>
            </label>
          </div>
          <div class="fc-start-row">
            <button type="button" class="btn btn-primary" id="bhFcStartBtn" ${plannedCount ? "" : "disabled"}>
              🌊 ابدأ المراجعة الآن (${toArNum(plannedCount)} بطاقة${SESSION.mode === "daily25" ? ` • ${toArNum(dailyPlan.pickedNewCount)} جديدة + ${toArNum(dailyPlan.pickedOldCount)} مراجعة` : ""})
            </button>
            ${(SESSION.mode === "daily25" && dailyPlan.totalNewLeft > 0) ? `<button type="button" class="btn btn-green" id="bhFcMoreNewBtn">+١٠ جديدة (دراسة إضافية)</button>` : ""}
            ${leeches.length ? `<button type="button" class="btn btn-outline leech-btn" id="bhFcDrillLeechesBtn">⚠️ الكلمات الصعبة (${toArNum(leeches.length)})</button>` : ""}
            <button type="button" class="btn btn-outline" id="bhFcPrintBtn">🖨️ طباعة هذه البطاقات PDF</button>
            <button type="button" class="btn btn-outline" style="color:#b91c1c" id="bhFcResetBtn">↺ تصفير تقدّم البحور</button>
          </div>
          ${(SESSION.mode === "daily25" && !dailyPlan.queue.length) ? `<div class="def-box" style="margin-top:0.85rem">ما شاء الله! أنهيت خطة اليوم في البحور (<strong>${toArNum(st.newToday)}</strong> جديدة + <strong>${toArNum(st.oldToday)}</strong> مراجعة). اضغط <strong>«+١٠ جديدة»</strong> للتقدّم أكثر أو عُد غدًا!</div>` : ""}
          <div class="fc-hint">اختصارات أثناء المراجعة: اضغط <strong>Space</strong> لإظهار الإجابة والدليل، ثم <strong>1</strong> إعادة • <strong>2</strong> صعب • <strong>3</strong> جيد • <strong>4</strong> سهل.</div>
        </section>
      `;
    } else if (!SESSION.queue.length) {
      html += `
        <section class="section-card mem-done-card">
          <div class="mem-done-icon">🎉</div>
          <h2>أتممت مراجعة بطاقات البحور الزاخرة!</h2>
          <p class="mem-done-sub">راجعت <strong>${toArNum(SESSION.doneInSession)}</strong> بطاقة • حصيلة اليوم: <strong>${toArNum(st.newToday)}</strong> جديدة + <strong>${toArNum(st.oldToday)}</strong> مراجعة.</p>
          <p style="color:var(--muted);margin-top:0">أتممتَ <strong>${toArNum(summary.completedCount)}</strong> ربعًا${summary.current ? ` • الحالي: <strong>${escapeHtml(summary.current.badge)} (${toArNum(summary.current.pct)}%)</strong>` : ""}${summary.next ? ` • التالي: <strong>${escapeHtml(summary.next.badge)}</strong>` : ""}</p>
          <div class="mem-start-actions">
            ${SESSION.lastUndo ? `<button type="button" class="btn btn-outline fc-undo-btn" id="bhFcUndoBtn">↶ تراجع عن آخر كلمة (Z)</button>` : ""}
            ${dailyPlan.totalNewLeft > 0 ? `<button type="button" class="btn btn-green" id="bhFcSessionMoreNew">+١٠ بطاقات جديدة (زيادة اليوم)</button>` : ""}
            <button type="button" class="btn btn-primary" id="bhFcBackBtn">العودة للمتتبّع والأرباع</button>
          </div>
        </section>
      `;
    } else {
      const card = SESSION.queue[0];
      const pct = SESSION.totalInSession ? Math.min(100, Math.round((SESSION.doneInSession / SESSION.totalInSession) * 100)) : 0;
      const kindTag = card._isNew === true
        ? `<span class="fc-tag-new">جديدة</span>`
        : (card._isNew === false ? `<span class="fc-tag-old">مراجعة قديمة</span>` : "");
      html += `
        <div class="fc-session-bar no-print">
          <div style="display:flex;gap:0.35rem;align-items:center">
            <button type="button" class="btn btn-outline mem-sm-btn" id="bhFcBackBtn">→ إنهاء الجلسة</button>
            ${SESSION.lastUndo ? `<button type="button" class="btn btn-outline mem-sm-btn fc-undo-btn" id="bhFcUndoBtn" title="تراجع عن آخر تقييم (Z)">↶ تراجع</button>` : ""}
          </div>
          <div class="fc-session-prog">
            <span>${toArNum(SESSION.doneInSession + 1)} / ${toArNum(SESSION.totalInSession)}</span>
            ${kindTag}
            <span class="bh-kind-badge ${card.kind}">${card.kindLabel}</span>
            <span class="bh-ayah-tag">${escapeHtml(card.qBadge)} • ${escapeHtml(card.ayah)}</span>
          </div>
        </div>
        <div class="mem-rep-bar" style="margin-bottom:1rem"><div class="mem-rep-fill" style="width:${pct}%"></div></div>
        ${SESSION.leechToast ? `<div class="fc-leech-toast">${escapeHtml(SESSION.leechToast)}</div>` : ""}

        <section class="mem-stage-card ${card.kind === "farsh" ? "is-durrah" : "is-shat"}">
          <div class="bh-quiz-q">
            <div class="bh-ayah-tag" style="display:inline-block;margin-bottom:0.45rem">${escapeHtml(card.qBadge)} • ${escapeHtml(card.ayah)}</div>
            <h2 class="bh-word" style="font-size:1.68rem">${card.word}</h2>
            <p style="color:var(--muted);margin:0.35rem 0 0">اذكر قراءات العشرة في هذا الموضع مع <strong>الدليل من الشاطبية والدرة</strong>.</p>
          </div>

          <div class="${SESSION.flipped ? "" : "hidden"}" id="bhFcAnswer">
            <div class="bh-quiz-a">
              <div class="bh-readings">${card.readings}</div>
              <div class="bh-evidence-grid">
                <div class="bh-ev shat">
                  <div class="bh-ev-head">📘 ${escapeHtml(card.shatRef)}</div>
                  <div class="bh-ev-verse">${escapeHtml(card.shatVerse)}</div>
                </div>
                <div class="bh-ev durrah">
                  <div class="bh-ev-head">📙 ${escapeHtml(card.durrahRef)}</div>
                  <div class="bh-ev-verse">${escapeHtml(card.durrahVerse)}</div>
                </div>
              </div>
              ${card.key ? `<div class="bh-key-note"><strong>مفتاح الفهم من البيت:</strong> ${card.key}</div>` : ""}
              <div class="fc-note-box">
                <label for="bhCardNoteIn">📝 ملاحظتي الخاصة (تُحفظ وتتزامن مع السحابة):</label>
                <div class="fc-note-row">
                  <input type="text" id="bhCardNoteIn" value="${escapeHtml(window.SD_UTILS && window.SD_UTILS.getCardNote ? window.SD_UTILS.getCardNote(`b:${card.id}`) : "")}" placeholder="اكتب تنبيه الشيخ أو رابط حفظ خاص بهذه الكلمة...">
                  <button type="button" class="btn btn-outline mem-xs-btn" id="bhSaveNoteBtn">حفظ</button>
                </div>
              </div>
            </div>
            <div class="fc-swipe-hint no-print">على الموبايل: اسحب يمينًا = <strong>جيد ✓</strong> • يسارًا = <strong>إعادة ↺</strong></div>
            <div class="fc-rating-bar" style="margin-top:0.65rem">
              <button type="button" class="rate-btn r-again" data-bh-rate="1"><strong>إعادة</strong><small>1 • ${nextLabel(card.id, 1)}</small></button>
              <button type="button" class="rate-btn r-hard" data-bh-rate="2"><strong>صعب</strong><small>2 • ${nextLabel(card.id, 2)}</small></button>
              <button type="button" class="rate-btn r-good" data-bh-rate="3"><strong>جيد</strong><small>3 • ${nextLabel(card.id, 3)}</small></button>
              <button type="button" class="rate-btn r-easy" data-bh-rate="4"><strong>سهل</strong><small>4 • ${nextLabel(card.id, 4)}</small></button>
            </div>
          </div>

          <div class="${SESSION.flipped ? "hidden" : ""} mem-start-actions" id="bhFcFlipWrap" style="margin-top:1.2rem">
            <button type="button" class="btn btn-primary mem-btn-lg" id="bhFcFlipBtn">إظهار الإجابة والدليل من المتنين (Space)</button>
          </div>
        </section>
      `;
    }

    SESSION.container.innerHTML = html;
    bindEvents();
    updateDueBadge();
  }

  function undoLastRating() {
    const u = SESSION.lastUndo;
    if (!u || !SESSION.inSession) return;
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
    renderView();
  }

  function rateCurrent(rating) {
    if (!SESSION.inSession || !SESSION.queue.length) return;
    const card = SESSION.queue.shift();
    const srsBefore = loadSRS();
    const hadPrevSRS = Object.prototype.hasOwnProperty.call(srsBefore, card.id);
    const prevSRS = hadPrevSRS ? Object.assign({}, srsBefore[card.id]) : null;
    const prevStats = Object.assign({}, loadStats());
    const doneBefore = SESSION.doneInSession;
    const updated = applyRating(card.id, rating);
    SESSION.leechToast = "";
    if (rating === 1 && (updated.lapses || 0) >= LEECH_THRESHOLD) {
      const wClean = stripHtml(card.word);
      const title = `كلمة صعبة (البحور • ${card.ayah}): ${wClean}`;
      const note = `رُصدت تلقائيًّا بعد ${toArNum(updated.lapses)} أخطاء — ${card.qBadge}`;
      if (window.SD_PLANNER && window.SD_PLANNER.addLeechTask) {
        window.SD_PLANNER.addLeechTask(`bh:${card.id}`, title, note, "buhur-flash");
      }
      SESSION.leechToast = `⚠️ رُصدت كلمة صعبة (${toArNum(updated.lapses)} أخطاء) وأُضيفت تلقائيًّا إلى مهامك للتثبيت!`;
    }
    let reinsertedPos = null;
    if (rating === 1) {
      reinsertedPos = Math.min(3, SESSION.queue.length);
      SESSION.queue.splice(reinsertedPos, 0, card);
    } else {
      SESSION.doneInSession += 1;
    }
    SESSION.lastUndo = { card, hadPrevSRS, prevSRS, prevStats, doneBefore, reinsertedPos };
    SESSION.flipped = false;
    renderView();
  }

  function printCards(cards) {
    const printAllEl = document.getElementById("printAllContainer");
    printAllEl.innerHTML = `
      <div class="print-fc-header">
        <h1>فلاش كاردز البحور الزاخرة (مع الدليل من الشاطبية والدرة)</h1>
        <p>إجمالي البطاقات: ${toArNum(cards.length)} بطاقة.</p>
      </div>
      <div class="print-fc-grid">
        ${cards.map(c => `
          <div class="print-fc-item">
            <div class="print-fc-meta">${escapeHtml(c.qBadge)} • ${c.kindLabel} • ${escapeHtml(c.ayah)}</div>
            <div class="print-fc-q">${c.word}</div>
            <div class="print-fc-a">
              <div>${c.readings}</div>
              <div style="margin-top:2mm;color:#13293d"><strong>الشاطبية:</strong> ${escapeHtml(c.shatVerse)}</div>
              <div style="margin-top:1mm;color:#7c5624"><strong>الدرة:</strong> ${escapeHtml(c.durrahVerse)}</div>
            </div>
          </div>
        `).join("")}
      </div>
    `;
    document.body.classList.remove("print-study-only");
    document.body.classList.add("print-all-mode");
    setTimeout(() => window.print(), 150);
  }

  function bindEvents() {
    const c = SESSION.container;
    if (!c) return;

    const qSel = c.querySelector("#bhFcQuarter");
    if (qSel) qSel.addEventListener("change", () => { SESSION.quarterFilter = qSel.value; renderView(); });
    const kSel = c.querySelector("#bhFcKind");
    if (kSel) kSel.addEventListener("change", () => { SESSION.kindFilter = kSel.value; renderView(); });
    const mSel = c.querySelector("#bhFcMode");
    if (mSel) mSel.addEventListener("change", () => { SESSION.mode = mSel.value; renderView(); });

    const start = (extraNew) => {
      const filtered = getAllCards(SESSION.quarterFilter, SESSION.kindFilter);
      let list;
      if (extraNew) {
        const st = loadStats();
        st.bonusNew = (st.bonusNew || 0) + extraNew;
        saveStats(st);
        list = buildDailyQueue(filtered, extraNew).queue;
      } else if (SESSION.mode === "daily25") {
        list = buildDailyQueue(filtered, 0).queue;
      } else if (SESSION.mode === "dueAll") {
        list = shuffle(getDueCards(filtered));
      } else {
        list = shuffle(filtered);
      }
      if (!list.length) return;
      SESSION.queue = list;
      SESSION.totalInSession = list.length;
      SESSION.doneInSession = 0;
      SESSION.flipped = false;
      SESSION.leechToast = "";
      SESSION.lastUndo = null;
      SESSION.inSession = true;
      renderView();
    };
    const sb = c.querySelector("#bhFcStartBtn");
    if (sb) sb.addEventListener("click", () => start(0));
    const mn = c.querySelector("#bhFcMoreNewBtn");
    if (mn) mn.addEventListener("click", () => start(10));
    const dl = c.querySelector("#bhFcDrillLeechesBtn");
    if (dl) dl.addEventListener("click", () => {
      const leeches = getLeeches(getAllCards(SESSION.quarterFilter, SESSION.kindFilter));
      if (!leeches.length) return;
      SESSION.queue = leeches.slice();
      SESSION.totalInSession = SESSION.queue.length;
      SESSION.doneInSession = 0;
      SESSION.flipped = false;
      SESSION.leechToast = "";
      SESSION.lastUndo = null;
      SESSION.inSession = true;
      renderView();
    });
    const smn = c.querySelector("#bhFcSessionMoreNew");
    if (smn) smn.addEventListener("click", () => start(10));

    c.querySelectorAll("[data-bh-jump-q]").forEach(btn => {
      btn.addEventListener("click", () => {
        SESSION.quarterFilter = btn.dataset.bhJumpQ;
        renderView();
      });
    });

    const pr = c.querySelector("#bhFcPrintBtn");
    if (pr) pr.addEventListener("click", () => printCards(getAllCards(SESSION.quarterFilter, SESSION.kindFilter)));

    const rs = c.querySelector("#bhFcResetBtn");
    if (rs) rs.addEventListener("click", () => {
      if (confirm("هل تريد تصفير تقدّم مراجعة بطاقات البحور الزاخرة؟")) {
        localStorage.removeItem(STORE_KEY);
        localStorage.removeItem(STATS_KEY);
        renderView();
      }
    });

    const bb = c.querySelector("#bhFcBackBtn");
    if (bb) bb.addEventListener("click", () => { SESSION.inSession = false; SESSION.leechToast = ""; SESSION.lastUndo = null; renderView(); });
    const ub = c.querySelector("#bhFcUndoBtn");
    if (ub) ub.addEventListener("click", undoLastRating);

    const fb = c.querySelector("#bhFcFlipBtn");
    if (fb) fb.addEventListener("click", () => { SESSION.flipped = true; renderView(); });

    c.querySelectorAll("[data-bh-rate]").forEach(b => {
      b.addEventListener("click", () => rateCurrent(parseInt(b.dataset.bhRate, 10)));
    });
    const noteSaveBtn = c.querySelector("#bhSaveNoteBtn");
    const noteInput = c.querySelector("#bhCardNoteIn");
    if (noteSaveBtn && noteInput && SESSION.queue.length) {
      const cid = SESSION.queue[0].id;
      const saveNote = () => {
        if (window.SD_UTILS && window.SD_UTILS.setCardNote) {
          window.SD_UTILS.setCardNote(`b:${cid}`, noteInput.value);
          if (window.SD_UTILS.toast) window.SD_UTILS.toast("📝 تم حفظ ملاحظتك على الكلمة!", "ok", 1800);
        }
      };
      noteSaveBtn.addEventListener("click", saveNote);
      noteInput.addEventListener("keydown", e => { if (e.key === "Enter") { e.preventDefault(); saveNote(); } });
    }
    // إيماءات السحب على الموبايل لبطاقة البحور (يمين = جيد | يسار = إعادة)
    const stageEl = c.querySelector(".mem-stage-card");
    if (stageEl && SESSION.inSession && SESSION.flipped) {
      let swX = 0, swY = 0, swActive = false;
      stageEl.addEventListener("touchstart", e => {
        if (!e.touches || !e.touches[0]) return;
        if (e.target && e.target.closest && e.target.closest(".fc-note-box, button, input")) return;
        swX = e.touches[0].clientX; swY = e.touches[0].clientY; swActive = true;
      }, { passive: true });
      stageEl.addEventListener("touchend", e => {
        if (!swActive || !e.changedTouches || !e.changedTouches[0]) return;
        swActive = false;
        const dx = e.changedTouches[0].clientX - swX;
        const dy = e.changedTouches[0].clientY - swY;
        if (Math.abs(dx) < 80 || Math.abs(dy) > Math.abs(dx)) return;
        rateCurrent(dx > 0 ? 3 : 1);
      }, { passive: true });
    }
  }

  function updateDueBadge() {
    const el = document.getElementById("buhurDueBadge");
    if (!el) return;
    const plan = buildDailyQueue(getAllCards("all", "all"), 0);
    el.textContent = toArNum(plan.queue.length);
  }

  document.addEventListener("keydown", e => {
    if (!SESSION.activeView || !SESSION.inSession || !SESSION.container || !document.body.contains(SESSION.container)) return;
    if (["INPUT", "TEXTAREA", "SELECT"].includes((e.target || {}).tagName)) return;
    if (e.code === "Space" && !SESSION.flipped) {
      e.preventDefault();
      SESSION.flipped = true;
      renderView();
    } else if (SESSION.flipped && ["1", "2", "3", "4"].includes(e.key)) {
      rateCurrent(parseInt(e.key, 10));
    } else if ((e.key === "z" || e.key === "Z" || e.key === "ئ") && SESSION.lastUndo) {
      e.preventDefault();
      undoLastRating();
    }
  });

  window.SD_BUHUR_FLASH = {
    getAllCards,
    getDueCards,
    getProgressSummary,
    buildDailyQueue,
    getLeeches,
    getForecast,
    updateDueBadge,
    deactivate() { SESSION.activeView = false; },
    renderStandalone(container) {
      SESSION.inSession = false;
      SESSION.mode = "daily25";
      renderView(container);
    }
  };
})();
