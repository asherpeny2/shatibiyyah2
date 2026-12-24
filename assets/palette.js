/* =====================================================================
   لوحة الأوامر السريعة (Command Palette — Ctrl+K / ⌘K)
   - انتقال فوري إلى أي شاشة أو باب أو سورة أو ربع في البحور أو تبديل الوضع الليلي
   - تعمل أوفلاين بالكامل وتدعم البحث العربي بدون تشكيل والأسهم ↑ ↓ وEnter وEscape
   ===================================================================== */

(function () {
  let backdrop = null;
  let itemsCache = null;
  let filtered = [];
  let activeIdx = 0;

  function normAr(s) {
    return window.SD_UTILS ? window.SD_UTILS.normAr(s) : String(s || "").trim().toLowerCase();
  }
  function esc(s) {
    return window.SD_UTILS ? window.SD_UTILS.escapeHtml(s) : String(s || "");
  }

  function buildItems() {
    if (itemsCache) return itemsCache;
    const out = [
      { kind: "قسم", icon: "🏠", title: "الرئيسية والفهرس", sub: "رحلة اليوم الموحّدة", run: () => clickNav('[data-view="home"]') },
      { kind: "قسم", icon: "📿", title: "حفظ ومراجعة المتن", sub: "التكرار التراكمي والمراجعة اليومية", run: () => clickNav('[data-view="memorize"]') },
      { kind: "قسم", icon: "⚡", title: "فلاش كاردز المتنين", sub: "٢٥ بطاقة يوميًّا SM-2", run: () => clickNav('[data-view="flashcards"]') },
      { kind: "قسم", icon: "🌊", title: "فلاش كاردز البحور الزاخرة", sub: "٢٥ بطاقة يوميًّا ربعًا بربع", run: () => clickNav('[data-view="buhur-flash"]') },
      { kind: "قسم", icon: "📖", title: "البحور الزاخرة (ربع بربع)", sub: "عرض القراءات مع الأدلة", run: () => clickNav('[data-view="buhur"]') },
      { kind: "قسم", icon: "🎯", title: "خطتي اليومية ومؤقّت بومودورو", sub: "العادات والأهداف والمهام", run: () => clickNav('[data-view="planner"]') },
      { kind: "قسم", icon: "🏫", title: "الحلقات والعَرض والمشافهة", sub: "التكليفات وسجل التسميع", run: () => clickNav('[data-view="halaqah"]') },
      { kind: "قسم", icon: "🎓", title: "الاختبار التشخيصي والشهادة", sub: "خريطة الإتقان والطباعة", run: () => clickNav('[data-view="analytics"]') },
      { kind: "قسم", icon: "🔍", title: "باحث القراء والملخّص ومسجّل الصوت", sub: "ملخّص ليلة الامتحان كاملًا", run: () => clickNav('[data-view="explorer"]') },
      { kind: "قسم", icon: "👤", title: "أصول كل قارئ (عام بالشاهد + فلاش كاردز)", sub: "القراء العشرة بابًا بباب", run: () => clickNav('[data-view="usul-readers"]') },
      { kind: "قسم", icon: "📜", title: "الفرائد الحسان في عدّ الآي (١٣٠ بيتًا)", sub: "حفظ ومراجعة بالتكرار التراكمي", run: () => clickNav('[data-view="faraid"]') },
      { kind: "قسم", icon: "⚖️", title: "إتحاف البرية بتحريرات الشاطبية", sub: "حفظ ومراجعة بالتكرار التراكمي", run: () => clickNav('[data-view="tahrirat"]') },
      { kind: "قسم", icon: "🔑", title: "مرجع الرموز السريع", sub: "الشاطبية والدرة", run: () => clickNav('[data-view="symbols-ref"]') },
      { kind: "أمر", icon: "⚙️", title: "خصّص شاشتي (إخفاء/إظهار الأقسام)", sub: "وضع بسيط للموبايل", run: () => { if (window.SD_PREFS) window.SD_PREFS.openModal(); } },
      { kind: "أمر", icon: "🌙", title: "تبديل الوضع الليلي / النهاري", sub: "Dark / Light Theme", run: () => { const b = document.getElementById("themeToggle"); if (b) b.click(); } },
      { kind: "أمر", icon: "⌨️", title: "اختصارات لوحة المفاتيح (?)", sub: "دليل الاختصارات السريعة", run: () => openShortcutsHelp() },
      { kind: "أمر", icon: "🔐", title: "حسابي / تسجيل الدخول / المشرف", sub: "Supabase Cloud Sync", run: () => { if (window.SD_AUTH) window.SD_AUTH.openModal(); } }
    ];

    (window.SD_CHAPTERS || []).forEach(ch => {
      if (ch.status !== "ready") return;
      out.push({
        kind: "باب",
        icon: "📘",
        title: `${ch.num} — ${ch.shortTitle || ch.title}`,
        sub: ch.title,
        run: () => clickNav(`.nav-item[data-ch="${ch.id}"]`)
      });
    });

    if (Array.isArray(window.SD_BUHUR_QUARTERS)) {
      window.SD_BUHUR_QUARTERS.forEach(q => {
        out.push({
          kind: "ربع",
          icon: "🌊",
          title: `${q.badge || q.id} — ${q.surahRange || q.title || ""}`,
          sub: q.title || "البحور الزاخرة",
          run: () => clickNav('[data-view="buhur"]')
        });
      });
    }

    itemsCache = out.map(it => Object.assign({}, it, { norm: normAr(`${it.kind} ${it.title} ${it.sub}`) }));
    return itemsCache;
  }

  function clickNav(sel) {
    const el = document.querySelector(sel);
    if (el) el.click();
  }

  function close() {
    if (backdrop) { backdrop.remove(); backdrop = null; }
  }

  function renderResults(listEl) {
    if (!filtered.length) {
      listEl.innerHTML = `<div class="cp-empty">لا توجد نتائج مطابقة</div>`;
      return;
    }
    listEl.innerHTML = filtered.slice(0, 30).map((it, i) => `
      <button type="button" class="cp-item ${i === activeIdx ? "is-active" : ""}" data-cp-idx="${i}">
        <span class="cp-icon">${it.icon}</span>
        <span class="cp-text">
          <strong>${esc(it.title)}</strong>
          <small>${esc(it.sub)}</small>
        </span>
        <span class="cp-kind">${esc(it.kind)}</span>
      </button>
    `).join("");
    listEl.querySelectorAll(".cp-item").forEach(btn => {
      btn.addEventListener("click", () => {
        const it = filtered[parseInt(btn.dataset.cpIdx, 10)];
        close();
        if (it && it.run) it.run();
      });
    });
    const act = listEl.querySelector(".cp-item.is-active");
    if (act && act.scrollIntoView) act.scrollIntoView({ block: "nearest" });
  }

  function open() {
    if (backdrop) { close(); return; }
    const all = buildItems();
    filtered = all.slice(0, 16);
    activeIdx = 0;

    backdrop = document.createElement("div");
    backdrop.className = "cp-backdrop no-print";
    backdrop.innerHTML = `
      <div class="cp-modal" role="dialog" aria-modal="true" aria-label="الانتقال السريع">
        <div class="cp-head">
          <input type="search" id="cpInput" placeholder="اكتب اسم باب، سورة، قسم، أو أمر... (↑ ↓ Enter Esc)" autocomplete="off">
          <button type="button" class="icon-btn" id="cpCloseBtn" aria-label="إغلاق">✕</button>
        </div>
        <div class="cp-list" id="cpList"></div>
      </div>
    `;
    document.body.appendChild(backdrop);

    const inp = backdrop.querySelector("#cpInput");
    const listEl = backdrop.querySelector("#cpList");
    renderResults(listEl);
    setTimeout(() => inp.focus(), 20);

    backdrop.addEventListener("click", e => { if (e.target === backdrop) close(); });
    backdrop.querySelector("#cpCloseBtn").addEventListener("click", close);

    inp.addEventListener("input", () => {
      const q = normAr(inp.value);
      if (!q) {
        filtered = all.slice(0, 16);
      } else {
        const toks = q.split(" ").filter(Boolean);
        filtered = all.filter(it => toks.every(t => it.norm.includes(t)));
      }
      activeIdx = 0;
      renderResults(listEl);
    });

    inp.addEventListener("keydown", e => {
      if (e.key === "ArrowDown") {
        e.preventDefault();
        if (filtered.length) { activeIdx = (activeIdx + 1) % Math.min(30, filtered.length); renderResults(listEl); }
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        if (filtered.length) { const len = Math.min(30, filtered.length); activeIdx = (activeIdx - 1 + len) % len; renderResults(listEl); }
      } else if (e.key === "Enter") {
        e.preventDefault();
        const it = filtered[activeIdx];
        close();
        if (it && it.run) it.run();
      } else if (e.key === "Escape") {
        e.preventDefault();
        close();
      }
    });
  }

  let helpEl = null;
  function closeHelp() {
    if (helpEl) { helpEl.remove(); helpEl = null; }
  }
  function openShortcutsHelp() {
    if (helpEl) { closeHelp(); return; }
    helpEl = document.createElement("div");
    helpEl.className = "cp-backdrop no-print";
    helpEl.innerHTML = `
      <div class="cp-modal" role="dialog" aria-modal="true" aria-label="اختصارات لوحة المفاتيح">
        <div class="cp-head">
          <strong style="flex:1;color:var(--navy)">⌨️ اختصارات لوحة المفاتيح السريعة</strong>
          <button type="button" class="icon-btn" id="shCloseBtn" aria-label="إغلاق">✕</button>
        </div>
        <div class="cp-list" style="padding:0.75rem 1rem">
          <div class="sh-row"><kbd>Ctrl</kbd> + <kbd>K</kbd><span>فتح لوحة الانتقال السريع لأي باب أو قسم</span></div>
          <div class="sh-row"><kbd>Space</kbd><span>قلب بطاقة الفلاش كاردز / إظهار الإجابة</span></div>
          <div class="sh-row"><kbd>1</kbd> <kbd>2</kbd> <kbd>3</kbd> <kbd>4</kbd><span>تقييم البطاقة (إعادة / صعب / جيد / سهل)</span></div>
          <div class="sh-row"><kbd>Z</kbd> (أو <kbd>ئ</kbd>)<span>تراجع فوري عن آخر تقييم (Undo)</span></div>
          <div class="sh-row"><kbd>Esc</kbd><span>إغلاق أي نافذة أو قائمة منسدلة</span></div>
          <div class="sh-row"><kbd>?</kbd><span>إظهار / إخفاء هذه القائمة</span></div>
        </div>
      </div>
    `;
    document.body.appendChild(helpEl);
    helpEl.addEventListener("click", e => { if (e.target === helpEl) closeHelp(); });
    helpEl.querySelector("#shCloseBtn").addEventListener("click", closeHelp);
  }

  document.addEventListener("keydown", e => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      closeHelp();
      open();
    } else if (e.key === "Escape" && (backdrop || helpEl)) {
      close();
      closeHelp();
    } else if (e.key === "?" && !["INPUT", "TEXTAREA", "SELECT"].includes((e.target || {}).tagName)) {
      e.preventDefault();
      close();
      openShortcutsHelp();
    }
  });

  window.SD_PALETTE = { open, close, openShortcutsHelp };
})();
