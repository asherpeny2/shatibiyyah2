/* =====================================================================
   مخصِّص الشاشة البسيط (Mobile-First Screen Customizer — sd_prefs_v1)
   - يختار المستخدم الأقسام والعناصر التي تظهر له فقط في:
       ١) القائمة الجانبية
       ٢) أزرار الشاشة الرئيسية ورحلة اليوم الموحّدة
       ٣) شريط التنقّل السفلي للموبايل (الرئيسية + حتى ٤ اختصارات يختارها)
   - أوضاع جاهزة بضغطة واحدة: بسيط للموبايل | حفظ المتون | البحور والفرش | الكل
   - حفظ محلي أوفلاين + مزامنة تلقائية مع Supabase (sd_prefs_v1)
   ===================================================================== */

(function () {
  const STORE_KEY = "sd_prefs_v1";

  const ALL_VIEWS = [
    { id: "memorize", icon: "📿", label: "حفظ ومراجعة المتن", short: "الحفظ", group: "core" },
    { id: "flashcards", icon: "⚡", label: "فلاش كاردز المتنين يومي", short: "المتنين", group: "core" },
    { id: "buhur-flash", icon: "🌊", label: "فلاش كاردز البحور يومي", short: "البحور", group: "core" },
    { id: "buhur", icon: "📖", label: "البحور الزاخرة (ربع بربع)", short: "المصحف", group: "core" },
    { id: "planner", icon: "🎯", label: "خطتي اليومية ومؤقّت بومودورو", short: "خطتي", group: "core" },
    { id: "usul-readers", icon: "👤", label: "أصول كل قارئ (عام + فلاش)", short: "الأصول", group: "extra" },
    { id: "faraid", icon: "📜", label: "الفرائد الحسان (عدّ الآي)", short: "الفرائد", group: "extra" },
    { id: "tahrirat", icon: "⚖️", label: "إتحاف البرية (تحريرات الشاطبية)", short: "الإتحاف", group: "extra" },
    { id: "explorer", icon: "🔍", label: "باحث القراء وملخّص الامتحان", short: "الباحث", group: "extra" },
    { id: "analytics", icon: "🎓", label: "الاختبار التشخيصي والشهادة", short: "الاختبار", group: "extra" },
    { id: "halaqah", icon: "🏫", label: "الحلقات والعَرض والمشافهة", short: "الحلقات", group: "extra" },
    { id: "issue-map", icon: "🧭", label: "أين أجد المسألة؟", short: "المسائل", group: "ref" },
    { id: "symbols-ref", icon: "🔑", label: "مرجع الرموز", short: "الرموز", group: "ref" },
    { id: "sources", icon: "📚", label: "المصادر والمنهج", short: "المصادر", group: "ref" }
  ];

  const HOME_BLOCKS = [
    { id: "guided", icon: "🧭", label: "رحلة اليوم الموحّدة" },
    { id: "trackers", icon: "📊", label: "متتبّعا المتنين والبحور (٢٥/يوم)" },
    { id: "forecast", icon: "📅", label: "رسم توقّع المراجعات (٧ أيام)" },
    { id: "stats", icon: "🔢", label: "مربّعات الأرقام والإحصائيات" },
    { id: "toc", icon: "📑", label: "فهرس أبواب الأصول (٢١ بابًا)" },
    { id: "completeBanner", icon: "🏆", label: "بطاقة اكتمال الموسوعة" }
  ];

  const PRESETS = {
    simple: {
      label: "📱 بسيط للموبايل",
      views: ["memorize", "flashcards", "buhur-flash", "planner", "usul-readers"],
      home: { guided: true, trackers: true, forecast: false, stats: false, toc: false, completeBanner: false },
      bottomNav: ["memorize", "flashcards", "buhur-flash", "planner"]
    },
    mem: {
      label: "📿 حفظ المتون",
      views: ["memorize", "flashcards", "faraid", "tahrirat", "planner"],
      home: { guided: true, trackers: true, forecast: false, stats: false, toc: false, completeBanner: false },
      bottomNav: ["memorize", "flashcards", "faraid", "tahrirat"]
    },
    buhur: {
      label: "🌊 البحور والفرش",
      views: ["buhur", "buhur-flash", "usul-readers", "explorer", "symbols-ref", "planner"],
      home: { guided: true, trackers: true, forecast: false, stats: false, toc: false, completeBanner: false },
      bottomNav: ["buhur-flash", "buhur", "usul-readers", "planner"]
    },
    all: {
      label: "📚 كل الأقسام",
      views: ALL_VIEWS.map(v => v.id),
      home: { guided: true, trackers: true, forecast: true, stats: true, toc: true, completeBanner: true },
      bottomNav: ["memorize", "flashcards", "buhur-flash", "planner"]
    }
  };

  function defaultPrefs() {
    // الافتراضي: عرض كل الأقسام للكمبيوتر، وبسيط لو أول زيارة كانت من شاشة موبايل صغيرة?
    // الأأمن: عرض الكل افتراضيًا حتى لا يختفي شيء على المستخدمين الحاليين، مع زر واضح «📱 بسيط للموبايل».
    return {
      preset: "all",
      views: Object.assign({}, ...ALL_VIEWS.map(v => ({ [v.id]: true }))),
      home: { guided: true, trackers: true, forecast: true, stats: true, toc: true, completeBanner: true },
      bottomNav: ["memorize", "flashcards", "buhur-flash", "planner"],
      updatedAt: 0
    };
  }

  function loadPrefs() {
    const def = defaultPrefs();
    try {
      const raw = JSON.parse(localStorage.getItem(STORE_KEY) || "null");
      if (!raw || typeof raw !== "object") return def;
      const views = Object.assign({}, def.views);
      if (raw.views && typeof raw.views === "object") {
        ALL_VIEWS.forEach(v => {
          if (typeof raw.views[v.id] === "boolean") views[v.id] = raw.views[v.id];
        });
      }
      const home = Object.assign({}, def.home, raw.home && typeof raw.home === "object" ? raw.home : {});
      const validIds = new Set(ALL_VIEWS.map(v => v.id));
      let bottomNav = Array.isArray(raw.bottomNav)
        ? raw.bottomNav.filter(id => validIds.has(id)).slice(0, 4)
        : def.bottomNav.slice();
      bottomNav = Array.from(new Set(bottomNav));
      return {
        preset: raw.preset || "custom",
        views,
        home,
        bottomNav,
        updatedAt: raw.updatedAt || 0
      };
    } catch { return def; }
  }

  function savePrefs(p) {
    p.updatedAt = Date.now();
    try { localStorage.setItem(STORE_KEY, JSON.stringify(p)); } catch {}
    applyChrome();
    if (typeof onChangeCallback === "function") onChangeCallback();
  }

  let onChangeCallback = null;
  let openViewFn = null;
  let currentViewFn = null;
  let modalEl = null;

  function toArNum(n) {
    return window.SD_UTILS ? window.SD_UTILS.toArNum(n) : String(n).replace(/\d/g, d => "٠١٢٣٤٥٦٧٨٩"[d]);
  }
  function esc(s) {
    return window.SD_UTILS ? window.SD_UTILS.escapeHtml(s) : String(s || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  function isViewOn(viewId) {
    if (!viewId || viewId === "home") return true;
    const p = loadPrefs();
    return p.views[viewId] !== false;
  }

  function isHomeOn(blockId) {
    const p = loadPrefs();
    return p.home[blockId] !== false;
  }

  function getHiddenCount() {
    const p = loadPrefs();
    return ALL_VIEWS.filter(v => p.views[v.id] === false).length;
  }

  function applyChrome() {
    const p = loadPrefs();
    const hiddenCount = ALL_VIEWS.filter(v => p.views[v.id] === false).length;

    // ١) أزرار القائمة الجانبية
    document.querySelectorAll(".quick-btn[data-view]").forEach(btn => {
      const vid = btn.dataset.view;
      if (vid === "home") return;
      btn.classList.toggle("pref-hidden", p.views[vid] === false);
    });

    // تحديث عدّاد المخفي داخل زر تخصيص الشاشة بالقائمة الجانبية
    const sideBtn = document.getElementById("prefsSideBtn");
    if (sideBtn) {
      sideBtn.innerHTML = hiddenCount > 0
        ? `⚙️ خصّص شاشتي <span class="prefs-count-pill">${toArNum(ALL_VIEWS.length - hiddenCount)}/${toArNum(ALL_VIEWS.length)}</span>`
        : "⚙️ خصّص شاشتي (وضع بسيط)";
    }

    // ٢) شريط التنقّل السفلي للموبايل والآيباد
    const mbn = document.getElementById("mobileBottomNav");
    if (mbn) {
      const activeView = currentViewFn ? currentViewFn() : "";
      const items = [{ id: "home", icon: "🏠", short: "الرئيسية" }];
      p.bottomNav.slice(0, 4).forEach(id => {
        const meta = ALL_VIEWS.find(v => v.id === id);
        if (meta) items.push({ id: meta.id, icon: meta.icon, short: meta.short });
      });
      mbn.innerHTML = items.map(it => `
        <button type="button" class="mbn-btn ${activeView === it.id ? "active" : ""}" data-mbn-view="${it.id}">
          <span>${it.icon}</span><small>${esc(it.short)}</small>
        </button>
      `).join("");
      mbn.querySelectorAll(".mbn-btn").forEach(btn => {
        btn.addEventListener("click", () => {
          if (openViewFn) openViewFn(btn.dataset.mbnView);
        });
      });
    }
  }

  function applyPreset(key) {
    const pr = PRESETS[key];
    if (!pr) return;
    const views = {};
    ALL_VIEWS.forEach(v => { views[v.id] = pr.views.includes(v.id); });
    savePrefs({
      preset: key,
      views,
      home: Object.assign({}, pr.home),
      bottomNav: pr.bottomNav.slice(),
      updatedAt: Date.now()
    });
    if (window.SD_UTILS && window.SD_UTILS.toast) {
      window.SD_UTILS.toast(`✓ تم تفعيل وضع: ${pr.label}`, "ok", 2400);
    }
  }

  function closeModal() {
    if (modalEl) { modalEl.remove(); modalEl = null; }
  }

  function renderModal() {
    const p = loadPrefs();
    if (!modalEl) {
      modalEl = document.createElement("div");
      modalEl.className = "auth-backdrop no-print";
      modalEl.addEventListener("click", e => { if (e.target === modalEl) closeModal(); });
      document.body.appendChild(modalEl);
    }

    const renderGroup = (title, groupKey) => {
      const list = ALL_VIEWS.filter(v => v.group === groupKey);
      return `
        <div class="prefs-sec-title">${title}</div>
        <div class="prefs-toggle-grid">
          ${list.map(v => `
            <label class="prefs-toggle-item ${p.views[v.id] !== false ? "is-on" : ""}">
              <input type="checkbox" data-pref-view="${v.id}" ${p.views[v.id] !== false ? "checked" : ""}>
              <span>${v.icon} ${esc(v.label)}</span>
            </label>
          `).join("")}
        </div>
      `;
    };

    modalEl.innerHTML = `
      <div class="auth-modal prefs-modal" role="dialog" aria-modal="true" aria-label="تخصيص الشاشة">
        <div class="auth-modal-head">
          <h2>⚙️ خصّص شاشتي (بسّط التطبيق على مزاجك)</h2>
          <button type="button" class="icon-btn" id="prefsCloseBtn" aria-label="إغلاق">✕</button>
        </div>
        <p style="margin:0 0 0.7rem;font-size:0.84rem;color:var(--muted)">
          اختر فقط الأقسام التي تستخدمها يوميًّا ليصبح التطبيق خفيفًا وبسيطًا على التليفون. لا يُحذف أي محتوى — ويمكنك إعادة إظهار أي قسم في أي وقت!
        </p>

        <div class="prefs-sec-title">١) أوضاع جاهزة بضغطة واحدة</div>
        <div class="prefs-presets">
          ${Object.keys(PRESETS).map(k => `
            <button type="button" class="prefs-preset-btn ${p.preset === k ? "active" : ""}" data-pref-preset="${k}">${PRESETS[k].label}</button>
          `).join("")}
        </div>

        <div class="prefs-sec-title">٢) اختصارات الشريط السفلي للموبايل (الرئيسية + حتى ٤)</div>
        <div class="prefs-bn-grid">
          ${ALL_VIEWS.map(v => {
            const on = p.bottomNav.includes(v.id);
            return `<button type="button" class="prefs-bn-chip ${on ? "active" : ""}" data-pref-bn="${v.id}">${v.icon} ${esc(v.short)}</button>`;
          }).join("")}
        </div>

        ${renderGroup("٣) الأقسام الأساسية", "core")}
        ${renderGroup("٤) الأقسام المتقدّمة والإضافية", "extra")}
        ${renderGroup("٥) المراجع والصفحات التعريفية", "ref")}

        <div class="prefs-sec-title">٦) عناصر الشاشة الرئيسية</div>
        <div class="prefs-toggle-grid">
          ${HOME_BLOCKS.map(b => `
            <label class="prefs-toggle-item ${p.home[b.id] !== false ? "is-on" : ""}">
              <input type="checkbox" data-pref-home="${b.id}" ${p.home[b.id] !== false ? "checked" : ""}>
              <span>${b.icon} ${esc(b.label)}</span>
            </label>
          `).join("")}
        </div>

        <div class="prefs-foot">
          <button type="button" class="btn btn-primary" id="prefsDoneBtn" style="flex:1;justify-content:center">✓ تم وحفظ</button>
          <button type="button" class="btn btn-outline" id="prefsShowAllBtn">إظهار الكل</button>
        </div>
      </div>
    `;

    modalEl.querySelector("#prefsCloseBtn").addEventListener("click", closeModal);
    modalEl.querySelector("#prefsDoneBtn").addEventListener("click", closeModal);
    modalEl.querySelector("#prefsShowAllBtn").addEventListener("click", () => {
      applyPreset("all");
      renderModal();
    });

    modalEl.querySelectorAll("[data-pref-preset]").forEach(btn => {
      btn.addEventListener("click", () => {
        applyPreset(btn.dataset.prefPreset);
        renderModal();
      });
    });

    modalEl.querySelectorAll("[data-pref-view]").forEach(chk => {
      chk.addEventListener("change", () => {
        const cur = loadPrefs();
        cur.preset = "custom";
        cur.views[chk.dataset.prefView] = chk.checked;
        savePrefs(cur);
        renderModal();
      });
    });

    modalEl.querySelectorAll("[data-pref-home]").forEach(chk => {
      chk.addEventListener("change", () => {
        const cur = loadPrefs();
        cur.preset = "custom";
        cur.home[chk.dataset.prefHome] = chk.checked;
        savePrefs(cur);
        renderModal();
      });
    });

    modalEl.querySelectorAll("[data-pref-bn]").forEach(btn => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.prefBn;
        const cur = loadPrefs();
        const idx = cur.bottomNav.indexOf(id);
        if (idx >= 0) {
          cur.bottomNav.splice(idx, 1);
        } else {
          if (cur.bottomNav.length >= 4) {
            if (window.SD_UTILS && window.SD_UTILS.toast) {
              window.SD_UTILS.toast("يمكنك اختيار ٤ اختصارات كحد أقصى للشريط السفلي — اضغط على واحد لإزالته أولًا.", "warn", 2800);
            }
            return;
          }
          cur.bottomNav.push(id);
          cur.views[id] = true; // ضمان إظهار القسم الذي ثبّته المستخدم في شريطه
        }
        cur.preset = "custom";
        savePrefs(cur);
        renderModal();
      });
    });
  }

  document.addEventListener("keydown", e => {
    if (modalEl && e.key === "Escape") closeModal();
  });

  window.SD_PREFS = {
    ALL_VIEWS,
    PRESETS,
    init(opts) {
      if (opts && opts.openView) openViewFn = opts.openView;
      if (opts && opts.getCurrentView) currentViewFn = opts.getCurrentView;
      if (opts && opts.onChange) onChangeCallback = opts.onChange;
      applyChrome();
    },
    loadPrefs,
    isViewOn,
    isHomeOn,
    getHiddenCount,
    applyPreset,
    applyChrome,
    openModal: renderModal
  };
})();
