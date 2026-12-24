/* =====================================================================
   قسم «الاختبار التشخيصي وخريطة الإتقان وشهادة الإنجاز» (Analytics & Exam Suite)
   - اختبار شامل مخصّص (اختيار من متعدد من أبواب المتنين + أسئلة البحور الزاخرة!)
   - مؤقّت اختياري + تصحيح فوري + تحليل نقاط الضعف + إضافة المواضع الضعيفة للمهام
   - خريطة الإتقان الحرارية (الأصول والفرش + ٣٠ جزءًا في البحور الزاخرة)
   - شهادة إنجاز وتقرير تقدّم رسمي قابل للطباعة / PDF
   - محفوظ أوفلاين في localStorage (sd_exam_history_v1) ومُزامَن مع Supabase!
   ===================================================================== */

(function () {
  const HISTORY_KEY = "sd_exam_history_v1";

  const UI = {
    container: null,
    active: false,
    tab: "exam", // exam | mastery | cert
    // إعدادات الاختبار
    source: "matn", // matn | buhur | mixed
    count: 15,
    timerMin: 0,
    chapterFilter: "all",
    // حالة الجلسة النشطة
    examActive: false,
    examFinished: false,
    questions: [],
    answers: {}, // idx -> chosenOptIdx
    currentIdx: 0,
    remainingSec: 0,
    timerId: null,
    lastResult: null,
    feedback: ""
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
  function stripHtml(s) {
    return String(s || "").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
  }
  function todayStr() {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  }
  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }
  function fmtSec(sec) {
    const s = Math.max(0, Math.floor(sec));
    const mm = String(Math.floor(s / 60)).padStart(2, "0");
    const ss = String(s % 60).padStart(2, "0");
    return `${mm}:${ss}`;
  }

  function loadHistory() {
    try {
      const arr = JSON.parse(localStorage.getItem(HISTORY_KEY) || "[]");
      return Array.isArray(arr) ? arr : [];
    } catch { return []; }
  }
  function saveHistory(arr) {
    try { localStorage.setItem(HISTORY_KEY, JSON.stringify((arr || []).slice(0, 50))); } catch {}
  }

  // ---------- تجميع بنك أسئلة الاختبار ----------
  function buildMatnQuestions(chapterFilter) {
    const out = [];
    const ready = (window.SD_CHAPTERS || []).filter(c => c.status === "ready");
    ready.forEach(ch => {
      if (chapterFilter && chapterFilter !== "all" && ch.id !== chapterFilter) return;
      const mcqs = (ch.bank && ch.bank.mcq) || [];
      mcqs.forEach(m => {
        if (!m || !Array.isArray(m.opts) || m.opts.length < 2) return;
        out.push({
          source: "matn",
          topicId: ch.id,
          topicTitle: `${ch.num} — ${ch.shortTitle || ch.title}`,
          q: m.q,
          opts: m.opts.slice(),
          ans: m.ans,
          exp: m.exp || ""
        });
      });
    });
    return out;
  }

  function buildBuhurQuestions(maxPool) {
    const all = (window.SD_BUHUR_FLASH && window.SD_BUHUR_FLASH.getAllCards)
      ? window.SD_BUHUR_FLASH.getAllCards("all", "all")
      : [];
    if (all.length < 4) return [];
    const cleanReading = c => stripHtml(c.readings || "").slice(0, 145);
    const pool = shuffle(all.filter(c => cleanReading(c).length >= 6)).slice(0, Math.min(maxPool || 120, all.length));
    const allReadings = all.map(c => ({ id: c.id, kind: c.kind, text: cleanReading(c) })).filter(x => x.text.length >= 6);

    return pool.map(c => {
      const correctTxt = cleanReading(c);
      const distractors = [];
      const seen = new Set([correctTxt]);
      const tries = shuffle(allReadings.filter(x => x.id !== c.id));
      for (let i = 0; i < tries.length && distractors.length < 3; i++) {
        if (!seen.has(tries[i].text)) {
          seen.add(tries[i].text);
          distractors.push(tries[i].text);
        }
      }
      if (distractors.length < 3) return null;
      const rawOpts = shuffle([
        { text: correctTxt, ok: true },
        ...distractors.map(t => ({ text: t, ok: false }))
      ]);
      return {
        source: "buhur",
        topicId: c.qId,
        topicTitle: `${c.qBadge || "البحور"}`,
        q: `ما القراءات العشر الصحيحة في الموضع التالي؟<br><span class="bh-word" style="font-size:1.3rem">${c.word}</span> <small style="color:var(--muted)">(${escapeHtml(c.ayah)})</small>`,
        opts: rawOpts.map(o => o.text),
        ans: rawOpts.findIndex(o => o.ok),
        exp: `${escapeHtml(c.shatRef || "الشاطبية")}: ${escapeHtml(c.shatVerse || "—")}${c.durrahVerse && c.durrahVerse !== "—" ? `<br>${escapeHtml(c.durrahRef || "الدرة")}: ${escapeHtml(c.durrahVerse)}` : ""}`
      };
    }).filter(Boolean);
  }

  function startExam() {
    let pool = [];
    if (UI.source === "matn") {
      pool = shuffle(buildMatnQuestions(UI.chapterFilter));
    } else if (UI.source === "buhur") {
      pool = shuffle(buildBuhurQuestions(Math.max(80, UI.count * 3)));
    } else {
      const half = Math.ceil(UI.count / 2);
      const m = shuffle(buildMatnQuestions("all")).slice(0, half);
      const b = shuffle(buildBuhurQuestions(Math.max(60, UI.count * 2))).slice(0, UI.count - m.length);
      pool = shuffle(m.concat(b));
    }
    if (!pool.length) {
      UI.feedback = "لا توجد أسئلة كافية في النطاق المختار.";
      render();
      return;
    }
    UI.questions = pool.slice(0, UI.count);
    UI.answers = {};
    UI.currentIdx = 0;
    UI.examActive = true;
    UI.examFinished = false;
    UI.feedback = "";
    stopTimer();
    if (UI.timerMin > 0) {
      UI.remainingSec = UI.timerMin * 60;
      UI.timerId = setInterval(() => {
        UI.remainingSec -= 1;
        const el = UI.container && UI.container.querySelector("#anExamTimer");
        if (el) el.textContent = fmtSec(UI.remainingSec);
        if (UI.remainingSec <= 0) finishExam();
      }, 1000);
    } else {
      UI.remainingSec = 0;
    }
    render();
  }

  function stopTimer() {
    if (UI.timerId) { clearInterval(UI.timerId); UI.timerId = null; }
  }

  function finishExam() {
    stopTimer();
    let correct = 0;
    const topicMap = {};
    UI.questions.forEach((q, i) => {
      const picked = UI.answers[i];
      const ok = picked === q.ans;
      if (ok) correct += 1;
      if (!topicMap[q.topicId]) {
        topicMap[q.topicId] = { id: q.topicId, title: q.topicTitle, source: q.source, total: 0, wrong: 0 };
      }
      topicMap[q.topicId].total += 1;
      if (!ok) topicMap[q.topicId].wrong += 1;
    });
    const total = UI.questions.length;
    const pct = total ? Math.round((correct / total) * 100) : 0;
    const weakTopics = Object.values(topicMap)
      .filter(t => t.wrong > 0)
      .sort((a, b) => (b.wrong / b.total) - (a.wrong / a.total));

    const res = {
      id: `ex_${Date.now()}`,
      date: todayStr(),
      source: UI.source,
      correct,
      total,
      pct,
      weakTopics: weakTopics.slice(0, 6)
    };
    UI.lastResult = res;
    const hist = loadHistory();
    hist.unshift(res);
    saveHistory(hist);
    UI.examActive = false;
    UI.examFinished = true;
    render();
  }

  // ---------- حساب مؤشّر الجاهزية العام ----------
  function computeReadiness() {
    const matnSum = window.SD_FLASH && window.SD_FLASH.getProgressSummary ? window.SD_FLASH.getProgressSummary() : null;
    const bhSum = window.SD_BUHUR_FLASH && window.SD_BUHUR_FLASH.getProgressSummary ? window.SD_BUHUR_FLASH.getProgressSummary() : null;
    let memPct = 0;
    let shatReached = 0;
    let durrahReached = 0;
    try {
      const ms = JSON.parse(localStorage.getItem("sd_mem_state_v1") || "{}");
      shatReached = (ms.reached && ms.reached.shat) || 0;
      durrahReached = (ms.reached && ms.reached.durrah) || 0;
      memPct = Math.round(((shatReached + durrahReached) / (1173 + 241)) * 100);
    } catch {}
    const matnPct = matnSum ? matnSum.overallPct : 0;
    const bhPct = bhSum ? bhSum.overallPct : 0;
    const hist = loadHistory();
    const avgExam = hist.length ? Math.round(hist.slice(0, 5).reduce((s, e) => s + (e.pct || 0), 0) / Math.min(5, hist.length)) : 0;
    const score = Math.min(100, Math.round(
      (memPct * 0.30) + (matnPct * 0.25) + (bhPct * 0.25) + ((hist.length ? avgExam : matnPct) * 0.20)
    ));
    let completedChapters = 0;
    try {
      const arr = JSON.parse(localStorage.getItem("sd_completed") || "[]");
      completedChapters = Array.isArray(arr) ? arr.length : 0;
    } catch {}
    return {
      score,
      memPct,
      shatReached,
      durrahReached,
      matnPct,
      matnDone: matnSum ? matnSum.totalDone : 0,
      matnTotal: matnSum ? matnSum.totalCards : 0,
      bhPct,
      bhDone: bhSum ? bhSum.totalDone : 0,
      bhTotal: bhSum ? bhSum.totalCards : 0,
      streak: Math.max(matnSum ? matnSum.today.streak : 0, bhSum ? bhSum.today.streak : 0),
      completedChapters,
      avgExam,
      examCount: hist.length
    };
  }

  function heatClass(pct) {
    if (pct >= 100) return "hm-lv4";
    if (pct >= 65) return "hm-lv3";
    if (pct >= 30) return "hm-lv2";
    if (pct > 0) return "hm-lv1";
    return "hm-lv0";
  }

  // ---------- التبويب ١: الاختبار التشخيصي ----------
  function renderExamTab() {
    const ready = (window.SD_CHAPTERS || []).filter(c => c.status === "ready");
    const hist = loadHistory();

    if (UI.examActive && UI.questions.length) {
      const q = UI.questions[UI.currentIdx];
      const picked = UI.answers[UI.currentIdx];
      const answeredCount = Object.keys(UI.answers).length;
      const pct = Math.round(((UI.currentIdx + 1) / UI.questions.length) * 100);
      return `
        <div class="fc-session-bar">
          <button type="button" class="btn btn-outline mem-sm-btn" id="anCancelExamBtn">→ إنهاء</button>
          <div class="fc-session-prog">
            <span>سؤال ${toArNum(UI.currentIdx + 1)} / ${toArNum(UI.questions.length)} • مجاب: ${toArNum(answeredCount)}</span>
            ${UI.timerMin > 0 ? `<span class="mem-pill copper" id="anExamTimer">${fmtSec(UI.remainingSec)}</span>` : ""}
          </div>
          <span class="bh-ayah-tag">${escapeHtml(q.topicTitle)}</span>
        </div>
        <div class="tracker-bar" style="margin-bottom:0.9rem"><div class="tracker-bar-fill" style="width:${pct}%"></div></div>

        <section class="section-card">
          <div class="qa-q" style="font-size:1.05rem;line-height:1.8;margin-bottom:0.9rem">${q.q}</div>
          <div class="mcq-options">
            ${q.opts.map((opt, oi) => {
              let cls = "mcq-opt";
              if (picked === oi) cls += " an-picked";
              return `<button type="button" class="${cls}" data-an-opt="${oi}">${escapeHtml(stripHtml(opt))}</button>`;
            }).join("")}
          </div>
          <div class="fc-start-row" style="margin-top:1.1rem;justify-content:space-between">
            <button type="button" class="btn btn-outline" id="anPrevBtn" ${UI.currentIdx === 0 ? "disabled" : ""}>→ السابق</button>
            ${UI.currentIdx < UI.questions.length - 1
              ? `<button type="button" class="btn btn-primary" id="anNextBtn">التالي ←</button>`
              : `<button type="button" class="btn btn-green" id="anFinishBtn">✓ تسليم الاختبار وتصحيحه</button>`}
          </div>
        </section>
      `;
    }

    if (UI.examFinished && UI.lastResult) {
      const r = UI.lastResult;
      const grade = r.pct >= 90 ? "ممتاز — إتقان عالٍ! 🌟" : r.pct >= 75 ? "جيد جدًّا — مستوى قوي 👍" : r.pct >= 50 ? "مقبول — يحتاج تثبيتًا" : "بداية طيبة — راجع المواضع الضعيفة";
      return `
        <section class="section-card" style="text-align:center;padding:1.8rem 1.2rem">
          <div style="font-size:2.6rem">${r.pct >= 75 ? "🏆" : "📋"}</div>
          <h2 style="border:none;margin:0.2rem 0">${escapeHtml(grade)}</h2>
          <p style="font-size:1.15rem;margin:0.35rem 0"><strong>${toArNum(r.correct)} / ${toArNum(r.total)}</strong> (${toArNum(r.pct)}%)</p>
          ${r.weakTopics.length ? `
            <div class="an-weak-box">
              <div style="font-weight:800;color:#9a3412;margin-bottom:0.45rem">⚠️ المواضع التي تحتاج مراجعة وتثبيتًا:</div>
              <div class="mem-quick-pills" style="justify-content:center">
                ${r.weakTopics.map(t => `<span class="leech-pill" style="cursor:default">${escapeHtml(t.title)} (${toArNum(t.wrong)}/${toArNum(t.total)})</span>`).join("")}
              </div>
              <div style="margin-top:0.75rem">
                <button type="button" class="btn btn-green mem-xs-btn" id="anPinWeakBtn">📌 أضف هذه المواضع إلى قائمة مهامي</button>
              </div>
            </div>
          ` : `<div class="def-box" style="margin-top:0.75rem">ما شاء الله! لا توجد أي أخطاء — كل المواضع متقَنة ١٠٠%!</div>`}
          <div class="fc-start-row" style="justify-content:center;margin-top:1rem">
            <button type="button" class="btn btn-primary" id="anRetakeBtn">🔄 اختبار جديد</button>
            <button type="button" class="btn btn-outline" id="anReviewMistakesToggle">🔍 مراجعة الإجابات والتصحيح</button>
          </div>
          ${UI.feedback ? `<div class="def-box" style="margin-top:0.65rem">${escapeHtml(UI.feedback)}</div>` : ""}
        </section>

        <div id="anMistakesDetail" class="hidden" style="margin-top:0.85rem">
          ${UI.questions.map((q, i) => {
            const p = UI.answers[i];
            const ok = p === q.ans;
            return `
              <div class="section-card" style="padding:0.9rem 1rem;border-right:4px solid ${ok ? "var(--green)" : "#dc2626"}">
                <div style="font-size:0.78rem;color:var(--muted);margin-bottom:0.25rem">${ok ? "✓ صحيح" : "✗ خطأ"} • ${escapeHtml(q.topicTitle)}</div>
                <div style="font-weight:700;margin-bottom:0.4rem">${q.q}</div>
                <div style="font-size:0.86rem">
                  <div><strong>الصواب:</strong> <span style="color:var(--green)">${escapeHtml(stripHtml(q.opts[q.ans]))}</span></div>
                  ${!ok ? `<div><strong>إجابتك:</strong> <span style="color:#b91c1c">${p !== undefined ? escapeHtml(stripHtml(q.opts[p])) : "لم تُجب"}</span></div>` : ""}
                  ${q.exp ? `<div class="qa-ref" style="margin-top:0.35rem">${q.exp}</div>` : ""}
                </div>
              </div>
            `;
          }).join("")}
        </div>
      `;
    }

    return `
      <section class="section-card">
        <h2>🎯 جهّز الاختبار التشخيصي المخصّص</h2>
        <p style="margin-top:0;color:var(--muted)">اختر نطاق الاختبار وعدد الأسئلة — وفي النهاية تحصل على <strong>خريطة نقاط الضعف</strong> وتضيفها تلقائيًّا لخطتك اليومية.</p>
        ${UI.feedback ? `<div class="auth-msg is-err" style="margin-bottom:0.65rem">${escapeHtml(UI.feedback)}</div>` : ""}
        <div class="fc-controls">
          <label class="fc-field">
            <span>مصدر الأسئلة</span>
            <select id="anSourceSel">
              <option value="matn" ${UI.source === "matn" ? "selected" : ""}>أسئلة المتنين (الشاطبية والدرة)</option>
              <option value="buhur" ${UI.source === "buhur" ? "selected" : ""}>تطبيقات البحور الزاخرة (اختيار القراءات)</option>
              <option value="mixed" ${UI.source === "mixed" ? "selected" : ""}>مختلط شامل (المتنين + البحور)</option>
            </select>
          </label>
          ${UI.source === "matn" ? `
            <label class="fc-field">
              <span>النطاق</span>
              <select id="anChSel">
                <option value="all" ${UI.chapterFilter === "all" ? "selected" : ""}>كل الأبواب المكتملة</option>
                ${ready.map(c => `<option value="${c.id}" ${UI.chapterFilter === c.id ? "selected" : ""}>${c.num} — ${c.shortTitle || c.title}</option>`).join("")}
              </select>
            </label>
          ` : ""}
          <label class="fc-field">
            <span>عدد الأسئلة</span>
            <select id="anCountSel">
              ${[10, 15, 20, 30, 50].map(n => `<option value="${n}" ${UI.count === n ? "selected" : ""}>${toArNum(n)} سؤالًا</option>`).join("")}
            </select>
          </label>
          <label class="fc-field">
            <span>المؤقّت</span>
            <select id="anTimerSel">
              <option value="0" ${UI.timerMin === 0 ? "selected" : ""}>بدون وقت</option>
              <option value="10" ${UI.timerMin === 10 ? "selected" : ""}>١٠ دقائق</option>
              <option value="15" ${UI.timerMin === 15 ? "selected" : ""}>١٥ دقيقة</option>
              <option value="30" ${UI.timerMin === 30 ? "selected" : ""}>٣٠ دقيقة</option>
            </select>
          </label>
        </div>
        <div class="fc-start-row">
          <button type="button" class="btn btn-primary" id="anStartExamBtn">▶ ابدأ الاختبار الآن</button>
        </div>
      </section>

      ${hist.length ? `
        <section class="section-card">
          <h2>📜 سجل اختباراتك السابقة (${toArNum(hist.length)})</h2>
          <div class="table-wrap">
            <table class="auth-admin-table">
              <thead><tr><th>التاريخ</th><th>النوع</th><th>النتيجة</th><th>النسبة</th><th>أبرز مواضع المراجعة</th></tr></thead>
              <tbody>
                ${hist.slice(0, 12).map(h => `
                  <tr>
                    <td>${escapeHtml(h.date)}</td>
                    <td>${h.source === "buhur" ? "البحور" : h.source === "mixed" ? "مختلط" : "المتنين"}</td>
                    <td>${toArNum(h.correct)} / ${toArNum(h.total)}</td>
                    <td><strong style="color:${h.pct >= 75 ? "var(--green)" : "var(--copper)"}">${toArNum(h.pct)}%</strong></td>
                    <td><small>${h.weakTopics && h.weakTopics.length ? escapeHtml(h.weakTopics.map(w => w.title).slice(0, 3).join("، ")) : "متقَن ✓"}</small></td>
                  </tr>
                `).join("")}
              </tbody>
            </table>
          </div>
        </section>
      ` : ""}
    `;
  }

  // ---------- التبويب ٢: خريطة الإتقان الحرارية ----------
  function renderMasteryTab() {
    const rd = computeReadiness();
    const matnSum = window.SD_FLASH && window.SD_FLASH.getProgressSummary ? window.SD_FLASH.getProgressSummary() : null;
    const bhSum = window.SD_BUHUR_FLASH && window.SD_BUHUR_FLASH.getProgressSummary ? window.SD_BUHUR_FLASH.getProgressSummary() : null;

    // تجميع أرباع البحور حسب الجزء (1..30) إن أمكن من id (مثل j01-q01)
    const juzMap = {};
    if (bhSum && bhSum.quarters) {
      bhSum.quarters.forEach(q => {
        const m = String(q.id || "").match(/^j(\d+)/i);
        const key = m ? `الجزء ${toArNum(parseInt(m[1], 10))}` : "عام";
        if (!juzMap[key]) juzMap[key] = { label: key, done: 0, total: 0, quarters: 0, doneQ: 0 };
        juzMap[key].done += q.done;
        juzMap[key].total += q.total;
        juzMap[key].quarters += 1;
        if (q.status === "done") juzMap[key].doneQ += 1;
      });
    }
    const juzRows = Object.values(juzMap);

    return `
      <section class="section-card">
        <div class="mem-sec-head">
          <h2>🧭 مؤشّر الجاهزية العام (Readiness Score)</h2>
          <span class="an-score-pill">${toArNum(rd.score)}%</span>
        </div>
        <div class="tracker-bar" style="height:12px;margin:0.5rem 0 0.85rem">
          <div class="tracker-bar-fill" style="width:${rd.score}%;background:linear-gradient(90deg,var(--copper),var(--green))"></div>
        </div>
        <div class="tracker-summary-row" style="margin-bottom:0">
          <div class="tracker-kpi"><div class="tracker-kpi-label">حفظ المتنين (أبيات)</div><div class="tracker-kpi-val">${toArNum(rd.memPct)}% (ش: ${toArNum(rd.shatReached)} • د: ${toArNum(rd.durrahReached)})</div></div>
          <div class="tracker-kpi"><div class="tracker-kpi-label">فلاش كاردز المتنين</div><div class="tracker-kpi-val">${toArNum(rd.matnPct)}% (${toArNum(rd.matnDone)}/${toArNum(rd.matnTotal)})</div></div>
          <div class="tracker-kpi"><div class="tracker-kpi-label">البحور الزاخرة</div><div class="tracker-kpi-val">${toArNum(rd.bhPct)}% (${toArNum(rd.bhDone)}/${toArNum(rd.bhTotal)})</div></div>
          <div class="tracker-kpi"><div class="tracker-kpi-label">متوسط آخر ٥ اختبارات</div><div class="tracker-kpi-val is-done">${rd.examCount ? `${toArNum(rd.avgExam)}%` : "لم تُجرَ بعد"}</div></div>
        </div>
      </section>

      <section class="section-card">
        <h2>🗺️ خريطة الإتقان الحرارية — أبواب المتنين</h2>
        <div class="an-legend">
          <span><i class="an-sw hm-lv0"></i> ٠% لم يُبدأ</span>
          <span><i class="an-sw hm-lv1"></i> ١–٢٩% بداية</span>
          <span><i class="an-sw hm-lv2"></i> ٣٠–٦٤% متوسّط</span>
          <span><i class="an-sw hm-lv3"></i> ٦٥–٩٩% متقدّم</span>
          <span><i class="an-sw hm-lv4"></i> ١٠٠% متقَن</span>
        </div>
        ${matnSum && matnSum.chapters ? `
          <div class="an-heat-grid">
            ${matnSum.chapters.map(ch => `
              <button type="button" class="an-heat-cell ${heatClass(ch.pct)}" data-an-open-ch="${escapeHtml(ch.id)}" title="${escapeHtml(ch.title)}: ${ch.done}/${ch.total} (${ch.pct}%)">
                <strong>${escapeHtml(ch.num)}</strong>
                <span>${toArNum(ch.pct)}%</span>
              </button>
            `).join("")}
          </div>
        ` : `<div class="fc-hint">لا توجد بيانات متاحة بعد.</div>`}
      </section>

      ${juzRows.length ? `
        <section class="section-card">
          <h2>🌊 خريطة الإتقان — البحور الزاخرة (حسب الأجزاء)</h2>
          <div class="an-heat-grid is-wide">
            ${juzRows.map(j => {
              const pct = j.total ? Math.round((j.done / j.total) * 100) : 0;
              return `
                <button type="button" class="an-heat-cell ${heatClass(pct)}" data-an-jump="buhur-flash" title="${escapeHtml(j.label)}: ${j.done}/${j.total} بطاقة (${j.doneQ}/${j.quarters} ربع)">
                  <strong>${escapeHtml(j.label)}</strong>
                  <span>${toArNum(pct)}% • ${toArNum(j.doneQ)}/${toArNum(j.quarters)} ر</span>
                </button>
              `;
            }).join("")}
          </div>
        </section>
      ` : ""}
    `;
  }

  // ---------- التبويب ٣: شهادة إنجاز وتقرير رسمي قابل للطباعة ----------
  function renderCertTab() {
    const rd = computeReadiness();
    const auth = (window.SD_AUTH && window.SD_AUTH.getCurrentUser) ? window.SD_AUTH.getCurrentUser() : { mode: "guest" };
    const userName = (auth.profile && auth.profile.full_name)
      || (auth.user && auth.user.user_metadata && auth.user.user_metadata.full_name)
      || (auth.user && auth.user.email)
      || "طالب القراءات العشر";
    const rankLbl = (window.SD_PLANNER && window.SD_PLANNER.getRankBadge) ? window.SD_PLANNER.getRankBadge() : "🌱 مبتدئ";
    return `
      <div class="fc-start-row no-print" style="margin-bottom:0.85rem">
        <button type="button" class="btn btn-primary" id="anPrintCertBtn">🖨️ طباعة الشهادة / حفظ PDF</button>
      </div>
      <section class="an-cert" id="anCertArea">
        <div class="an-cert-inner">
          <div class="an-cert-kicker">بسم الله الرحمن الرحيم</div>
          <div class="an-cert-sub">منصة الشاطبية والدرة والبحور الزاخرة • تقرير إنجاز وتفوّق</div>
          <h1 class="an-cert-title">شهادة تقدّم وإتقان</h1>
          <p class="an-cert-line">يشهد سجل المتابعة الرقمي بأن الطالب / الطالبة:</p>
          <div class="an-cert-name">${escapeHtml(userName)}</div>
          <div class="an-cert-rank">${escapeHtml(rankLbl)}</div>
          <p class="an-cert-line">قد أحرز في دراسة <strong>القراءات العشر الصغرى</strong> من طريقي الشاطبية والدرة النتائج التالية حتى تاريخ <strong>${escapeHtml(todayStr())}</strong>:</p>
          <div class="an-cert-stats">
            <div><span>مؤشّر الجاهزية العام</span><strong>${toArNum(rd.score)}%</strong></div>
            <div><span>حفظ الشاطبية</span><strong>${toArNum(rd.shatReached)} / ١١٧٣ بيت</strong></div>
            <div><span>حفظ الدرة</span><strong>${toArNum(rd.durrahReached)} / ٢٤١ بيت</strong></div>
            <div><span>بطاقات المتنين</span><strong>${toArNum(rd.matnDone)} / ${toArNum(rd.matnTotal)}</strong></div>
            <div><span>بطاقات البحور</span><strong>${toArNum(rd.bhDone)} / ${toArNum(rd.bhTotal)}</strong></div>
            <div><span>أيام المداومة</span><strong>🔥 ${toArNum(rd.streak)}</strong></div>
          </div>
          <div class="an-cert-foot">
            <div><div>تاريخ الإصدار</div><strong>${escapeHtml(todayStr())}</strong></div>
            <div><div>متوسط آخر الاختبارات</div><strong>${rd.examCount ? `${toArNum(rd.avgExam)}% (${toArNum(rd.examCount)} اختبار)` : "—"}</strong></div>
            <div><div>توقيع الشيخ المقرئ</div><strong style="color:var(--muted)">.........................</strong></div>
          </div>
        </div>
      </section>
    `;
  }

  function render(container) {
    if (container) UI.container = container;
    if (!UI.container) return;
    UI.active = true;

    UI.container.innerHTML = `
      <header class="chapter-header no-print">
        <div class="chapter-kicker">Diagnostic Exam • Mastery Heatmap • Printable Certificate</div>
        <h1>🎓 الاختبار التشخيصي وخريطة الإتقان</h1>
        <p style="margin:0.25rem 0 0;color:var(--muted)">اختبر نفسك في المتنين والبحور، اكتشف مواضع الضعف بدقة، واطبع شهادة تقدّمك لشيخك.</p>
      </header>

      <div class="sub-tabs no-print" style="margin-bottom:0.85rem">
        <button type="button" class="sub-tab ${UI.tab === "exam" ? "active" : ""}" data-an-tab="exam">🎯 الاختبار التشخيصي</button>
        <button type="button" class="sub-tab ${UI.tab === "mastery" ? "active" : ""}" data-an-tab="mastery">🗺️ خريطة الإتقان</button>
        <button type="button" class="sub-tab ${UI.tab === "cert" ? "active" : ""}" data-an-tab="cert">📜 شهادة التقدّم والطباعة</button>
      </div>

      ${UI.tab === "exam" ? renderExamTab()
        : UI.tab === "mastery" ? renderMasteryTab()
        : renderCertTab()}
    `;

    bindEvents();
  }

  function bindEvents() {
    const c = UI.container;
    if (!c) return;

    c.querySelectorAll("[data-an-tab]").forEach(btn => btn.addEventListener("click", () => {
      if (btn.dataset.anTab !== "exam") stopTimer();
      UI.tab = btn.dataset.anTab;
      UI.feedback = "";
      render();
    }));

    const sSel = c.querySelector("#anSourceSel");
    if (sSel) sSel.addEventListener("change", () => { UI.source = sSel.value; render(); });
    const cSel = c.querySelector("#anChSel");
    if (cSel) cSel.addEventListener("change", () => { UI.chapterFilter = cSel.value; });
    const nSel = c.querySelector("#anCountSel");
    if (nSel) nSel.addEventListener("change", () => { UI.count = parseInt(nSel.value, 10) || 15; });
    const tSel = c.querySelector("#anTimerSel");
    if (tSel) tSel.addEventListener("change", () => { UI.timerMin = parseInt(tSel.value, 10) || 0; });

    const stBtn = c.querySelector("#anStartExamBtn");
    if (stBtn) stBtn.addEventListener("click", startExam);
    const cnBtn = c.querySelector("#anCancelExamBtn");
    if (cnBtn) cnBtn.addEventListener("click", () => { stopTimer(); UI.examActive = false; UI.examFinished = false; render(); });

    c.querySelectorAll("[data-an-opt]").forEach(btn => btn.addEventListener("click", () => {
      UI.answers[UI.currentIdx] = parseInt(btn.dataset.anOpt, 10);
      render();
    }));
    const prevB = c.querySelector("#anPrevBtn");
    if (prevB) prevB.addEventListener("click", () => { if (UI.currentIdx > 0) { UI.currentIdx -= 1; render(); } });
    const nextB = c.querySelector("#anNextBtn");
    if (nextB) nextB.addEventListener("click", () => { if (UI.currentIdx < UI.questions.length - 1) { UI.currentIdx += 1; render(); } });
    const finB = c.querySelector("#anFinishBtn");
    if (finB) finB.addEventListener("click", finishExam);

    const rtB = c.querySelector("#anRetakeBtn");
    if (rtB) rtB.addEventListener("click", () => { UI.examFinished = false; UI.feedback = ""; render(); });
    const rvB = c.querySelector("#anReviewMistakesToggle");
    if (rvB) rvB.addEventListener("click", () => {
      const box = c.querySelector("#anMistakesDetail");
      if (box) box.classList.toggle("hidden");
    });
    const pinB = c.querySelector("#anPinWeakBtn");
    if (pinB) {
      pinB.addEventListener("click", () => {
        if (!UI.lastResult || !window.SD_PLANNER || !window.SD_PLANNER.addLeechTask) return;
        UI.lastResult.weakTopics.forEach(t => {
          window.SD_PLANNER.addLeechTask(
            `exam:${t.source}:${t.id}`,
            `مراجعة بعد الاختبار: ${t.title}`,
            `أخطأتَ في ${toArNum(t.wrong)} من ${toArNum(t.total)} سؤالًا`,
            t.source === "buhur" ? "buhur-flash" : "flashcards"
          );
        });
        UI.feedback = "✓ تمت إضافة المواضع الضعيفة إلى قائمة مهامك اليومية!";
        render();
      });
    }

    c.querySelectorAll("[data-an-open-ch]").forEach(btn => btn.addEventListener("click", () => {
      const chId = btn.dataset.anOpenCh;
      const item = document.querySelector(`.nav-item[data-ch="${chId}"]`);
      if (item) item.click();
    }));
    c.querySelectorAll("[data-an-jump]").forEach(btn => btn.addEventListener("click", () => {
      const nav = document.querySelector(`[data-view="${btn.dataset.anJump}"]`);
      if (nav) nav.click();
    }));

    const prBtn = c.querySelector("#anPrintCertBtn");
    if (prBtn) prBtn.addEventListener("click", () => {
      document.body.classList.remove("print-study-only", "print-all-mode");
      setTimeout(() => window.print(), 100);
    });
  }

  window.SD_ANALYTICS = {
    render(container) {
      UI.active = true;
      render(container);
    },
    deactivate() {
      UI.active = false;
      stopTimer();
    },
    computeReadiness
  };
})();
