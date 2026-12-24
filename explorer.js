/* =====================================================================
   قسم «باحث القراء والرموز + ملخّص ليلة الامتحان + مسجّل التسميع المحلي»
   - بحث فوري أوفلاين يتجاهل التشكيل وتنوّع الهمزات عبر البحور الزاخرة والمتنين
   - ملخّص ليلة الامتحان (Cheat Sheet) قابل للطباعة في صفحة/صفحتين
   - مسجّل صوتي خاص على جهازك فقط (MediaRecorder — بدون رفع لأي سيرفر!)
   ===================================================================== */

(function () {
  const PAGE_SIZE = 50;

  const UI = {
    container: null,
    active: false,
    tab: "search", // search | cheat | recorder
    cheatMode: "farsh", // usul | farsh
    cheatJuz: 0, // 0 = all 30 Juz grouped | 1..30 = single Juz
    cheatKind: "farsh", // farsh | all | usul | idgham | imalah
    cheatShowVerses: true,
    cheatQuizHide: false,
    cheatExpandAll: false,
    query: "",
    source: "all", // all | buhur | matn
    kind: "all", // all | farsh | usul | idgham | imalah
    limit: PAGE_SIZE,
    // مسجّل الصوت المحلي
    recState: "idle", // idle | recording | done | error
    recSec: 0,
    recTimer: null,
    recError: "",
    recLabel: "",
    recordings: [] // [{ id, label, url, mime, ext, sec, createdAt }]
  };

  let SEARCH_CACHE = null;

  const QUICK_CHIPS = [
    "ورش", "قالون", "ابن كثير", "البزي", "قنبل",
    "أبو عمرو", "الدوري", "السوسي", "ابن عامر", "هشام", "ابن ذكوان",
    "عاصم", "شعبة", "حفص", "حمزة", "خلف", "خلاد", "الكسائي",
    "أبو جعفر", "ابن وردان", "ابن جماز", "يعقوب", "رويس", "روح", "خلف العاشر",
    "حز", "فز", "سما", "صحب", "صحبة", "حق", "نفر", "عم", "حرمي", "شفا"
  ];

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
  function stripHtml(s) {
    return String(s || "").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
  }
  function normAr(str) {
    return String(str || "")
      .replace(/<[^>]+>/g, " ")
      .replace(/[\u064B-\u065F\u0670\u0640]/g, "")
      .replace(/[أإآٱ]/g, "ا")
      .replace(/ى/g, "ي")
      .replace(/ة/g, "ه")
      .replace(/ؤ/g, "و")
      .replace(/ئ/g, "ي")
      .replace(/\s+/g, " ")
      .trim()
      .toLowerCase();
  }
  function fmtSec(sec) {
    const s = Math.max(0, Math.floor(sec));
    return `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;
  }

  function ensureCache() {
    if (SEARCH_CACHE) return SEARCH_CACHE;
    const buhur = [];
    if (window.SD_BUHUR_FLASH && window.SD_BUHUR_FLASH.getAllCards) {
      window.SD_BUHUR_FLASH.getAllCards("all", "all").forEach(c => {
        const hay = normAr([c.word, c.ayah, c.readings, c.shatVerse, c.durrahVerse, c.key, c.qBadge].join(" "));
        buhur.push({
          source: "buhur",
          kind: c.kind || "farsh",
          kindLabel: c.kindLabel || "فرش",
          badge: `${c.qBadge} • ${c.ayah}`,
          title: c.word,
          body: c.readings,
          shatRef: c.shatRef || "الشاطبية",
          shatVerse: c.shatVerse || "—",
          durrahRef: c.durrahRef || "الدرة",
          durrahVerse: c.durrahVerse || "—",
          hay
        });
      });
    }
    const matn = [];
    if (window.SD_FLASH && window.SD_FLASH.getAllCards) {
      window.SD_FLASH.getAllCards("all", "all").forEach(c => {
        const hay = normAr([c.chTitle, c.cat, c.front, c.back, c.ref].join(" "));
        matn.push({
          source: "matn",
          kind: "matn",
          kindLabel: c.cat || "قاعدة",
          badge: `الباب ${c.chNum} — ${c.chTitle}`,
          title: c.front,
          body: c.back,
          ref: c.ref || "",
          hay
        });
      });
    }
    SEARCH_CACHE = { buhur, matn };
    return SEARCH_CACHE;
  }

  function escapeRegExp(s) {
    return String(s || "").replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  }
  function tokenMatchesHay(hay, tok) {
    // للرموز القصيرة (١–٣ أحرف مثل: حز، فز، عم، حق، ش) نتحقق من حدود الكلمة العربية حتى لا تطابق أجزاء كلمات مثل "أحزاب"!
    if (tok.length <= 3) {
      const padded = ` ${hay.replace(/[^\u0621-\u064Aa-z0-9]+/gi, " ")} `;
      return padded.includes(` ${tok} `) || padded.includes(` و${tok} `) || padded.includes(` ب${tok} `);
    }
    return hay.includes(tok);
  }
  function highlightQuery(rawHtml, query) {
    const qNorm = normAr(query);
    if (!qNorm || qNorm.length < 2) return rawHtml;
    // تمييز آمن في النص الظاهر فقط (خارج وسوم HTML)
    const escToks = query.trim().split(/\s+/).filter(t => t.length >= 2).map(escapeRegExp);
    if (!escToks.length) return rawHtml;
    const re = new RegExp(`(${escToks.join("|")})`, "gi");
    return String(rawHtml || "").replace(/(<[^>]+>)|([^<]+)/g, (m, tag, txt) => {
      if (tag) return tag;
      return txt.replace(re, '<mark class="ex-hl">$1</mark>');
    });
  }

  function runSearch() {
    const cache = ensureCache();
    const qNorm = normAr(UI.query);
    if (!qNorm) return [];
    const tokens = qNorm.split(" ").filter(Boolean);
    const out = [];
    const match = item => tokens.every(tk => tokenMatchesHay(item.hay, tk));

    if (UI.source === "all" || UI.source === "buhur") {
      cache.buhur.forEach(it => {
        if (UI.kind !== "all" && it.kind !== UI.kind) return;
        if (match(it)) out.push(it);
      });
    }
    if (UI.source === "all" || UI.source === "matn") {
      if (UI.kind === "all") {
        cache.matn.forEach(it => { if (match(it)) out.push(it); });
      }
    }
    return out;
  }

  // ---------- التبويب ١: باحث القراء والرموز ----------
  function renderSearchTab() {
    const results = UI.query.trim() ? runSearch() : [];
    const shown = results.slice(0, UI.limit);
    return `
      <section class="section-card no-print">
        <h2>🔍 ابحث عن أي قارئ أو راوٍ أو رمز أو كلمة قرآنية</h2>
        <div class="ex-search-row">
          <input type="search" id="exSearchInput" value="${escapeHtml(UI.query)}" placeholder="مثال: رويس • ورش • حز • مالك يوم الدين • الإدغام الكبير...">
          <button type="button" class="btn btn-primary" id="exRunBtn">بحث</button>
          ${results.length ? `<button type="button" class="btn btn-outline" id="exPrintResBtn">🖨️ طباعة النتائج</button>` : ""}
        </div>
        <div class="fc-controls" style="margin-top:0.65rem">
          <label class="fc-field">
            <span>المصدر</span>
            <select id="exSourceSel">
              <option value="all" ${UI.source === "all" ? "selected" : ""}>الكل (البحور + المتنين)</option>
              <option value="buhur" ${UI.source === "buhur" ? "selected" : ""}>البحور الزاخرة فقط</option>
              <option value="matn" ${UI.source === "matn" ? "selected" : ""}>بطاقات المتنين فقط</option>
            </select>
          </label>
          ${UI.source !== "matn" ? `
            <label class="fc-field">
              <span>تصنيف البحور</span>
              <select id="exKindSel">
                <option value="all" ${UI.kind === "all" ? "selected" : ""}>كل التصنيفات</option>
                <option value="farsh" ${UI.kind === "farsh" ? "selected" : ""}>فرش الحروف</option>
                <option value="usul" ${UI.kind === "usul" ? "selected" : ""}>الأصول</option>
                <option value="idgham" ${UI.kind === "idgham" ? "selected" : ""}>المدغم</option>
                <option value="imalah" ${UI.kind === "imalah" ? "selected" : ""}>الممال</option>
              </select>
            </label>
          ` : ""}
        </div>
        <div class="mem-quick-pills" style="margin-top:0.75rem">
          <span class="mem-pills-lbl">بحث سريع:</span>
          ${QUICK_CHIPS.map(ch => `<button type="button" class="mem-chip ${normAr(UI.query) === normAr(ch) ? "active" : ""}" data-ex-chip="${escapeHtml(ch)}">${escapeHtml(ch)}</button>`).join("")}
        </div>
      </section>

      ${UI.query.trim() ? `
        <section class="section-card">
          <div class="mem-sec-head">
            <h2>النتائج لـ «${escapeHtml(UI.query)}»</h2>
            <span class="tracker-today-pill">${toArNum(results.length)} نتيجة</span>
          </div>
          ${shown.length ? `
            <div class="ex-results">
              ${shown.map(it => `
                <article class="ex-res-card ${it.source === "buhur" ? "is-buhur" : "is-matn"}">
                  <div class="ex-res-head">
                    <span class="bh-kind-badge ${it.kind === "matn" ? "usul" : it.kind}">${escapeHtml(it.kindLabel)}</span>
                    <span class="bh-ayah-tag">${escapeHtml(it.badge)}</span>
                  </div>
                  <div class="ex-res-title">${highlightQuery(it.title, UI.query)}</div>
                  <div class="ex-res-body">${highlightQuery(it.body, UI.query)}</div>
                  ${it.source === "buhur" ? `
                    <div class="bh-evidence-grid" style="margin-top:0.5rem">
                      <div class="bh-ev shat"><div class="bh-ev-head">📘 ${escapeHtml(it.shatRef)}</div><div class="bh-ev-verse">${highlightQuery(escapeHtml(it.shatVerse), UI.query)}</div></div>
                      <div class="bh-ev durrah"><div class="bh-ev-head">📙 ${escapeHtml(it.durrahRef)}</div><div class="bh-ev-verse">${highlightQuery(escapeHtml(it.durrahVerse), UI.query)}</div></div>
                    </div>
                  ` : (it.ref ? `<div class="qa-ref" style="margin-top:0.35rem">المرجع: ${it.ref}</div>` : "")}
                </article>
              `).join("")}
            </div>
            ${results.length > shown.length ? `
              <div style="text-align:center;margin-top:0.9rem" class="no-print">
                <button type="button" class="btn btn-outline" id="exMoreBtn">عرض المزيد (${toArNum(results.length - shown.length)} متبقية)</button>
              </div>
            ` : ""}
          ` : `<div class="fc-hint">لا توجد نتائج مطابقة — جرّب كلمة أخرى أو رمزًا مختصرًا.</div>`}
        </section>
      ` : `<section class="section-card" style="text-align:center;padding:1.8rem"><p style="margin:0;color:var(--muted)">اختر أي راوٍ أو رمز من الأزرار أعلاه أو اكتب كلمة قرآنية لعرض كل مواضعها مع <strong>الدليل الحرفي من الشاطبية والدرة</strong> فورًا.</p></section>`}
    `;
  }

  // ---------- التبويب ٢: ملخّص ليلة الامتحان (الأصول + فرش الحروف بالمتن أو بدونه!) ----------
  function resolveQuarterJuz(q) {
    if (q && q.juz) return parseInt(q.juz, 10) || 0;
    const m = String((q && q.id) || "").match(/^j(\d+)/i);
    return m ? parseInt(m[1], 10) : 0;
  }

  function getFarshCheatGroups() {
    const qs = Array.isArray(window.SD_BUHUR_QUARTERS) ? window.SD_BUHUR_QUARTERS : [];
    const seen = new Set();
    const groups = [];
    qs.forEach(q => {
      const qJuz = resolveQuarterJuz(q);
      if (UI.cheatJuz > 0 && qJuz !== UI.cheatJuz) return;
      const items = (q.items || []).filter(it => {
        if (UI.cheatKind !== "all" && it.kind !== UI.cheatKind) return false;
        const dk = `${q.id}|${it.kind}|${normAr(it.ayah)}|${normAr(it.word)}`;
        if (seen.has(dk)) return false;
        seen.add(dk);
        return true;
      });
      if (!items.length) return;
      groups.push({
        id: q.id,
        juz: qJuz,
        badge: q.badge || `الجزء ${toArNum(qJuz)}`,
        title: q.title || q.surahRange || "",
        surahRange: q.surahRange || "",
        items
      });
    });
    return groups;
  }

  function renderFarshGroupCard(g) {
    return `
      <section class="section-card ex-farsh-group">
        <h3 class="ex-farsh-group-head">
          <span>${escapeHtml(g.badge)} — ${escapeHtml(g.surahRange || g.title)}</span>
          <small>${toArNum(g.items.length)} موضع</small>
        </h3>
        <div class="ex-farsh-list">
          ${g.items.map(it => {
            const hasShat = it.shatVerse && it.shatVerse !== "—";
            const hasDur = it.durrahVerse && it.durrahVerse !== "—";
            return `
              <article class="ex-farsh-row ${UI.cheatQuizHide ? "is-quiz-hidden" : ""}" ${UI.cheatQuizHide ? 'role="button" tabindex="0"' : ""}>
                <div class="ex-farsh-head">
                  <span class="bh-kind-badge ${it.kind || "farsh"}">${escapeHtml(it.kind === "farsh" ? "فرش" : it.kind === "idgham" ? "إدغام" : it.kind === "imalah" ? "إمالة" : "أصل")}</span>
                  <strong class="ex-farsh-word">${it.word}</strong>
                  <span class="bh-ayah-tag">${escapeHtml(it.ayah)}</span>
                  ${UI.cheatQuizHide ? `<span class="ex-reveal-hint no-print">اضغط لإظهار القراءات والدليل ▾</span>` : ""}
                </div>
                <div class="ex-farsh-body">
                  <div class="ex-farsh-readings">${it.readings}</div>
                  ${UI.cheatShowVerses && (hasShat || hasDur) ? `
                    <div class="ex-farsh-verses">
                      ${hasShat ? `<div class="ex-fv shat"><strong>📘 ${escapeHtml(it.shatRef || "الشاطبية")}:</strong> ${escapeHtml(it.shatVerse)}</div>` : ""}
                      ${hasDur ? `<div class="ex-fv durrah"><strong>📙 ${escapeHtml(it.durrahRef || "الدرة")}:</strong> ${escapeHtml(it.durrahVerse)}</div>` : ""}
                    </div>
                  ` : ""}
                </div>
              </article>
            `;
          }).join("")}
        </div>
      </section>
    `;
  }

  function renderFarshCheatBody() {
    const qs = Array.isArray(window.SD_BUHUR_QUARTERS) ? window.SD_BUHUR_QUARTERS : [];
    const juzSet = Array.from(new Set(qs.map(resolveQuarterJuz).filter(j => j > 0))).sort((a, b) => a - b);
    const groups = getFarshCheatGroups();
    const totalItems = groups.reduce((s, g) => s + g.items.length, 0);

    const byJuz = {};
    groups.forEach(g => {
      const jk = g.juz || 0;
      if (!byJuz[jk]) byJuz[jk] = { juz: jk, groups: [], itemsCount: 0 };
      byJuz[jk].groups.push(g);
      byJuz[jk].itemsCount += g.items.length;
    });
    const juzBuckets = Object.values(byJuz).sort((a, b) => a.juz - b.juz);

    return `
      <section class="section-card no-print">
        <div class="fc-controls" style="align-items:flex-end">
          <label class="fc-field">
            <span>الجزء</span>
            <select id="exCheatJuzSel">
              <option value="0" ${UI.cheatJuz === 0 ? "selected" : ""}>كل الأجزاء كاملةً (١–${toArNum(juzSet.length || 30)})</option>
              ${juzSet.map(j => `<option value="${j}" ${UI.cheatJuz === j ? "selected" : ""}>الجزء ${toArNum(j)}</option>`).join("")}
            </select>
          </label>
          <label class="fc-field">
            <span>نوع المواضع</span>
            <select id="exCheatKindSel">
              <option value="farsh" ${UI.cheatKind === "farsh" ? "selected" : ""}>فرش الحروف فقط (موصى به ليلة الامتحان)</option>
              <option value="all" ${UI.cheatKind === "all" ? "selected" : ""}>الكل (فرش + أصول + إدغام + إمالة)</option>
              <option value="idgham" ${UI.cheatKind === "idgham" ? "selected" : ""}>الإدغام الكبير فقط</option>
              <option value="imalah" ${UI.cheatKind === "imalah" ? "selected" : ""}>الفتح والإمالة فقط</option>
              <option value="usul" ${UI.cheatKind === "usul" ? "selected" : ""}>الأصول فقط</option>
            </select>
          </label>
        </div>
        <div class="mem-quick-pills" style="margin-top:0.65rem">
          <button type="button" class="mem-chip ${UI.cheatJuz === 0 ? "active" : ""}" data-ex-juz-chip="0">الكل (${toArNum(juzSet.length || 30)})</button>
          ${juzSet.map(j => `<button type="button" class="mem-chip ${UI.cheatJuz === j ? "active" : ""}" data-ex-juz-chip="${j}">ج ${toArNum(j)}</button>`).join("")}
        </div>
        <div class="ex-cheat-toggles">
          <label class="fc-check">
            <input type="checkbox" id="exCheatVersesChk" ${UI.cheatShowVerses ? "checked" : ""}>
            <span>📘📙 إظهار شواهد المتون الحرفية (الشاطبية والدرة)</span>
          </label>
          <label class="fc-check">
            <input type="checkbox" id="exCheatQuizChk" ${UI.cheatQuizHide ? "checked" : ""}>
            <span>🧠 وضع التسميع الذاتي (أخفِ الإجابة والدليل حتى أضغط على الكلمة)</span>
          </label>
        </div>
        <div class="ex-expert-tip">
          <strong>💡 نصيحة الخبير:</strong>
          ليلة الامتحان: افتح <strong>مع الشواهد ✓</strong> (خصوصًا لو الامتحان شفوي أو مقالي «مع الدليل»).
          وقبل دخول اللجنة بـ ٢٠ دقيقة: أطفئ الشواهد وفعّل <strong>وضع التسميع الذاتي</strong> لمراجعة سريعة!
        </div>
      </section>

      <div class="ex-farsh-summary-bar">
        <strong>📖 مختصر الفرش — ${UI.cheatJuz === 0 ? `كل القرآن الكريم (${toArNum(juzBuckets.length)} جزءًا متاحًا!)` : `الجزء ${toArNum(UI.cheatJuz)}`}</strong>
        <div style="display:flex;gap:0.45rem;align-items:center;flex-wrap:wrap">
          <span class="tracker-today-pill">${toArNum(groups.length)} ربع • ${toArNum(totalItems)} موضع</span>
          ${UI.cheatJuz === 0 ? `<button type="button" class="btn btn-outline mem-xs-btn no-print" id="exToggleAllJuzBtn">${UI.cheatExpandAll ? "📁 طيّ الأجزاء" : "📂 فتح كل ٣٠ جزءًا"}</button>` : ""}
        </div>
      </div>

      ${juzBuckets.length ? (
        UI.cheatJuz > 0
          ? groups.map(renderFarshGroupCard).join("")
          : juzBuckets.map((jb, idx) => `
              <details class="ex-juz-acc" ${UI.cheatExpandAll || idx < 2 ? "open" : ""}>
                <summary class="ex-juz-acc-head">
                  <span><strong>الجزء ${toArNum(jb.juz)}</strong> — ${toArNum(jb.groups.length)} ربع • ${toArNum(jb.itemsCount)} موضع</span>
                  <span class="ex-juz-acc-ind">عرض / إخفاء ▾</span>
                </summary>
                <div class="ex-juz-acc-body">
                  ${jb.groups.map(renderFarshGroupCard).join("")}
                </div>
              </details>
            `).join("")
      ) : `<section class="section-card"><div class="fc-hint">لا توجد مواضع في هذا النطاق بهذا التصنيف.</div></section>`}
    `;
  }

  function renderCheatTab() {
    return `
      <div class="fc-start-row no-print" style="margin-bottom:0.75rem;justify-content:space-between;align-items:center">
        <div class="mem-quick-pills" style="margin:0">
          <button type="button" class="mem-chip ${UI.cheatMode === "usul" ? "active" : ""}" data-ex-cmode="usul">📘 مختصر الأصول والرموز (٠١–٢٢)</button>
          <button type="button" class="mem-chip ${UI.cheatMode === "farsh" ? "active" : ""}" data-ex-cmode="farsh">📖 مختصر فرش الحروف (١–٣٠ جزءًا)</button>
        </div>
        <button type="button" class="btn btn-primary" id="exPrintCheatBtn">🖨️ طباعة الملخّص PDF</button>
      </div>

      ${UI.cheatMode === "farsh" ? `<div class="ex-cheat-sheet">${renderFarshCheatBody()}</div>` : `
      <div class="ex-cheat-sheet">
        <section class="section-card">
          <h2>⚡ ملخّص ليلة الامتحان — الرموز الفردية (الشاطبية + الدرة)</h2>
          <div class="table-wrap">
            <table>
              <thead><tr><th>الإمام (الشاطبية)</th><th>الرمز</th><th>الراوي الأول</th><th>الراوي الثاني</th><th>أصله في الدرة (الثلاثة المتممون)</th></tr></thead>
              <tbody>
                <tr><td>نافع</td><td><span class="sym">أ</span></td><td>قالون <span class="sym">ب</span></td><td>ورش <span class="sym">ج</span></td><td><strong>أبو جعفر</strong> <span class="sym">أ</span> (ابن وردان <span class="sym">ب</span>، ابن جماز <span class="sym">ج</span>) — أصله نافع</td></tr>
                <tr><td>ابن كثير</td><td><span class="sym">د</span></td><td>البزي <span class="sym">هـ</span></td><td>قنبل <span class="sym">ز</span></td><td>—</td></tr>
                <tr><td>أبو عمرو</td><td><span class="sym">ح</span></td><td>الدوري <span class="sym">ط</span></td><td>السوسي <span class="sym">ي</span></td><td><strong>يعقوب</strong> <span class="sym">ح</span> (رويس <span class="sym">ط</span>، روح <span class="sym">ي</span>) — أصله أبو عمرو</td></tr>
                <tr><td>ابن عامر</td><td><span class="sym">ك</span></td><td>هشام <span class="sym">ل</span></td><td>ابن ذكوان <span class="sym">م</span></td><td>—</td></tr>
                <tr><td>عاصم</td><td><span class="sym">ن</span></td><td>شعبة <span class="sym">ص</span></td><td>حفص <span class="sym">ع</span></td><td>—</td></tr>
                <tr><td>حمزة</td><td><span class="sym">ف</span></td><td>خلف <span class="sym">ض</span></td><td>خلاد <span class="sym">ق</span></td><td><strong>خلف العاشر</strong> <span class="sym">ف</span> (إسحاق <span class="sym">ض</span>، إدريس <span class="sym">ق</span>) — أصله حمزة</td></tr>
                <tr><td>الكسائي</td><td><span class="sym">ر</span></td><td>أبو الحارث <span class="sym">س</span></td><td>الدوري <span class="sym">ت</span></td><td>—</td></tr>
              </tbody>
            </table>
          </div>
          <p style="font-size:0.84rem;margin:0.55rem 0 0;color:var(--muted)"><strong>قاعدة الدرة الذهبية:</strong> «فإن خالفُوا أذكر» — أي إن لم يُذكر رمز الإمام الثلاثي في الدرة فهو <strong>موافقٌ لأصله في الشاطبية</strong>! وتُكتب رموز الدرة بفاءٍ/حاءٍ/همزةٍ <strong>منفصلةٍ عن السياق</strong> مع علامة <strong>المدّ</strong> في آخر البيت أو الحروف المعينة.</p>
        </section>

        <section class="section-card">
          <h2>🔑 رموز الاجتماع الحرفية والكلمية في الشاطبية</h2>
          <div class="ex-sym-grid">
            <div><strong>ث</strong>: الكوفيون الثلاثة (عاصم، حمزة، الكسائي)</div>
            <div><strong>خ</strong>: السبعة إلا نافعًا</div>
            <div><strong>ذ</strong>: الكوفيون وابن عامر</div>
            <div><strong>ظ</strong>: الكوفيون وابن كثير</div>
            <div><strong>غ</strong>: الكوفيون وأبو عمرو</div>
            <div><strong>ش</strong>: حمزة والكسائي</div>
            <div><strong>صُحْبَة</strong>: حمزة + الكسائي + شعبة</div>
            <div><strong>صِحَاب</strong>: حمزة + الكسائي + حفص</div>
            <div><strong>عَمَّ</strong>: نافع + ابن عامر</div>
            <div><strong>سَمَا</strong>: نافع + ابن كثير + أبو عمرو</div>
            <div><strong>حَقّ</strong>: ابن كثير + أبو عمرو</div>
            <div><strong>نَفَر</strong>: ابن كثير + أبو عمرو + ابن عامر</div>
            <div><strong>حَرَمِيّ</strong>: نافع + ابن كثير</div>
            <div><strong>حِصْن</strong>: نافع + الكوفيون</div>
          </div>
        </section>

        <section class="section-card">
          <div class="mem-sec-head" style="margin-bottom:0.55rem">
            <h2 style="border:none;padding:0;margin:0">🧭 مختصر كل أبواب الأصول (٠١–٢٢) + التكبير والمخارج (مع الشواهد!)</h2>
            <label class="fc-check no-print" style="margin:0">
              <input type="checkbox" id="exCheatVersesChk" ${UI.cheatShowVerses ? "checked" : ""}>
              <span>📘📙 إظهار شواهد المتنين</span>
            </label>
          </div>
          <div class="table-wrap">
            <table>
              <thead><tr><th>الباب (والأبيات)</th><th>خلاصة السبعة (الشاطبية)</th><th>مخالفة/موقف الثلاثة (الدرة)</th></tr></thead>
              <tbody>
                ${[
                  {
                    head: "٠١–٠٣) المدخل والمقدّمتان<br><small>ش: ١–٩٤ | د: ١–٩</small>",
                    shat: "رموز السبعة الفردية والجماعية، الأضداد المنعكسة وغير المنعكسة، خطبة الشاطبية وآداب القارئ.",
                    dur: "الثلاثة على رموز أصولهم (<strong>أبج، حطي، فضق</strong>)؛ السكوت في الدرة علامة الموافقة.",
                    shatEv: "الشاطبية ٧٠: «وَسَمَّيْتُهَا حِرْزَ الْأَمَانِي تَيَمُّنًا * وَوَجْهَ التَّهَانِي فَاهْنِهِ مُتَقَبِّلَا».",
                    durEv: "الدرة: قاعدة السكوت عند الموافقة والتنصيص عند المخالفة (مقدمة الدرة ١–٩)."
                  },
                  {
                    head: "٠٤) الاستعاذة<br><small>ش: ٩٥–٩٩</small>",
                    shat: "المختار «أعوذ بالله من الشيطان الرجيم»؛ يُجهر بها عند الافتتاح والجمع، ويُسرّ في الصلاة والانفراد وبعد القراءة.",
                    dur: "موافقون لأصولهم (لا مخالفة في الدرة).",
                    shatEv: "الشاطبية ٩٥: «إِذَا مَا أَرَدْتَ الدَّهْرَ تَقْرَأُ فَاسْتَعِذْ * جِهَارًا مِنَ الشَّيْطَانِ بِاللهِ مُسْجَلَا».",
                    durEv: "—"
                  },
                  {
                    head: "٠٥) البسملة<br><small>ش: ١٠٠–١٠٧ | د: صدر ١٠</small>",
                    shat: "إثباتها بين السورتين لقالون وابن كثير وعاصم والكسائي • السكت/الوصل لأبي عمرو وابن عامر وورش • الوصل فقط لحمزة • تركها بين الأنفال والتوبة للجميع.",
                    dur: "<strong>أبو جعفر</strong>: كقالون (إثبات). <strong>يعقوب</strong>: كأبي عمرو (سكت/وصل وبسملة). <strong>خلف العاشر</strong>: كحمزة (وصل بلا بسملة).",
                    shatEv: "الشاطبية ١٠٠: «وَبَسْمَلَ بَيْنَ السُّورَتَيْنِ بِسُنَّةٍ * رِجَالٌ نَمَوْهَا دِرْيَةً وَتَحَمُّلَا».",
                    durEv: "الدرة ١٠: «وَبَسْمَلَ بَيْنَ السُّورَتَيْنِ أَئِمَّةٌ ...»."
                  },
                  {
                    head: "٠٦) أم القرآن وميم الجمع<br><small>ش: ١٠٨–١١٥ | د: ١٠–١٣</small>",
                    shat: "﴿مالك﴾: عاصم والكسائي • ﴿الصراط﴾: قنبل (بالسين)، خلف (إشمام)، الباقون (صاد) • ميم الجمع: صلة لابن كثير، وبخلف لقالون، وقبل همز قطع لورش.",
                    dur: "<strong>أبو جعفر</strong>: صلة ميم الجمع مطلقًا بضمة • <strong>يعقوب وخلف</strong>: ﴿مالك﴾ بإثبات الألف (ويقرأ رويس ﴿الصراط﴾ بالسين).",
                    shatEv: "الشاطبية ١١١: «وَصِلْ ضَمَّ مِيمِ الْجَمْعِ قَبْلَ مُحَرَّكٍ * دِرَاكًا وَقَالُونُ بِتَخْيِيرِهِ جَلَا».",
                    durEv: "الدرة ١٠–١١، ١٣: «... وَمَالِكِ حُزْ فُزْ وَالصِّرَاطَ فِيهِ اسْجِلَا * وَبِالسِّينِ طِبْ ... وَصِلْ ضَمَّ مِيمِ الْجَمْعِ أَصْلٌ»."
                  },
                  {
                    head: "٠٧) الإدغام الكبير (المثلان)<br><small>ش: ١١٦–١٣١ | د: ١٤–١٦</small>",
                    shat: "<strong>السوسي</strong> وحده يدغم المثلين الكبيرين (في كلمة: ﴿مناسككم، سلككم﴾، وفي كلمتين بشروط) — ويمتنع مع تاء المتكلم/المخاطب أو المنوّن أو المشدّد.",
                    dur: "<strong>رويس</strong>: يدغم مواضع مخصوصة فقط (والصاحب بالجنب يعقوب براوييه؛ أنساب/نسبحك/نذكرك/إنك رويس بلا خلاف؛ ١٦ موضعًا بخلف).",
                    shatEv: "الشاطبية ١١٦–١١٧: «وَدُونَكَ الْإِدْغَامَ الْكَبِيرَ وَقُطْبُهُ أَبُو عَمْرٍو الْبَصْرِيُّ فِيهِ تَحَفَّلَا * فَفِي كِلْمَةٍ عَنْهُ مَنَاسِكَكُمْ وَمَا سَلَكَكُمْ وَبَاقِي الْبَابِ لَيْسَ مُعَوَّلَا».",
                    durEv: "الدرة ١٤: «وَبَا الصَّاحِبِ ادْغِمْ حُطْ وَأَنْسَابَ طِبْ نُسَبْ * بِحَكْ نَذْكُرَكْ إِنَّكْ جَعَلْ خُلْفُ ذَا وَلَا»."
                  },
                  {
                    head: "٠٨) إدغام المتقاربين الكبير<br><small>ش: ١٣٢–١٥٧ | د: ١٧</small>",
                    shat: "<strong>السوسي</strong> وحده يدغم ١٦ حرفًا في كلمة وكلمتين بشروطها (مع الإشمام والروم إلا ما امتنع؛ والإخفاء في الساكن الصحيح قبله).",
                    dur: "لا يدغم المتقاربين الكبير غير السوسي إلا مواضع خاصة منصوص عليها في الدرة ١٧ (كالتاءات لخلف بالإظهار).",
                    shatEv: "الشاطبية ١٥٦: «... وَبِالْإِخْفَاءِ طَبِّقْ مُفَصَّلَا».",
                    durEv: "الدرة ١٧: «كَذَا التَّاءُ فِي صَفًّا وَزَجْرًا وَتِلْوِهِ * وَذَرْوًا وَصُبْحًا ...»."
                  },
                  {
                    head: "٠٩) هاء الكناية<br><small>ش: ١٥٨–١٦٧ | د: ١٨–٢١</small>",
                    shat: "القاعدة: الصلة بين متحركين، والقصر بعد ساكن؛ ويُستثنى <strong>ابن كثير</strong> بالصلة بعد ساكن (وفيه مهانًا معه حفص!).",
                    dur: "<strong>أبو جعفر</strong>: إسكان ﴿يؤده، نؤته، نوله، نصله، فألقه﴾ • <strong>يعقوب</strong>: قصر الهاء في المواضع المخالِفة لأصله.",
                    shatEv: "الشاطبية ١٥٨–١٦٠: «وَلَمْ يَصِلُوا هَا مُضْمَرٍ قَبْلَ سَاكِنٍ وَمَا قَبْلَهُ التَّحْرِيكُ لِلْكُلِّ وُصِّلَا * وَمَا قَبْلَهُ التَّسْكِينُ لِابْنِ كَثِيرِهِمْ وَفِيهِ مُهَانًا مَعْهُ حَفْصٌ أَخُو وِلَا * وَسَكِّنْ يُؤَدِّهْ مَعْ نُوَلِّهْ وَنُصْلِهِ وَنُؤْتِهْ مِنْهَا فَاعْتَبِرْ صَافِيًا حَلَا».",
                    durEv: "الدرة ١٨–٢١ (جدول هاء الكناية في الباب ٠٩)."
                  },
                  {
                    head: "١٠) المد والقصر والبدل<br><small>ش: ١٦٨–١٨٢ | د: ٢٢</small>",
                    shat: "<strong>قصر المنفصل</strong>: قالون (بخلف)، ابن كثير، السوسي • <strong>إشباع المتصل والمنفصل</strong>: ورش، حمزة • <strong>البدل (٢، ٤، ٦)</strong>: ورش وحده (+ اللين المهموز ٤، ٦).",
                    dur: "<strong>أبو جعفر ويعقوب</strong>: قصر المنفصل وتوسط المتصل • <strong>خلف العاشر</strong>: توسط المنفصل والمتصل.",
                    shatEv: "الشاطبية ١٦٩: «فَإِنْ يَنْفَصِلْ فَالْقَصْرَ بَادِرْهُ طَالِبًا * بِخُلْفِهِمَا يُرْوِيكَ دَرًّا وَمُخْضِلَا».",
                    durEv: "الدرة ٢٢: «وَمَدَّهُمُ وَسِّطْ وَمَا انْفَصَلَ اقْصُرَنْ * أَلَا حُزْ وَبَعْدَ الْهَمْزِ وَاللِّينِ أُصِّلَا»."
                  },
                  {
                    head: "١١) الهمزتان من كلمة<br><small>ش: ١٨٣–٢٠١ | د: ٢٣–٢٦</small>",
                    shat: "<strong>تسهيل الثانية</strong>: سما (قالون وأبو عمرو مع الإدخال بخلف؛ ابن كثير بلا إدخال؛ ورش تسهيل أو إبدال ألف). <strong>تحقيق</strong>: الكوفيون وابن ذكوان.",
                    dur: "<strong>أبو جعفر</strong>: تسهيل الثانية مع الإدخال • <strong>رويس</strong>: تسهيل بلا إدخال • <strong>روح وخلف العاشر</strong>: تحقيق الهمزتين!",
                    shatEv: "الشاطبية ١٨٣–١٨٤: «وَتَسْهِيلُ أُخْرَى هَمْزَتَيْنِ بِكِلْمَةٍ سَمَا وَبِذَاتِ الْفَتْحِ خُلْفٌ لِتَجْمُلَا * وَقُلْ أَلِفًا عَنْ أَهْلِ مِصْرَ تَبَدَّلَتْ لِوَرْشٍ وَفِي بَغْدَادَ يُرْوَى مُسَهَّلَا».",
                    durEv: "الدرة ٢٣–٢٦ (تفصيل التسهيل والإدخال والتحقيق للثلاثة)."
                  },
                  {
                    head: "١٢) الهمزتان من كلمتين<br><small>ش: ٢٠٢–٢١٩ | د: ٢٧</small>",
                    shat: "<strong>المتفقتان</strong>: إسقاط الأولى لأبي عمرو مطلقًا (ولقالون والبزي في المفتوحتين) • تسهيل/إبدال الثانية لورش وقنبل • <strong>المختلفتان (٥ أنواع)</strong>: لأهل «سما».",
                    dur: "<strong>أبو جعفر ورويس</strong>: تسهيل الثانية حال الاتفاق، وعلى قاعدة «سما» في الاختلاف • <strong>روح وخلف العاشر</strong>: تحقيق الهمزتين!",
                    shatEv: "الشاطبية ٢٠٢: «وَأَسْقَطَ الْأُولَى فِي اتِّفَاقِهِمَا مَعًا * إِذَا كَانَتَا مِنْ كِلْمَتَيْنِ فَتَى الْعُلَا».",
                    durEv: "الدرة ٢٧: «وَحَالَ اتِّفَاقٍ سَهِّلِ الثَّانِ إِذْ طَرَا * وَحَقِّقْهُمَا كَالِاخْتِلَافِ يَعِي وِلَا»."
                  },
                  {
                    head: "١٣) الهمز المفرد<br><small>ش: ٢٢٠–٢٢٥ | د: ٢٨–٣٥</small>",
                    shat: "ورش: إبدال الساكن فاءً للفعل (سوى الإيواء) والمفتوحة بعد ضم • السوسي: كل همز ساكن مطلقًا بشروط.",
                    dur: "<strong>أبو جعفر</strong>: إبدال كل همز ساكن إلا ﴿أنبئهم، نبّئهم﴾ • <strong>يعقوب</strong>: التحقيق!",
                    shatEv: "الشاطبية ٢٢٠–٢٢١: «إِذَا سَكَنَتْ فَاءً مِنَ الْفِعْلِ هَمْزَةٌ فَوَرْشٌ يُرِيهَا حَرْفَ مَدٍّ مُبَدِّلَا * سِوَى جُمْلَةِ الْإِيوَاءِ وَالْوَاوُ عَنْهُ إِنْ تَفَتَّحَ إِثْرَ الضَّمِّ نَحْوُ مُؤَجَّلَا».",
                    durEv: "الدرة ٢٨: «وَسَاكِنَهُ حَقِّقْ حِمَاهُ وَأَبْدِلَنْ * إِذَنْ غَيْرَ أَنْبِئْهُمْ وَنَبِّئْهُمْ فَلَا»."
                  },
                  {
                    head: "١٤) النقل والسكت<br><small>ش: ٢٢٦–٢٣٨ | د: ٣٦–٣٧</small>",
                    shat: "<strong>ورش</strong>: نقل حركة الهمزة للساكن الصحيح قبلها (غير ميم الجمع) • <strong>حمزة</strong>: سكت على (أل، شيء) وخلف في المفصول.",
                    dur: "<strong>أبو جعفر</strong>: لا نقل إلا ﴿الآن، ردءًا، ملء﴾ • <strong>يعقوب وخلف العاشر</strong>: لا سكت ولا نقل!",
                    shatEv: "الشاطبية ٢٢٦: «وَحَرِّكْ لِوَرْشٍ كُلَّ سَاكِنٍ آخِرٍ * صَحِيحٍ بِشَكْلِ الْهَمْزِ وَاحْذِفْهُ مُسْهِلَا».",
                    durEv: "الدرة ٣٦–٣٧: «وَلَا نَقْلَ إِلَّا الْآنَ مَعْ يُونُسَ بَدَا وَرِدْءًا وَأَبْدِلْ أَمْ مِلْءٌ بِهِ انْقُلَا ... وَحَقِّقْ هَمْزَ الْوَقْفِ وَالسَّكْتُ أُهْمِلَا»."
                  },
                  {
                    head: "١٥) وقف حمزة وهشام<br><small>ش: ٢٣٩–٢٧١ | د: ٣٧</small>",
                    shat: "يُغيّر <strong>حمزة</strong> الهمز المتطرف والمتوسط (إبدال/تسهيل/نقل/حذف) على ٤ أصول، ويوافقه <strong>هشام</strong> في المتطرف فقط.",
                    dur: "<strong>التحقيق للثلاثة جميعًا</strong> (أبو جعفر، يعقوب، خلف العاشر)!",
                    shatEv: "باب وقف حمزة وهشام على الهمز (الشاطبية ٢٣٩–٢٧١).",
                    durEv: "الدرة ٣٧: «وَحَقِّقْ هَمْزَ الْوَقْفِ وَالسَّكْتُ أُهْمِلَا»."
                  },
                  {
                    head: "١٦) إذ، قد، التاء، هل وبل<br><small>ش: ٢٧٢–٢٩٥ | د: ٣٨–٤٠</small>",
                    shat: "أهل الإظهار: قالون، ابن كثير، عاصم • الكسائي: أكثرهم إدغامًا في الأربعة كلها • ورش: ٣ حروف (قد ض/ظ، تاء ظ) • حفص: سكت ﴿بل ران﴾.",
                    dur: "<strong>أبو جعفر ويعقوب</strong>: يُظهران الأبواب الأربعة (خلافًا لأبي عمرو في يعقوب!).",
                    shatEv: "أبواب الإظهار والإدغام الصغير الأربعة (الشاطبية ٢٧٢–٢٩٥).",
                    durEv: "الدرة ٣٨: «وَأَظْهَرَ إِذْ مَعْ قَدْ وَتَاءِ مُؤَنَّثٍ * أَلَا حُزْ وَعِنْدَ الثَّاءِ لِلتَّاءِ فُصِّلَا»."
                  },
                  {
                    head: "١٧) حروف قربت والنون الساكنة<br><small>ش: ٢٩٦–٣١٢ | د: ٤١–٤٢</small>",
                    shat: "﴿اركب معنا، يلهث ذلك، نخلقكم، يس، ن﴾ • <strong>خلف عن حمزة</strong>: إدغام بلا غنة في الواو والياء • اللام والراء بلا غنة للجميع.",
                    dur: "<strong>أبو جعفر</strong>: السكت على فواتح السور + إخفاء النون عند الغين والخاء (إلا المنخنقة، فسينغضون، إن يكن غنيًّا) • <strong>خلف العاشر</strong>: إدغام الواو والياء بلا غنة.",
                    shatEv: "باب حروف قربت مخارجها والنون الساكنة والتنوين (الشاطبية ٢٩٦–٣١٢).",
                    durEv: "الدرة ٤١–٤٢ (إخفاء أبي جعفر والسكت على الفواتح)."
                  },
                  {
                    head: "١٨) الفتح والإمالة وهاء التأنيث<br><small>ش: ٣١٣–٣٥٤ | د: ٤٣–٤٥</small>",
                    shat: "إمالة لحمزة والكسائي (ذوات الياء ورؤوس الآي) • تقليل لورش (بخلف في ذوات الياء) • إمالة لأبي عمرو (رؤوس الآي والراءات و﴿كافرين﴾) • إمالة هاء التأنيث وقفًا للكسائي.",
                    dur: "<strong>يعقوب</strong>: لا يُميل إلا ﴿أعمى﴾ الأولى في الإسراء (٧٢)، و<strong>رويس</strong> يُميل ﴿كافرين/الكافرين﴾ في كل القرآن، بينما <strong>رَوح</strong> يفتحها إلا النمل (٤٣).",
                    shatEv: "الشاطبية ٣١٣ و٣٢٣: «وَحَمْزَةُ مِنْهُمْ وَالْكِسَائِيُّ بَعْدَهُ أَمَالَا ذَوَاتِ الْيَاءِ حَيْثُ تَأَصَّلَا» • «وَمَعْ كَافِرِينَ الْكَافِرِينَ بِيَائِهِ * وَهَارٍ رَوَى مُرْوٍ بِخُلْفٍ صَدٍ حَلَا».",
                    durEv: "الدرة ٤٤–٤٥: «وَلَا تُمِلْ حُزْ سِوَى أَعْمَى بِسُبْحَانَ أَوَّلَا | وَطُلْ كَافِرِينَ الْكُلَّ وَالنَّمْلَ حُطْ»."
                  },
                  {
                    head: "١٩) الراءات واللامات<br><small>ش: ٣٥٥–٣٧٤ | د: صدر ٤٦</small>",
                    shat: "<strong>ورش وحده</strong>: ترقيق الراء (بعد ياء ساكنة/كسر لازم مع موانعها) وتغليظ اللام المفتوحة بعد (ص، ط، ظ). الباقون: تفخيم الراء وترقيق اللام (عدا لفظ الجلالة).",
                    dur: "<strong>الثلاثة جميعًا كقالون</strong> (تفخيم الراء وترقيق اللام في غير لفظ الجلالة).",
                    shatEv: "بابا الراءات واللامات (الشاطبية ٣٥٥–٣٧٤).",
                    durEv: "الدرة ٤٦ (صدره): «كَقَالُونَ رَاءَاتٍ وَلَامَاتٍ اتْلُهَا»."
                  },
                  {
                    head: "٢٠) الوقف ومرسوم الخط<br><small>ش: ٣٧٥–٣٩٨ | د: ٤٦–٥٠</small>",
                    shat: "الروم (ضم/كسر) والإشمام (ضم فقط) • التاء المبسوطة بالهاء لابن كثير وأبي عمرو والكسائي • ﴿أيه﴾ بالألف لأبي عمرو والكسائي.",
                    dur: "<strong>أبو جعفر ويعقوب</strong>: ﴿يا أبتِ﴾ بالهاء (مع ابن كثير) • <strong>يعقوب</strong>: هاء السكت وقفًا (﴿فيمه، عمه، لمه، هوه، هيه، العالمينه﴾).",
                    shatEv: "باب الوقف على أواخر الكلم وعلى مرسوم الخط (الشاطبية ٣٧٥–٣٩٨).",
                    durEv: "الدرة ٤٦ (عجزه): «وَقِفْ يَا أَبَهْ بِالْهَا أَلَا حُمْ وَلَمْ حُلَا»."
                  },
                  {
                    head: "٢١) ياءات الإضافة والزوائد<br><small>ش: ٣٩٩–٤٤٤ | د: ٥١–٥٨</small>",
                    shat: "<strong>الإضافة</strong> (٢١٢ ياءً في ٦ أقسام): فتح ↔ إسكان. <strong>الزوائد</strong> (محذوفة رسمًا): إثبات ↔ حذف (ابن كثير وصلًا ووقفًا).",
                    dur: "<strong>أبو جعفر</strong>: فتح أكثر الإضافة وإثبات غالب الزوائد وصلًا • <strong>يعقوب</strong>: إثبات الزوائد <strong>وصلًا ووقفًا</strong>!",
                    shatEv: "الشاطبية ٣٩٩–٤٠٠: «وَلَيْسَتْ بِلَامِ الْفِعْلِ يَاءُ إِضَافَةٍ وَمَا هِيَ مِنْ نَفْسِ الْأُصُولِ فَتُشْكِلَا * وَلَكِنَّهَا كَالْهَاءِ وَالْكَافِ كُلُّ مَا تَلِيهِ يُرَى لِلْهَاءِ وَالْكَافِ مَدْخَلَا».",
                    durEv: "بابا ياءات الإضافة والزوائد في الدرة (٥١–٥٨)."
                  },
                  {
                    head: "٢٢) التكبير والمخارج والصفات<br><small>ش: ١١٢١–١١٧٣ | د: ٢٣٠–٢٤٠</small>",
                    shat: "التكبير عن المكيين (البزي، وبعضهم عن قنبل) من آخر الضحى (أو الليل): «الله أكبر» (وزاد ابن الحباب التهليل للبزي) • المخارج (الحلق: ء هـ ا / ع ح / غ خ) والصفات.",
                    dur: "لا خلاف في أصل المخارج والصفات، وختام الدرة المضية في التكبير والختم.",
                    shatEv: "الشاطبية ١١٢٨ و١١٣٢ و١١٣٨: «وَقَالَ بِهِ الْبَزِّيُّ مِنْ آخِرِ الضُّحَى ... وَقُلْ لَفْظُهُ اللهُ أَكْبَرُ وَقَبْلَهُ لِأَحْمَدَ زَادَ ابْنُ الْحُبَابِ فَهَلَّلَا ... ثَلَاثٌ بِأَقْصَى الْحَلْقِ وَاثْنَانِ وَسْطُهُ وَحَرْفَانِ مِنْهَا أَوَّلُ الْحَلْقِ جُمِّلَا».",
                    durEv: "خاتمة الدرة المضية (٢٣٠–٢٤٠)."
                  }
                ].map(r => `
                  <tr>
                    <td class="td-key">${r.head}</td>
                    <td>${r.shat}</td>
                    <td>${r.dur}</td>
                  </tr>
                  ${UI.cheatShowVerses ? `
                    <tr class="ex-usul-proof-row">
                      <td colspan="3">
                        <div class="ex-farsh-verses" style="margin:0">
                          ${r.shatEv && r.shatEv !== "—" ? `<div class="ex-fv shat"><strong>📘 الشاهد:</strong> ${r.shatEv}</div>` : ""}
                          ${r.durEv && r.durEv !== "—" ? `<div class="ex-fv durrah"><strong>📙 الدرة:</strong> ${r.durEv}</div>` : ""}
                        </div>
                      </td>
                    </tr>
                  ` : ""}
                `).join("")}
              </tbody>
            </table>
          </div>
        </section>

        <section class="section-card">
          <h2>⚠️ أشهر ٥ فخاخ في ليلة الامتحان (انتبه لها!)</h2>
          <div class="ex-sym-grid">
            <div><strong>١) <span class="sym">ط</span> × <span class="sym">ت</span> × <span class="sym">ع</span></strong>: الطاء = الدوري عن أبي عمرو • التاء = الدوري عن الكسائي • العين = حفص عن عاصم!</div>
            <div><strong>٢) الشاطبية × الدرة</strong>: الحاء في الشاطبية لأبي عمرو وفي الدرة ليعقوب • الطاء للدوري/لرويس • الفاء لحمزة/لخلف العاشر!</div>
            <div><strong>٣) ياء الإضافة × الزوائد</strong>: الإضافة ثابتة رسمًا (فتح ↔ إسكان) • الزوائد محذوفة رسمًا (إثبات ↔ حذف).</div>
            <div><strong>٤) ﴿كافرين / الكافرين﴾ ليعقوب</strong>: رويس إمالة في كل القرآن • رَوح فتح إلا النمل ٤٣!</div>
            <div><strong>٥) أصل أبي جعفر في النون والفواتح</strong>: السكت على كل فواتح السور + إخفاء النون عند الغين والخاء (إلا المنخنقة، فسينغضون، إن يكن غنيًّا).</div>
          </div>
        </section>
      </div>
      `}
    `;
  }

  // ---------- التبويب ٣: مسجّل التسميع الصوتي المحلي ----------
  let mediaRecorder = null;
  let audioChunks = [];

  async function startRecording() {
    UI.recError = "";
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia || typeof MediaRecorder === "undefined") {
      UI.recState = "error";
      UI.recError = "المتصفح الحالي لا يدعم تسجيل الصوت أو الصفحة ليست مفتوحة عبر HTTPS.";
      render();
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      audioChunks = [];
      mediaRecorder = new MediaRecorder(stream);
      mediaRecorder.ondataavailable = e => { if (e.data && e.data.size > 0) audioChunks.push(e.data); };
      mediaRecorder.onstop = () => {
        stream.getTracks().forEach(t => t.stop());
        const mime = mediaRecorder.mimeType || "audio/webm";
        const ext = mime.includes("mp4") ? "m4a" : (mime.includes("ogg") ? "ogg" : "webm");
        const blob = new Blob(audioChunks, { type: mime });
        const url = URL.createObjectURL(blob);
        const label = UI.recLabel.trim() || `تسميع ${toArNum(UI.recordings.length + 1)}`;
        UI.recordings.unshift({
          id: `rec_${Date.now()}`,
          label,
          url,
          mime,
          ext,
          sec: UI.recSec,
          createdAt: new Date().toTimeString().slice(0, 5)
        });
        UI.recState = "done";
        if (UI.active) render();
      };
      mediaRecorder.start();
      UI.recState = "recording";
      UI.recSec = 0;
      if (UI.recTimer) clearInterval(UI.recTimer);
      UI.recTimer = setInterval(() => {
        UI.recSec += 1;
        const el = UI.container && UI.container.querySelector("#exRecTimer");
        if (el) el.textContent = fmtSec(UI.recSec);
      }, 1000);
      render();
    } catch {
      UI.recState = "error";
      UI.recError = "لم يُسمح بالوصول إلى الميكروفون — فعّل إذن الميكروفون من إعدادات المتصفح ثم أعد المحاولة.";
      render();
    }
  }

  function stopRecording() {
    if (UI.recTimer) { clearInterval(UI.recTimer); UI.recTimer = null; }
    if (mediaRecorder && mediaRecorder.state === "recording") {
      try { mediaRecorder.stop(); } catch {}
    } else {
      UI.recState = "idle";
      render();
    }
  }

  function renderRecorderTab() {
    return `
      <section class="section-card">
        <h2>🎙️ مسجّل التسميع الشخصي (محلي على جهازك فقط — 100% خاص)</h2>
        <p style="margin-top:0;color:var(--muted)">سجّل صوتك وأنت بتسمّع الأبيات أو القراءات، ثم اسمعه فورًا عشان تكتشف أي لحن أو نسيان بنفسك. <strong>لا يُرفع أي تسجيل لأي سيرفر!</strong></p>
        ${UI.recError ? `<div class="auth-msg is-err" style="margin-bottom:0.75rem">${escapeHtml(UI.recError)}</div>` : ""}
        <div class="fc-controls" style="align-items:flex-end">
          <label class="fc-field" style="flex:1;min-width:200px">
            <span>عنوان التسجيل (اختياري)</span>
            <input type="text" id="exRecLabelIn" value="${escapeHtml(UI.recLabel)}" placeholder="مثال: تسميع الشاطبية ١–٢٠">
          </label>
          ${UI.recState === "recording" ? `
            <span class="mem-pill copper" id="exRecTimer" style="font-size:1rem;padding:0.42rem 0.85rem">🔴 ${fmtSec(UI.recSec)}</span>
            <button type="button" class="btn btn-primary" id="exStopRecBtn">⏹ إيقاف وحفظ</button>
          ` : `
            <button type="button" class="btn btn-green" id="exStartRecBtn">🎙️ ابدأ التسجيل</button>
          `}
        </div>
        <div class="fc-hint">ملاحظة: تسجيل الصوت يحتاج فتح الموقع عبر <strong>HTTPS</strong> (رابط GitHub Pages يعمل مباشرة على الآيفون والآيباد والكمبيوتر!).</div>
      </section>

      ${UI.recordings.length ? `
        <section class="section-card">
          <h2>🎧 تسجيلات الجلسة الحالية (${toArNum(UI.recordings.length)})</h2>
          <div class="pl-list">
            ${UI.recordings.map(r => `
              <div class="pl-item" style="flex-direction:column;align-items:stretch;gap:0.45rem">
                <div style="display:flex;justify-content:space-between;align-items:center;gap:0.5rem;flex-wrap:wrap">
                  <strong>${escapeHtml(r.label)} <small style="color:var(--muted)">(${fmtSec(r.sec)} • ${escapeHtml(r.createdAt)})</small></strong>
                  <div style="display:flex;gap:0.45rem;align-items:center">
                    <a class="btn btn-outline mem-xs-btn" href="${r.url}" download="${escapeHtml(r.label.replace(/[^\w\u0600-\u06FF-]+/g, "_"))}.${r.ext}">⬇️ تحميل</a>
                    <button type="button" class="table-link" style="color:#b91c1c;font-size:0.78rem" data-ex-del-rec="${escapeHtml(r.id)}">حذف</button>
                  </div>
                </div>
                <audio controls src="${r.url}" style="width:100%"></audio>
              </div>
            `).join("")}
          </div>
        </section>
      ` : ""}
    `;
  }

  function render(container) {
    if (container) UI.container = container;
    if (!UI.container) return;
    UI.active = true;

    UI.container.innerHTML = `
      <header class="chapter-header no-print">
        <div class="chapter-kicker">Smart Explorer • Cheat Sheet • Private Voice Recorder</div>
        <h1>🔍 باحث القراء والرموز وملخّص الامتحان</h1>
        <p style="margin:0.25rem 0 0;color:var(--muted)">ابحث فورًا عن أي راوٍ أو رمز عبر الموسوعة كاملة، راجع ملخّص ليلة الامتحان، وسجّل تسميعك محليًّا لتقيّم نفسك.</p>
      </header>

      <div class="sub-tabs no-print" style="margin-bottom:0.85rem">
        <button type="button" class="sub-tab ${UI.tab === "search" ? "active" : ""}" data-ex-tab="search">🔍 باحث القراء والرموز</button>
        <button type="button" class="sub-tab ${UI.tab === "cheat" ? "active" : ""}" data-ex-tab="cheat">⚡ ملخّص ليلة الامتحان</button>
        <button type="button" class="sub-tab ${UI.tab === "recorder" ? "active" : ""}" data-ex-tab="recorder">🎙️ مسجّل التسميع المحلي</button>
      </div>

      ${UI.tab === "search" ? renderSearchTab()
        : UI.tab === "cheat" ? renderCheatTab()
        : renderRecorderTab()}
    `;

    bindEvents();
  }

  function bindEvents() {
    const c = UI.container;
    if (!c) return;

    c.querySelectorAll("[data-ex-tab]").forEach(btn => btn.addEventListener("click", () => {
      UI.tab = btn.dataset.exTab;
      render();
    }));

    const inp = c.querySelector("#exSearchInput");
    const run = () => {
      if (inp) UI.query = inp.value;
      UI.limit = PAGE_SIZE;
      render();
    };
    const rb = c.querySelector("#exRunBtn");
    if (rb) rb.addEventListener("click", run);
    if (inp) inp.addEventListener("keydown", e => { if (e.key === "Enter") { e.preventDefault(); run(); } });

    const sSel = c.querySelector("#exSourceSel");
    if (sSel) sSel.addEventListener("change", () => { UI.source = sSel.value; UI.limit = PAGE_SIZE; render(); });
    const kSel = c.querySelector("#exKindSel");
    if (kSel) kSel.addEventListener("change", () => { UI.kind = kSel.value; UI.limit = PAGE_SIZE; render(); });

    c.querySelectorAll("[data-ex-chip]").forEach(btn => btn.addEventListener("click", () => {
      UI.query = btn.dataset.exChip;
      UI.limit = PAGE_SIZE;
      render();
    }));

    const mb = c.querySelector("#exMoreBtn");
    if (mb) mb.addEventListener("click", () => { UI.limit += PAGE_SIZE; render(); });

    const pr = c.querySelector("#exPrintResBtn");
    if (pr) pr.addEventListener("click", () => {
      document.body.classList.remove("print-study-only", "print-all-mode");
      setTimeout(() => window.print(), 100);
    });
    const pc = c.querySelector("#exPrintCheatBtn");
    if (pc) pc.addEventListener("click", () => {
      document.body.classList.remove("print-study-only", "print-all-mode");
      const closed = Array.from(c.querySelectorAll("details.ex-juz-acc:not([open])"));
      closed.forEach(d => d.setAttribute("open", ""));
      const restore = () => {
        closed.forEach(d => d.removeAttribute("open"));
        window.removeEventListener("afterprint", restore);
      };
      window.addEventListener("afterprint", restore);
      setTimeout(() => window.print(), 120);
    });

    c.querySelectorAll("[data-ex-cmode]").forEach(btn => btn.addEventListener("click", () => {
      UI.cheatMode = btn.dataset.exCmode;
      render();
    }));
    const cj = c.querySelector("#exCheatJuzSel");
    if (cj) cj.addEventListener("change", () => { UI.cheatJuz = parseInt(cj.value, 10) || 0; render(); });
    c.querySelectorAll("[data-ex-juz-chip]").forEach(btn => btn.addEventListener("click", () => {
      UI.cheatJuz = parseInt(btn.dataset.exJuzChip, 10) || 0;
      render();
    }));
    const ta = c.querySelector("#exToggleAllJuzBtn");
    if (ta) ta.addEventListener("click", () => {
      UI.cheatExpandAll = !UI.cheatExpandAll;
      render();
    });
    const ck = c.querySelector("#exCheatKindSel");
    if (ck) ck.addEventListener("change", () => { UI.cheatKind = ck.value; render(); });
    const cv = c.querySelector("#exCheatVersesChk");
    if (cv) cv.addEventListener("change", () => { UI.cheatShowVerses = cv.checked; render(); });
    const cq = c.querySelector("#exCheatQuizChk");
    if (cq) cq.addEventListener("change", () => { UI.cheatQuizHide = cq.checked; render(); });
    c.querySelectorAll(".ex-farsh-row.is-quiz-hidden").forEach(row => {
      const toggle = () => row.classList.toggle("is-revealed");
      row.addEventListener("click", toggle);
      row.addEventListener("keydown", e => {
        if (e.key === "Enter" || e.key === " ") { e.preventDefault(); toggle(); }
      });
    });

    const lblIn = c.querySelector("#exRecLabelIn");
    if (lblIn) lblIn.addEventListener("input", e => { UI.recLabel = e.target.value; });
    const sr = c.querySelector("#exStartRecBtn");
    if (sr) sr.addEventListener("click", startRecording);
    const st = c.querySelector("#exStopRecBtn");
    if (st) st.addEventListener("click", stopRecording);
    c.querySelectorAll("[data-ex-del-rec]").forEach(btn => btn.addEventListener("click", () => {
      const id = btn.dataset.exDelRec;
      const found = UI.recordings.find(x => x.id === id);
      if (found) { try { URL.revokeObjectURL(found.url); } catch {} }
      UI.recordings = UI.recordings.filter(x => x.id !== id);
      render();
    }));
  }

  window.SD_EXPLORER = {
    render(container) {
      UI.active = true;
      render(container);
    },
    deactivate() {
      UI.active = false;
      if (UI.recState === "recording") stopRecording();
    }
  };
})();
