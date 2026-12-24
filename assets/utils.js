/* =====================================================================
   أدوات مشتركة ومراقب مساحة التخزين والإشعارات (SD_UTILS)
   - توحيد دوال التنسيق والبحث العربي وتفادي تكرارها
   - تنبيه واضح عند امتلاء مساحة التخزين (QuotaExceededError على الموبايل/iOS)
   - عنصر aria-live لإمكانية الوصول (Accessibility) + Toast عالمي غير مزعج
   ===================================================================== */

(function () {
  let toastEl = null;
  let toastTimer = null;
  let liveEl = null;
  let quotaWarned = false;

  function ensureLiveRegion() {
    if (liveEl && document.body && document.body.contains(liveEl)) return liveEl;
    if (!document.body) return null;
    liveEl = document.createElement("div");
    liveEl.id = "sdLiveRegion";
    liveEl.setAttribute("aria-live", "polite");
    liveEl.setAttribute("aria-atomic", "true");
    liveEl.className = "sr-only";
    document.body.appendChild(liveEl);
    return liveEl;
  }

  function announce(text) {
    const el = ensureLiveRegion();
    if (!el) return;
    el.textContent = "";
    setTimeout(() => { el.textContent = String(text || ""); }, 20);
  }

  function toast(message, kind, durationMs) {
    if (!document.body) return;
    if (!toastEl || !document.body.contains(toastEl)) {
      toastEl = document.createElement("div");
      toastEl.id = "sdGlobalToast";
      toastEl.className = "sd-toast no-print";
      toastEl.setAttribute("role", "status");
      document.body.appendChild(toastEl);
    }
    toastEl.textContent = String(message || "");
    toastEl.className = `sd-toast no-print is-visible ${kind === "err" ? "is-err" : (kind === "warn" ? "is-warn" : "is-ok")}`;
    announce(message);
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      if (toastEl) toastEl.classList.remove("is-visible");
    }, durationMs || 3800);
  }

  function safeSetItem(key, value) {
    try {
      localStorage.setItem(key, value);
      return true;
    } catch (e) {
      const isQuota = e && (e.name === "QuotaExceededError" || e.code === 22 || String(e).includes("Quota"));
      if (isQuota && !quotaWarned) {
        quotaWarned = true;
        toast("⚠️ تنبيه: مساحة الحفظ في المتصفح امتلأت! صدّر نسخة احتياطية (JSON) أو سجّل الدخول للسحابة فورًا.", "err", 7500);
      }
      return false;
    }
  }

  function getJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function setJSON(key, value) {
    return safeSetItem(key, JSON.stringify(value));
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

  function todayStr() {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  }

  function clampInt(val, min, max, fallback) {
    const n = parseInt(val, 10);
    if (isNaN(n)) return fallback;
    return Math.max(min, Math.min(max, n));
  }

  function shuffle(arr) {
    const a = (arr || []).slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  // إشعار وجود إصدار جديد من Service Worker بدون إجبار المستخدم على Ctrl+F5
  function showUpdateBanner(reg) {
    if (!document.body || document.getElementById("sdUpdateBanner")) return;
    const bar = document.createElement("div");
    bar.id = "sdUpdateBanner";
    bar.className = "sd-update-banner no-print";
    bar.setAttribute("role", "alert");
    bar.innerHTML = `
      <span>🔄 يتوفّر إصدار جديد من المنصة!</span>
      <button type="button" class="btn btn-green mem-xs-btn" id="sdApplyUpdateBtn">تحديث الآن</button>
      <button type="button" class="icon-btn" id="sdDismissUpdateBtn" aria-label="إغلاق">✕</button>
    `;
    document.body.appendChild(bar);
    bar.querySelector("#sdApplyUpdateBtn").addEventListener("click", () => {
      if (reg && reg.waiting) {
        reg.waiting.postMessage({ type: "SKIP_WAITING" });
      } else {
        window.location.reload();
      }
    });
    bar.querySelector("#sdDismissUpdateBtn").addEventListener("click", () => bar.remove());
  }

  // حارس عام لمنع صمت أخطاء التخزين (QuotaExceededError) في أي ملف
  const origSetItem = Storage.prototype.setItem;
  Storage.prototype.setItem = function (key, value) {
    try {
      return origSetItem.call(this, key, value);
    } catch (e) {
      const isQuota = e && (e.name === "QuotaExceededError" || e.code === 22 || String(e).includes("Quota"));
      if (isQuota && !quotaWarned) {
        quotaWarned = true;
        toast("⚠️ مساحة التخزين المحلية امتلأت! صدّر نسخة احتياطية (JSON) أو فعّل المزامنة السحابية.", "err", 7500);
      }
      throw e;
    }
  };

  const NOTES_KEY = "sd_card_notes_v1";
  function getCardNote(cardKey) {
    const map = getJSON(NOTES_KEY, {});
    const e = map && map[cardKey];
    return e && typeof e === "object" ? String(e.text || "") : String(e || "");
  }
  function setCardNote(cardKey, text) {
    const map = getJSON(NOTES_KEY, {});
    const clean = String(text || "").trim();
    if (!clean) {
      delete map[cardKey];
    } else {
      map[cardKey] = { text: clean, updatedAt: Date.now() };
    }
    setJSON(NOTES_KEY, map);
    return clean;
  }

  window.SD_UTILS = {
    toast,
    announce,
    safeSetItem,
    getJSON,
    setJSON,
    getCardNote,
    setCardNote,
    toArNum,
    escapeHtml,
    stripHtml,
    normAr,
    todayStr,
    clampInt,
    shuffle,
    showUpdateBanner
  };
})();
