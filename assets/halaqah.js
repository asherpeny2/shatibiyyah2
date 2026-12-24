/* =====================================================================
   قسم «الحلقات والتكليفات وسجل العَرض والمشافهة» (Halaqah Cohorts & Live 'Ard)
   - مربوط مباشرةً بـ Supabase (RLS صارم بدون كشف بيانات الطلاب للغير)
   - يدعم: إنشاء حلقة بكود دعوة | انضمام الطالب بكود | تكليفات الشيخ |
     سجل العَرض والمشافهة الحيّ (تقييم + عدد الأخطاء + ملاحظات) | متابعة طلاب الحلقة
   ===================================================================== */

(function () {
  const UI = {
    container: null,
    active: false,
    loading: false,
    halaqahs: [], // [{ id, name, description, teacher_id, join_code, created_at, myRole }]
    selectedId: null,
    subTab: "assignments", // assignments | recitations | members
    members: [],
    assignments: [],
    recitations: [],
    msg: { type: "", text: "" },
    showCreateForm: false,
    showJoinForm: false
  };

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
  function getSb() {
    return window.SD_AUTH && window.SD_AUTH.getClient ? window.SD_AUTH.getClient() : null;
  }
  function getAuth() {
    return window.SD_AUTH && window.SD_AUTH.getCurrentUser ? window.SD_AUTH.getCurrentUser() : { mode: "guest" };
  }
  function setMsg(type, text) {
    UI.msg = { type, text };
  }
  function genJoinCode() {
    const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
    let code = "";
    for (let i = 0; i < 6; i++) code += chars[Math.floor(Math.random() * chars.length)];
    return code;
  }

  const KIND_LABELS = {
    mem_shat: "حفظ الشاطبية",
    mem_durrah: "حفظ الدرة",
    fc_matn: "فلاش كاردز المتنين",
    fc_buhur: "فلاش كاردز البحور",
    rev: "مراجعة دورية",
    custom: "تكليف مخصّص"
  };
  const MATN_LABELS = {
    shat: "الشاطبية",
    durrah: "الدرة",
    buhur: "البحور الزاخرة",
    quran: "تلاوة القرآن"
  };
  const RATING_META = {
    excellent: { label: "ممتاز ⭐", cls: "is-exc" },
    good: { label: "جيد جدًّا ✓", cls: "is-good" },
    needs_review: { label: "يحتاج مراجعة", cls: "is-rev" },
    repeat: { label: "إعادة العَرض ↺", cls: "is-rep" }
  };

  function getSelected() {
    return UI.halaqahs.find(h => h.id === UI.selectedId) || null;
  }
  function canTeach(h) {
    const auth = getAuth();
    if (!h || !auth || !auth.user) return false;
    return auth.mode === "admin" || h.teacher_id === auth.user.id || h.myRole === "teacher";
  }

  // ---------- جلب البيانات من Supabase ----------
  async function loadHalaqahs() {
    const sb = getSb();
    const auth = getAuth();
    if (!sb || !auth.user) { UI.halaqahs = []; return; }
    UI.loading = true;
    try {
      const [{ data: rows, error: hErr }, { data: myMem }] = await Promise.all([
        sb.from("halaqahs").select("id, name, description, teacher_id, join_code, created_at").order("created_at", { ascending: false }),
        sb.from("halaqah_members").select("halaqah_id, member_role").eq("user_id", auth.user.id)
      ]);
      if (hErr) throw hErr;
      const roleMap = {};
      (myMem || []).forEach(m => { roleMap[m.halaqah_id] = m.member_role; });
      UI.halaqahs = (rows || []).map(h => Object.assign({}, h, {
        myRole: h.teacher_id === auth.user.id ? "teacher" : (roleMap[h.id] || (auth.mode === "admin" ? "admin" : "student"))
      }));
      if (!UI.selectedId && UI.halaqahs.length) UI.selectedId = UI.halaqahs[0].id;
      else if (UI.selectedId && !UI.halaqahs.some(h => h.id === UI.selectedId)) {
        UI.selectedId = UI.halaqahs.length ? UI.halaqahs[0].id : null;
      }
      if (UI.selectedId) await loadDetails(UI.selectedId);
    } catch (e) {
      setMsg("err", "تعذّر تحميل الحلقات: " + String((e && e.message) || e));
    } finally {
      UI.loading = false;
    }
  }

  async function loadDetails(halaqahId) {
    const sb = getSb();
    if (!sb || !halaqahId) return;
    try {
      const [{ data: mem }, { data: asg }, { data: rec }] = await Promise.all([
        sb.from("halaqah_members").select("id, halaqah_id, user_id, member_role, joined_at").eq("halaqah_id", halaqahId).order("joined_at", { ascending: true }),
        sb.from("halaqah_assignments").select("id, halaqah_id, created_by, title, kind, target_range, due_date, notes, created_at").eq("halaqah_id", halaqahId).order("created_at", { ascending: false }),
        sb.from("recitation_logs").select("id, halaqah_id, student_id, teacher_id, matn, range_text, rating, mistakes_count, notes, recited_at").eq("halaqah_id", halaqahId).order("recited_at", { ascending: false }).limit(60)
      ]);
      const memRows = mem || [];
      const userIds = Array.from(new Set([
        ...memRows.map(m => m.user_id),
        ...(rec || []).map(r => r.student_id)
      ].filter(Boolean)));
      let profMap = {};
      let progMap = {};
      if (userIds.length) {
        const [{ data: profs }, { data: progs }] = await Promise.all([
          sb.from("profiles").select("id, full_name, phone, email, last_active_at").in("id", userIds),
          sb.from("user_progress").select("user_id, matn_learned, buhur_learned, completed_chapters, streak").in("user_id", userIds)
        ]);
        (profs || []).forEach(p => { profMap[p.id] = p; });
        (progs || []).forEach(p => { progMap[p.user_id] = p; });
      }
      UI.members = memRows.map(m => Object.assign({}, m, {
        profile: profMap[m.user_id] || null,
        prog: progMap[m.user_id] || null
      }));
      UI.assignments = asg || [];
      UI.recitations = (rec || []).map(r => Object.assign({}, r, {
        studentProfile: profMap[r.student_id] || null
      }));
    } catch (e) {
      setMsg("err", "تعذّر تحميل تفاصيل الحلقة: " + String((e && e.message) || e));
    }
  }

  // ---------- الرندر ----------
  function renderMsg() {
    if (!UI.msg.text) return "";
    return `<div class="auth-msg ${UI.msg.type === "ok" ? "is-ok" : "is-err"}" style="margin:0.65rem 0">${escapeHtml(UI.msg.text)}</div>`;
  }

  function renderSubAssignments(h, isTeacher) {
    return `
      ${isTeacher ? `
        <form id="hqAddAsgForm" class="hq-form-box">
          <div class="hq-form-title">+ إضافة تكليف جديد للحلقة</div>
          <div class="fc-controls" style="align-items:flex-end">
            <label class="fc-field" style="flex:1;min-width:190px">
              <span>عنوان التكليف</span>
              <input type="text" id="hqAsgTitle" required placeholder="مثال: حفظ أول ١٥ بيتًا من الشاطبية">
            </label>
            <label class="fc-field">
              <span>النوع</span>
              <select id="hqAsgKind">
                ${Object.entries(KIND_LABELS).map(([k, v]) => `<option value="${k}">${v}</option>`).join("")}
              </select>
            </label>
            <label class="fc-field" style="width:140px">
              <span>النطاق / الأبيات</span>
              <input type="text" id="hqAsgRange" placeholder="مثال: 1-15">
            </label>
            <label class="fc-field">
              <span>موعد التسليم</span>
              <input type="date" id="hqAsgDue">
            </label>
          </div>
          <div class="fc-controls" style="margin-top:0.5rem;align-items:center">
            <input type="text" id="hqAsgNotes" placeholder="ملاحظة الشيخ (اختياري)..." style="flex:1;min-width:180px;padding:0.42rem 0.65rem;border:1px solid var(--border);border-radius:8px;font-family:var(--font-ui)">
            <button type="submit" class="btn btn-primary">📌 نشر التكليف</button>
          </div>
        </form>
      ` : ""}

      ${UI.assignments.length ? `
        <div class="pl-list" style="margin-top:0.75rem">
          ${UI.assignments.map(a => `
            <div class="pl-item">
              <div style="flex:1;min-width:200px">
                <div><strong>${escapeHtml(a.title)}</strong></div>
                <div class="pl-habit-stats" style="padding-right:0">
                  <span class="mem-pill shat" style="font-size:0.72rem;padding:0.08rem 0.45rem">${escapeHtml(KIND_LABELS[a.kind] || a.kind)}</span>
                  ${a.target_range ? `<span class="bh-ayah-tag">النطاق: ${escapeHtml(a.target_range)}</span>` : ""}
                  ${a.due_date ? `<span class="pl-stat-chip">التسليم: ${escapeHtml(a.due_date)}</span>` : ""}
                </div>
                ${a.notes ? `<div style="font-size:0.82rem;color:var(--muted);margin-top:0.25rem">${escapeHtml(a.notes)}</div>` : ""}
              </div>
              <div class="pl-item-right">
                <button type="button" class="btn btn-green mem-xs-btn" data-hq-open-asg="${escapeHtml(a.id)}">🎯 افتح التدريب</button>
                ${isTeacher ? `<button type="button" class="table-link" style="color:#b91c1c;font-size:0.78rem" data-hq-del-asg="${escapeHtml(a.id)}">حذف</button>` : ""}
              </div>
            </div>
          `).join("")}
        </div>
      ` : `<div class="fc-hint">لا توجد تكليفات في هذه الحلقة بعد.</div>`}
    `;
  }

  function renderSubRecitations(h, isTeacher) {
    const students = UI.members.filter(m => m.member_role === "student" || m.user_id !== h.teacher_id);
    return `
      ${isTeacher ? `
        <form id="hqAddRecForm" class="hq-form-box">
          <div class="hq-form-title">🎙️ تسجيل جلسة عَرض ومشافهة جديدة</div>
          ${students.length ? `
            <div class="fc-controls" style="align-items:flex-end">
              <label class="fc-field" style="flex:1;min-width:170px">
                <span>الطالب</span>
                <select id="hqRecStudent" required>
                  ${students.map(m => `<option value="${escapeHtml(m.user_id)}">${escapeHtml((m.profile && m.profile.full_name) || m.user_id.slice(0, 8))}</option>`).join("")}
                </select>
              </label>
              <label class="fc-field">
                <span>المادة</span>
                <select id="hqRecMatn">
                  ${Object.entries(MATN_LABELS).map(([k, v]) => `<option value="${k}">${v}</option>`).join("")}
                </select>
              </label>
              <label class="fc-field" style="min-width:150px">
                <span>الموضع المسمَّع</span>
                <input type="text" id="hqRecRange" required placeholder="مثال: الشاطبية ١–١٥">
              </label>
              <label class="fc-field">
                <span>التقييم</span>
                <select id="hqRecRating">
                  <option value="excellent">ممتاز ⭐</option>
                  <option value="good" selected>جيد جدًّا ✓</option>
                  <option value="needs_review">يحتاج مراجعة</option>
                  <option value="repeat">إعادة العَرض ↺</option>
                </select>
              </label>
              <label class="fc-field" style="width:95px">
                <span>الأخطاء</span>
                <input type="number" min="0" max="100" id="hqRecMistakes" value="0">
              </label>
            </div>
            <div class="fc-controls" style="margin-top:0.5rem;align-items:center">
              <input type="text" id="hqRecNotes" placeholder="ملاحظة الشيخ للطالب (مثال: راجع ضبط البيت ١٢ والرمز)..." style="flex:1;min-width:180px;padding:0.42rem 0.65rem;border:1px solid var(--border);border-radius:8px;font-family:var(--font-ui)">
              <button type="submit" class="btn btn-primary">💾 حفظ التسميع</button>
            </div>
          ` : `<div class="fc-hint">شارك كود الحلقة (<strong>${escapeHtml(h.join_code)}</strong>) مع طلابك أولًا لتتمكّن من تسجيل جلسات التسميع!</div>`}
        </form>
      ` : ""}

      ${UI.recitations.length ? `
        <div class="table-wrap" style="margin-top:0.75rem">
          <table class="auth-admin-table">
            <thead>
              <tr>
                <th>الطالب</th>
                <th>المادة / الموضع</th>
                <th>التقييم</th>
                <th>الأخطاء</th>
                <th>ملاحظات الشيخ</th>
                <th>التاريخ</th>
                ${isTeacher ? `<th></th>` : ""}
              </tr>
            </thead>
            <tbody>
              ${UI.recitations.map(r => {
                const rm = RATING_META[r.rating] || RATING_META.good;
                const sName = (r.studentProfile && r.studentProfile.full_name) || "طالب";
                return `
                  <tr>
                    <td><strong>${escapeHtml(sName)}</strong></td>
                    <td><span class="bh-ayah-tag">${escapeHtml(MATN_LABELS[r.matn] || r.matn)}</span><br>${escapeHtml(r.range_text)}</td>
                    <td><span class="hq-rate-pill ${rm.cls}">${rm.label}</span></td>
                    <td><strong>${toArNum(r.mistakes_count || 0)}</strong></td>
                    <td>${escapeHtml(r.notes || "—")}</td>
                    <td><small>${escapeHtml((r.recited_at || "").slice(0, 16).replace("T", " "))}</small></td>
                    ${isTeacher ? `<td><button type="button" class="table-link" style="color:#b91c1c;font-size:0.75rem" data-hq-del-rec="${escapeHtml(r.id)}">حذف</button></td>` : ""}
                  </tr>
                `;
              }).join("")}
            </tbody>
          </table>
        </div>
      ` : `<div class="fc-hint">لا توجد جلسات عَرض ومشافهة مسجّلة بعد.</div>`}
    `;
  }

  function renderSubMembers(h, isTeacher) {
    const auth = getAuth();
    return `
      <div class="hq-code-banner">
        <div>
          <strong>🔑 كود الانضمام للحلقة:</strong>
          <code class="hq-join-code">${escapeHtml(h.join_code)}</code>
        </div>
        <button type="button" class="btn btn-outline mem-xs-btn" id="hqCopyCodeBtn">📋 نسخ الكود</button>
      </div>
      ${UI.members.length ? `
        <div class="table-wrap" style="margin-top:0.75rem">
          <table class="auth-admin-table">
            <thead>
              <tr>
                <th>الاسم</th>
                <th>الدور</th>
                <th>المتنين</th>
                <th>البحور</th>
                <th>الأبواب</th>
                <th>السلسلة</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              ${UI.members.map(m => {
                const name = (m.profile && m.profile.full_name) || "عضو";
                const phone = (m.profile && m.profile.phone) || "";
                const p = m.prog || {};
                const isSelf = auth.user && m.user_id === auth.user.id;
                return `
                  <tr>
                    <td><strong>${escapeHtml(name)}</strong>${phone ? `<br><small style="color:var(--muted)">${escapeHtml(phone)}</small>` : ""}</td>
                    <td><span class="bh-ayah-tag">${m.member_role === "teacher" ? "شيخ / معلّم" : "طالب"}</span></td>
                    <td>${toArNum(p.matn_learned || 0)}</td>
                    <td>${toArNum(p.buhur_learned || 0)}</td>
                    <td>${toArNum(p.completed_chapters || 0)}</td>
                    <td>🔥 ${toArNum(p.streak || 0)}</td>
                    <td>
                      ${(isTeacher && !isSelf) ? `
                        <button type="button" class="table-link" style="font-size:0.75rem" data-hq-toggle-role="${escapeHtml(m.id)}">${m.member_role === "teacher" ? "إلى طالب" : "إلى معلّم"}</button>
                        <button type="button" class="table-link" style="color:#b91c1c;font-size:0.75rem" data-hq-del-mem="${escapeHtml(m.id)}">إزالة</button>
                      ` : (isSelf && !isTeacher ? `<button type="button" class="table-link" style="color:#b91c1c;font-size:0.75rem" data-hq-del-mem="${escapeHtml(m.id)}">مغادرة</button>` : "")}
                    </td>
                  </tr>
                `;
              }).join("")}
            </tbody>
          </table>
        </div>
      ` : `<div class="fc-hint">لم ينضم طلاب بعد — أرسل لهم كود الانضمام <strong>${escapeHtml(h.join_code)}</strong>.</div>`}
    `;
  }

  function render(container) {
    if (container) UI.container = container;
    if (!UI.container) return;
    UI.active = true;

    const auth = getAuth();
    const sb = getSb();

    if (!sb || !auth.user) {
      UI.container.innerHTML = `
        <header class="chapter-header">
          <div class="chapter-kicker">متابعة الشيخ والطلاب • سحابي</div>
          <h1>🏫 الحلقات والعَرض والمشافهة</h1>
          <p style="margin:0.25rem 0 0;color:var(--muted)">انضم إلى حلقة شيخك بكود الدعوة لتتابع التكليفات الأسبوعية وسجل العَرض والمشافهة الحيّ.</p>
        </header>
        <section class="section-card" style="text-align:center;padding:2.2rem 1.4rem">
          <div style="font-size:2.4rem;margin-bottom:0.5rem">🔐</div>
          <h2 style="border:none;margin-bottom:0.3rem">هذا القسم يتطلب تسجيل الدخول السحابي</h2>
          <p style="color:var(--muted);max-width:480px;margin:0 auto 1rem">لأن الحلقات والتكليفات وسجل التسميع محمية بصلاحيات خصوصية (Supabase RLS) ولا تظهر لغير أعضاء الحلقة، سجّل دخولك أو أنشئ حسابًا مجانيًّا في ثوانٍ.</p>
          <button type="button" class="btn btn-primary" id="hqOpenLoginBtn">👤 تسجيل الدخول / حساب جديد</button>
        </section>
      `;
      const lb = UI.container.querySelector("#hqOpenLoginBtn");
      if (lb) lb.addEventListener("click", () => { if (window.SD_AUTH) window.SD_AUTH.openModal("login"); });
      return;
    }

    const sel = getSelected();
    const isTeacher = sel ? canTeach(sel) : false;

    UI.container.innerHTML = `
      <header class="chapter-header">
        <div class="chapter-kicker">Halaqah Cohorts • التكليفات • العَرض والمشافهة الحيّ</div>
        <h1>🏫 الحلقات ومتابعة الشيخ</h1>
        <p style="margin:0.25rem 0 0;color:var(--muted)">أنشئ حلقة لطلابك بكود دعوة خاص، أو انضم إلى حلقة شيخك لاستلام التكليفات ومتابعة سجل التسميع والملاحظات.</p>
      </header>

      <div class="hq-top-actions">
        <button type="button" class="btn btn-primary" id="hqToggleCreateBtn">+ إنشاء حلقة جديدة</button>
        <button type="button" class="btn btn-green" id="hqToggleJoinBtn">🔑 انضمام بكود حلقة</button>
        <button type="button" class="btn btn-outline" id="hqRefreshBtn">🔄 تحديث</button>
      </div>

      ${renderMsg()}

      ${UI.showCreateForm ? `
        <form id="hqCreateForm" class="section-card hq-form-box">
          <div class="hq-form-title">إنشاء حلقة جديدة (ستكون أنت شيخ/معلّم الحلقة)</div>
          <div class="fc-controls" style="align-items:flex-end">
            <label class="fc-field" style="flex:1;min-width:190px">
              <span>اسم الحلقة</span>
              <input type="text" id="hqNewName" required placeholder="مثال: حلقة إتقان الشاطبية والدرة">
            </label>
            <label class="fc-field" style="flex:1;min-width:190px">
              <span>وصف مختصر (اختياري)</span>
              <input type="text" id="hqNewDesc" placeholder="مثال: الاثنين والخميس ٨ مساءً">
            </label>
            <button type="submit" class="btn btn-primary">✓ إنشاء</button>
          </div>
        </form>
      ` : ""}

      ${UI.showJoinForm ? `
        <form id="hqJoinForm" class="section-card hq-form-box">
          <div class="hq-form-title">الانضمام إلى حلقة عبر كود الدعوة</div>
          <div class="fc-controls" style="align-items:flex-end">
            <label class="fc-field" style="min-width:200px">
              <span>أدخل كود الحلقة (٦ أحرف/أرقام)</span>
              <input type="text" id="hqJoinCodeInput" required placeholder="مثال: AZH492" style="text-transform:uppercase;letter-spacing:2px;font-weight:700">
            </label>
            <button type="submit" class="btn btn-green">انضم الآن</button>
          </div>
        </form>
      ` : ""}

      ${UI.loading ? `<div class="section-card" style="text-align:center">⏳ جارٍ تحميل الحلقات...</div>` : `
        ${UI.halaqahs.length ? `
          <div class="hq-list-grid">
            ${UI.halaqahs.map(h => `
              <button type="button" class="hq-card ${h.id === UI.selectedId ? "active" : ""}" data-hq-sel="${escapeHtml(h.id)}">
                <div class="hq-card-title">${escapeHtml(h.name)}</div>
                ${h.description ? `<div class="hq-card-desc">${escapeHtml(h.description)}</div>` : ""}
                <div class="hq-card-meta">
                  <span class="bh-ayah-tag">${canTeach(h) ? "شيخ / معلّم" : "طالب"}</span>
                  <code>${escapeHtml(h.join_code)}</code>
                </div>
              </button>
            `).join("")}
          </div>

          ${sel ? `
            <section class="section-card" style="margin-top:0.9rem">
              <div class="mem-sec-head">
                <div>
                  <h2 style="border:none;padding:0;margin:0">${escapeHtml(sel.name)}</h2>
                  ${sel.description ? `<small style="color:var(--muted)">${escapeHtml(sel.description)}</small>` : ""}
                </div>
                ${isTeacher ? `<button type="button" class="table-link" style="color:#b91c1c;font-size:0.8rem" id="hqDelHalaqahBtn">🗑 حذف الحلقة</button>` : ""}
              </div>
              <div class="sub-tabs" style="margin-top:0.75rem">
                <button type="button" class="sub-tab ${UI.subTab === "assignments" ? "active" : ""}" data-hq-tab="assignments">📌 التكليفات (${toArNum(UI.assignments.length)})</button>
                <button type="button" class="sub-tab ${UI.subTab === "recitations" ? "active" : ""}" data-hq-tab="recitations">🎙️ سجل العَرض والمشافهة (${toArNum(UI.recitations.length)})</button>
                <button type="button" class="sub-tab ${UI.subTab === "members" ? "active" : ""}" data-hq-tab="members">👥 الأعضاء وكود الدعوة (${toArNum(UI.members.length)})</button>
              </div>
              <div style="margin-top:0.75rem">
                ${UI.subTab === "assignments" ? renderSubAssignments(sel, isTeacher)
                  : UI.subTab === "recitations" ? renderSubRecitations(sel, isTeacher)
                  : renderSubMembers(sel, isTeacher)}
              </div>
            </section>
          ` : ""}
        ` : `
          <section class="section-card" style="text-align:center;padding:2rem 1.2rem">
            <div style="font-size:2rem;margin-bottom:0.4rem">🏫</div>
            <h2 style="border:none;margin-bottom:0.25rem">لا توجد حلقات بعد</h2>
            <p style="color:var(--muted);margin:0">اضغط <strong>«+ إنشاء حلقة جديدة»</strong> لو كنت شيخًا/معلّمًا، أو <strong>«🔑 انضمام بكود حلقة»</strong> لو كنت طالبًا ومعك كود الدعوة.</p>
          </section>
        `}
      `}
    `;

    bindEvents();
  }

  function bindEvents() {
    const c = UI.container;
    const sb = getSb();
    const auth = getAuth();
    if (!c || !sb || !auth.user) return;
    const sel = getSelected();

    const tc = c.querySelector("#hqToggleCreateBtn");
    if (tc) tc.addEventListener("click", () => { UI.showCreateForm = !UI.showCreateForm; UI.showJoinForm = false; setMsg("", ""); render(); });
    const tj = c.querySelector("#hqToggleJoinBtn");
    if (tj) tj.addEventListener("click", () => { UI.showJoinForm = !UI.showJoinForm; UI.showCreateForm = false; setMsg("", ""); render(); });
    const rf = c.querySelector("#hqRefreshBtn");
    if (rf) rf.addEventListener("click", async () => { setMsg("", ""); await loadHalaqahs(); render(); });

    const cf = c.querySelector("#hqCreateForm");
    if (cf) cf.addEventListener("submit", async e => {
      e.preventDefault();
      const name = c.querySelector("#hqNewName").value.trim();
      const description = c.querySelector("#hqNewDesc").value.trim();
      if (!name) return;
      const code = genJoinCode();
      const { data, error } = await sb.from("halaqahs").insert({ name, description, teacher_id: auth.user.id, join_code: code }).select().single();
      if (error) { setMsg("err", "تعذّر إنشاء الحلقة: " + error.message); render(); return; }
      await sb.from("halaqah_members").insert({ halaqah_id: data.id, user_id: auth.user.id, member_role: "teacher" });
      UI.showCreateForm = false;
      UI.selectedId = data.id;
      setMsg("ok", `تم إنشاء الحلقة بنجاح! كود الدعوة للطلاب: ${code}`);
      await loadHalaqahs();
      render();
    });

    const jf = c.querySelector("#hqJoinForm");
    if (jf) jf.addEventListener("submit", async e => {
      e.preventDefault();
      const code = c.querySelector("#hqJoinCodeInput").value.trim().toUpperCase();
      if (!code) return;
      const { data, error } = await sb.rpc("join_halaqah_by_code", { p_code: code });
      if (error) {
        const em = String(error.message || "");
        setMsg("err", em.includes("INVALID_CODE") ? "كود الحلقة غير صحيح — تأكّد من الكود مع شيخك." : ("تعذّر الانضمام: " + em));
        render();
        return;
      }
      UI.showJoinForm = false;
      if (data && data.id) UI.selectedId = data.id;
      setMsg("ok", `أهلًا بك! انضممتَ إلى حلقة «${(data && data.name) || ""}» بنجاح 🎉`);
      await loadHalaqahs();
      render();
    });

    c.querySelectorAll("[data-hq-sel]").forEach(btn => btn.addEventListener("click", async () => {
      UI.selectedId = btn.dataset.hqSel;
      setMsg("", "");
      await loadDetails(UI.selectedId);
      render();
    }));

    c.querySelectorAll("[data-hq-tab]").forEach(btn => btn.addEventListener("click", () => {
      UI.subTab = btn.dataset.hqTab;
      render();
    }));

    const dh = c.querySelector("#hqDelHalaqahBtn");
    if (dh && sel) dh.addEventListener("click", async () => {
      if (!confirm(`حذف حلقة «${sel.name}» بكل تكليفاتها وسجل تسميعها؟`)) return;
      const { error } = await sb.from("halaqahs").delete().eq("id", sel.id);
      if (error) setMsg("err", "تعذّر الحذف: " + error.message);
      else { UI.selectedId = null; setMsg("ok", "تم حذف الحلقة."); }
      await loadHalaqahs();
      render();
    });

    const cp = c.querySelector("#hqCopyCodeBtn");
    if (cp && sel) cp.addEventListener("click", () => {
      if (navigator.clipboard) navigator.clipboard.writeText(sel.join_code).catch(() => {});
      cp.textContent = "✓ تم النسخ!";
      setTimeout(() => { cp.textContent = "📋 نسخ الكود"; }, 1400);
    });

    // إضافة تكليف
    const af = c.querySelector("#hqAddAsgForm");
    if (af && sel) af.addEventListener("submit", async e => {
      e.preventDefault();
      const title = c.querySelector("#hqAsgTitle").value.trim();
      const kind = c.querySelector("#hqAsgKind").value;
      const target_range = c.querySelector("#hqAsgRange").value.trim();
      const due_date = c.querySelector("#hqAsgDue").value || null;
      const notes = c.querySelector("#hqAsgNotes").value.trim();
      if (!title) return;
      const { error } = await sb.from("halaqah_assignments").insert({ halaqah_id: sel.id, created_by: auth.user.id, title, kind, target_range, due_date, notes });
      if (error) setMsg("err", "تعذّر نشر التكليف: " + error.message);
      else setMsg("ok", "تم نشر التكليف للحلقة بنجاح!");
      await loadDetails(sel.id);
      render();
    });

    c.querySelectorAll("[data-hq-del-asg]").forEach(btn => btn.addEventListener("click", async () => {
      await sb.from("halaqah_assignments").delete().eq("id", btn.dataset.hqDelAsg);
      await loadDetails(sel.id);
      render();
    }));

    c.querySelectorAll("[data-hq-open-asg]").forEach(btn => btn.addEventListener("click", () => {
      const a = UI.assignments.find(x => x.id === btn.dataset.hqOpenAsg);
      if (!a) return;
      if (a.kind === "fc_matn") {
        const b = document.querySelector('[data-view="flashcards"]'); if (b) b.click();
      } else if (a.kind === "fc_buhur") {
        const b = document.querySelector('[data-view="buhur-flash"]'); if (b) b.click();
      } else {
        if ((a.kind === "mem_shat" || a.kind === "mem_durrah" || a.kind === "rev") && a.target_range && window.SD_MEMORIZE && window.SD_MEMORIZE.setCustomReview) {
          window.SD_MEMORIZE.setCustomReview(a.kind === "mem_durrah" ? "durrah" : "shat", a.target_range);
        }
        const b = document.querySelector('[data-view="memorize"]'); if (b) b.click();
      }
    }));

    // تسجيل تسميع حيّ
    const rcf = c.querySelector("#hqAddRecForm");
    if (rcf && sel) rcf.addEventListener("submit", async e => {
      e.preventDefault();
      const student_id = c.querySelector("#hqRecStudent").value;
      const matn = c.querySelector("#hqRecMatn").value;
      const range_text = c.querySelector("#hqRecRange").value.trim();
      const rating = c.querySelector("#hqRecRating").value;
      const mistakes_count = Math.max(0, parseInt(c.querySelector("#hqRecMistakes").value || "0", 10) || 0);
      const notes = c.querySelector("#hqRecNotes").value.trim();
      if (!student_id || !range_text) return;
      const { error } = await sb.from("recitation_logs").insert({
        halaqah_id: sel.id, student_id, teacher_id: auth.user.id, matn, range_text, rating, mistakes_count, notes
      });
      if (error) setMsg("err", "تعذّر حفظ التسميع: " + error.message);
      else setMsg("ok", "تم تسجيل جلسة العَرض والمشافهة بنجاح!");
      await loadDetails(sel.id);
      render();
    });

    c.querySelectorAll("[data-hq-del-rec]").forEach(btn => btn.addEventListener("click", async () => {
      await sb.from("recitation_logs").delete().eq("id", btn.dataset.hqDelRec);
      await loadDetails(sel.id);
      render();
    }));

    // إدارة الأعضاء
    c.querySelectorAll("[data-hq-toggle-role]").forEach(btn => btn.addEventListener("click", async () => {
      const m = UI.members.find(x => x.id === btn.dataset.hqToggleRole);
      if (!m) return;
      const nextRole = m.member_role === "teacher" ? "student" : "teacher";
      await sb.from("halaqah_members").update({ member_role: nextRole }).eq("id", m.id);
      await loadDetails(sel.id);
      render();
    }));

    c.querySelectorAll("[data-hq-del-mem]").forEach(btn => btn.addEventListener("click", async () => {
      if (!confirm("تأكيد إزالة/مغادرة العضوية؟")) return;
      await sb.from("halaqah_members").delete().eq("id", btn.dataset.hqDelMem);
      await loadHalaqahs();
      render();
    }));
  }

  window.SD_HALAQAH = {
    async render(container) {
      UI.container = container;
      UI.active = true;
      setMsg("", "");
      render(container);
      await loadHalaqahs();
      if (UI.active) render(container);
    },
    deactivate() { UI.active = false; }
  };
})();
