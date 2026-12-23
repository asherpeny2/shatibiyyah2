/* =====================================================================
   نظام الحسابات السحابي (Supabase) + الأوفلاين + لوحة المشرف المباشرة
   - تسجيل جديد بـ ٤ حقول فقط: الاسم، رقم الهاتف، البريد الإلكتروني، كلمة المرور
   - خيار «تذكّرني» لحفظ الدخول + خيار «المتابعة أوفلاين كزائر» بدون حساب
   - مزامنة تلقائية للتقدّم (المتنين ٢٥/يوم + البحور ٢٥/يوم + الحفظ + الأبواب)
     بين الكمبيوتر والآيفون والآيباد فور تسجيل الدخول!
   - لوحة المشرف (Admin) محمية بصلاحية السيرفر (app_metadata.role = 'admin')
     وPostgres RLS — لا توجد أي كلمة مرور ثابتة داخل الكود!
   - يعتمد فقط على المفتاح العام (sb_publishable_...) الآمن للمتصفح.
   ===================================================================== */

(function () {
  const SESSION_CACHE_KEY = "sd_sb_cached_user_v1";
  const FIRST_SEEN_KEY = "sd_auth_intro_seen_v1";
  const EPHEMERAL_KEY = "sd_auth_ephemeral_v1";
  const LAST_SYNC_KEY = "sd_auth_last_sync_v1";
  const PROFILE_KEYS = [
    "sd_completed",
    "sd_srs_v1",
    "sd_srs_stats_v1",
    "sd_bh_srs_v1",
    "sd_bh_stats_v1",
    "sd_mem_state_v1",
    "sd_mem_custom_v1",
    "sd_planner_v1"
  ];

  // إنشاء عميل Supabase إن كان متصلًا بالإنترنت والمكتبة محمَّلة
  const cfg = window.SD_SUPABASE_CONFIG || {};
  const sb = (window.supabase && window.supabase.createClient && cfg.url && cfg.publishableKey)
    ? window.supabase.createClient(cfg.url, cfg.publishableKey, {
        auth: {
          persistSession: true,
          autoRefreshToken: true,
          detectSessionInUrl: true,
          storage: window.localStorage
        }
      })
    : null;

  let currentSession = null; // Supabase session object or null
  let currentProfile = null; // { id, full_name, phone, email, ... }
  let adminRowsCache = [];
  let adminSearchTerm = "";
  let syncStatus = sb ? "idle" : "offline"; // idle | syncing | synced | error | offline
  let syncTimer = null;
  let modalEl = null;
  let activeTab = "login"; // login | register | forgot | reset | account | admin
  let flashMsg = { type: "", text: "" };
  let recoveryMode = false;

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
  function todayStr() {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  }
  function isAdminSession(sess) {
    if (!sess || !sess.user) return false;
    // التحقق دائمًا من app_metadata فقط (غير قابل للتعديل من المستخدم!)
    const role = (sess.user.app_metadata && sess.user.app_metadata.role) || "";
    return role === "admin";
  }

  function setMsg(type, text) {
    flashMsg = { type, text };
  }

  function translateAuthError(err) {
    const m = String((err && err.message) || err || "");
    const low = m.toLowerCase();
    if (low.includes("invalid login credentials")) return "البريد الإلكتروني أو كلمة المرور غير صحيحة.";
    if (low.includes("email not confirmed")) return "يرجى تأكيد بريدك الإلكتروني أولًا من الرسالة المرسلة لك (أو إيقاف تأكيد البريد من لوحة Supabase).";
    if (low.includes("user already registered") || low.includes("already been registered")) return "هذا البريد الإلكتروني مسجّل بالفعل — جرّب تسجيل الدخول.";
    if (low.includes("password should be at least")) return "كلمة المرور يجب أن تكون ٦ أحرف على الأقل.";
    if (low.includes("rate limit")) return "محاولات كثيرة متتالية — انتظر قليلًا ثم أعد المحاولة.";
    if (low.includes("failed to fetch") || low.includes("network")) return "لا يوجد اتصال بالإنترنت حاليًا — يمكنك المتابعة أوفلاين كزائر.";
    return m || "حدث خطأ غير متوقع.";
  }

  // ---------- قراءة/تجميع التقدّم المحلي ----------
  function collectLocalSnapshot() {
    const keys = {};
    PROFILE_KEYS.forEach(k => {
      const v = localStorage.getItem(k);
      if (v !== null) keys[k] = v;
    });
    const parse = (k, fb) => {
      try { return keys[k] ? JSON.parse(keys[k]) : fb; } catch { return fb; }
    };
    const completed = parse("sd_completed", []);
    const srs = parse("sd_srs_v1", {});
    const st = parse("sd_srs_stats_v1", {});
    const bhSrs = parse("sd_bh_srs_v1", {});
    const bhSt = parse("sd_bh_stats_v1", {});
    const t = todayStr();
    const learnedCount = obj => Object.values(obj).filter(e => e && (e.reps >= 1 || e.everLearned)).length;

    return {
      matn_learned: learnedCount(srs),
      buhur_learned: learnedCount(bhSrs),
      completed_chapters: Array.isArray(completed) ? completed.length : 0,
      matn_new_today: st.todayDate === t ? (st.newToday || 0) : 0,
      matn_old_today: st.todayDate === t ? (st.oldToday || 0) : 0,
      buhur_new_today: bhSt.todayDate === t ? (bhSt.newToday || 0) : 0,
      buhur_old_today: bhSt.todayDate === t ? (bhSt.oldToday || 0) : 0,
      streak: Math.max(st.streak || 0, bhSt.streak || 0),
      stats_date: t,
      progress_json: keys,
      updated_at: new Date().toISOString()
    };
  }

  function applySnapshotToLocal(progressJson) {
    if (!progressJson || typeof progressJson !== "object") return false;
    const entries = Object.keys(progressJson).filter(k => PROFILE_KEYS.includes(k));
    if (!entries.length) return false;
    PROFILE_KEYS.forEach(k => {
      if (Object.prototype.hasOwnProperty.call(progressJson, k)) {
        try { localStorage.setItem(k, String(progressJson[k])); } catch {}
      }
    });
    return true;
  }

  // ---------- المزامنة السحابية مع Supabase ----------
  async function pushProgressNow(silent) {
    if (!sb || !currentSession || !currentSession.user) return false;
    syncStatus = "syncing";
    try {
      const snap = collectLocalSnapshot();
      const uid = currentSession.user.id;
      const { error } = await sb
        .from("user_progress")
        .upsert(Object.assign({ user_id: uid }, snap), { onConflict: "user_id" });
      if (error) throw error;

      await sb
        .from("profiles")
        .update({ last_active_at: new Date().toISOString() })
        .eq("id", uid);

      try { localStorage.setItem(LAST_SYNC_KEY, new Date().toISOString()); } catch {}
      syncStatus = "synced";
      updateTopbarButton();
      return true;
    } catch (e) {
      syncStatus = navigator.onLine ? "error" : "offline";
      if (!silent) setMsg("err", "تعذّرت المزامنة الآن: " + translateAuthError(e));
      updateTopbarButton();
      return false;
    }
  }

  async function pullProgressOnLogin(userId) {
    if (!sb || !userId) return false;
    try {
      const { data: prof } = await sb
        .from("profiles")
        .select("id, full_name, phone, email, created_at, last_active_at")
        .eq("id", userId)
        .maybeSingle();
      if (prof) currentProfile = prof;

      const { data: prog } = await sb
        .from("user_progress")
        .select("progress_json, updated_at")
        .eq("user_id", userId)
        .maybeSingle();

      const cloudKeys = (prog && prog.progress_json && typeof prog.progress_json === "object")
        ? Object.keys(prog.progress_json).filter(k => PROFILE_KEYS.includes(k))
        : [];
      const localSnap = collectLocalSnapshot();
      const localHasData = Object.keys(localSnap.progress_json).length > 0;

      if (cloudKeys.length > 0) {
        applySnapshotToLocal(prog.progress_json);
        syncStatus = "synced";
        try { localStorage.setItem(LAST_SYNC_KEY, prog.updated_at || new Date().toISOString()); } catch {}
        return true; // تم سحب تقدّم السحابة
      } else if (localHasData) {
        await pushProgressNow(true);
      }
      syncStatus = "synced";
      return false;
    } catch {
      syncStatus = navigator.onLine ? "error" : "offline";
      return false;
    }
  }

  function scheduleSync() {
    if (!sb || !currentSession || !currentSession.user) return;
    if (syncTimer) clearTimeout(syncTimer);
    syncTimer = setTimeout(() => { pushProgressNow(true); }, 3500);
  }

  // مراقبة تحديثات localStorage من الفلاش كاردز والبحور والحفظ للمزامنة التلقائية
  const origSetItem = Storage.prototype.setItem;
  Storage.prototype.setItem = function (key, value) {
    origSetItem.call(this, key, value);
    if (this === window.localStorage && PROFILE_KEYS.includes(key)) {
      scheduleSync();
    }
  };
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "hidden") pushProgressNow(true);
  });
  window.addEventListener("online", () => {
    if (currentSession) pushProgressNow(true);
  });

  // ---------- تصدير واستيراد نسخة JSON الاحتياطية ----------
  function downloadFile(filename, content, mime) {
    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    setTimeout(() => { document.body.removeChild(a); URL.revokeObjectURL(url); }, 300);
  }

  function exportCurrentUser() {
    const snap = collectLocalSnapshot();
    const name = (currentProfile && currentProfile.full_name) ||
      (currentSession && currentSession.user && currentSession.user.user_metadata && currentSession.user.user_metadata.full_name) ||
      "guest";
    const payload = {
      type: "sd-student-backup",
      version: 2,
      exportedAt: new Date().toISOString(),
      user: {
        id: (currentSession && currentSession.user && currentSession.user.id) || "guest",
        name,
        phone: (currentProfile && currentProfile.phone) || "",
        email: (currentProfile && currentProfile.email) || (currentSession && currentSession.user && currentSession.user.email) || ""
      },
      summary: {
        completedCount: snap.completed_chapters,
        matnLearned: snap.matn_learned,
        buhurLearned: snap.buhur_learned
      },
      keys: snap.progress_json
    };
    const safeName = String(name).replace(/[^\w\u0600-\u06FF-]+/g, "_");
    downloadFile(`shatibiyyah-progress-${safeName}-${todayStr()}.json`, JSON.stringify(payload, null, 2), "application/json;charset=utf-8");
  }

  function exportAdminCSV() {
    const headers = ["Name", "Phone", "Email", "Joined", "Last Active", "Chapters", "Matn Learned", "Matn New Today", "Matn Old Today", "Buhur Learned", "Buhur New Today", "Buhur Old Today", "Streak"];
    const esc = v => `"${String(v ?? "").replace(/"/g, '""')}"`;
    const lines = [headers.join(",")];
    adminRowsCache.forEach(r => {
      const p = r.prog || {};
      const t = todayStr();
      const sameDay = p.stats_date === t;
      lines.push([
        r.full_name,
        r.phone,
        r.email,
        (r.created_at || "").slice(0, 10),
        (r.last_active_at || "").slice(0, 16).replace("T", " "),
        p.completed_chapters || 0,
        p.matn_learned || 0,
        sameDay ? (p.matn_new_today || 0) : 0,
        sameDay ? (p.matn_old_today || 0) : 0,
        p.buhur_learned || 0,
        sameDay ? (p.buhur_new_today || 0) : 0,
        sameDay ? (p.buhur_old_today || 0) : 0,
        p.streak || 0
      ].map(esc).join(","));
    });
    downloadFile(`shatibiyyah-students-${todayStr()}.csv`, "\uFEFF" + lines.join("\n"), "text/csv;charset=utf-8");
  }

  function importProgressFile(file, onDone) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = async () => {
      try {
        const obj = JSON.parse(String(reader.result || "{}"));
        if (obj.type === "sd-student-backup" && obj.keys) {
          applySnapshotToLocal(obj.keys);
          if (currentSession) await pushProgressNow(true);
          onDone(true, "تم استيراد التقدّم ومزامنته! جارٍ التحديث...");
          setTimeout(() => window.location.reload(), 650);
        } else {
          onDone(false, "ملف النسخة الاحتياطية غير صالح.");
        }
      } catch {
        onDone(false, "تعذّر قراءة ملف JSON.");
      }
    };
    reader.readAsText(file, "utf-8");
  }

  // ---------- جلب بيانات لوحة المشرف من Supabase ----------
  async function loadAdminData() {
    if (!sb || !isAdminSession(currentSession)) return;
    const [{ data: profiles, error: pErr }, { data: progs, error: prErr }] = await Promise.all([
      sb.from("profiles").select("id, full_name, phone, email, created_at, last_active_at").order("created_at", { ascending: false }),
      sb.from("user_progress").select("user_id, matn_learned, buhur_learned, completed_chapters, matn_new_today, matn_old_today, buhur_new_today, buhur_old_today, streak, stats_date, updated_at")
    ]);
    if (pErr || prErr) {
      setMsg("err", "تعذّر تحميل بيانات الطلاب: " + translateAuthError(pErr || prErr));
      return;
    }
    const progMap = {};
    (progs || []).forEach(x => { progMap[x.user_id] = x; });
    adminRowsCache = (profiles || []).map(u => Object.assign({}, u, { prog: progMap[u.id] || null }));
  }

  // ---------- تحديث زر الشريط العلوي ----------
  function updateTopbarButton() {
    const btn = document.getElementById("authBtn");
    if (!btn) return;
    const rankLbl = (window.SD_PLANNER && window.SD_PLANNER.getRankBadge) ? window.SD_PLANNER.getRankBadge() : "";
    if (currentSession && currentSession.user) {
      const icon = isAdminSession(currentSession) ? "🛡️" : (syncStatus === "syncing" ? "🔄" : "☁️");
      const name = (currentProfile && currentProfile.full_name) ||
        (currentSession.user.user_metadata && currentSession.user.user_metadata.full_name) ||
        (isAdminSession(currentSession) ? "المشرف" : "حسابي");
      const first = String(name).split(/\s+/)[0];
      btn.textContent = `${icon} ${first}${rankLbl ? ` • ${rankLbl}` : ""}`;
      btn.classList.add("is-signed");
    } else {
      btn.textContent = rankLbl ? `👤 دخول • ${rankLbl}` : "👤 تسجيل / دخول";
      btn.classList.remove("is-signed");
    }
  }

  function closeModal() {
    if (modalEl) {
      modalEl.remove();
      modalEl = null;
    }
    try { localStorage.setItem(FIRST_SEEN_KEY, "1"); } catch {}
  }

  async function openModal(initialTab) {
    if (initialTab) activeTab = initialTab;
    else if (isAdminSession(currentSession)) activeTab = "admin";
    else if (currentSession) activeTab = "account";
    else activeTab = "login";
    flashMsg = { type: "", text: "" };
    if (activeTab === "admin" && isAdminSession(currentSession)) {
      await loadAdminData();
    }
    renderModal();
  }

  function renderMsgHtml() {
    if (!flashMsg.text) return "";
    return `<div class="auth-msg ${flashMsg.type === "ok" ? "is-ok" : "is-err"}">${escapeHtml(flashMsg.text)}</div>`;
  }

  function renderLoginTab() {
    return `
      <form id="authLoginForm" class="auth-form">
        <label class="auth-field">
          <span>البريد الإلكتروني (Email)</span>
          <input type="email" id="authLoginEmail" required placeholder="name@example.com" autocomplete="username">
        </label>
        <label class="auth-field">
          <span>كلمة المرور (Password)</span>
          <input type="password" id="authLoginPass" required placeholder="أدخل كلمة المرور" autocomplete="current-password">
        </label>
        <label class="auth-check">
          <input type="checkbox" id="authLoginRemember" checked>
          <span>تذكّرني واحفظ الدخول للمرة القادمة (Remember me)</span>
        </label>
        <button type="submit" class="btn btn-primary auth-submit" ${sb ? "" : "disabled"}>تسجيل الدخول</button>
        <div style="text-align:center;margin-top:0.2rem">
          <button type="button" class="table-link" id="authForgotLink" style="font-size:0.84rem">نسيت كلمة المرور؟ (Forgot password)</button>
        </div>
      </form>
      <div class="auth-divider">أو</div>
      <div class="auth-offline-row">
        <button type="button" class="btn btn-green" id="authGuestBtn">📴 المتابعة أوفلاين بدون حساب (زائر)</button>
      </div>
      <div class="auth-note">
        ${sb
          ? "<strong>متصل بـ Supabase Cloud:</strong> سجّل دخولك من أي موبايل أو آيباد أو كمبيوتر لتستكمل نفس تقدّمك في المتنين والبحور فورًا! (وتستطيع دائمًا المذاكرة أوفلاين)."
          : "<strong>وضع الأوفلاين:</strong> لا يوجد اتصال بالإنترنت حاليًا — يمكنك المذاكرة أوفلاين وسيتم حفظ تقدّمك محليًّا."}
      </div>
    `;
  }

  function renderRegisterTab() {
    return `
      <form id="authRegForm" class="auth-form">
        <label class="auth-field">
          <span>الاسم (Name)</span>
          <input type="text" id="authRegName" required placeholder="الاسم الكامل">
        </label>
        <label class="auth-field">
          <span>رقم الهاتف (Phone)</span>
          <input type="tel" id="authRegPhone" required placeholder="مثال: 01000000000">
        </label>
        <label class="auth-field">
          <span>البريد الإلكتروني (Email)</span>
          <input type="email" id="authRegEmail" required placeholder="name@example.com">
        </label>
        <label class="auth-field">
          <span>كلمة المرور (Password)</span>
          <input type="password" id="authRegPass" required minlength="6" placeholder="٦ أحرف على الأقل">
        </label>
        <label class="auth-check">
          <input type="checkbox" id="authRegRemember" checked>
          <span>تذكّرني واحفظ الدخول للمرة القادمة (Remember me)</span>
        </label>
        <button type="submit" class="btn btn-primary auth-submit" ${sb ? "" : "disabled"}>إنشاء حساب جديد (Register)</button>
      </form>
      <div class="auth-note">
        البيانات المطلوبة فقط: <strong>الاسم، الهاتف، البريد الإلكتروني، وكلمة المرور</strong>. تُحفظ بأمان داخل Supabase Cloud وتُزامن تقدّمك بين جميع أجهزتك.
      </div>
    `;
  }

  function renderForgotTab() {
    return `
      <form id="authForgotForm" class="auth-form">
        <div class="auth-note" style="margin-top:0">
          اكتب بريدك الإلكتروني وسنرسل لك <strong>رابط إعادة تعيين كلمة المرور</strong>؛ بعد ما تضغط عليه هيفتحلك شاشة كتابة كلمة المرور الجديدة تلقائيًّا!
        </div>
        <label class="auth-field">
          <span>البريد الإلكتروني (Email)</span>
          <input type="email" id="authForgotEmail" required placeholder="name@example.com" autocomplete="email">
        </label>
        <button type="submit" class="btn btn-primary auth-submit" ${sb ? "" : "disabled"}>إرسال رابط إعادة التعيين (Send reset link)</button>
        <button type="button" class="btn btn-outline" id="authBackToLogin">→ العودة لتسجيل الدخول</button>
      </form>
    `;
  }

  function renderResetTab() {
    return `
      <form id="authResetForm" class="auth-form">
        <div class="auth-note" style="margin-top:0">
          <strong>تعيين كلمة مرور جديدة:</strong> اكتب كلمة المرور الجديدة (٦ أحرف على الأقل — وتأكّد إن الكيبورد <code>EN</code>!).
        </div>
        <label class="auth-field">
          <span>كلمة المرور الجديدة (New password)</span>
          <input type="password" id="authNewPass1" required minlength="6" placeholder="٦ أحرف على الأقل" autocomplete="new-password">
        </label>
        <label class="auth-field">
          <span>تأكيد كلمة المرور الجديدة (Confirm password)</span>
          <input type="password" id="authNewPass2" required minlength="6" placeholder="أعد كتابة كلمة المرور الجديدة" autocomplete="new-password">
        </label>
        <button type="submit" class="btn btn-primary auth-submit" ${sb ? "" : "disabled"}>حفظ كلمة المرور الجديدة</button>
      </form>
    `;
  }

  function renderAccountTab() {
    const snap = collectLocalSnapshot();
    const isLogged = Boolean(currentSession && currentSession.user);
    const name = isLogged
      ? ((currentProfile && currentProfile.full_name) || (currentSession.user.user_metadata && currentSession.user.user_metadata.full_name) || currentSession.user.email)
      : "زائر (أوفلاين)";
    const phone = (currentProfile && currentProfile.phone) || (isLogged && currentSession.user.user_metadata && currentSession.user.user_metadata.phone) || "";
    const email = (currentProfile && currentProfile.email) || (isLogged && currentSession.user.email) || "";
    const lastSync = (() => { try { return localStorage.getItem(LAST_SYNC_KEY) || ""; } catch { return ""; } })();
    const statusText = !isLogged
      ? "📴 وضع الزائر (محلي على هذا الجهاز فقط)"
      : (syncStatus === "synced" ? `☁️ متزامن مع السحابة ${lastSync ? `(${lastSync.slice(11, 16)})` : ""}`
        : syncStatus === "syncing" ? "🔄 جارٍ المزامنة..."
        : syncStatus === "error" ? "⚠️ تعذّرت المزامنة مؤقتًا"
        : "📴 أوفلاين (سيُزامَن عند عودة الإنترنت)");

    return `
      <div class="auth-account-card">
        <div class="auth-acc-title">${escapeHtml(name)}${isAdminSession(currentSession) ? " • 🛡️ Admin" : ""}</div>
        ${isLogged ? `<div class="auth-acc-meta">${phone ? `📞 ${escapeHtml(phone)} • ` : ""}✉️ ${escapeHtml(email)}</div>` : ""}
        <div class="auth-acc-meta" style="color:var(--green);font-weight:700;margin-top:0.35rem">${escapeHtml(statusText)}</div>
        <div class="tracker-summary-row" style="margin-top:0.75rem;margin-bottom:0">
          <div class="tracker-kpi"><div class="tracker-kpi-label">المتنين (اليوم / محفوظ)</div><div class="tracker-kpi-val">${toArNum(snap.matn_new_today)}ج + ${toArNum(snap.matn_old_today)}م • (${toArNum(snap.matn_learned)})</div></div>
          <div class="tracker-kpi"><div class="tracker-kpi-label">البحور (اليوم / محفوظ)</div><div class="tracker-kpi-val">${toArNum(snap.buhur_new_today)}ج + ${toArNum(snap.buhur_old_today)}م • (${toArNum(snap.buhur_learned)})</div></div>
          <div class="tracker-kpi"><div class="tracker-kpi-label">الأبواب المكتملة</div><div class="tracker-kpi-val is-done">${toArNum(snap.completed_chapters)}</div></div>
        </div>
      </div>
      <div class="auth-offline-row" style="margin-top:0.85rem">
        ${isLogged ? `<button type="button" class="btn btn-primary" id="authSyncNowBtn">☁️ مزامنة الآن (Sync Now)</button>` : ""}
        ${isLogged ? `<button type="button" class="btn btn-outline" id="authOpenChangePassBtn">🔑 تغيير كلمة المرور</button>` : ""}
        <button type="button" class="btn btn-green" id="authExportMeBtn">⬇️ تصدير احتياطي (JSON)</button>
        <label class="btn btn-outline" style="cursor:pointer">
          ⬆️ استيراد احتياطي (JSON)
          <input type="file" id="authImportMeInput" accept=".json,application/json" hidden>
        </label>
        ${isLogged ? `<button type="button" class="btn btn-outline" id="authLogoutBtn" style="color:var(--copper)">تسجيل الخروج</button>` : ""}
      </div>
    `;
  }

  function renderAdminTab() {
    if (!isAdminSession(currentSession)) {
      return `
        <div class="auth-note" style="margin-top:0">هذه اللوحة متاحة فقط لحساب <strong>المشرف (Admin)</strong> المعتمد من السيرفر.</div>
        <button type="button" class="btn btn-primary" id="authGoLoginBtn">تسجيل الدخول</button>
      `;
    }

    const q = adminSearchTerm.trim().toLowerCase();
    const filtered = adminRowsCache.filter(r => {
      if (!q) return true;
      return String(r.full_name || "").toLowerCase().includes(q)
        || String(r.phone || "").toLowerCase().includes(q)
        || String(r.email || "").toLowerCase().includes(q);
    });
    const t = todayStr();
    const activeToday = adminRowsCache.filter(r => r.prog && r.prog.stats_date === t && ((r.prog.matn_new_today || 0) + (r.prog.matn_old_today || 0) + (r.prog.buhur_new_today || 0) + (r.prog.buhur_old_today || 0)) > 0).length;
    const totalLearned = adminRowsCache.reduce((s, r) => s + ((r.prog && r.prog.matn_learned) || 0) + ((r.prog && r.prog.buhur_learned) || 0), 0);

    return `
      <div class="tracker-summary-row">
        <div class="tracker-kpi"><div class="tracker-kpi-label">إجمالي الطلاب المسجّلين</div><div class="tracker-kpi-val">${toArNum(adminRowsCache.length)}</div></div>
        <div class="tracker-kpi"><div class="tracker-kpi-label">نشطون اليوم</div><div class="tracker-kpi-val is-done">${toArNum(activeToday)}</div></div>
        <div class="tracker-kpi"><div class="tracker-kpi-label">إجمالي البطاقات المحفوظة</div><div class="tracker-kpi-val is-cur">${toArNum(totalLearned)}</div></div>
      </div>

      <div class="auth-offline-row" style="margin-bottom:0.7rem;align-items:center">
        <input type="search" id="authAdminSearch" value="${escapeHtml(adminSearchTerm)}" placeholder="ابحث بالاسم أو الهاتف أو البريد..." style="flex:1;min-width:180px;padding:0.42rem 0.7rem;border:1.5px solid var(--border);border-radius:8px;font-family:var(--font-ui)">
        <button type="button" class="btn btn-primary" id="authAdminRefreshBtn">🔄 تحديث</button>
        <button type="button" class="btn btn-green" id="authAdminCsvBtn">📊 تصدير Excel (CSV)</button>
      </div>

      ${filtered.length ? `
        <div class="table-wrap" style="max-height:310px;overflow:auto">
          <table class="auth-admin-table">
            <thead>
              <tr>
                <th>الاسم</th>
                <th>الهاتف / البريد</th>
                <th>المتنين</th>
                <th>البحور</th>
                <th>الأبواب</th>
                <th>آخر نشاط</th>
                <th>إعادة تعيين</th>
              </tr>
            </thead>
            <tbody>
              ${filtered.map(u => {
                const p = u.prog || {};
                const same = p.stats_date === t;
                return `
                  <tr>
                    <td><strong>${escapeHtml(u.full_name || "بدون اسم")}</strong><br><small style="color:var(--muted)">${escapeHtml((u.created_at || "").slice(0, 10))}</small></td>
                    <td>${escapeHtml(u.phone || "—")}<br><small>${escapeHtml(u.email || "")}</small></td>
                    <td>${toArNum(p.matn_learned || 0)}<br><small>اليوم: ${toArNum(same ? (p.matn_new_today || 0) : 0)}ج + ${toArNum(same ? (p.matn_old_today || 0) : 0)}م</small></td>
                    <td>${toArNum(p.buhur_learned || 0)}<br><small>اليوم: ${toArNum(same ? (p.buhur_new_today || 0) : 0)}ج + ${toArNum(same ? (p.buhur_old_today || 0) : 0)}م</small></td>
                    <td>${toArNum(p.completed_chapters || 0)}</td>
                    <td><small>${escapeHtml((u.last_active_at || "").slice(0, 16).replace("T", " "))}</small></td>
                    <td><button type="button" class="table-link" data-reset-email="${escapeHtml(u.email || "")}" style="font-size:0.78rem;white-space:nowrap">🔑 إرسال رابط</button></td>
                  </tr>
                `;
              }).join("")}
            </tbody>
          </table>
        </div>
        <div class="auth-note">
          <strong>كيف يعمل «🔑 إرسال رابط»؟</strong> يُرسل رابط إعادة تعيين آمن إلى إيميل الطالب مباشرةً؛ يضغط عليه فتفتح له شاشة كتابة كلمة مرور جديدة فورًا (حمايةً لخصوصية الطالب وعدم كشف كلمات المرور).
        </div>
      ` : `<div class="auth-note">لا توجد نتائج مطابقة بعد. بمجرد تسجيل أي طالب من موبايله سيظهر هنا تلقائيًّا!</div>`}
    `;
  }

  function renderModal() {
    if (modalEl) modalEl.remove();
    const isAdmin = isAdminSession(currentSession);
    modalEl = document.createElement("div");
    modalEl.className = "auth-backdrop no-print";
    modalEl.innerHTML = `
      <div class="auth-modal" role="dialog" aria-modal="true" aria-label="الحساب وتسجيل الدخول">
        <div class="auth-modal-head">
          <h2>🔐 الحساب والمتابعة السحابية — الشاطبية والدرة</h2>
          <button type="button" class="icon-btn" id="authCloseBtn" aria-label="إغلاق">✕</button>
        </div>
        <div class="auth-tabs">
          <button type="button" class="auth-tab ${activeTab === "login" ? "active" : ""}" data-auth-tab="login">دخول</button>
          <button type="button" class="auth-tab ${activeTab === "register" ? "active" : ""}" data-auth-tab="register">تسجيل جديد</button>
          <button type="button" class="auth-tab ${activeTab === "account" ? "active" : ""}" data-auth-tab="account">حسابي / أوفلاين</button>
          ${isAdmin ? `<button type="button" class="auth-tab ${activeTab === "admin" ? "active" : ""}" data-auth-tab="admin">🛡️ المشرف (Admin)</button>` : ""}
        </div>
        ${renderMsgHtml()}
        <div class="auth-body">
          ${activeTab === "login" ? renderLoginTab()
            : activeTab === "register" ? renderRegisterTab()
            : activeTab === "forgot" ? renderForgotTab()
            : activeTab === "reset" ? renderResetTab()
            : activeTab === "account" ? renderAccountTab()
            : renderAdminTab()}
        </div>
      </div>
    `;
    document.body.appendChild(modalEl);

    modalEl.addEventListener("click", e => { if (e.target === modalEl) closeModal(); });
    modalEl.querySelector("#authCloseBtn").addEventListener("click", closeModal);
    modalEl.querySelectorAll("[data-auth-tab]").forEach(btn => {
      btn.addEventListener("click", async () => {
        activeTab = btn.dataset.authTab;
        flashMsg = { type: "", text: "" };
        if (activeTab === "admin" && isAdminSession(currentSession)) await loadAdminData();
        renderModal();
      });
    });

    // دخول
    const lf = modalEl.querySelector("#authLoginForm");
    if (lf) lf.addEventListener("submit", async e => {
      e.preventDefault();
      if (!sb) return;
      const submitBtn = lf.querySelector(".auth-submit");
      if (submitBtn) { submitBtn.disabled = true; submitBtn.textContent = "جارٍ الدخول..."; }
      const email = modalEl.querySelector("#authLoginEmail").value.trim().toLowerCase();
      const password = modalEl.querySelector("#authLoginPass").value;
      const remember = modalEl.querySelector("#authLoginRemember").checked;
      const { data, error } = await sb.auth.signInWithPassword({ email, password });
      if (error) {
        setMsg("err", translateAuthError(error));
        renderModal();
        return;
      }
      currentSession = data.session;
      try {
        localStorage.setItem(FIRST_SEEN_KEY, "1");
        if (remember) {
          localStorage.removeItem(EPHEMERAL_KEY);
          sessionStorage.removeItem(EPHEMERAL_KEY);
        } else {
          localStorage.setItem(EPHEMERAL_KEY, "1");
          sessionStorage.setItem(EPHEMERAL_KEY, "1");
        }
      } catch {}
      const pulled = await pullProgressOnLogin(data.user.id);
      updateTopbarButton();
      if (pulled) {
        window.location.reload();
      } else {
        activeTab = isAdminSession(currentSession) ? "admin" : "account";
        if (activeTab === "admin") await loadAdminData();
        setMsg("ok", "تم تسجيل الدخول ومزامنة تقدّمك بنجاح!");
        renderModal();
      }
    });

    // تسجيل جديد
    const rf = modalEl.querySelector("#authRegForm");
    if (rf) rf.addEventListener("submit", async e => {
      e.preventDefault();
      if (!sb) return;
      const submitBtn = rf.querySelector(".auth-submit");
      if (submitBtn) { submitBtn.disabled = true; submitBtn.textContent = "جارٍ إنشاء الحساب..."; }
      const name = modalEl.querySelector("#authRegName").value.trim();
      const phone = modalEl.querySelector("#authRegPhone").value.trim();
      const email = modalEl.querySelector("#authRegEmail").value.trim().toLowerCase();
      const password = modalEl.querySelector("#authRegPass").value;
      const remember = modalEl.querySelector("#authRegRemember").checked;
      const { data, error } = await sb.auth.signUp({
        email,
        password,
        options: { data: { full_name: name, phone } }
      });
      if (error) {
        setMsg("err", translateAuthError(error));
        renderModal();
        return;
      }
      try {
        localStorage.setItem(FIRST_SEEN_KEY, "1");
        if (!remember) {
          localStorage.setItem(EPHEMERAL_KEY, "1");
          sessionStorage.setItem(EPHEMERAL_KEY, "1");
        }
      } catch {}
      if (data.session) {
        currentSession = data.session;
        currentProfile = { id: data.user.id, full_name: name, phone, email };
        await pushProgressNow(true);
        updateTopbarButton();
        activeTab = "account";
        setMsg("ok", "تم إنشاء حسابك وحفظ تقدّمك في السحابة بنجاح!");
        renderModal();
      } else {
        activeTab = "login";
        setMsg("ok", "تم إنشاء الحساب بنجاح! افحص بريدك الإلكتروني لتأكيد الحساب ثم سجّل الدخول.");
        renderModal();
      }
    });

    // أوفلاين كزائر
    const gb = modalEl.querySelector("#authGuestBtn");
    if (gb) gb.addEventListener("click", () => {
      try { localStorage.setItem(FIRST_SEEN_KEY, "1"); } catch {}
      closeModal();
    });

    // نسيت كلمة المرور؟
    const fl = modalEl.querySelector("#authForgotLink");
    if (fl) fl.addEventListener("click", () => { activeTab = "forgot"; flashMsg = { type: "", text: "" }; renderModal(); });
    const btl = modalEl.querySelector("#authBackToLogin");
    if (btl) btl.addEventListener("click", () => { activeTab = "login"; flashMsg = { type: "", text: "" }; renderModal(); });
    const ocp = modalEl.querySelector("#authOpenChangePassBtn");
    if (ocp) ocp.addEventListener("click", () => { activeTab = "reset"; flashMsg = { type: "", text: "" }; renderModal(); });

    const ff = modalEl.querySelector("#authForgotForm");
    if (ff) ff.addEventListener("submit", async e => {
      e.preventDefault();
      if (!sb) return;
      const btn = ff.querySelector(".auth-submit");
      if (btn) { btn.disabled = true; btn.textContent = "جارٍ الإرسال..."; }
      const email = modalEl.querySelector("#authForgotEmail").value.trim().toLowerCase();
      const redirectTo = window.location.origin + window.location.pathname;
      const { error } = await sb.auth.resetPasswordForEmail(email, { redirectTo });
      if (error) {
        setMsg("err", translateAuthError(error));
      } else {
        setMsg("ok", "تم إرسال رابط إعادة التعيين! افتح بريدك (أو Spam) واضغط الرابط لتكتب كلمة المرور الجديدة.");
      }
      renderModal();
    });

    const rsf = modalEl.querySelector("#authResetForm");
    if (rsf) rsf.addEventListener("submit", async e => {
      e.preventDefault();
      if (!sb) return;
      const p1 = modalEl.querySelector("#authNewPass1").value;
      const p2 = modalEl.querySelector("#authNewPass2").value;
      if (p1.length < 6) {
        setMsg("err", "كلمة المرور يجب أن تكون ٦ أحرف على الأقل.");
        renderModal();
        return;
      }
      if (p1 !== p2) {
        setMsg("err", "كلمتا المرور غير متطابقتين.");
        renderModal();
        return;
      }
      const btn = rsf.querySelector(".auth-submit");
      if (btn) { btn.disabled = true; btn.textContent = "جارٍ الحفظ..."; }
      const { error } = await sb.auth.updateUser({ password: p1 });
      if (error) {
        setMsg("err", translateAuthError(error));
        renderModal();
        return;
      }
      recoveryMode = false;
      try {
        if (window.location.hash && window.location.hash.includes("type=recovery")) {
          history.replaceState(null, "", window.location.pathname + window.location.search);
        }
      } catch {}
      activeTab = isAdminSession(currentSession) ? "admin" : "account";
      if (activeTab === "admin") await loadAdminData();
      setMsg("ok", "تم حفظ كلمة المرور الجديدة بنجاح! يمكنك استخدامها الآن في تسجيل الدخول.");
      renderModal();
    });

    // مزامنة يدوية
    const sn = modalEl.querySelector("#authSyncNowBtn");
    if (sn) sn.addEventListener("click", async () => {
      const ok = await pushProgressNow(false);
      if (ok) setMsg("ok", "تمت المزامنة مع السحابة بنجاح!");
      renderModal();
    });

    // تصدير واستيراد احتياطي
    const exMe = modalEl.querySelector("#authExportMeBtn");
    if (exMe) exMe.addEventListener("click", exportCurrentUser);
    const imMe = modalEl.querySelector("#authImportMeInput");
    if (imMe) imMe.addEventListener("change", () => {
      importProgressFile(imMe.files[0], (ok, msg) => {
        setMsg(ok ? "ok" : "err", msg);
        renderModal();
      });
    });

    // تسجيل خروج
    const lo = modalEl.querySelector("#authLogoutBtn");
    if (lo) lo.addEventListener("click", async () => {
      if (sb) {
        await pushProgressNow(true);
        await sb.auth.signOut();
      }
      currentSession = null;
      currentProfile = null;
      adminRowsCache = [];
      try {
        localStorage.removeItem(SESSION_CACHE_KEY);
        localStorage.removeItem(EPHEMERAL_KEY);
        sessionStorage.removeItem(EPHEMERAL_KEY);
      } catch {}
      updateTopbarButton();
      activeTab = "login";
      setMsg("ok", "تم تسجيل الخروج بنجاح.");
      renderModal();
    });

    // لوحة المشرف
    const goLog = modalEl.querySelector("#authGoLoginBtn");
    if (goLog) goLog.addEventListener("click", () => { activeTab = "login"; renderModal(); });
    const admSrch = modalEl.querySelector("#authAdminSearch");
    if (admSrch) admSrch.addEventListener("input", e => {
      adminSearchTerm = e.target.value;
      renderModal();
      const nf = modalEl.querySelector("#authAdminSearch");
      if (nf) { nf.focus(); nf.setSelectionRange(nf.value.length, nf.value.length); }
    });
    const admRef = modalEl.querySelector("#authAdminRefreshBtn");
    if (admRef) admRef.addEventListener("click", async () => {
      await loadAdminData();
      setMsg("ok", "تم تحديث قائمة الطلاب.");
      renderModal();
    });
    const admCsv = modalEl.querySelector("#authAdminCsvBtn");
    if (admCsv) admCsv.addEventListener("click", exportAdminCSV);
    modalEl.querySelectorAll("[data-reset-email]").forEach(btn => {
      btn.addEventListener("click", async () => {
        const email = btn.dataset.resetEmail;
        if (!sb || !email) return;
        if (!confirm(`إرسال رابط إعادة تعيين كلمة المرور إلى ${email}؟`)) return;
        btn.disabled = true;
        btn.textContent = "جارٍ الإرسال...";
        const redirectTo = window.location.origin + window.location.pathname;
        const { error } = await sb.auth.resetPasswordForEmail(email, { redirectTo });
        if (error) {
          setMsg("err", "تعذّر الإرسال: " + translateAuthError(error));
        } else {
          setMsg("ok", `تم إرسال رابط إعادة تعيين كلمة المرور إلى ${email} بنجاح!`);
        }
        renderModal();
      });
    });
  }

  async function init() {
    updateTopbarButton();
    const btn = document.getElementById("authBtn");
    if (btn) btn.addEventListener("click", () => openModal());

    if (sb) {
      // التقاط رابط إعادة تعيين كلمة المرور قبل أي تحويل
      const hashIsRecovery = (window.location.hash || "").includes("type=recovery") || (window.location.search || "").includes("type=recovery");
      if (hashIsRecovery) recoveryMode = true;

      sb.auth.onAuthStateChange((event, sess) => {
        currentSession = sess || null;
        updateTopbarButton();
        if (event === "PASSWORD_RECOVERY") {
          recoveryMode = true;
          activeTab = "reset";
          setMsg("ok", "تم فتح رابط الاستعادة! اكتب كلمة المرور الجديدة الآن.");
          renderModal();
        }
      });

      // لو لم يختَر المستخدم «تذكّرني» سابقًا وأغلق المتصفح، نسجّل الخروج تلقائيًا
      try {
        if (!recoveryMode && localStorage.getItem(EPHEMERAL_KEY) === "1" && sessionStorage.getItem(EPHEMERAL_KEY) !== "1") {
          await sb.auth.signOut();
          localStorage.removeItem(EPHEMERAL_KEY);
        }
      } catch {}

      try {
        const { data } = await sb.auth.getSession();
        currentSession = data.session || null;
        if (currentSession && currentSession.user && !recoveryMode) {
          await pullProgressOnLogin(currentSession.user.id);
        }
      } catch {
        syncStatus = "offline";
      }
    }

    updateTopbarButton();

    if (recoveryMode && currentSession) {
      setTimeout(() => {
        activeTab = "reset";
        setMsg("ok", "تم فتح رابط الاستعادة! اكتب كلمة المرور الجديدة الآن.");
        renderModal();
      }, 220);
      return;
    }

    let seen = false;
    try { seen = localStorage.getItem(FIRST_SEEN_KEY) === "1"; } catch {}
    if (!seen && !currentSession) {
      setTimeout(() => openModal("login"), 200);
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }

  window.SD_AUTH = {
    openModal,
    refreshTopbar: updateTopbarButton,
    getCurrentUser: () => currentSession ? { mode: isAdminSession(currentSession) ? "admin" : "user", user: currentSession.user, profile: currentProfile } : { mode: "guest" },
    syncNow: () => pushProgressNow(false),
    exportCurrentUser
  };
})();
