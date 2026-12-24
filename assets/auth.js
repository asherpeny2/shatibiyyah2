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
    "sd_planner_v1",
    "sd_exam_history_v1",
    "sd_card_notes_v1",
    "sd_faraid_mem_v1",
    "sd_tahrirat_mem_v1",
    "sd_reader_usul_v1",
    "sd_prefs_v1"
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
  let adminSubView = "students"; // students | heatmap
  let adminHeatmapCache = [];
  let syncStatus = sb ? "idle" : "offline"; // idle | syncing | synced | error | offline
  let syncTimer = null;
  let suppressSync = false;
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
    suppressSync = true;
    try {
      PROFILE_KEYS.forEach(k => {
        if (Object.prototype.hasOwnProperty.call(progressJson, k)) {
          try { localStorage.setItem(k, String(progressJson[k])); } catch {}
        }
      });
    } finally {
      suppressSync = false;
    }
    return true;
  }

  // ---------- دمج ذكي للتقدّم بين الأجهزة (Smart Per-Entity Merge — يمنع ضياع أي تقدّم!) ----------
  function safeParse(str, fb) {
    try { return str ? JSON.parse(str) : fb; } catch { return fb; }
  }
  function mergeSRSMap(locObj, cldObj) {
    const out = Object.assign({}, cldObj || {});
    Object.keys(locObj || {}).forEach(k => {
      const a = locObj[k];
      const b = out[k];
      if (!b) { out[k] = a; return; }
      const ta = (a && a.updatedAt) || 0;
      const tb = (b && b.updatedAt) || 0;
      if (ta && tb) { out[k] = ta >= tb ? a : b; return; }
      if (ta && !tb) { out[k] = a; return; }
      if (!ta && tb) { out[k] = b; return; }
      const ra = (a && a.reps) || 0;
      const rb = (b && b.reps) || 0;
      if (ra !== rb) out[k] = ra > rb ? a : b;
      else out[k] = String((a && a.due) || "") >= String((b && b.due) || "") ? a : b;
    });
    return out;
  }
  function mergeStatsObj(locSt, cldSt) {
    const a = locSt || {};
    const b = cldSt || {};
    const streak = Math.max(a.streak || 0, b.streak || 0);
    const lastDate = String(a.lastDate || "") >= String(b.lastDate || "") ? (a.lastDate || "") : (b.lastDate || "");
    const da = a.todayDate || "";
    const db = b.todayDate || "";
    if (da && db && da === db) {
      return {
        todayDate: da,
        streak,
        lastDate,
        reviewedToday: Math.max(a.reviewedToday || 0, b.reviewedToday || 0),
        newToday: Math.max(a.newToday || 0, b.newToday || 0),
        oldToday: Math.max(a.oldToday || 0, b.oldToday || 0),
        bonusNew: Math.max(a.bonusNew || 0, b.bonusNew || 0)
      };
    }
    const newer = da >= db ? a : b;
    return Object.assign({}, newer, { streak, lastDate });
  }
  function mergeMemState(locMem, cldMem) {
    const a = locMem || {};
    const b = cldMem || {};
    const reached = {
      shat: Math.max((a.reached && a.reached.shat) || 0, (b.reached && b.reached.shat) || 0),
      durrah: Math.max((a.reached && a.reached.durrah) || 0, (b.reached && b.reached.durrah) || 0)
    };
    const status = Object.assign({}, b.status || {});
    Object.keys(a.status || {}).forEach(k => {
      const sa = a.status[k];
      const sb = status[k];
      if (!sb) { status[k] = sa; return; }
      const scoreA = ((sa.reps || 0) + (sa.reviews || 0));
      const scoreB = ((sb.reps || 0) + (sb.reviews || 0));
      if (String(sa.lastDate || "") > String(sb.lastDate || "")) status[k] = sa;
      else if (String(sb.lastDate || "") > String(sa.lastDate || "")) status[k] = sb;
      else status[k] = scoreA >= scoreB ? sa : sb;
    });
    const sa = a.stats || {};
    const sb = b.stats || {};
    const sameDay = sa.todayDate && sa.todayDate === sb.todayDate;
    const stats = Object.assign({}, String(sa.todayDate || "") >= String(sb.todayDate || "") ? sa : sb, {
      streak: Math.max(sa.streak || 0, sb.streak || 0),
      sessions: Math.max(sa.sessions || 0, sb.sessions || 0),
      lastDate: String(sa.lastDate || "") >= String(sb.lastDate || "") ? (sa.lastDate || "") : (sb.lastDate || ""),
      repsToday: sameDay ? Math.max(sa.repsToday || 0, sb.repsToday || 0) : ((String(sa.todayDate || "") >= String(sb.todayDate || "") ? sa.repsToday : sb.repsToday) || 0),
      reviewsToday: sameDay ? Math.max(sa.reviewsToday || 0, sb.reviewsToday || 0) : ((String(sa.todayDate || "") >= String(sb.todayDate || "") ? sa.reviewsToday : sb.reviewsToday) || 0)
    });
    return {
      reached,
      status,
      prefs: Object.keys(a.prefs || {}).length ? a.prefs : (b.prefs || {}),
      stats
    };
  }
  function mergePlannerObj(locP, cldP) {
    const a = locP || {};
    const b = cldP || {};
    const byIdMerge = (arrA, arrB, fn) => {
      const map = new Map();
      (arrB || []).forEach(it => { if (it && it.id) map.set(it.id, it); });
      (arrA || []).forEach(it => {
        if (!it || !it.id) return;
        map.set(it.id, map.has(it.id) ? fn(it, map.get(it.id)) : it);
      });
      return Array.from(map.values());
    };
    const habits = byIdMerge(a.habits, b.habits, (ha, hb) => {
      const hist = Array.from(new Set([...(ha.history || []), ...(hb.history || [])])).sort();
      const doneDate = String(ha.doneDate || "") >= String(hb.doneDate || "") ? (ha.doneDate || "") : (hb.doneDate || "");
      return Object.assign({}, hb, ha, { history: hist, doneDate });
    });
    const tasks = byIdMerge(a.tasks, b.tasks, (ta, tb) => {
      const doneDate = String(ta.doneDate || "") >= String(tb.doneDate || "") ? (ta.doneDate || "") : (tb.doneDate || "");
      return Object.assign({}, tb, ta, { done: !!(ta.done || tb.done), doneDate });
    });
    const goals = byIdMerge(a.goals, b.goals, (ga, gb) => Object.assign({}, gb, ga, { done: !!(ga.done || gb.done) }));
    const pa = a.pomodoro || {};
    const pb = b.pomodoro || {};
    const samePomDay = pa.date && pa.date === pb.date;
    const pomodoro = Object.assign({}, String(pa.date || "") >= String(pb.date || "") ? pa : pb, {
      totalSessions: Math.max(pa.totalSessions || 0, pb.totalSessions || 0),
      sessionsToday: samePomDay ? Math.max(pa.sessionsToday || 0, pb.sessionsToday || 0) : ((String(pa.date || "") >= String(pb.date || "") ? pa.sessionsToday : pb.sessionsToday) || 0),
      minutesToday: samePomDay ? Math.max(pa.minutesToday || 0, pb.minutesToday || 0) : ((String(pa.date || "") >= String(pb.date || "") ? pa.minutesToday : pb.minutesToday) || 0)
    });
    return {
      date: String(a.date || "") >= String(b.date || "") ? (a.date || todayStr()) : (b.date || todayStr()),
      statsFrom: a.statsFrom || b.statsFrom || "",
      statsTo: a.statsTo || b.statsTo || "",
      habits,
      tasks,
      goals,
      pomodoro
    };
  }
  function mergeProgressRaw(localRaw, cloudRaw) {
    const out = {};
    PROFILE_KEYS.forEach(k => {
      const lv = localRaw[k];
      const cv = cloudRaw[k];
      if (lv === undefined && cv === undefined) return;
      if (lv !== undefined && cv === undefined) { out[k] = String(lv); return; }
      if (lv === undefined && cv !== undefined) { out[k] = String(cv); return; }
      if (k === "sd_completed") {
        const merged = Array.from(new Set([...safeParse(lv, []), ...safeParse(cv, [])]));
        out[k] = JSON.stringify(merged);
      } else if (k === "sd_srs_v1" || k === "sd_bh_srs_v1") {
        out[k] = JSON.stringify(mergeSRSMap(safeParse(lv, {}), safeParse(cv, {})));
      } else if (k === "sd_srs_stats_v1" || k === "sd_bh_stats_v1") {
        out[k] = JSON.stringify(mergeStatsObj(safeParse(lv, {}), safeParse(cv, {})));
      } else if (k === "sd_mem_state_v1") {
        out[k] = JSON.stringify(mergeMemState(safeParse(lv, {}), safeParse(cv, {})));
      } else if (k === "sd_mem_custom_v1") {
        const map = new Map();
        safeParse(cv, []).forEach(v => { if (v) map.set(`${v.matn}:${v.num}`, v); });
        safeParse(lv, []).forEach(v => { if (v) map.set(`${v.matn}:${v.num}`, v); });
        out[k] = JSON.stringify(Array.from(map.values()));
      } else if (k === "sd_planner_v1") {
        out[k] = JSON.stringify(mergePlannerObj(safeParse(lv, {}), safeParse(cv, {})));
      } else if (k === "sd_exam_history_v1") {
        const map = new Map();
        safeParse(cv, []).forEach(e => { if (e && e.id) map.set(e.id, e); });
        safeParse(lv, []).forEach(e => { if (e && e.id) map.set(e.id, e); });
        const sorted = Array.from(map.values()).sort((a, b) => String(b.id).localeCompare(String(a.id))).slice(0, 50);
        out[k] = JSON.stringify(sorted);
      } else if (k === "sd_card_notes_v1") {
        const a = safeParse(lv, {});
        const b = safeParse(cv, {});
        const merged = Object.assign({}, b);
        Object.keys(a || {}).forEach(nk => {
          const va = a[nk];
          const vb = merged[nk];
          if (!vb) { merged[nk] = va; return; }
          const ta = (va && typeof va === "object" && va.updatedAt) || 0;
          const tb = (vb && typeof vb === "object" && vb.updatedAt) || 0;
          merged[nk] = ta >= tb ? va : vb;
        });
        out[k] = JSON.stringify(merged);
      } else if (k === "sd_faraid_mem_v1") {
        const a = safeParse(lv, {});
        const b = safeParse(cv, {});
        const base = (a.updatedAt || 0) >= (b.updatedAt || 0) ? a : b;
        const other = base === a ? b : a;
        const status = Object.assign({}, other.status || {}, base.status || {});
        const customTexts = Object.assign({}, other.customTexts || {}, base.customTexts || {});
        out[k] = JSON.stringify(Object.assign({}, other, base, {
          reached: Math.max(a.reached || 0, b.reached || 0),
          status,
          customTexts,
          updatedAt: Math.max(a.updatedAt || 0, b.updatedAt || 0)
        }));
      } else if (k === "sd_tahrirat_mem_v1") {
        const a = safeParse(lv, {});
        const b = safeParse(cv, {});
        const base = (a.updatedAt || 0) >= (b.updatedAt || 0) ? a : b;
        const other = base === a ? b : a;
        const status = Object.assign({}, other.status || {}, base.status || {});
        const customTexts = Object.assign({}, other.customTexts || {}, base.customTexts || {});
        out[k] = JSON.stringify(Object.assign({}, other, base, {
          reached: Math.max(a.reached || 0, b.reached || 0),
          status,
          customTexts,
          updatedAt: Math.max(a.updatedAt || 0, b.updatedAt || 0)
        }));
      } else if (k === "sd_prefs_v1") {
        const a = safeParse(lv, {});
        const b = safeParse(cv, {});
        out[k] = JSON.stringify((a.updatedAt || 0) >= (b.updatedAt || 0) ? a : b);
      } else if (k === "sd_reader_usul_v1") {
        const a = safeParse(lv, {});
        const b = safeParse(cv, {});
        const merged = Object.assign({}, b);
        Object.keys(a || {}).forEach(rk => {
          if (a[rk] === "ok" || !merged[rk]) merged[rk] = a[rk];
        });
        out[k] = JSON.stringify(merged);
      } else {
        out[k] = String(lv);
      }
    });
    return out;
  }

  // ---------- المزامنة السحابية مع Supabase ----------
  async function pushProgressNow(silent) {
    if (!sb || !currentSession || !currentSession.user) return false;
    syncStatus = "syncing";
    try {
      const uid = currentSession.user.id;
      const localRaw = collectLocalSnapshot().progress_json;
      // اجلب أحدث نسخة سحابية وادمجها ذكيًّا مع المحلي لمنع ضياع أي مراجعة من جهاز آخر!
      const { data: existing } = await sb
        .from("user_progress")
        .select("progress_json")
        .eq("user_id", uid)
        .maybeSingle();
      const cloudRaw = (existing && existing.progress_json && typeof existing.progress_json === "object")
        ? existing.progress_json
        : {};
      const mergedRaw = mergeProgressRaw(localRaw, cloudRaw);
      applySnapshotToLocal(mergedRaw);
      const snap = collectLocalSnapshot();
      snap.progress_json = mergedRaw;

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

      const cloudRaw = (prog && prog.progress_json && typeof prog.progress_json === "object")
        ? prog.progress_json
        : {};
      const cloudKeys = Object.keys(cloudRaw).filter(k => PROFILE_KEYS.includes(k));
      const localRaw = collectLocalSnapshot().progress_json;
      const localHasData = Object.keys(localRaw).length > 0;

      if (cloudKeys.length > 0 || localHasData) {
        const merged = mergeProgressRaw(localRaw, cloudRaw);
        applySnapshotToLocal(merged);
        const changedCloud = JSON.stringify(merged) !== JSON.stringify(cloudRaw);
        if (changedCloud) {
          const snap = collectLocalSnapshot();
          snap.progress_json = merged;
          await sb.from("user_progress").upsert(Object.assign({ user_id: userId }, snap), { onConflict: "user_id" });
        }
        syncStatus = "synced";
        try { localStorage.setItem(LAST_SYNC_KEY, (prog && prog.updated_at) || new Date().toISOString()); } catch {}
        return cloudKeys.length > 0;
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
    if (!suppressSync && this === window.localStorage && PROFILE_KEYS.includes(key)) {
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

  // ---------- حساب أكثر ٢٠ كلمة/بيت نسيانًا عبر كل الطلاب (Admin Heatmap) ----------
  function stripHtmlShort(s) {
    return String(s || "").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
  }
  function computeTopForgotten(rows) {
    const matnTitleMap = {};
    if (window.SD_FLASH && window.SD_FLASH.getAllCards) {
      window.SD_FLASH.getAllCards("all", "all").forEach(c => {
        matnTitleMap[c.id] = `${c.chTitle}: ${stripHtmlShort(c.front).slice(0, 64)}`;
      });
    }
    const bhTitleMap = {};
    if (window.SD_BUHUR_FLASH && window.SD_BUHUR_FLASH.getAllCards) {
      window.SD_BUHUR_FLASH.getAllCards("all", "all").forEach(c => {
        bhTitleMap[c.id] = `${c.ayah} — ${stripHtmlShort(c.word)}`;
      });
    }

    const agg = new Map();
    const addHit = (key, kindLabel, title, weight, userId) => {
      if (!agg.has(key)) agg.set(key, { key, kindLabel, title, score: 0, students: new Set() });
      const rec = agg.get(key);
      rec.score += weight;
      rec.students.add(userId);
    };

    (rows || []).forEach(r => {
      const pj = (r.prog && r.prog.progress_json && typeof r.prog.progress_json === "object") ? r.prog.progress_json : {};
      const srs = safeParse(pj.sd_srs_v1, {});
      Object.keys(srs || {}).forEach(cid => {
        const l = (srs[cid] && srs[cid].lapses) || 0;
        if (l > 0) addHit(`m:${cid}`, "فلاش المتنين", matnTitleMap[cid] || cid, l, r.id);
      });
      const bh = safeParse(pj.sd_bh_srs_v1, {});
      Object.keys(bh || {}).forEach(cid => {
        const l = (bh[cid] && bh[cid].lapses) || 0;
        if (l > 0) addHit(`b:${cid}`, "البحور الزاخرة", bhTitleMap[cid] || cid, l, r.id);
      });
      const mem = safeParse(pj.sd_mem_state_v1, {});
      Object.keys((mem && mem.status) || {}).forEach(vk => {
        if (mem.status[vk] && mem.status[vk].state === "weak") {
          const [m, num] = vk.split(":");
          const label = m === "durrah" ? `الدرة — بيت ${num}` : `الشاطبية — بيت ${num}`;
          addHit(`v:${vk}`, "أبيات ضعيفة", label, 2, r.id);
        }
      });
    });

    return Array.from(agg.values())
      .map(x => ({ kindLabel: x.kindLabel, title: x.title, score: x.score, studentsCount: x.students.size }))
      .sort((a, b) => (b.studentsCount - a.studentsCount) || (b.score - a.score))
      .slice(0, 20);
  }

  function exportHeatmapCSV() {
    const esc = v => `"${String(v ?? "").replace(/"/g, '""')}"`;
    const lines = [["Rank", "Type", "Item", "Affected Students", "Total Lapses/Score"].join(",")];
    adminHeatmapCache.forEach((it, i) => {
      lines.push([i + 1, it.kindLabel, it.title, it.studentsCount, it.score].map(esc).join(","));
    });
    downloadFile(`shatibiyyah-top20-forgotten-${todayStr()}.csv`, "\uFEFF" + lines.join("\n"), "text/csv;charset=utf-8");
  }

  // ---------- جلب بيانات لوحة المشرف من Supabase ----------
  async function loadAdminData() {
    if (!sb || !isAdminSession(currentSession)) return;
    const [{ data: profiles, error: pErr }, { data: progs, error: prErr }] = await Promise.all([
      sb.from("profiles").select("id, full_name, phone, email, created_at, last_active_at").order("created_at", { ascending: false }),
      sb.from("user_progress").select("user_id, matn_learned, buhur_learned, completed_chapters, matn_new_today, matn_old_today, buhur_new_today, buhur_old_today, streak, stats_date, updated_at, progress_json")
    ]);
    if (pErr || prErr) {
      setMsg("err", "تعذّر تحميل بيانات الطلاب: " + translateAuthError(pErr || prErr));
      return;
    }
    const progMap = {};
    (progs || []).forEach(x => { progMap[x.user_id] = x; });
    adminRowsCache = (profiles || []).map(u => Object.assign({}, u, { prog: progMap[u.id] || null }));
    adminHeatmapCache = computeTopForgotten(adminRowsCache);
  }

  // ---------- تحديث زر الشريط العلوي ----------
  function updateTopbarButton() {
    const btn = document.getElementById("authBtn");
    if (!btn) return;
    const rankLbl = (window.SD_PLANNER && window.SD_PLANNER.getRankBadge) ? window.SD_PLANNER.getRankBadge() : "";
    if (currentSession && currentSession.user) {
      const icon = isAdminSession(currentSession) ? "🛡️" : "☁️";
      const name = (currentProfile && currentProfile.full_name) ||
        (currentSession.user.user_metadata && currentSession.user.user_metadata.full_name) ||
        (isAdminSession(currentSession) ? "المشرف" : "حسابي");
      const first = String(name).split(/\s+/)[0];
      const dotCls = syncStatus === "synced" ? "is-ok" : (syncStatus === "syncing" ? "is-busy" : (syncStatus === "error" || syncStatus === "offline" ? "is-err" : ""));
      const dotTitle = syncStatus === "synced" ? "متزامن" : (syncStatus === "syncing" ? "جارٍ المزامنة" : "غير متصل / خطأ مزامنة");
      btn.innerHTML = `<span class="sync-dot ${dotCls}" title="${dotTitle}" aria-hidden="true"></span>${icon} ${escapeHtml(first)}${rankLbl ? ` • ${escapeHtml(rankLbl)}` : ""}`;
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

  document.addEventListener("keydown", e => {
    if (!modalEl) return;
    if (e.key === "Escape") { closeModal(); return; }
    // Focus-trap داخل نافذة الحساب/المشرف لإمكانية الوصول
    if (e.key === "Tab") {
      const focusables = modalEl.querySelectorAll('button:not([disabled]), input:not([disabled]), select:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])');
      if (!focusables.length) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });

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

    const lsKB = (() => {
      try {
        let chars = 0;
        for (let i = 0; i < localStorage.length; i++) {
          const k = localStorage.key(i) || "";
          chars += k.length + (localStorage.getItem(k) || "").length;
        }
        return Math.round((chars * 2) / 1024);
      } catch { return 0; }
    })();
    const lsPct = Math.min(100, Math.round((lsKB / 5120) * 100));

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

      <div class="offline-pack-box">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:0.5rem;flex-wrap:wrap;font-size:0.82rem">
          <strong>💾 مساحة الحفظ المحلية:</strong>
          <span>${toArNum(lsKB)} KB / ٥١٢٠ KB (${toArNum(lsPct)}%)</span>
        </div>
        <div class="tracker-bar" style="margin:0.4rem 0 0.65rem">
          <div class="tracker-bar-fill" style="width:${Math.max(2, lsPct)}%;background:${lsPct > 75 ? "#dc2626" : "var(--green)"}"></div>
        </div>
        <div style="display:flex;gap:0.5rem;align-items:center;flex-wrap:wrap">
          <button type="button" class="btn btn-green mem-xs-btn" id="authCacheAllBtn">📦 تحميل كامل المحتوى للأوفلاين (١٠٠%)</button>
          <span id="authCacheStatus" style="font-size:0.8rem;color:var(--muted)">جاهز لحفظ كل السور والأجزاء للعمل بلا إنترنت.</span>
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

      <div class="sub-tabs" style="margin-bottom:0.7rem">
        <button type="button" class="sub-tab ${adminSubView === "students" ? "active" : ""}" data-adm-sub="students">👥 الطلاب (${toArNum(adminRowsCache.length)})</button>
        <button type="button" class="sub-tab ${adminSubView === "heatmap" ? "active" : ""}" data-adm-sub="heatmap">🔥 أكثر ٢٠ كلمة/بيت نسيانًا (${toArNum(adminHeatmapCache.length)})</button>
      </div>

      ${adminSubView === "heatmap" ? `
        <div class="auth-offline-row" style="margin-bottom:0.65rem">
          <button type="button" class="btn btn-primary" id="authAdminRefreshBtn">🔄 تحديث</button>
          <button type="button" class="btn btn-green" id="authAdminHeatmapCsvBtn">📊 تصدير Top 20 (CSV)</button>
        </div>
        ${adminHeatmapCache.length ? (() => {
          const maxScore = Math.max(1, ...adminHeatmapCache.map(x => x.score));
          return `
            <div class="hm-list" style="max-height:310px;overflow:auto">
              ${adminHeatmapCache.map((it, i) => {
                const pct = Math.max(8, Math.round((it.score / maxScore) * 100));
                return `
                  <div class="hm-row">
                    <div class="hm-top">
                      <span class="hm-rank">${toArNum(i + 1)}</span>
                      <span class="bh-ayah-tag">${escapeHtml(it.kindLabel)}</span>
                      <strong class="hm-title">${escapeHtml(it.title)}</strong>
                      <span class="hm-stats">${toArNum(it.studentsCount)} طالب • ${toArNum(it.score)} خطأ</span>
                    </div>
                    <div class="hm-bar-bg"><div class="hm-bar-fill" style="width:${pct}%"></div></div>
                  </div>
                `;
              }).join("")}
            </div>
          `;
        })() : `<div class="auth-note">لا توجد أخطاء مسجّلة بعد — بمجرد أن يتدرّب الطلاب على الفلاش كاردز أو يوسموا أبياتًا ضعيفة ستظهر هنا فورًا!</div>`}
      ` : `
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
      `}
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
    const cacheBtn = modalEl.querySelector("#authCacheAllBtn");
    if (cacheBtn) cacheBtn.addEventListener("click", async () => {
      const stEl = modalEl.querySelector("#authCacheStatus");
      if (!("caches" in window)) {
        if (stEl) stEl.textContent = "المتصفح الحالي لا يدعم Cache Storage (استخدم HTTPS).";
        return;
      }
      cacheBtn.disabled = true;
      try {
        const keys = await caches.keys();
        const cacheName = keys.find(k => k.startsWith("sd-guide-cache-")) || "sd-guide-cache-v28";
        const cache = await caches.open(cacheName);
        const urls = Array.from(new Set([
          "./", "./index.html", "./manifest.json", "./assets/icon.svg", "./assets/styles.css",
          ...Array.from(document.querySelectorAll("script[src]"))
            .map(s => s.getAttribute("src"))
            .filter(u => u && !/^https?:\/\//i.test(u))
        ]));
        let done = 0;
        const batchSize = 8;
        for (let i = 0; i < urls.length; i += batchSize) {
          const slice = urls.slice(i, i + batchSize);
          await Promise.all(slice.map(async u => {
            try {
              const res = await fetch(u, { cache: "no-cache" });
              if (res && res.ok) await cache.put(u, res.clone());
            } catch {}
            done += 1;
          }));
          if (stEl) stEl.textContent = `⏳ جارٍ حفظ ${toArNum(done)} / ${toArNum(urls.length)} ملفًا...`;
        }
        if (stEl) stEl.textContent = `✓ تم حفظ ${toArNum(urls.length)} ملفًا — المنصة جاهزة للأوفلاين ١٠٠%!`;
        if (window.SD_UTILS && window.SD_UTILS.toast) window.SD_UTILS.toast("📦 تم تحميل كامل الموسوعة للعمل أوفلاين ١٠٠%!", "ok", 3500);
      } catch {
        if (stEl) stEl.textContent = "تعذّر إكمال الحفظ — تأكّد من اتصال الإنترنت.";
      } finally {
        cacheBtn.disabled = false;
      }
    });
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
      setMsg("ok", "تم تحديث بيانات الطلاب وتقرير النسيان.");
      renderModal();
    });
    const admCsv = modalEl.querySelector("#authAdminCsvBtn");
    if (admCsv) admCsv.addEventListener("click", exportAdminCSV);
    const admHmCsv = modalEl.querySelector("#authAdminHeatmapCsvBtn");
    if (admHmCsv) admHmCsv.addEventListener("click", exportHeatmapCSV);
    modalEl.querySelectorAll("[data-adm-sub]").forEach(btn => {
      btn.addEventListener("click", () => { adminSubView = btn.dataset.admSub; renderModal(); });
    });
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
    getClient: () => sb,
    getCurrentUser: () => currentSession ? { mode: isAdminSession(currentSession) ? "admin" : "user", user: currentSession.user, profile: currentProfile } : { mode: "guest" },
    syncNow: () => pushProgressNow(false),
    exportCurrentUser
  };
})();
