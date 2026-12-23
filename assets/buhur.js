/* =====================================================================
   قسم «البحور الزاخرة في شواهد البدور الزاهرة» — ربعًا بربع
   - يعتمد على كتاب «البحور الزاخرة» و«البدور الزاهرة» للشيخ عبد الفتاح القاضي
     وبمساندة «الوافي» و«الإيضاح» و«تقريب الشاطبية» و«تقريب الدرة».
   - يعرض كل ربع على حدة: الأصول + فرش الحروف + الدليل من الشاطبية والدرة
   - يدعم البحث بدون تشكيل، التصفية (الكل / فرش / أصول)، بطاقات التسميع بالدليل،
     وطباعة الربع الحالي كـ PDF.
   ===================================================================== */

(function () {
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
  function normalizeAr(str) {
    return String(str || "")
      .replace(/[\u064B-\u065F\u0670\u0640]/g, "")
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

  function getQuarters() {
    return Array.isArray(window.SD_BUHUR_QUARTERS) ? window.SD_BUHUR_QUARTERS : [];
  }

  const STATE = {
    container: null,
    selectedId: null,
    kindFilter: "all", // all | farsh | usul
    search: "",
    mode: "study",     // study | quiz
    quizIdx: 0,
    quizFlipped: false,
    quizList: []
  };

  function getActiveQuarter() {
    const qs = getQuarters();
    if (!qs.length) return null;
    return qs.find(q => q.id === STATE.selectedId) || qs[0];
  }

  function kindLabel(k) {
    if (k === "farsh") return "فرش";
    if (k === "idgham") return "إدغام";
    if (k === "imalah") return "إمالة";
    return "أصل";
  }
  function kindOrder(k) {
    if (k === "idgham") return 2;
    if (k === "imalah") return 3;
    return 1;
  }
  function sortItems(arr) {
    return (arr || []).slice().sort((a, b) => kindOrder(a.kind) - kindOrder(b.kind));
  }

  function render(container) {
    if (container) STATE.container = container;
    if (!STATE.container) return;

    const qs = getQuarters();
    const active = getActiveQuarter();
    if (active) STATE.selectedId = active.id;

    const totalItems = qs.reduce((s, q) => s + (q.items || []).length, 0);
    const totalFarsh = qs.reduce((s, q) => s + (q.items || []).filter(i => i.kind === "farsh").length, 0);
    const totalUsul = qs.reduce((s, q) => s + (q.items || []).filter(i => i.kind === "usul").length, 0);
    const totalIdgham = qs.reduce((s, q) => s + (q.items || []).filter(i => i.kind === "idgham").length, 0);
    const totalImalah = qs.reduce((s, q) => s + (q.items || []).filter(i => i.kind === "imalah").length, 0);

    let html = `
      <header class="chapter-header bh-header">
        <div class="chapter-kicker">شواهد البدور الزاهرة • كل ربع على حدة بالأدلة من المتنين</div>
        <h1>🌊 البحور الزاخرة في شواهد البدور الزاهرة</h1>
        <p class="mem-head-desc">مرجع تطبيقي مرتّب <strong>ربعًا بربع</strong> يجمع ما في كل ربع من <strong>الفرش والأصول</strong> ثم في آخره <strong>المدغم والممال</strong> مع <strong>الدليل الحرفي من الشاطبية والدرة</strong>، بالاعتماد على <em>البحور الزاخرة والبدور الزاهرة</em>، <em>تقريب المعاني</em>، <em>إيضاح المعاني</em>، و<em>تقريب الشاطبية والدرة</em>.</p>
        <div class="mem-top-stats">
          <span class="mem-pill shat">الأرباع الموثّقة: <strong>${toArNum(qs.length)}</strong></span>
          <span class="mem-pill copper">فرش: <strong>${toArNum(totalFarsh)}</strong></span>
          <span class="mem-pill green">أصول: <strong>${toArNum(totalUsul)}</strong></span>
          <span class="mem-pill">إدغام: <strong>${toArNum(totalIdgham)}</strong></span>
          <span class="mem-pill shat">إمالة: <strong>${toArNum(totalImalah)}</strong></span>
          <span class="mem-pill">إجمالي الشواهد: <strong>${toArNum(totalItems)}</strong></span>
        </div>
      </header>

      <section class="section-card no-print">
        <div class="mem-sec-head">
          <h2>اختر الربع</h2>
          <div class="mem-quick-pills">
            <button type="button" class="btn btn-outline mem-sm-btn" id="bhPrintBtn">🖨️ طباعة هذا الربع / PDF</button>
          </div>
        </div>
        <div class="bh-quarter-strip">
          ${qs.map(q => `
            <button type="button" class="bh-qbtn ${active && q.id === active.id ? "active" : ""}" data-bh-q="${q.id}">
              <span class="bh-qbtn-badge">${escapeHtml(q.badge)}</span>
              <strong>${q.title}</strong>
              <small>${escapeHtml(q.surahRange)} • ${toArNum((q.items || []).length)} شواهد</small>
            </button>
          `).join("")}
        </div>
        <div class="bh-roadmap-note">
          📌 خريطة المصحف الكاملة (٣٠ جزءًا / ٢٤٠ ربعًا) مهيّأة للتوسعة دفعةً بدفعة تحت <code>data/buhur/</code> — أخبرني برقم الأرباع أو الجزء الذي تريد إضافته لنستكمله بنفس الدقة والتوثيق.
        </div>
      </section>
    `;

    if (active) {
      if (STATE.mode === "quiz") {
        html += renderQuiz(active);
      } else {
        html += renderQuarterStudy(active);
      }
    }

    STATE.container.innerHTML = html;
    bindEvents();
  }

  function filterItems(q) {
    const norm = normalizeAr(STATE.search);
    return sortItems((q.items || []).filter(it => {
      if (STATE.kindFilter !== "all" && it.kind !== STATE.kindFilter) return false;
      if (!norm) return true;
      const blob = normalizeAr(`${it.ayah} ${it.word} ${it.readings} ${it.shatRef} ${it.shatVerse} ${it.durrahRef} ${it.durrahVerse} ${it.key}`);
      return blob.includes(norm);
    }));
  }

  function renderQuarterStudy(q) {
    const items = filterItems(q);
    return `
      <section class="section-card bh-controls-card no-print">
        <div class="bh-toolbar">
          <div class="mem-quick-pills" style="margin-top:0">
            <button type="button" class="mem-chip ${STATE.kindFilter === "all" ? "active" : ""}" data-bh-kind="all">الكل (${toArNum((q.items || []).length)})</button>
            <button type="button" class="mem-chip ${STATE.kindFilter === "farsh" ? "active" : ""}" data-bh-kind="farsh">فرش (${toArNum((q.items || []).filter(i => i.kind === "farsh").length)})</button>
            <button type="button" class="mem-chip ${STATE.kindFilter === "usul" ? "active" : ""}" data-bh-kind="usul">أصول (${toArNum((q.items || []).filter(i => i.kind === "usul").length)})</button>
            <button type="button" class="mem-chip ${STATE.kindFilter === "idgham" ? "active" : ""}" data-bh-kind="idgham">المدغم (${toArNum((q.items || []).filter(i => i.kind === "idgham").length)})</button>
            <button type="button" class="mem-chip ${STATE.kindFilter === "imalah" ? "active" : ""}" data-bh-kind="imalah">الممال (${toArNum((q.items || []).filter(i => i.kind === "imalah").length)})</button>
          </div>
          <button type="button" class="btn btn-green mem-sm-btn" id="bhStartQuizBtn">⚡ فلاش كاردز هذا الربع بالدليل (${toArNum((q.items || []).length)})</button>
        </div>
        <input type="search" id="bhSearchInput" class="mem-search-input" style="margin-top:0.65rem;margin-bottom:0" placeholder="ابحث في كلمات هذا الربع، القراء، أو أبيات الشاطبية والدرة..." value="${escapeHtml(STATE.search)}">
      </section>

      <div class="bh-quarter-title-bar">
        <span class="bh-qt-badge">${escapeHtml(q.badge)}</span>
        <h2>${q.title}</h2>
        <span class="bh-qt-range">${escapeHtml(q.surahRange)}</span>
      </div>

      ${!items.length ? `<section class="section-card"><p style="color:var(--muted)">لا توجد مسائل مطابقة للبحث أو الفلتر الحالي.</p></section>` : `
        <div class="bh-cards">
          ${items.map((it, idx) => `
            <article class="bh-card is-${it.kind}">
              <div class="bh-card-head">
                <div class="bh-card-tags">
                  <span class="bh-kind-badge ${it.kind}">${kindLabel(it.kind)}</span>
                  <span class="bh-ayah-tag">${escapeHtml(it.ayah)}</span>
                </div>
                <span class="bh-idx">${toArNum(idx + 1)}</span>
              </div>
              <h3 class="bh-word">${it.word}</h3>
              <div class="bh-readings">${it.readings}</div>

              <div class="bh-evidence-grid">
                <div class="bh-ev shat">
                  <div class="bh-ev-head">📘 ${escapeHtml(it.shatRef || "الشاطبية")}</div>
                  <div class="bh-ev-verse">${escapeHtml(it.shatVerse || "—")}</div>
                </div>
                <div class="bh-ev durrah">
                  <div class="bh-ev-head">📙 ${escapeHtml(it.durrahRef || "الدرة")}</div>
                  <div class="bh-ev-verse">${escapeHtml(it.durrahVerse || "—")}</div>
                </div>
              </div>

              ${it.key ? `<div class="bh-key-note"><strong>مفتاح الفهم من البيت:</strong> ${it.key}</div>` : ""}
            </article>
          `).join("")}
        </div>
      `}
    `;
  }

  function renderQuiz(q) {
    const it = STATE.quizList[STATE.quizIdx];
    if (!it) {
      STATE.mode = "study";
      return renderQuarterStudy(q);
    }
    return `
      <div class="mem-player-topbar no-print">
        <button type="button" class="btn btn-outline mem-sm-btn" id="bhExitQuiz">→ العودة لشواهد الربع</button>
        <span class="fc-badge-cat">بطاقة ${toArNum(STATE.quizIdx + 1)} من ${toArNum(STATE.quizList.length)} • ${escapeHtml(q.badge)}</span>
        <span class="bh-kind-badge ${it.kind}">${kindLabel(it.kind)}</span>
      </div>

      <section class="mem-stage-card ${it.kind === "farsh" ? "is-durrah" : "is-shat"}">
        <div class="bh-quiz-q">
          <div class="bh-ayah-tag" style="display:inline-block;margin-bottom:0.4rem">${escapeHtml(it.ayah)}</div>
          <h2 class="bh-word" style="font-size:1.7rem">${it.word}</h2>
          <p style="color:var(--muted);margin:0.3rem 0 0">اذكر قراءات العشرة في هذا الموضع مع <strong>الدليل من الشاطبية والدرة</strong>.</p>
        </div>

        ${STATE.quizFlipped ? `
          <div class="bh-quiz-a">
            <div class="bh-readings">${it.readings}</div>
            <div class="bh-evidence-grid">
              <div class="bh-ev shat">
                <div class="bh-ev-head">📘 ${escapeHtml(it.shatRef || "الشاطبية")}</div>
                <div class="bh-ev-verse">${escapeHtml(it.shatVerse || "—")}</div>
              </div>
              <div class="bh-ev durrah">
                <div class="bh-ev-head">📙 ${escapeHtml(it.durrahRef || "الدرة")}</div>
                <div class="bh-ev-verse">${escapeHtml(it.durrahVerse || "—")}</div>
              </div>
            </div>
            ${it.key ? `<div class="bh-key-note"><strong>مفتاح البيت:</strong> ${it.key}</div>` : ""}
          </div>
          <div class="mem-start-actions" style="margin-top:1.1rem">
            <button type="button" class="btn btn-outline" id="bhQuizPrev" ${STATE.quizIdx <= 0 ? "disabled" : ""}>→ السابقة</button>
            <button type="button" class="btn btn-primary" id="bhQuizNext">${STATE.quizIdx < STATE.quizList.length - 1 ? "البطاقة التالية ←" : "إنهاء المراجعة ✓"}</button>
          </div>
        ` : `
          <div class="mem-start-actions" style="margin-top:1.3rem">
            <button type="button" class="btn btn-primary mem-btn-lg" id="bhQuizFlip">إظهار الإجابة والدليل من المتنين</button>
          </div>
        `}
      </section>
    `;
  }

  function printQuarter(q) {
    if (!q) return;
    const printAllEl = document.getElementById("printAllContainer");
    const items = sortItems(q.items || []);
    printAllEl.innerHTML = `
      <div class="print-chapter-break">
        <div class="chapter-header">
          <div class="chapter-kicker">البحور الزاخرة في شواهد البدور الزاهرة • ${escapeHtml(q.badge)}</div>
          <h1>${q.title}</h1>
          <div class="chapter-meta"><span>${escapeHtml(q.surahRange)}</span><span>إجمالي الشواهد: ${toArNum(items.length)}</span></div>
        </div>
        <div class="bh-cards">
          ${items.map((it, idx) => `
            <article class="bh-card is-${it.kind}">
              <div class="bh-card-head">
                <div class="bh-card-tags">
                  <span class="bh-kind-badge ${it.kind}">${kindLabel(it.kind)}</span>
                  <span class="bh-ayah-tag">${escapeHtml(it.ayah)}</span>
                </div>
                <span class="bh-idx">${toArNum(idx + 1)}</span>
              </div>
              <h3 class="bh-word">${it.word}</h3>
              <div class="bh-readings">${it.readings}</div>
              <div class="bh-evidence-grid">
                <div class="bh-ev shat"><div class="bh-ev-head">${escapeHtml(it.shatRef)}</div><div class="bh-ev-verse">${escapeHtml(it.shatVerse)}</div></div>
                <div class="bh-ev durrah"><div class="bh-ev-head">${escapeHtml(it.durrahRef)}</div><div class="bh-ev-verse">${escapeHtml(it.durrahVerse)}</div></div>
              </div>
              ${it.key ? `<div class="bh-key-note"><strong>مفتاح الفهم من البيت:</strong> ${it.key}</div>` : ""}
            </article>
          `).join("")}
        </div>
      </div>
    `;
    document.body.classList.remove("print-study-only");
    document.body.classList.add("print-all-mode");
    setTimeout(() => window.print(), 150);
  }

  function bindEvents() {
    const c = STATE.container;
    if (!c) return;

    c.querySelectorAll("[data-bh-q]").forEach(b => {
      b.addEventListener("click", () => {
        STATE.selectedId = b.dataset.bhQ;
        STATE.mode = "study";
        STATE.kindFilter = "all";
        STATE.search = "";
        render();
      });
    });

    c.querySelectorAll("[data-bh-kind]").forEach(b => {
      b.addEventListener("click", () => {
        STATE.kindFilter = b.dataset.bhKind;
        render();
      });
    });

    const srch = c.querySelector("#bhSearchInput");
    if (srch) srch.addEventListener("input", () => {
      STATE.search = srch.value;
      const pos = srch.selectionStart;
      render();
      const nf = STATE.container.querySelector("#bhSearchInput");
      if (nf) { nf.focus(); try { nf.setSelectionRange(pos, pos); } catch {} }
    });

    const pr = c.querySelector("#bhPrintBtn");
    if (pr) pr.addEventListener("click", () => printQuarter(getActiveQuarter()));

    const sq = c.querySelector("#bhStartQuizBtn");
    if (sq) sq.addEventListener("click", () => {
      const q = getActiveQuarter();
      if (!q || !(q.items || []).length) return;
      STATE.quizList = sortItems(q.items.slice());
      STATE.quizIdx = 0;
      STATE.quizFlipped = false;
      STATE.mode = "quiz";
      render();
    });

    const exq = c.querySelector("#bhExitQuiz");
    if (exq) exq.addEventListener("click", () => { STATE.mode = "study"; render(); });

    const flp = c.querySelector("#bhQuizFlip");
    if (flp) flp.addEventListener("click", () => { STATE.quizFlipped = true; render(); });

    const nxt = c.querySelector("#bhQuizNext");
    if (nxt) nxt.addEventListener("click", () => {
      if (STATE.quizIdx < STATE.quizList.length - 1) {
        STATE.quizIdx += 1;
        STATE.quizFlipped = false;
      } else {
        STATE.mode = "study";
      }
      render();
    });

    const prv = c.querySelector("#bhQuizPrev");
    if (prv) prv.addEventListener("click", () => {
      if (STATE.quizIdx > 0) {
        STATE.quizIdx -= 1;
        STATE.quizFlipped = false;
        render();
      }
    });
  }

  window.SD_BUHUR_UI = {
    render,
    getQuarters
  };
})();
