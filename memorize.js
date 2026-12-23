/* =====================================================================
   قسم حفظ ومراجعة المتن (الشاطبية والدرة) — تكرار تراكمي + مراجعة ما حُفظ
   - يستخرج تلقائيًا جميع الأبيات المضمّنة في المذكرة (مع دمج الأبيات المقسمة)
   - يدعم إضافة أبيات مخصّصة من خارج المذكرة (تُحفظ في localStorage)
   - خطة يومية مرنة: حدّد عدد أبيات الشاطبية وعدد أبيات الدرة (مثل ٢ + ٢)
   - سُلّم التكرار التراكمي المطلوب:
       البيت ١ وحده (× N) ← البيت ٢ وحده (× N) ← الربط ١+٢ (× M)
       ← البيت ٣ وحده (× N) ← الربط ١+٢+٣ (× M) ← وهكذا
   - مراجعة ما وصلت إليه: تحديد آخر بيت محفوظ، اختبار وتسميع، ووسم الأبيات
     التي تحتاج تثبيتًا، أو إعادة التدريب بالتكرار التراكمي.
   - يعمل أوفلاين بالكامل (file://) ويحفظ التقدّم في localStorage.
   ===================================================================== */

(function () {
  const STATE_KEY = "sd_mem_state_v1";
  const CUSTOM_KEY = "sd_mem_custom_v1";

  const TOTAL_MATN = { shat: 1173, durrah: 241 };
  const MATN_LABEL = { shat: "الشاطبية", durrah: "الدرة" };

  // ---------- أدوات مساعدة ----------
  function toArNum(n) {
    return String(n).replace(/\d/g, d => "٠١٢٣٤٥٦٧٨٩"[d]);
  }
  function fromArNum(s) {
    const map = { "٠": "0", "١": "1", "٢": "2", "٣": "3", "٤": "4", "٥": "5", "٦": "6", "٧": "7", "٨": "8", "٩": "9" };
    const clean = String(s || "").replace(/[٠-٩]/g, ch => map[ch] || ch).replace(/[^\d]/g, "");
    return clean ? parseInt(clean, 10) : 0;
  }
  function todayStr() {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  }
  function yesterdayStr() {
    const d = new Date();
    d.setDate(d.getDate() - 1);
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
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
      .replace(/\s+/g, " ")
      .trim()
      .toLowerCase();
  }
  function vKey(matn, num) {
    return `${matn}:${num}`;
  }
  function clampInt(val, min, max, fallback) {
    const n = parseInt(val, 10);
    if (isNaN(n)) return fallback;
    return Math.max(min, Math.min(max, n));
  }
  function firstWords(text, count) {
    const words = String(text || "").trim().split(/\s+/).filter(Boolean);
    return words.slice(0, count).join(" ");
  }
  function formatRanges(nums) {
    if (!nums.length) return "لا توجد أبيات";
    const sorted = Array.from(new Set(nums)).sort((a, b) => a - b);
    const parts = [];
    let start = sorted[0];
    let prev = sorted[0];
    for (let i = 1; i < sorted.length; i++) {
      if (sorted[i] === prev + 1) {
        prev = sorted[i];
      } else {
        parts.push(start === prev ? toArNum(start) : `${toArNum(start)}–${toArNum(prev)}`);
        start = prev = sorted[i];
      }
    }
    parts.push(start === prev ? toArNum(start) : `${toArNum(start)}–${toArNum(prev)}`);
    return parts.join("، ");
  }
  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  // ---------- صوت تنبيه خفيف (بدون ملفات خارجية) ----------
  function playChime(type) {
    const st = loadState();
    if (!st.prefs.sound) return;
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      const ctx = new AC();
      const notes = type === "finish" ? [523.25, 659.25, 783.99] : [587.33, 880];
      notes.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sine";
        osc.frequency.value = freq;
        gain.gain.setValueAtTime(0.0001, ctx.currentTime + idx * 0.11);
        gain.gain.exponentialRampToValueAtTime(0.08, ctx.currentTime + idx * 0.11 + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + idx * 0.11 + 0.28);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(ctx.currentTime + idx * 0.11);
        osc.stop(ctx.currentTime + idx * 0.11 + 0.3);
      });
      setTimeout(() => { try { ctx.close(); } catch {} }, 750);
    } catch {}
  }

  // ---------- التخزين المحلي ----------
  function defaultState() {
    return {
      reached: { shat: 0, durrah: 0 },
      status: {}, // "shat:1" => { state: "memorized"|"mastered"|"weak", reps: 0, reviews: 0, lastDate: "" }
      prefs: {
        useShat: true,
        useDurrah: true,
        shatCount: 2,
        durrahCount: 2,
        shatStart: 1,
        durrahStart: 1,
        perVerseReps: 5,
        linkReps: 3,
        combineMode: "separate", // separate | combined
        autoAdvance: true,
        hideLastRep: false,
        sound: true,
        reviewMatn: "both", // both | shat | durrah
        reviewScope: "all", // all | last | range | weak
        reviewLastN: 10,
        dailyRevCount: 100,
        dailyRevMatn: "shat", // shat | durrah | both
        dailyRevCursorShat: 1,
        dailyRevCursorDurrah: 1,
        customRevMatn: "shat",
        customRevInput: "",
        customRevPerReps: 3,
        customRevLinkReps: 3,
        reviewShatFrom: 1,
        reviewShatTo: 10,
        reviewDurrahFrom: 1,
        reviewDurrahTo: 10,
        reviewShuffle: false
      },
      stats: {
        todayDate: todayStr(),
        repsToday: 0,
        reviewsToday: 0,
        sessions: 0,
        streak: 0,
        lastDate: ""
      }
    };
  }

  let MEM_STATE = null;
  function loadState() {
    if (MEM_STATE) return MEM_STATE;
    const def = defaultState();
    try {
      const raw = JSON.parse(localStorage.getItem(STATE_KEY) || "null");
      if (raw && typeof raw === "object") {
        MEM_STATE = {
          reached: { shat: clampInt(raw.reached && raw.reached.shat, 0, TOTAL_MATN.shat, 0), durrah: clampInt(raw.reached && raw.reached.durrah, 0, TOTAL_MATN.durrah, 0) },
          status: (raw.status && typeof raw.status === "object") ? raw.status : {},
          prefs: Object.assign({}, def.prefs, raw.prefs || {}),
          stats: Object.assign({}, def.stats, raw.stats || {})
        };
      } else {
        MEM_STATE = def;
      }
    } catch {
      MEM_STATE = def;
    }
    return MEM_STATE;
  }

  function saveState() {
    try { localStorage.setItem(STATE_KEY, JSON.stringify(loadState())); } catch {}
    updateBadge();
  }

  function loadCustomVerses() {
    try {
      const arr = JSON.parse(localStorage.getItem(CUSTOM_KEY) || "[]");
      return Array.isArray(arr) ? arr : [];
    } catch {
      return [];
    }
  }
  function saveCustomVerses(arr) {
    try { localStorage.setItem(CUSTOM_KEY, JSON.stringify(arr)); } catch {}
    VERSE_CACHE = null;
  }

  function bumpDailyStat(repsDelta, reviewsDelta, sessionDone) {
    const st = loadState();
    const t = todayStr();
    if (st.stats.todayDate !== t) {
      st.stats.streak = (st.stats.lastDate === yesterdayStr()) ? (st.stats.streak + 1) : 1;
      st.stats.todayDate = t;
      st.stats.repsToday = 0;
      st.stats.reviewsToday = 0;
    } else if (st.stats.streak === 0 && (repsDelta > 0 || reviewsDelta > 0 || sessionDone)) {
      st.stats.streak = 1;
    }
    st.stats.repsToday += repsDelta || 0;
    st.stats.reviewsToday += reviewsDelta || 0;
    if (sessionDone) st.stats.sessions += 1;
    st.stats.lastDate = t;
    saveState();
  }

  // ---------- استخراج الأبيات من جميع الأبواب + دمج المقسّمة والمخصّصة ----------
  let VERSE_CACHE = null;

  function cleanText(s) {
    return String(s || "").replace(/\s+/g, " ").trim();
  }

  function extractVerses(forceRefresh) {
    if (VERSE_CACHE && !forceRefresh) return VERSE_CACHE;
    const maps = { shat: new Map(), durrah: new Map() };
    const temp = document.createElement("div");

    (window.SD_CHAPTERS || []).forEach(ch => {
      if (ch.status !== "ready") return;
      (ch.sections || []).forEach(sec => {
        if (!sec.html || sec.html.indexOf("verse-block") === -1) return;
        temp.innerHTML = sec.html;
        temp.querySelectorAll(".verse-block").forEach(block => {
          const isDurrah = block.classList.contains("durrah");
          const isShat = block.classList.contains("shatibiyyah");
          if (!isDurrah && !isShat) return;
          const matn = isDurrah ? "durrah" : "shat";
          const labelSpans = block.querySelectorAll(".verse-label span");
          const blockTitle = labelSpans[0] ? cleanText(labelSpans[0].textContent) : sec.title;

          block.querySelectorAll(".verse-row").forEach(row => {
            const numEl = row.querySelector(".verse-num");
            if (!numEl) return;
            const num = fromArNum(numEl.textContent);
            if (!num) return;

            const hemEls = Array.from(row.querySelectorAll(".hemistich"));
            const nonMuted = [];
            const muted = [];
            hemEls.forEach(h => {
              const stAttr = (h.getAttribute("style") || "").replace(/\s+/g, "");
              const txt = cleanText(h.textContent);
              if (!txt) return;
              if (stAttr.indexOf("muted") !== -1) muted.push(txt);
              else nonMuted.push(txt);
            });

            let h1 = "";
            let h2 = "";
            if (nonMuted.length >= 2) {
              h1 = nonMuted[0];
              h2 = nonMuted.slice(1).join(" ");
            } else if (nonMuted.length === 1) {
              // بيت مقسّم مثل الدرة ١٠ أو ٤٦ — نحدد هل الشطر الصحيح صدر أم عجز من موقعه
              const firstHem = hemEls[0];
              const isFirstMuted = firstHem && (firstHem.getAttribute("style") || "").indexOf("muted") !== -1;
              if (isFirstMuted) h2 = nonMuted[0];
              else h1 = nonMuted[0];
            } else if (hemEls.length >= 1) {
              h1 = cleanText(hemEls[0].textContent);
              h2 = hemEls[1] ? cleanText(hemEls[1].textContent) : "";
            }

            const existing = maps[matn].get(num);
            if (!existing) {
              maps[matn].set(num, {
                matn,
                num,
                h1,
                h2,
                h1Real: !!h1 && nonMuted.length > 0 && !(hemEls[0] && (hemEls[0].getAttribute("style") || "").indexOf("muted") !== -1 && nonMuted.length === 1),
                h2Real: !!h2 && nonMuted.length > 0 && (nonMuted.length >= 2 || (hemEls[0] && (hemEls[0].getAttribute("style") || "").indexOf("muted") !== -1)),
                chId: ch.id,
                chNum: ch.num,
                chTitle: ch.shortTitle || ch.title,
                secTitle: blockTitle,
                note: muted.join(" "),
                custom: false
              });
            } else {
              // دمج الأبيات المقسّمة (مثل الدرة ١٠ و ٤٦)
              if (h1 && !existing.h1) { existing.h1 = h1; existing.h1Real = true; }
              if (h2 && !existing.h2) { existing.h2 = h2; existing.h2Real = true; }
              if (existing.h1 && existing.h2) existing.note = "";
            }
          });
        });
      });
    });

    // دمج الأبيات المخصّصة التي أضافها المستخدم
    loadCustomVerses().forEach(cv => {
      if (!cv || (cv.matn !== "shat" && cv.matn !== "durrah")) return;
      const num = parseInt(cv.num, 10);
      if (!num) return;
      maps[cv.matn].set(num, {
        matn: cv.matn,
        num,
        h1: cleanText(cv.h1),
        h2: cleanText(cv.h2),
        chId: "custom",
        chNum: "★",
        chTitle: "أبيات مضافة",
        secTitle: cv.title || "أبيات أضفتها بنفسك",
        note: "",
        custom: true
      });
    });

    const sortByNum = m => Array.from(m.values()).sort((a, b) => a.num - b.num);
    const shat = sortByNum(maps.shat);
    const durrah = sortByNum(maps.durrah);
    const result = {
      shat,
      durrah,
      byKey: new Map([...shat, ...durrah].map(v => [vKey(v.matn, v.num), v]))
    };
    // لا نخزّن نتيجة فارغة في الكاش تحسّبًا لتأخر تحميل ملفات الأبواب
    if (shat.length > 0 || durrah.length > 0) {
      VERSE_CACHE = result;
    }
    return result;
  }

  function getNextAvailableStart(matn, afterNum) {
    const db = extractVerses();
    const list = db[matn] || [];
    const next = list.find(v => v.num > afterNum);
    return next ? next.num : Math.min(TOTAL_MATN[matn], (afterNum || 0) + 1);
  }

  function getVersesFromStart(matn, startNum, count) {
    if (count <= 0) return [];
    const db = extractVerses();
    const start = clampInt(startNum, 1, TOTAL_MATN[matn], 1);
    const out = [];
    for (let i = 0; i < count; i++) {
      const n = start + i;
      if (n > TOTAL_MATN[matn]) break;
      const found = db.byKey.get(vKey(matn, n));
      if (found) {
        out.push(found);
      } else {
        // وضع المرافق للمصحف/المتن الورقي للأبيات غير المضمّنة بعد (مثل البيت ٦٨٠ أو ١٠٤)
        out.push({
          matn,
          num: n,
          h1: `البيت ${toArNum(n)} من متن ${MATN_LABEL[matn]}`,
          h2: "اقرأ البيت من نسختك ثم سجّل التكرار أدناه",
          chId: "companion",
          chNum: "•",
          chTitle: "متابعة الحفظ",
          secTitle: "وضع العداد التراكمي",
          note: "هذا البيت خارج الأبيات المضمّنة نصًّا في الصفحة، لكن العداد وحفظ موضعك يعملان كاملين!",
          custom: false,
          placeholder: true
        });
      }
    }
    return out;
  }

  function parseCustomVerseNums(raw, maxNum) {
    const arMap = { "٠": "0", "١": "1", "٢": "2", "٣": "3", "٤": "4", "٥": "5", "٦": "6", "٧": "7", "٨": "8", "٩": "9" };
    const clean = String(raw || "")
      .replace(/[٠-٩]/g, ch => arMap[ch] || ch)
      .replace(/[،؛;/|]+/g, ",")
      .replace(/[–—ـ]/g, "-");
    const nums = new Set();
    clean.split(/[\s,]+/).filter(Boolean).forEach(tok => {
      const m = tok.match(/^(\d+)-(\d+)$/);
      if (m) {
        const a = Math.max(1, Math.min(maxNum, parseInt(m[1], 10)));
        const b = Math.max(1, Math.min(maxNum, parseInt(m[2], 10)));
        const lo = Math.min(a, b);
        const hi = Math.min(Math.max(a, b), lo + 40); // حد أمان ٤٠ بيتًا في الجلسة
        for (let i = lo; i <= hi; i++) nums.add(i);
      } else if (/^\d+$/.test(tok)) {
        const n = parseInt(tok, 10);
        if (n >= 1 && n <= maxNum) nums.add(n);
      }
    });
    return Array.from(nums).sort((a, b) => a - b);
  }

  function getVersesByNums(matn, nums) {
    const db = extractVerses();
    return nums.map(n => {
      const found = db.byKey.get(vKey(matn, n));
      if (found) return found;
      return {
        matn,
        num: n,
        h1: `البيت ${toArNum(n)} من متن ${MATN_LABEL[matn]}`,
        h2: "اقرأ البيت من نسختك ثم سجّل التكرار والربط أدناه",
        chId: "companion",
        chNum: "•",
        chTitle: "مراجعة مخصّصة",
        secTitle: "أبيات منسية — تكرار وربط",
        note: "هذا البيت خارج الأبيات المضمّنة نصًّا، ويعمل معك بالتكرار التراكمي والربط تمامًا كالحفظ الجديد!",
        custom: false,
        placeholder: true
      };
    });
  }

  function getDailyRevRanges(st) {
    const p = st.prefs;
    const perDay = clampInt(p.dailyRevCount, 1, TOTAL_MATN.shat, 100);
    const makeRange = (matn, cursor) => {
      const maxR = st.reached[matn] || 0;
      if (maxR <= 0) return null;
      const start = (cursor >= 1 && cursor <= maxR) ? cursor : 1;
      const end = Math.min(maxR, start + perDay - 1);
      return { matn, start, end, count: end - start + 1, max: maxR };
    };
    const out = [];
    if (p.dailyRevMatn === "shat" || p.dailyRevMatn === "both") {
      const r = makeRange("shat", p.dailyRevCursorShat);
      if (r) out.push(r);
    }
    if (p.dailyRevMatn === "durrah" || p.dailyRevMatn === "both") {
      const r = makeRange("durrah", p.dailyRevCursorDurrah);
      if (r) out.push(r);
    }
    return out;
  }

  // ---------- بناء سُلّم التكرار التراكمي ----------
  function buildLadderForList(verses, perVerseReps, linkReps) {
    const steps = [];
    for (let i = 0; i < verses.length; i++) {
      const v = verses[i];
      const matnName = MATN_LABEL[v.matn];
      steps.push({
        type: "solo",
        matn: v.matn,
        verses: [v],
        target: perVerseReps,
        shortLabel: `${v.matn === "shat" ? "ش" : "د"} ${toArNum(v.num)}`,
        title: `${matnName} — البيت ${toArNum(v.num)} وحده`,
        subtitle: `كرّر هذا البيت ${toArNum(perVerseReps)} مرات لإتقانه`
      });
      if (i >= 1) {
        const group = verses.slice(0, i + 1);
        const sameMatn = group.every(x => x.matn === group[0].matn);
        const rangeLbl = sameMatn
          ? `${toArNum(group[0].num)}–${toArNum(group[group.length - 1].num)}`
          : `١–${toArNum(group.length)}`;
        steps.push({
          type: "link",
          matn: sameMatn ? group[0].matn : "mixed",
          verses: group,
          target: linkReps,
          shortLabel: `ربط ${sameMatn ? (group[0].matn === "shat" ? "ش " : "د ") : ""}${rangeLbl}`,
          title: i === 1
            ? `الربط: ${sameMatn ? matnName + " — " : ""}البيتان معًا (${rangeLbl})`
            : `الربط التراكمي: ${sameMatn ? matnName + " — " : ""}${toArNum(group.length)} أبيات معًا (${rangeLbl})`,
          subtitle: `اجمع الأبيات السابقة واقرأها متصلة ${toArNum(linkReps)} مرات`
        });
      }
    }
    return steps;
  }

  function buildSessionPlan(shatVerses, durrahVerses, prefs) {
    const perV = clampInt(prefs.perVerseReps, 1, 50, 5);
    const linkR = clampInt(prefs.linkReps, 1, 50, 3);
    if (prefs.combineMode === "combined") {
      return buildLadderForList([...shatVerses, ...durrahVerses], perV, linkR);
    }
    return [
      ...buildLadderForList(shatVerses, perV, linkR),
      ...buildLadderForList(durrahVerses, perV, linkR)
    ];
  }

  // ---------- عرض شريط البيت مع دعم الإخفاء للتسميع ----------
  function maskWordHtml(word) {
    const clean = word.trim();
    const len = Math.max(3, Math.min(8, Math.round(clean.replace(/[\u064B-\u065F\u0670]/g, "").length)));
    return `<span class="mem-blank">${"ـ".repeat(len)}</span>`;
  }

  function formatHemistich(text, mode) {
    if (!text) return `<span class="mem-muted-missing">—</span>`;
    if (mode === "full") return escapeHtml(text);
    if (mode === "hide") {
      return `<span class="mem-hidden-line">اضغط لإظهار الشطر عند التسميع</span>`;
    }
    if (mode === "first") {
      const words = text.trim().split(/\s+/).filter(Boolean);
      if (!words.length) return "";
      return `${escapeHtml(words[0])} ${words.slice(1).map(maskWordHtml).join(" ")}`;
    }
    return escapeHtml(text);
  }

  function renderVerseBox(v, opts) {
    const mode = opts.mode || "full"; // full | sadr | first | hide
    const peeked = opts.peeked || false;
    const isDurrah = v.matn === "durrah";
    const h1Mode = peeked ? "full" : (mode === "sadr" ? "full" : mode);
    const h2Mode = peeked ? "full" : (mode === "sadr" ? "hide" : mode);
    const key = vKey(v.matn, v.num);
    const canPeek = mode !== "full";

    return `
      <div class="mem-verse-row ${isDurrah ? "is-durrah" : "is-shat"} ${canPeek ? "is-peekable" : ""}" data-peek-key="${key}">
        <div class="mem-vbadge ${isDurrah ? "durrah" : "shat"}">
          <span>${isDurrah ? "درة" : "ش"}</span>
          <strong>${toArNum(v.num)}</strong>
        </div>
        <div class="mem-vtext">
          <div class="mem-hem">${formatHemistich(v.h1, h1Mode)}</div>
          <div class="mem-hem mem-hem-2">${formatHemistich(v.h2, h2Mode)}</div>
          ${v.note && (!v.h1 || !v.h2) ? `<div class="mem-vnote">${escapeHtml(v.note)}</div>` : ""}
        </div>
        ${canPeek ? `<span class="mem-peek-tag">${peeked ? "إخفاء" : "كشف"}</span>` : ""}
      </div>
    `;
  }

  // ---------- حالة الواجهة والجلسة ----------
  const UI = {
    container: null,
    active: false,
    tab: "memorize",       // memorize | review | library
    mode: "idle",          // idle | ladder | ladder-done | quiz | quiz-done
    sessionSource: "new",  // new | review
    ladder: {
      steps: [],
      stepIdx: 0,
      repCount: 0,
      totalRepsDone: 0,
      displayMode: "full", // full | sadr | first | hide
      peeked: {},
      shatVerses: [],
      durrahVerses: [],
      prevReached: null,
      newReached: null,
      toast: ""
    },
    quiz: {
      queue: [],
      total: 0,
      done: 0,
      mastered: 0,
      weak: [],
      reveal: "hidden",    // hidden | first | sadr | full
      requeueWeak: true
    },
    reviewListFilter: "all", // all | shat | durrah | weak | mastered
    dailyRevSession: null, // { ranges: [], doneIdx: {} }
    libMatn: "shat",
    libSearch: "",
    customMsg: "",
    reachedMsg: "",
    keyBound: false
  };

  function getSavedStats() {
    const st = loadState();
    const db = extractVerses();
    const shatReached = st.reached.shat;
    const durrahReached = st.reached.durrah;
    const savedKeys = new Set();
    db.shat.forEach(v => { if (v.num <= shatReached) savedKeys.add(vKey("shat", v.num)); });
    db.durrah.forEach(v => { if (v.num <= durrahReached) savedKeys.add(vKey("durrah", v.num)); });
    Object.keys(st.status).forEach(k => {
      if (db.byKey.has(k) && (st.status[k].state === "memorized" || st.status[k].state === "mastered" || st.status[k].state === "weak")) {
        savedKeys.add(k);
      }
    });
    let mastered = 0;
    let weak = 0;
    savedKeys.forEach(k => {
      const s = st.status[k];
      if (s && s.state === "mastered") mastered++;
      else if (s && s.state === "weak") weak++;
    });
    return {
      shatReached,
      durrahReached,
      shatTotalAvail: db.shat.length,
      durrahTotalAvail: db.durrah.length,
      totalSaved: savedKeys.size,
      mastered,
      weak,
      repsToday: st.stats.todayDate === todayStr() ? st.stats.repsToday : 0,
      reviewsToday: st.stats.todayDate === todayStr() ? st.stats.reviewsToday : 0,
      streak: st.stats.streak || 0
    };
  }

  function updateBadge() {
    const badge = document.getElementById("memBadge");
    if (!badge) return;
    const st = loadState();
    const total = (st.reached.shat || 0) + (st.reached.durrah || 0);
    badge.textContent = toArNum(total);
  }

  // ---------- الرندر الرئيسي ----------
  function render(container) {
    if (container) UI.container = container;
    if (!UI.container) return;
    UI.active = true;

    bindGlobalKeys();
    const s = getSavedStats();

    let inner = `
      <header class="chapter-header mem-header">
        <div class="chapter-kicker">الحفظ التراكمي والمراجعة الذكية • بدون إنترنت</div>
        <h1>📿 حفظ ومراجعة المتن (الشاطبية والدرة)</h1>
        <p class="mem-head-desc">حدّد أين وصلت، واختر عدد أبيات الشاطبية وعدد أبيات الدرة وتكرار كل بيت — وسيتولّى النظام تقسيم الحفظ بالسُلّم التراكمي: <strong>الأول وحده ← الثاني وحده ← الأول والثاني معًا ← الثالث وحده ← الثلاثة معًا</strong>.</p>
        <div class="mem-top-stats">
          <span class="mem-pill shat">الشاطبية: وصلت إلى <strong>${toArNum(s.shatReached)}</strong> <small>(متاح ${toArNum(s.shatTotalAvail)} بيت)</small></span>
          <span class="mem-pill durrah">الدرة: وصلت إلى <strong>${toArNum(s.durrahReached)}</strong> <small>(متاح ${toArNum(s.durrahTotalAvail)} بيت)</small></span>
          <span class="mem-pill green">تكرارات اليوم: <strong>${toArNum(s.repsToday)}</strong></span>
          ${s.weak > 0 ? `<span class="mem-pill copper">يحتاج تثبيت: <strong>${toArNum(s.weak)}</strong></span>` : ""}
        </div>
      </header>
      ${(s.shatReached >= TOTAL_MATN.shat || s.durrahReached >= TOTAL_MATN.durrah) ? `
        <div class="def-box" style="margin-bottom:0.85rem;border-right:5px solid var(--green)">
          <strong>🎓 مبارك الختم!</strong>
          ${s.shatReached >= TOTAL_MATN.shat ? " أتممتَ متن <strong>الشاطبية (١١٧٣/١١٧٣)</strong> وتحوّلت خطتك تلقائيًّا إلى <strong>خطة المراجعة الدورية</strong>!" : ""}
          ${s.durrahReached >= TOTAL_MATN.durrah ? " أتممتَ متن <strong>الدرة (٢٤١/٢٤١)</strong> وتحوّلت خطتك تلقائيًّا إلى <strong>خطة المراجعة الدورية</strong>!" : ""}
        </div>
      ` : ""}

      <div class="sub-tabs mem-tabs no-print">
        <button class="sub-tab ${UI.tab === "memorize" ? "active" : ""}" data-mem-tab="memorize">📿 الحفظ الجديد (التكرار التراكمي)</button>
        <button class="sub-tab ${UI.tab === "review" ? "active" : ""}" data-mem-tab="review">🔁 مراجعة ما حفظته ${s.totalSaved ? `<span class="mem-tab-count">${toArNum(s.totalSaved)}</span>` : ""}</button>
        <button class="sub-tab ${UI.tab === "library" ? "active" : ""}" data-mem-tab="library">📜 تصفّح المتن وإضافة أبيات</button>
      </div>
    `;

    if (UI.mode === "ladder") inner += renderLadderPlayer();
    else if (UI.mode === "ladder-done") inner += renderLadderDone();
    else if (UI.mode === "quiz") inner += renderQuizPlayer();
    else if (UI.mode === "quiz-done") inner += renderQuizDone();
    else if (UI.mode === "daily-rev") inner += renderDailyRevPlayer();
    else if (UI.tab === "memorize") inner += renderMemorizeSetup();
    else if (UI.tab === "review") inner += renderReviewTab();
    else inner += renderLibraryTab();

    UI.container.innerHTML = inner;
    bindEvents();
    updateBadge();
  }

  function renderDailyAndCustomRevCard(st, p) {
    const dailyRanges = getDailyRevRanges(st);
    const dailyTotalCount = dailyRanges.reduce((acc, r) => acc + r.count, 0);
    const shatCnt = st.reached.shat > 0 ? Math.min(clampInt(p.dailyRevCount, 1, TOTAL_MATN.shat, 100), st.reached.shat) : clampInt(p.dailyRevCount, 1, TOTAL_MATN.shat, 100);
    const durrahCnt = st.reached.durrah > 0 ? Math.min(clampInt(p.dailyRevCount, 1, TOTAL_MATN.durrah, 100), st.reached.durrah) : Math.min(clampInt(p.dailyRevCount, 1, TOTAL_MATN.durrah, 100), TOTAL_MATN.durrah);
    return `
      <section class="section-card" style="border-right:5px solid var(--green)">
        <div class="mem-sec-head">
          <h2>🔁 ورد المراجعة اليومي (حدّد عدد الأبيات: ١٠٠ أو أقل أو أكثر!)</h2>
        </div>
        <div class="fc-controls" style="align-items:flex-end">
          <label class="fc-field">
            <span>المتن</span>
            <select id="memDailyRevMatn">
              <option value="shat" ${p.dailyRevMatn === "shat" ? "selected" : ""}>الشاطبية فقط</option>
              <option value="durrah" ${p.dailyRevMatn === "durrah" ? "selected" : ""}>الدرة فقط</option>
              <option value="both" ${p.dailyRevMatn === "both" ? "selected" : ""}>الشاطبية والدرة معًا</option>
            </select>
          </label>
          <label class="fc-field">
            <span>عدد أبيات المراجعة يوميًّا</span>
            <input type="number" min="1" max="${TOTAL_MATN.shat}" id="memDailyRevCount" value="${p.dailyRevCount || 100}">
          </label>
          <div class="mem-quick-pills" style="margin:0;padding-bottom:0.35rem">
            ${[20, 50, 100, 150, 200].map(n => `<button type="button" class="mem-chip ${(p.dailyRevCount || 100) === n ? "active" : ""}" data-set-dailyrev="${n}">${toArNum(n)}</button>`).join("")}
          </div>
        </div>
        <div class="mem-start-actions" style="justify-content:flex-start;flex-wrap:wrap;margin-top:0.65rem">
          <button type="button" class="btn btn-primary" id="memStartDailyRevShatBtn">🔁 ابدأ مراجعة الشاطبية (${toArNum(shatCnt)} بيت)</button>
          <button type="button" class="btn btn-outline" id="memStartDailyRevDurrahBtn">🔁 ابدأ مراجعة الدرة (${toArNum(durrahCnt)} بيت)</button>
          ${dailyRanges.length ? `<button type="button" class="btn btn-green" id="memStartDailyRevBtn">🔁 ابدأ ورد المراجعة المختار (${toArNum(dailyTotalCount)} بيت)</button>` : ""}
          ${dailyRanges.length ? `<button type="button" class="btn btn-outline mem-sm-btn" id="memResetDailyRevCursor">↺ ابدأ العدّ من البيت ١</button>` : ""}
        </div>
        ${dailyRanges.length ? `
          <div class="def-box" style="margin:0.65rem 0 0">
            <strong>ورد مراجعة اليوم:</strong>
            ${dailyRanges.map(r => `<strong>${MATN_LABEL[r.matn]}:</strong> من البيت <strong>${toArNum(r.start)}</strong> إلى <strong>${toArNum(r.end)}</strong> (${toArNum(r.count)} بيتًا من أصل ${toArNum(r.max)})`).join(" • ")}
          </div>
        ` : `
          <div class="warn-box" style="margin:0.65rem 0 0">اكتب رقم <strong>«آخر بيت حفظته (وصلت إلى)»</strong> بالأعلى (مثل ٦٨٠ في الشاطبية أو ١٠٤ في الدرة) ثم اضغط زر المراجعة مباشرةً أو اضغط <strong>«حفظ وتحديث»</strong>.</div>
        `}

        <hr style="border:none;border-top:1px dashed var(--border);margin:1rem 0">
        <div class="mem-sec-head" style="margin-bottom:0.5rem">
          <h3 style="margin:0;color:var(--navy)">🎯 مراجعة مخصّصة لأبيات نسيتها (بالتكرار والربط مثل الحفظ الجديد!)</h3>
        </div>
        <div class="fc-controls" style="align-items:flex-end">
          <label class="fc-field">
            <span>المتن</span>
            <select id="memCustomRevMatn">
              <option value="shat" ${p.customRevMatn === "shat" ? "selected" : ""}>الشاطبية</option>
              <option value="durrah" ${p.customRevMatn === "durrah" ? "selected" : ""}>الدرة</option>
            </select>
          </label>
          <label class="fc-field" style="flex:1;min-width:210px">
            <span>أرقام الأبيات المنسية (مثال: <code>15, 22, 40-43</code>)</span>
            <input type="text" id="memCustomRevInput" value="${escapeHtml(p.customRevInput || "")}" placeholder="مثال: 15, 22, 40-43 أو ١٥، ٢٢">
          </label>
          <label class="fc-field" style="width:120px">
            <span>تكرار كل بيت</span>
            <input type="number" min="1" max="30" id="memCustomRevPer" value="${p.customRevPerReps || 3}">
          </label>
          <label class="fc-field" style="width:120px">
            <span>تكرار الربط</span>
            <input type="number" min="1" max="30" id="memCustomRevLink" value="${p.customRevLinkReps || 3}">
          </label>
        </div>
        <div class="mem-start-actions" style="justify-content:flex-start;flex-wrap:wrap;margin-top:0.55rem">
          <button type="button" class="btn btn-primary" id="memStartCustomRevBtn">🎯 ابدأ المراجعة المخصّصة بالربط (مثل الجديد)</button>
          <button type="button" class="btn btn-outline" id="memPinCustomRevTaskBtn">📌 أضف الأبيات لقائمة مهامي (أبيات منسية)</button>
        </div>
      </section>
    `;
  }

  // ---------- التبويب ١: إعداد جلسة الحفظ التراكمي ----------
  function renderMemorizeSetup() {
    const st = loadState();
    const p = st.prefs;
    const db = extractVerses();

    const shatVerses = p.useShat ? getVersesFromStart("shat", p.shatStart, p.shatCount) : [];
    const durrahVerses = p.useDurrah ? getVersesFromStart("durrah", p.durrahStart, p.durrahCount) : [];
    const plan = buildSessionPlan(shatVerses, durrahVerses, p);
    const totalReps = plan.reduce((acc, s) => acc + s.target, 0);

    const shatNextHint = getNextAvailableStart("shat", st.reached.shat);
    const durrahNextHint = getNextAvailableStart("durrah", st.reached.durrah);
    const dailyRanges = getDailyRevRanges(st);
    const dailyTotalCount = dailyRanges.reduce((acc, r) => acc + r.count, 0);

    return `
      <section class="section-card">
        <div class="mem-sec-head">
          <h2>١) أين وصلت في حفظك؟ + ورد اليوم (الشاطبية والدرة)</h2>
          <button class="btn btn-outline mem-sm-btn" id="memSyncFromReached">↺ ابدأ مما وصلت إليه</button>
        </div>

        <div class="mem-plan-grid">
          <div class="mem-matn-card shat ${p.useShat ? "" : "is-off"}">
            <div class="mem-matn-head">
              <label class="mem-switch-label">
                <input type="checkbox" id="memUseShat" ${p.useShat ? "checked" : ""}>
                <span>متن الشاطبية</span>
              </label>
              <span class="mem-reach-tag">وصلت إلى: ${toArNum(st.reached.shat)}</span>
            </div>
            <div class="mem-fields-row">
              <label class="fc-field">
                <span>آخر بيت حفظته (وصلت إلى)</span>
                <input type="number" min="0" max="${TOTAL_MATN.shat}" id="memQuickReachedShat" value="${st.reached.shat}">
              </label>
              <label class="fc-field">
                <span>البداية من البيت</span>
                <input type="number" min="1" max="${TOTAL_MATN.shat}" id="memShatStart" value="${p.shatStart}" ${p.useShat ? "" : "disabled"}>
              </label>
              <label class="fc-field">
                <span>عدد الأبيات</span>
                <input type="number" min="0" max="30" id="memShatCount" value="${p.shatCount}" ${p.useShat ? "" : "disabled"}>
              </label>
            </div>
            <div class="mem-quick-pills">
              <span class="mem-pills-lbl">سريع:</span>
              ${[0, 1, 2, 3, 4, 5].map(n => `<button type="button" class="mem-chip ${p.shatCount === n && (n > 0 ? p.useShat : !p.useShat) ? "active" : ""}" data-set-count="shat:${n}">${toArNum(n)}</button>`).join("")}
            </div>
            <div class="mem-avail-note">
              ${db.shat.length ? `الأبيات المضمّنة نصًّا: ${toArNum(db.shat.length)} بيتًا (${formatRanges(db.shat.map(v => v.num))})` : `وضع العداد يعمل لكل الأبيات (١–${toArNum(TOTAL_MATN.shat)})`}
              ${shatNextHint !== p.shatStart ? ` • <button type="button" class="table-link" data-jump-start="shat:${shatNextHint}">البيت التالي (${toArNum(shatNextHint)})</button>` : ""}
            </div>
          </div>

          <div class="mem-matn-card durrah ${p.useDurrah ? "" : "is-off"}">
            <div class="mem-matn-head">
              <label class="mem-switch-label">
                <input type="checkbox" id="memUseDurrah" ${p.useDurrah ? "checked" : ""}>
                <span>متن الدرة</span>
              </label>
              <span class="mem-reach-tag">وصلت إلى: ${toArNum(st.reached.durrah)}</span>
            </div>
            <div class="mem-fields-row">
              <label class="fc-field">
                <span>آخر بيت حفظته (وصلت إلى)</span>
                <input type="number" min="0" max="${TOTAL_MATN.durrah}" id="memQuickReachedDurrah" value="${st.reached.durrah}">
              </label>
              <label class="fc-field">
                <span>البداية من البيت</span>
                <input type="number" min="1" max="${TOTAL_MATN.durrah}" id="memDurrahStart" value="${p.durrahStart}" ${p.useDurrah ? "" : "disabled"}>
              </label>
              <label class="fc-field">
                <span>عدد الأبيات</span>
                <input type="number" min="0" max="30" id="memDurrahCount" value="${p.durrahCount}" ${p.useDurrah ? "" : "disabled"}>
              </label>
            </div>
            <div class="mem-quick-pills">
              <span class="mem-pills-lbl">سريع:</span>
              ${[0, 1, 2, 3, 4, 5].map(n => `<button type="button" class="mem-chip ${p.durrahCount === n && (n > 0 ? p.useDurrah : !p.useDurrah) ? "active" : ""}" data-set-count="durrah:${n}">${toArNum(n)}</button>`).join("")}
            </div>
            <div class="mem-avail-note">
              ${db.durrah.length ? `الأبيات المضمّنة نصًّا: ${toArNum(db.durrah.length)} بيتًا (${formatRanges(db.durrah.map(v => v.num))})` : `وضع العداد يعمل لكل الأبيات (١–${toArNum(TOTAL_MATN.durrah)})`}
              ${durrahNextHint !== p.durrahStart ? ` • <button type="button" class="table-link" data-jump-start="durrah:${durrahNextHint}">البيت التالي (${toArNum(durrahNextHint)})</button>` : ""}
            </div>
          </div>
        </div>

        <div class="mem-save-row" style="margin-top:0.85rem;display:flex;flex-wrap:wrap;gap:0.55rem;align-items:center">
          <button type="button" class="btn btn-primary" id="memQuickSaveReachedBtn">💾 حفظ وتحديث مستواي الآن</button>
          <button type="button" class="btn btn-outline" id="memStartShatOnlyBtn">▶ ابدأ جلسة الشاطبية اليومية</button>
          <button type="button" class="btn btn-outline" id="memStartDurrahOnlyBtn">▶ ابدأ جلسة الدرة اليومية</button>
          ${UI.reachedMsg ? `<span class="mem-inline-ok">${escapeHtml(UI.reachedMsg)}</span>` : ""}
        </div>
      </section>

      ${renderDailyAndCustomRevCard(st, p)}

      <section class="section-card">
        <h2>٢) حابب تكرّر كل بيت كام مرة؟</h2>
        <div class="mem-reps-grid">
          <div class="mem-rep-box">
            <label class="fc-field">
              <span>تكرار كل بيت <strong>وحده</strong></span>
              <input type="number" min="1" max="50" id="memPerVerseReps" value="${p.perVerseReps}">
            </label>
            <div class="mem-quick-pills">
              ${[3, 5, 7, 10, 15].map(n => `<button type="button" class="mem-chip ${p.perVerseReps === n ? "active" : ""}" data-set-rep="per:${n}">${toArNum(n)}</button>`).join("")}
            </div>
          </div>

          <div class="mem-rep-box">
            <label class="fc-field">
              <span>تكرار <strong>الربط والتجميع</strong> (الأول+الثاني، ثم ١+٢+٣…)</span>
              <input type="number" min="1" max="50" id="memLinkReps" value="${p.linkReps}">
            </label>
            <div class="mem-quick-pills">
              ${[2, 3, 5, 7, 10].map(n => `<button type="button" class="mem-chip ${p.linkReps === n ? "active" : ""}" data-set-rep="link:${n}">${toArNum(n)}</button>`).join("")}
              <button type="button" class="mem-chip" data-set-rep="link:${p.perVerseReps}">نفس البيت</button>
            </div>
          </div>
        </div>

        <div class="mem-options-row">
          <label class="mem-check">
            <input type="checkbox" id="memAutoAdvance" ${p.autoAdvance ? "checked" : ""}>
            <span>الانتقال تلقائيًا للخطوة التالية بعد إتمام عدد التكرار</span>
          </label>
          <label class="mem-check">
            <input type="checkbox" id="memHideLastRep" ${p.hideLastRep ? "checked" : ""}>
            <span>إخفاء النص تلقائيًا في التكرار الأخير من كل خطوة للتسميع</span>
          </label>
          <label class="mem-check">
            <input type="checkbox" id="memSound" ${p.sound ? "checked" : ""}>
            <span>صوت تنبيه خفيف عند إتمام كل خطوة</span>
          </label>
          ${shatVerses.length && durrahVerses.length ? `
          <label class="fc-field" style="min-width:240px">
            <span>طريقة ترتيب المتنين في الجلسة</span>
            <select id="memCombineMode">
              <option value="separate" ${p.combineMode === "separate" ? "selected" : ""}>كل متن وحده بالربط (الشاطبية أولًا ثم الدرة)</option>
              <option value="combined" ${p.combineMode === "combined" ? "selected" : ""}>دمج الأبيات كلها في سُلّم ربط واحد</option>
            </select>
          </label>` : ""}
        </div>
      </section>

      <section class="section-card">
        <div class="mem-sec-head">
          <h2>٣) معاينة الأبيات وسُلّم التكرار قبل البدء</h2>
          <span class="mem-plan-summary">${toArNum(plan.length)} خطوة • إجمالي ${toArNum(totalReps)} تكرار</span>
        </div>

        ${!plan.length ? `
          <div class="warn-box">لم يتم العثور على أبيات بهذا الاختيار. تأكد من تفعيل أحد المتنين، أو اضبط رقم «البداية من البيت» ضمن الأبيات المتاحة، أو أضف أبياتك من تبويب <strong>«تصفّح المتن وإضافة أبيات»</strong>.</div>
        ` : `
          <div class="mem-step-preview">
            ${plan.map((step, i) => `
              <div class="mem-step-pill ${step.type === "link" ? "is-link" : ""} ${step.matn === "durrah" ? "is-durrah" : "is-shat"}">
                <span class="mem-sp-idx">${toArNum(i + 1)}</span>
                <span>${step.shortLabel}</span>
                <strong>×${toArNum(step.target)}</strong>
              </div>
            `).join("")}
          </div>

          <div class="mem-verses-preview">
            ${[...shatVerses, ...durrahVerses].map(v => `
              <div class="mem-vp-item ${v.matn}">
                <span class="mem-vbadge ${v.matn}"><span>${v.matn === "durrah" ? "درة" : "ش"}</span><strong>${toArNum(v.num)}</strong></span>
                <span class="mem-vp-txt">${escapeHtml(v.h1)} ${v.h2 ? `<span style="color:var(--muted)">•</span> ${escapeHtml(firstWords(v.h2, 3))}…` : ""}</span>
              </div>
            `).join("")}
          </div>

          <div class="mem-start-actions">
            <button class="btn btn-primary mem-btn-lg" id="memStartLadderBtn">📿 ابدأ جلسة الحفظ التراكمي الآن ←</button>
          </div>
        `}
      </section>
    `;
  }

  // ---------- مشغّل سُلّم التكرار التراكمي ----------
  function renderLadderPlayer() {
    const L = UI.ladder;
    const step = L.steps[L.stepIdx];
    if (!step) return renderLadderDone();

    const st = loadState();
    const isLastRepHidden = st.prefs.hideLastRep && (L.repCount === step.target - 1) && L.displayMode === "full";
    const effectiveMode = isLastRepHidden ? "hide" : L.displayMode;
    const pct = step.target ? Math.min(100, Math.round((L.repCount / step.target) * 100)) : 0;

    return `
      <div class="mem-player-wrap">
        <div class="mem-player-topbar no-print">
          <button class="btn btn-outline mem-sm-btn" id="memExitPlayer">→ إنهاء والعودة</button>
          <div class="mem-player-meta">
            <span class="fc-badge-cat">خطوة ${toArNum(L.stepIdx + 1)} من ${toArNum(L.steps.length)}</span>
            <span class="mem-pill ${step.type === "link" ? "green" : "copper"}">${step.type === "link" ? "🔗 ربط تراكمي" : "🎯 بيت مفرد"}</span>
            <span class="mem-pill ${step.matn === "durrah" ? "durrah" : "shat"}">${step.matn === "durrah" ? "الدرة" : (step.matn === "shat" ? "الشاطبية" : "الشاطبية والدرة")}</span>
          </div>
          <span class="mem-total-reps">إجمالي التكرار: <strong>${toArNum(L.totalRepsDone)}</strong></span>
        </div>

        <div class="mem-timeline no-print">
          ${L.steps.map((s, i) => `
            <button type="button" class="mem-tl-chip ${i === L.stepIdx ? "is-cur" : (i < L.stepIdx ? "is-done" : "")} ${s.type === "link" ? "is-link" : ""}" data-jump-step="${i}" title="${escapeHtml(s.title)}">
              ${i < L.stepIdx ? "✓ " : ""}${s.shortLabel}
              <small>×${toArNum(s.target)}</small>
            </button>
          `).join("")}
        </div>

        ${L.toast ? `<div class="mem-toast">${escapeHtml(L.toast)}</div>` : ""}

        <section class="mem-stage-card ${step.matn === "durrah" ? "is-durrah" : "is-shat"}">
          <div class="mem-stage-head">
            <div>
              <h2>${escapeHtml(step.title)}</h2>
              <p>${escapeHtml(step.subtitle)}${isLastRepHidden ? ` — <strong>التكرار الأخير: النص مخفي للتسميع!</strong>` : ""}</p>
            </div>
            <div class="mem-vis-group no-print" role="group" aria-label="وضع عرض النص">
              ${[
                ["full", "إظهار كامل"],
                ["sadr", "الصدر فقط"],
                ["first", "أول كلمة"],
                ["hide", "إخفاء للتسميع"]
              ].map(([k, lbl]) => `<button type="button" class="mem-vis-btn ${L.displayMode === k ? "active" : ""}" data-vis="${k}">${lbl}</button>`).join("")}
            </div>
          </div>

          <div class="mem-tts-bar no-print">
            <button type="button" class="btn btn-outline mem-xs-btn" id="memTtsPlayBtn">🔊 استمع (قراءة صوتية من المتصفح)</button>
            <button type="button" class="btn btn-outline mem-xs-btn" id="memTtsStopBtn">⏹ إيقاف</button>
            <label style="font-size:0.78rem;font-weight:700;color:var(--navy)">السرعة:
              <select id="memTtsRate" class="pl-select" style="padding:0.18rem 0.4rem;font-size:0.78rem">
                <option value="0.75">٠.٧٥×</option>
                <option value="0.9" selected>٠.٩×</option>
                <option value="1">١.٠×</option>
                <option value="1.2">١.٢×</option>
              </select>
            </label>
          </div>

          <div class="mem-verses-stage">
            ${step.verses.map(v => renderVerseBox(v, { mode: effectiveMode, peeked: !!L.peeked[vKey(v.matn, v.num)] })).join("")}
          </div>

          <div class="mem-counter-panel">
            <div class="mem-counter-display">
              <div class="mem-count-ring">
                <span class="mem-count-big" id="memCountBig">${toArNum(L.repCount)}</span>
                <span class="mem-count-sep">/ ${toArNum(step.target)}</span>
              </div>
              <div class="mem-dots" aria-hidden="true">
                ${Array.from({ length: Math.min(step.target, 20) }).map((_, idx) => `<span class="mem-dot ${idx < L.repCount ? "filled" : ""}"></span>`).join("")}
                ${step.target > 20 ? `<span class="mem-dots-more">+${toArNum(step.target - 20)}</span>` : ""}
              </div>
              <div class="mem-rep-bar"><div class="mem-rep-fill" style="width:${pct}%"></div></div>
            </div>

            <div class="mem-counter-btns">
              <button type="button" class="btn mem-tap-btn ${L.repCount >= step.target ? "is-complete" : ""}" id="memCountBtn">
                ${L.repCount >= step.target
                  ? (L.stepIdx < L.steps.length - 1 ? "✓ تمّت الخطوة — انتقل للتالية ←" : "✓ إنهاء الجلسة وتسجيل الحفظ 🎉")
                  : `سجّل تكرارًا (+١)`}
                <small>اضغط هنا أو زر المسافة (Space)</small>
              </button>
              <div class="mem-sub-controls">
                <button type="button" class="btn btn-outline mem-sm-btn" id="memUndoRep" ${L.repCount <= 0 ? "disabled" : ""}>−١ تراجع</button>
                <button type="button" class="btn btn-outline mem-sm-btn" id="memResetStep">↺ إعادة الخطوة</button>
                <button type="button" class="btn btn-outline mem-sm-btn" id="memPrevStep" ${L.stepIdx <= 0 ? "disabled" : ""}>→ الخطوة السابقة</button>
                <button type="button" class="btn btn-outline mem-sm-btn" id="memSkipStep">تخطّي ←</button>
              </div>
            </div>
          </div>
        </section>
      </div>
    `;
  }

  function renderLadderDone() {
    const L = UI.ladder;
    const st = loadState();
    const isNew = UI.sessionSource === "new";
    const sCount = L.shatVerses.length;
    const dCount = L.durrahVerses.length;

    return `
      <section class="section-card mem-done-card">
        <div class="mem-done-icon">🎉</div>
        <h2>${isNew ? "أحسنت! أتممت جلسة الحفظ التراكمي" : "مبارك! أتممت جلسة المراجعة بالتكرار"}</h2>
        <p class="mem-done-sub">أنجزت <strong>${toArNum(L.totalRepsDone)}</strong> تكرارًا عبر <strong>${toArNum(L.steps.length)}</strong> خطوات.</p>

        <div class="mem-done-grid">
          ${sCount ? `<div class="fc-stat accent-green"><div class="fc-stat-num">${toArNum(sCount)}</div><div class="fc-stat-label">أبيات الشاطبية (${formatRanges(L.shatVerses.map(v => v.num))})</div></div>` : ""}
          ${dCount ? `<div class="fc-stat accent-copper"><div class="fc-stat-num">${toArNum(dCount)}</div><div class="fc-stat-label">أبيات الدرة (${formatRanges(L.durrahVerses.map(v => v.num))})</div></div>` : ""}
          <div class="fc-stat"><div class="fc-stat-num">${toArNum(st.stats.streak || 1)}</div><div class="fc-stat-label">سلسلة الأيام المتواصلة</div></div>
        </div>

        ${isNew && L.newReached ? `
          <div class="def-box" style="text-align:right;margin:1rem auto;max-width:620px">
            <strong>تم تحديث موضعك تلقائيًا وحفظ الأبيات في قسم المراجعة:</strong><br>
            • الشاطبية: وصلت إلى البيت <strong>${toArNum(st.reached.shat)}</strong>${L.prevReached && L.prevReached.shat !== st.reached.shat ? ` (كان ${toArNum(L.prevReached.shat)})` : ""}<br>
            • الدرة: وصلت إلى البيت <strong>${toArNum(st.reached.durrah)}</strong>${L.prevReached && L.prevReached.durrah !== st.reached.durrah ? ` (كان ${toArNum(L.prevReached.durrah)})` : ""}
            ${L.prevReached && (L.prevReached.shat !== st.reached.shat || L.prevReached.durrah !== st.reached.durrah)
              ? `<div style="margin-top:0.5rem"><button type="button" class="table-link" id="memUndoReachedUpdate">تراجع عن تحديث رقم «ما وصلت إليه»</button></div>`
              : ""}
          </div>
        ` : ""}

        <div class="mem-start-actions" style="flex-wrap:wrap">
          ${isNew ? `<button class="btn btn-primary" id="memNextSessionBtn">📿 بدء الورد التالي فورًا ←</button>` : ""}
          <button class="btn btn-green" id="memQuizSessionBtn">🎯 اختبر نفسك في هذه الأبيات الآن</button>
          <button class="btn btn-outline" id="memRepeatLadderBtn">↺ إعادة نفس الجلسة</button>
          <button class="btn btn-outline" id="memBackToSetupBtn">العودة للإعدادات</button>
        </div>
      </section>
    `;
  }

  // ---------- التبويب ٢: مراجعة ما حفظته ----------
  function getReviewCandidates() {
    const st = loadState();
    const p = st.prefs;
    const db = extractVerses();
    const pick = [];

    const includeShat = p.reviewMatn === "both" || p.reviewMatn === "shat";
    const includeDurrah = p.reviewMatn === "both" || p.reviewMatn === "durrah";

    const addFromMatn = (matn, from, to) => {
      const list = db[matn];
      const reached = st.reached[matn];
      if (p.reviewScope === "all") {
        list.forEach(v => { if (v.num <= reached) pick.push(v); });
      } else if (p.reviewScope === "last") {
        const upTo = list.filter(v => v.num <= reached);
        pick.push(...upTo.slice(-clampInt(p.reviewLastN, 1, 500, 10)));
      } else if (p.reviewScope === "range") {
        list.forEach(v => { if (v.num >= from && v.num <= to) pick.push(v); });
      } else if (p.reviewScope === "weak") {
        list.forEach(v => {
          const s = st.status[vKey(matn, v.num)];
          if (s && s.state === "weak") pick.push(v);
        });
      }
    };

    if (includeShat) addFromMatn("shat", p.reviewShatFrom, p.reviewShatTo);
    if (includeDurrah) addFromMatn("durrah", p.reviewDurrahFrom, p.reviewDurrahTo);

    return p.reviewShuffle ? shuffle(pick) : pick;
  }

  function renderReviewTab() {
    const st = loadState();
    const p = st.prefs;
    const s = getSavedStats();
    const db = extractVerses();
    const candidates = getReviewCandidates();

    const shatPct = Math.min(100, Math.round((s.shatReached / TOTAL_MATN.shat) * 100));
    const durrahPct = Math.min(100, Math.round((s.durrahReached / TOTAL_MATN.durrah) * 100));

    // جميع الأبيات المحفوظة للعرض في القائمة التفصيلية
    const savedVerses = [];
    db.shat.forEach(v => {
      const rec = st.status[vKey("shat", v.num)];
      if (v.num <= s.shatReached || (rec && rec.state)) savedVerses.push(v);
    });
    db.durrah.forEach(v => {
      const rec = st.status[vKey("durrah", v.num)];
      if (v.num <= s.durrahReached || (rec && rec.state)) savedVerses.push(v);
    });

    const filteredList = savedVerses.filter(v => {
      const rec = st.status[vKey(v.matn, v.num)] || {};
      if (UI.reviewListFilter === "shat") return v.matn === "shat";
      if (UI.reviewListFilter === "durrah") return v.matn === "durrah";
      if (UI.reviewListFilter === "weak") return rec.state === "weak";
      if (UI.reviewListFilter === "mastered") return rec.state === "mastered";
      return true;
    });

    return `
      <section class="section-card">
        <h2>١) سجّل ما وصلت إليه في الحفظ</h2>
        <p style="margin-top:0;color:var(--muted)">لو كنت حافظًا جزءًا من قبل، اكتب رقم آخر بيت وصلت إليه في كل متن واضغط «حفظ الموضع» ليدخل فورًا في المراجعة.</p>
        <div class="mem-plan-grid">
          <div class="mem-matn-card shat">
            <div class="mem-matn-head">
              <strong>📘 الشاطبية (من أصل ${toArNum(TOTAL_MATN.shat)} بيتًا)</strong>
              <span class="mem-reach-tag">${toArNum(shatPct)}%</span>
            </div>
            <div class="mem-progress-track"><div class="mem-progress-fill shat" style="width:${shatPct}%"></div></div>
            <label class="fc-field" style="margin-top:0.65rem">
              <span>آخر بيت حفظته</span>
              <input type="number" min="0" max="${TOTAL_MATN.shat}" id="memReachedShat" value="${s.shatReached}">
            </label>
          </div>
          <div class="mem-matn-card durrah">
            <div class="mem-matn-head">
              <strong>📙 الدرة (من أصل ${toArNum(TOTAL_MATN.durrah)} بيتًا)</strong>
              <span class="mem-reach-tag">${toArNum(durrahPct)}%</span>
            </div>
            <div class="mem-progress-track"><div class="mem-progress-fill durrah" style="width:${durrahPct}%"></div></div>
            <label class="fc-field" style="margin-top:0.65rem">
              <span>آخر بيت حفظته</span>
              <input type="number" min="0" max="${TOTAL_MATN.durrah}" id="memReachedDurrah" value="${s.durrahReached}">
            </label>
          </div>
        </div>
        <div class="mem-save-row">
          <button type="button" class="btn btn-primary" id="memSaveReachedBtn">💾 حفظ الموضع</button>
          ${UI.reachedMsg ? `<span class="mem-inline-ok">${escapeHtml(UI.reachedMsg)}</span>` : ""}
        </div>

        <div class="fc-stats-grid" style="margin-top:1.1rem;margin-bottom:0">
          <div class="fc-stat"><div class="fc-stat-num">${toArNum(s.totalSaved)}</div><div class="fc-stat-label">أبيات ضمن المراجعة</div></div>
          <div class="fc-stat accent-green"><div class="fc-stat-num">${toArNum(s.mastered)}</div><div class="fc-stat-label">أبيات متقنة ✓</div></div>
          <div class="fc-stat accent-copper"><div class="fc-stat-num">${toArNum(s.weak)}</div><div class="fc-stat-label">تحتاج تثبيت ↺</div></div>
          <div class="fc-stat"><div class="fc-stat-num">${toArNum(s.reviewsToday)}</div><div class="fc-stat-label">مراجعات اليوم</div></div>
        </div>
      </section>

      ${renderDailyAndCustomRevCard(st, p)}

      <section class="section-card">
        <h2>٢) ابدأ جلسة مراجعة وتسميع</h2>
        <div class="fc-controls">
          <label class="fc-field">
            <span>المتن</span>
            <select id="memRevMatn">
              <option value="both" ${p.reviewMatn === "both" ? "selected" : ""}>الشاطبية والدرة معًا</option>
              <option value="shat" ${p.reviewMatn === "shat" ? "selected" : ""}>الشاطبية فقط</option>
              <option value="durrah" ${p.reviewMatn === "durrah" ? "selected" : ""}>الدرة فقط</option>
            </select>
          </label>
          <label class="fc-field">
            <span>نطاق المراجعة</span>
            <select id="memRevScope">
              <option value="all" ${p.reviewScope === "all" ? "selected" : ""}>كل ما وصلت إليه</option>
              <option value="last" ${p.reviewScope === "last" ? "selected" : ""}>آخر عدد محدّد من الأبيات</option>
              <option value="range" ${p.reviewScope === "range" ? "selected" : ""}>نطاق مخصّص (من بيت إلى بيت)</option>
              <option value="weak" ${p.reviewScope === "weak" ? "selected" : ""}>الأبيات التي تحتاج تثبيتًا فقط</option>
            </select>
          </label>
          ${p.reviewScope === "last" ? `
            <label class="fc-field">
              <span>كم بيتًا من كل متن؟</span>
              <input type="number" min="1" max="200" id="memRevLastN" value="${p.reviewLastN}">
            </label>` : ""}
        </div>

        ${p.reviewScope === "range" ? `
          <div class="mem-plan-grid" style="margin-bottom:0.85rem">
            ${p.reviewMatn !== "durrah" ? `
              <div class="mem-rep-box">
                <strong style="display:block;margin-bottom:0.4rem;color:var(--shat-bar)">نطاق الشاطبية</strong>
                <div class="mem-fields-row">
                  <label class="fc-field"><span>من</span><input type="number" min="1" max="${TOTAL_MATN.shat}" id="memRevShatFrom" value="${p.reviewShatFrom}"></label>
                  <label class="fc-field"><span>إلى</span><input type="number" min="1" max="${TOTAL_MATN.shat}" id="memRevShatTo" value="${p.reviewShatTo}"></label>
                </div>
              </div>` : ""}
            ${p.reviewMatn !== "shat" ? `
              <div class="mem-rep-box">
                <strong style="display:block;margin-bottom:0.4rem;color:var(--durrah-bar)">نطاق الدرة</strong>
                <div class="mem-fields-row">
                  <label class="fc-field"><span>من</span><input type="number" min="1" max="${TOTAL_MATN.durrah}" id="memRevDurrahFrom" value="${p.reviewDurrahFrom}"></label>
                  <label class="fc-field"><span>إلى</span><input type="number" min="1" max="${TOTAL_MATN.durrah}" id="memRevDurrahTo" value="${p.reviewDurrahTo}"></label>
                </div>
              </div>` : ""}
          </div>` : ""}

        <label class="mem-check" style="margin-bottom:0.9rem">
          <input type="checkbox" id="memRevShuffle" ${p.reviewShuffle ? "checked" : ""}>
          <span>ترتيب عشوائي للأبيات أثناء الاختبار</span>
        </label>

        ${!candidates.length ? `
          <div class="warn-box">لا توجد أبيات جاهزة في هذا النطاق. حدّد رقم «ما وصلت إليه» أعلاه (مثل ١٠ في الشاطبية أو ٥ في الدرة)، أو وسّع النطاق.</div>
        ` : `
          <div class="mem-start-actions" style="flex-wrap:wrap;justify-content:flex-start">
            <button type="button" class="btn btn-green" id="memStartQuizBtn">🎯 اختبار وتسميع (${toArNum(candidates.length)} بيت)</button>
            <button type="button" class="btn btn-primary" id="memStartRevLadderBtn">📿 مراجعة بالتكرار التراكمي (${toArNum(Math.min(candidates.length, 10))} أبيات)</button>
          </div>
          ${candidates.length > 10 ? `<div class="fc-hint">ملاحظة: التكرار التراكمي يأخذ أول ١٠ أبيات من النطاق المختار في كل جولة لتكون الجلسة خفيفة ومنضبطة، بينما يشمل الاختبار جميع الأبيات (${toArNum(candidates.length)}).</div>` : ""}
        `}
      </section>

      <section class="section-card">
        <div class="mem-sec-head">
          <h2>٣) سجل الأبيات المحفوظة (${toArNum(filteredList.length)})</h2>
          <div class="mem-quick-pills">
            ${[
              ["all", "الكل"],
              ["shat", "الشاطبية"],
              ["durrah", "الدرة"],
              ["weak", "يحتاج تثبيت"],
              ["mastered", "متقن"]
            ].map(([k, lbl]) => `<button type="button" class="mem-chip ${UI.reviewListFilter === k ? "active" : ""}" data-list-filter="${k}">${lbl}</button>`).join("")}
          </div>
        </div>
        ${!filteredList.length ? `<p style="color:var(--muted)">لا توجد أبيات في هذا التصنيف بعد.</p>` : `
          <div class="mem-saved-list">
            ${filteredList.map(v => {
              const k = vKey(v.matn, v.num);
              const rec = st.status[k] || {};
              const stLabel = rec.state === "mastered" ? "متقن ✓" : (rec.state === "weak" ? "يحتاج تثبيت ↺" : "محفوظ");
              const stCls = rec.state === "mastered" ? "is-mastered" : (rec.state === "weak" ? "is-weak" : "is-mem");
              return `
                <div class="mem-saved-item">
                  <span class="mem-vbadge ${v.matn}"><span>${v.matn === "durrah" ? "درة" : "ش"}</span><strong>${toArNum(v.num)}</strong></span>
                  <div class="mem-saved-txt">
                    <div class="mem-saved-h1">${escapeHtml(v.h1)}</div>
                    <div class="mem-saved-meta">${escapeHtml(v.chTitle)}${rec.reps ? ` • تكرار: ${toArNum(rec.reps)}` : ""}${rec.reviews ? ` • مراجعات: ${toArNum(rec.reviews)}` : ""}</div>
                  </div>
                  <div class="mem-saved-actions">
                    <button type="button" class="mem-status-pill ${stCls}" data-toggle-status="${k}" title="اضغط لتغيير الحالة">${stLabel}</button>
                    <button type="button" class="btn btn-outline mem-xs-btn" data-drill-one="${k}">درّب</button>
                  </div>
                </div>
              `;
            }).join("")}
          </div>
        `}
      </section>
    `;
  }

  // ---------- مشغّل الاختبار والتسميع ----------
  function renderQuizPlayer() {
    const Q = UI.quiz;
    const v = Q.queue[0];
    if (!v) return renderQuizDone();

    const pct = Q.total ? Math.min(100, Math.round((Q.done / Q.total) * 100)) : 0;
    const isDurrah = v.matn === "durrah";

    return `
      <div class="mem-player-wrap">
        <div class="mem-player-topbar no-print">
          <button class="btn btn-outline mem-sm-btn" id="memExitPlayer">→ إنهاء والعودة</button>
          <div class="mem-player-meta">
            <span class="fc-badge-cat">تسميع ${toArNum(Q.done + 1)} من ${toArNum(Q.total)}</span>
            <span class="mem-pill ${isDurrah ? "durrah" : "shat"}">${MATN_LABEL[v.matn]} • البيت ${toArNum(v.num)}</span>
          </div>
          <span class="mem-total-reps">متقن: <strong style="color:var(--green)">${toArNum(Q.mastered)}</strong></span>
        </div>

        <div class="mem-rep-bar" style="margin-bottom:1rem"><div class="mem-rep-fill" style="width:${pct}%"></div></div>

        <section class="mem-stage-card ${isDurrah ? "is-durrah" : "is-shat"}">
          <div class="mem-stage-head">
            <div>
              <h2>سمّع البيت ${toArNum(v.num)} من ${MATN_LABEL[v.matn]}</h2>
              <p>${escapeHtml(v.chTitle)} — ${escapeHtml(v.secTitle)}</p>
            </div>
          </div>

          <div class="mem-tts-bar no-print">
            <button type="button" class="btn btn-outline mem-xs-btn" id="memTtsPlayBtn">🔊 استمع (قراءة صوتية من المتصفح)</button>
            <button type="button" class="btn btn-outline mem-xs-btn" id="memTtsStopBtn">⏹ إيقاف</button>
            <label style="font-size:0.78rem;font-weight:700;color:var(--navy)">السرعة:
              <select id="memTtsRate" class="pl-select" style="padding:0.18rem 0.4rem;font-size:0.78rem">
                <option value="0.75">٠.٧٥×</option>
                <option value="0.9" selected>٠.٩×</option>
                <option value="1">١.٠×</option>
                <option value="1.2">١.٢×</option>
              </select>
            </label>
          </div>

          <div class="mem-verses-stage">
            ${renderVerseBox(v, { mode: Q.reveal === "hidden" ? "hide" : Q.reveal, peeked: Q.reveal === "full" })}
          </div>

          <div class="mem-quiz-controls">
            ${Q.reveal !== "full" ? `
              <div class="mem-start-actions" style="flex-wrap:wrap">
                <button type="button" class="btn btn-outline" id="memQuizHintFirst">تلميح: أول كلمة</button>
                <button type="button" class="btn btn-outline" id="memQuizHintSadr">تلميح: الصدر كاملًا</button>
                <button type="button" class="btn btn-primary" id="memQuizRevealBtn">إظهار البيت كاملًا (Space)</button>
              </div>
            ` : `
              <p class="mem-quiz-prompt">كيف كان تسميعك للبيت؟</p>
              <div class="mem-quiz-rate-row">
                <button type="button" class="rate-btn r-again" id="memQuizWeakBtn">
                  <strong>↺ يحتاج تثبيت</strong>
                  <small>مفتاح 1 • يُعلَّم للمراجعة</small>
                </button>
                <button type="button" class="rate-btn r-good" id="memQuizGoodBtn">
                  <strong>✓ متقن</strong>
                  <small>مفتاح 2 • محفوظ بثبات</small>
                </button>
              </div>
            `}
          </div>
        </section>
      </div>
    `;
  }

  function renderDailyRevPlayer() {
    const sess = UI.dailyRevSession;
    if (!sess || !sess.ranges.length) return "";
    const db = extractVerses();
    const totalChunks = sess.ranges.reduce((s, r) => s + Math.ceil(r.count / 20), 0);
    const doneChunks = Object.values(sess.doneIdx || {}).filter(Boolean).length;
    const pct = totalChunks ? Math.round((doneChunks / totalChunks) * 100) : 0;

    return `
      <section class="section-card">
        <div class="mem-sec-head">
          <h2>🔁 جلسة ورد المراجعة اليومي</h2>
          <button type="button" class="btn btn-outline mem-sm-btn" id="memExitPlayer">→ إنهاء والعودة</button>
        </div>
        <div class="mem-rep-bar" style="margin-bottom:1rem"><div class="mem-rep-fill" style="width:${pct}%"></div></div>
        <p style="color:var(--muted);margin-top:0">اقرأ كل مقطع من نسختك (أو مما يظهر أسفله) واضغط عليه لتعليم أنه تم. أنجزت <strong>${toArNum(doneChunks)} / ${toArNum(totalChunks)}</strong> مقطعًا (${toArNum(pct)}%).</p>

        ${sess.ranges.map((r, rIdx) => {
          const chunks = [];
          for (let s = r.start; s <= r.end; s += 20) {
            const e = Math.min(r.end, s + 19);
            chunks.push({ s, e, key: `${rIdx}:${s}` });
          }
          return `
            <div class="mem-matn-card ${r.matn}" style="margin-bottom:0.85rem">
              <div class="mem-matn-head">
                <strong>${MATN_LABEL[r.matn]}: من البيت ${toArNum(r.start)} إلى ${toArNum(r.end)} (${toArNum(r.count)} بيت)</strong>
              </div>
              <div class="mem-quick-pills" style="margin-top:0.4rem">
                ${chunks.map(ch => {
                  const checked = !!sess.doneIdx[ch.key];
                  return `<button type="button" class="tracker-chip ${checked ? "is-done" : "is-next"}" data-daily-chunk="${ch.key}">${checked ? "✓ " : ""}الأبيات ${toArNum(ch.s)}–${toArNum(ch.e)}</button>`;
                }).join("")}
              </div>
              ${(() => {
                const avail = db[r.matn].filter(v => v.num >= r.start && v.num <= r.end);
                if (!avail.length) return "";
                return `<div class="mem-verses-preview" style="margin-top:0.65rem;max-height:240px;overflow:auto">${avail.map(v => `
                  <div class="mem-vp-item ${v.matn}">
                    <span class="mem-vbadge ${v.matn}"><span>${v.matn === "durrah" ? "درة" : "ش"}</span><strong>${toArNum(v.num)}</strong></span>
                    <span class="mem-vp-txt">${escapeHtml(v.h1)} ${v.h2 ? `<span style="color:var(--muted)">•</span> ${escapeHtml(v.h2)}` : ""}</span>
                  </div>`).join("")}</div>`;
              })()}
            </div>
          `;
        }).join("")}

        <div class="mem-start-actions" style="flex-wrap:wrap">
          <button type="button" class="btn btn-green mem-btn-lg" id="memCompleteDailyRevBtn">✓ أتممت ورد المراجعة اليوم (انتقل لورد الغد!)</button>
        </div>
      </section>
    `;
  }

  function renderQuizDone() {
    const Q = UI.quiz;
    const weakCount = Q.weak.length;
    return `
      <section class="section-card mem-done-card">
        <div class="mem-done-icon">${weakCount ? "🔁" : "🏆"}</div>
        <h2>أتممت جلسة التسميع!</h2>
        <p class="mem-done-sub">أتقنت <strong>${toArNum(Q.mastered)}</strong> من أصل <strong>${toArNum(Q.total)}</strong> أبيات${weakCount ? `، و<strong>${toArNum(weakCount)}</strong> أبيات تحتاج تثبيتًا إضافيًا.` : " بإتقان كامل!"}</p>
        <div class="mem-start-actions" style="flex-wrap:wrap">
          ${weakCount ? `<button type="button" class="btn btn-primary" id="memDrillWeakBtn">📿 أعد الأبيات التي تحتاج تثبيت بالتكرار (${toArNum(weakCount)})</button>` : ""}
          <button type="button" class="btn btn-outline" id="memBackToReviewBtn">العودة لقسم المراجعة</button>
        </div>
      </section>
    `;
  }

  // ---------- التبويب ٣: تصفّح المتن وإضافة أبيات ----------
  function renderLibraryTab() {
    const db = extractVerses();
    const list = db[UI.libMatn] || [];
    const q = normalizeAr(UI.libSearch);
    const filtered = !q ? list : list.filter(v =>
      normalizeAr(`${v.num} ${v.h1} ${v.h2} ${v.chTitle} ${v.secTitle}`).includes(q) ||
      String(v.num).includes(q)
    );
    const customList = loadCustomVerses();

    return `
      <section class="section-card">
        <h2>إضافة أبيات مخصّصة (لما لم يُضف بعد في المذكرة)</h2>
        <p style="margin-top:0;color:var(--muted)">يمكنك لصق أي أبيات إضافية من الشاطبية أو الدرة (مثل باقي الأبواب أو فرش الحروف) لتدخل فورًا في خطة الحفظ التراكمي والمراجعة وتُحفظ على جهازك.</p>
        <div class="mem-fields-row" style="max-width:460px;margin-bottom:0.65rem">
          <label class="fc-field">
            <span>المتن</span>
            <select id="memCustomMatn">
              <option value="shat">الشاطبية</option>
              <option value="durrah">الدرة</option>
            </select>
          </label>
          <label class="fc-field">
            <span>يبدأ من رقم البيت</span>
            <input type="number" min="1" max="1200" id="memCustomStartNum" value="${getNextAvailableStart("shat", loadState().reached.shat)}">
          </label>
        </div>
        <label class="fc-field">
          <span>الأبيات (بيت في كل سطر، وافصل بين الصدر والعجز بـ <code>|</code> أو <code>•</code> أو Tab)</span>
          <textarea id="memCustomText" rows="4" placeholder="بَدَأْتُ بِبِسْمِ اللهِ فِي النَّظْمِ أَوَّلَا | تَبَارَكَ رَحْمَانًا رَحِيمًا وَمَوْئِلَا"></textarea>
        </label>
        <div class="mem-save-row">
          <button type="button" class="btn btn-primary" id="memAddCustomBtn">+ إضافة الأبيات</button>
          ${UI.customMsg ? `<span class="mem-inline-ok">${escapeHtml(UI.customMsg)}</span>` : ""}
        </div>
        ${customList.length ? `
          <div style="margin-top:0.85rem">
            <button type="button" class="table-link" style="color:#b91c1c" id="memClearCustomBtn">حذف جميع الأبيات المضافة يدويًا (${toArNum(customList.length)})</button>
          </div>` : ""}
      </section>

      <section class="section-card">
        <div class="mem-sec-head">
          <h2>الأبيات المتاحة حاليًا</h2>
          <div class="mem-quick-pills">
            <button type="button" class="mem-chip ${UI.libMatn === "shat" ? "active" : ""}" data-lib-matn="shat">الشاطبية (${toArNum(db.shat.length)})</button>
            <button type="button" class="mem-chip ${UI.libMatn === "durrah" ? "active" : ""}" data-lib-matn="durrah">الدرة (${toArNum(db.durrah.length)})</button>
          </div>
        </div>
        <p style="font-size:0.84rem;color:var(--muted);margin-top:0">النطاقات المضمّنة: <strong>${formatRanges(list.map(v => v.num))}</strong></p>
        <input type="search" id="memLibSearch" class="mem-search-input" placeholder="ابحث برقم البيت أو بكلمة (بدون تشكيل)..." value="${escapeHtml(UI.libSearch)}">
        <div class="mem-lib-list">
          ${filtered.slice(0, 120).map(v => `
            <div class="mem-lib-item">
              <span class="mem-vbadge ${v.matn}"><span>${v.matn === "durrah" ? "درة" : "ش"}</span><strong>${toArNum(v.num)}</strong></span>
              <div class="mem-lib-txt">
                <div class="mem-lib-hems"><span>${escapeHtml(v.h1)}</span><span class="mem-sep-dot">•</span><span>${escapeHtml(v.h2)}</span></div>
                <div class="mem-saved-meta">${escapeHtml(v.chTitle)} — ${escapeHtml(v.secTitle)}${v.custom ? " (مضاف يدويًا)" : ""}</div>
              </div>
              ${v.custom ? `<button type="button" class="btn btn-outline mem-xs-btn" data-del-custom="${vKey(v.matn, v.num)}">حذف</button>` : ""}
            </div>
          `).join("")}
          ${filtered.length > 120 ? `<div class="fc-hint">يُعرض أول ١٢٠ بيتًا — استخدم البحث لتصفية الباقي.</div>` : ""}
          ${!filtered.length ? `<div class="fc-hint">لا توجد أبيات مطابقة.</div>` : ""}
        </div>
      </section>

      <section class="section-card">
        <h2>النسخ الاحتياطي وإدارة البيانات</h2>
        <div class="mem-start-actions" style="justify-content:flex-start;flex-wrap:wrap">
          <button type="button" class="btn btn-outline" id="memExportBtn">⬇ تصدير تقدّم الحفظ (JSON)</button>
          <label class="btn btn-outline" style="display:inline-flex;align-items:center;gap:0.35rem;cursor:pointer">
            <span>⬆ استيراد نسخة احتياطية</span>
            <input type="file" id="memImportInput" accept=".json" class="hidden">
          </label>
          <button type="button" class="btn btn-outline" style="color:#b91c1c;border-color:#f3c4c4" id="memResetAllBtn">↺ مسح تقدّم الحفظ فقط</button>
        </div>
      </section>
    `;
  }

  // ---------- إجراءات الجلسات ----------
  function startLadder(shatVerses, durrahVerses, source, repOverride) {
    const st = loadState();
    const effectivePrefs = repOverride
      ? Object.assign({}, st.prefs, { perVerseReps: repOverride.perVerseReps, linkReps: repOverride.linkReps })
      : st.prefs;
    const steps = buildSessionPlan(shatVerses, durrahVerses, effectivePrefs);
    if (!steps.length) return;
    UI.sessionSource = source || "new";
    UI.ladder = {
      steps,
      stepIdx: 0,
      repCount: 0,
      totalRepsDone: 0,
      displayMode: "full",
      peeked: {},
      shatVerses,
      durrahVerses,
      prevReached: null,
      newReached: null,
      toast: ""
    };
    UI.mode = "ladder";
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function advanceLadderStep() {
    const L = UI.ladder;
    if (L.stepIdx < L.steps.length - 1) {
      L.stepIdx += 1;
      L.repCount = 0;
      L.peeked = {};
      L.toast = `أحسنت! انتقلت إلى: ${L.steps[L.stepIdx].title}`;
      playChime("step");
      render();
      setTimeout(() => {
        if (UI.mode === "ladder" && UI.ladder.toast) {
          UI.ladder.toast = "";
          const el = UI.container && UI.container.querySelector(".mem-toast");
          if (el) el.remove();
        }
      }, 2400);
    } else {
      // إتمام الجلسة!
      const st = loadState();
      L.prevReached = { shat: st.reached.shat, durrah: st.reached.durrah };
      [...L.shatVerses, ...L.durrahVerses].forEach(v => {
        const k = vKey(v.matn, v.num);
        const cur = st.status[k] || { state: "memorized", reps: 0, reviews: 0, lastDate: "" };
        if (cur.state !== "mastered") cur.state = "memorized";
        cur.reps = (cur.reps || 0) + st.prefs.perVerseReps;
        cur.lastDate = todayStr();
        st.status[k] = cur;
      });
      if (UI.sessionSource === "new") {
        if (L.shatVerses.length) {
          const maxS = Math.max(...L.shatVerses.map(v => v.num));
          if (maxS > st.reached.shat) st.reached.shat = maxS;
          st.prefs.shatStart = getNextAvailableStart("shat", maxS);
        }
        if (L.durrahVerses.length) {
          const maxD = Math.max(...L.durrahVerses.map(v => v.num));
          if (maxD > st.reached.durrah) st.reached.durrah = maxD;
          st.prefs.durrahStart = getNextAvailableStart("durrah", maxD);
        }
        L.newReached = { shat: st.reached.shat, durrah: st.reached.durrah };
      }
      bumpDailyStat(0, 0, true);
      saveState();
      playChime("finish");
      UI.mode = "ladder-done";
      render();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  function recordRep() {
    if (UI.mode !== "ladder") return;
    const L = UI.ladder;
    const step = L.steps[L.stepIdx];
    if (!step) return;
    const st = loadState();

    if (L.repCount >= step.target) {
      advanceLadderStep();
      return;
    }

    L.repCount += 1;
    L.totalRepsDone += 1;
    bumpDailyStat(1, 0, false);

    if (L.repCount >= step.target && st.prefs.autoAdvance) {
      render();
      setTimeout(() => {
        if (UI.mode === "ladder" && UI.ladder.steps[UI.ladder.stepIdx] === step && UI.ladder.repCount >= step.target) {
          advanceLadderStep();
        }
      }, 360);
    } else {
      render();
    }
  }

  function startQuiz(verses) {
    if (!verses.length) return;
    UI.quiz = {
      queue: verses.slice(),
      total: verses.length,
      done: 0,
      mastered: 0,
      weak: [],
      reveal: "hidden"
    };
    UI.mode = "quiz";
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function rateQuiz(isGood) {
    if (UI.mode !== "quiz" || !UI.quiz.queue.length) return;
    const v = UI.quiz.queue.shift();
    const k = vKey(v.matn, v.num);
    const st = loadState();
    const cur = st.status[k] || { state: "memorized", reps: 0, reviews: 0, lastDate: "" };
    cur.reviews = (cur.reviews || 0) + 1;
    cur.lastDate = todayStr();
    if (isGood) {
      cur.state = "mastered";
      UI.quiz.mastered += 1;
    } else {
      cur.state = "weak";
      UI.quiz.weak.push(v);
    }
    st.status[k] = cur;
    UI.quiz.done += 1;
    UI.quiz.reveal = "hidden";
    bumpDailyStat(0, 1, false);
    if (!UI.quiz.queue.length) {
      playChime("finish");
      UI.mode = "quiz-done";
    }
    render();
  }

  // ---------- ربط الأحداث ----------
  function bindEvents() {
    const c = UI.container;
    if (!c) return;
    const st = loadState();

    // التبويبات الرئيسية الثلاثة
    c.querySelectorAll("[data-mem-tab]").forEach(btn => {
      btn.addEventListener("click", () => {
        UI.tab = btn.dataset.memTab;
        UI.mode = "idle";
        UI.reachedMsg = "";
        render();
      });
    });

    // --- إعداد الحفظ الجديد ---
    const bindCheck = (id, fn) => {
      const el = c.querySelector(id);
      if (el) el.addEventListener("change", () => { fn(el.checked); saveState(); render(); });
    };
    const bindNum = (id, min, max, fn) => {
      const el = c.querySelector(id);
      if (el) el.addEventListener("change", () => { fn(clampInt(el.value, min, max, min)); saveState(); render(); });
    };

    bindCheck("#memUseShat", v => { st.prefs.useShat = v; if (v && st.prefs.shatCount === 0) st.prefs.shatCount = 2; });
    bindCheck("#memUseDurrah", v => { st.prefs.useDurrah = v; if (v && st.prefs.durrahCount === 0) st.prefs.durrahCount = 2; });
    bindNum("#memShatStart", 1, TOTAL_MATN.shat, v => { st.prefs.shatStart = v; });
    bindNum("#memDurrahStart", 1, TOTAL_MATN.durrah, v => { st.prefs.durrahStart = v; });
    bindNum("#memShatCount", 0, 15, v => { st.prefs.shatCount = v; st.prefs.useShat = v > 0; });
    bindNum("#memDurrahCount", 0, 15, v => { st.prefs.durrahCount = v; st.prefs.useDurrah = v > 0; });
    bindNum("#memPerVerseReps", 1, 50, v => { st.prefs.perVerseReps = v; });
    bindNum("#memLinkReps", 1, 50, v => { st.prefs.linkReps = v; });
    bindCheck("#memAutoAdvance", v => { st.prefs.autoAdvance = v; });
    bindCheck("#memHideLastRep", v => { st.prefs.hideLastRep = v; });
    bindCheck("#memSound", v => { st.prefs.sound = v; });

    const combineSel = c.querySelector("#memCombineMode");
    if (combineSel) combineSel.addEventListener("change", () => { st.prefs.combineMode = combineSel.value; saveState(); render(); });

    const syncBtn = c.querySelector("#memSyncFromReached");
    if (syncBtn) syncBtn.addEventListener("click", () => {
      st.prefs.shatStart = getNextAvailableStart("shat", st.reached.shat);
      st.prefs.durrahStart = getNextAvailableStart("durrah", st.reached.durrah);
      saveState();
      render();
    });

    c.querySelectorAll("[data-set-count]").forEach(b => {
      b.addEventListener("click", () => {
        const [m, nStr] = b.dataset.setCount.split(":");
        const n = parseInt(nStr, 10);
        if (m === "shat") { st.prefs.shatCount = n; st.prefs.useShat = n > 0; }
        else { st.prefs.durrahCount = n; st.prefs.useDurrah = n > 0; }
        saveState();
        render();
      });
    });

    c.querySelectorAll("[data-jump-start]").forEach(b => {
      b.addEventListener("click", () => {
        const [m, nStr] = b.dataset.jumpStart.split(":");
        const n = parseInt(nStr, 10);
        if (m === "shat") st.prefs.shatStart = n;
        else st.prefs.durrahStart = n;
        saveState();
        render();
      });
    });

    c.querySelectorAll("[data-set-rep]").forEach(b => {
      b.addEventListener("click", () => {
        const [kind, nStr] = b.dataset.setRep.split(":");
        const n = parseInt(nStr, 10);
        if (kind === "per") st.prefs.perVerseReps = n;
        else st.prefs.linkReps = n;
        saveState();
        render();
      });
    });

    const startLadderBtn = c.querySelector("#memStartLadderBtn");
    if (startLadderBtn) startLadderBtn.addEventListener("click", () => {
      const sv = st.prefs.useShat ? getVersesFromStart("shat", st.prefs.shatStart, st.prefs.shatCount) : [];
      const dv = st.prefs.useDurrah ? getVersesFromStart("durrah", st.prefs.durrahStart, st.prefs.durrahCount) : [];
      startLadder(sv, dv, "new");
    });

    const quickSaveBtn = c.querySelector("#memQuickSaveReachedBtn");
    if (quickSaveBtn) quickSaveBtn.addEventListener("click", () => {
      const rs = c.querySelector("#memQuickReachedShat");
      const rd = c.querySelector("#memQuickReachedDurrah");
      if (rs) st.reached.shat = clampInt(rs.value, 0, TOTAL_MATN.shat, 0);
      if (rd) st.reached.durrah = clampInt(rd.value, 0, TOTAL_MATN.durrah, 0);
      st.prefs.shatStart = Math.min(TOTAL_MATN.shat, (st.reached.shat || 0) + 1);
      st.prefs.durrahStart = Math.min(TOTAL_MATN.durrah, (st.reached.durrah || 0) + 1);
      UI.reachedMsg = `✓ تم تحديث مستواك: الشاطبية (${toArNum(st.reached.shat)}) • الدرة (${toArNum(st.reached.durrah)})`;
      saveState();
      render();
    });

    const shatOnlyBtn = c.querySelector("#memStartShatOnlyBtn");
    if (shatOnlyBtn) shatOnlyBtn.addEventListener("click", () => {
      const start = clampInt((c.querySelector("#memShatStart") || {}).value, 1, TOTAL_MATN.shat, st.prefs.shatStart);
      const count = Math.max(1, clampInt((c.querySelector("#memShatCount") || {}).value, 1, 30, st.prefs.shatCount || 2));
      st.prefs.shatStart = start;
      st.prefs.shatCount = count;
      st.prefs.useShat = true;
      saveState();
      startLadder(getVersesFromStart("shat", start, count), [], "new");
    });

    const durrahOnlyBtn = c.querySelector("#memStartDurrahOnlyBtn");
    if (durrahOnlyBtn) durrahOnlyBtn.addEventListener("click", () => {
      const start = clampInt((c.querySelector("#memDurrahStart") || {}).value, 1, TOTAL_MATN.durrah, st.prefs.durrahStart);
      const count = Math.max(1, clampInt((c.querySelector("#memDurrahCount") || {}).value, 1, 30, st.prefs.durrahCount || 2));
      st.prefs.durrahStart = start;
      st.prefs.durrahCount = count;
      st.prefs.useDurrah = true;
      saveState();
      startLadder([], getVersesFromStart("durrah", start, count), "new");
    });

    const drMatn = c.querySelector("#memDailyRevMatn");
    if (drMatn) drMatn.addEventListener("change", () => { st.prefs.dailyRevMatn = drMatn.value; saveState(); render(); });
    bindNum("#memDailyRevCount", 1, TOTAL_MATN.shat, v => { st.prefs.dailyRevCount = v; });
    c.querySelectorAll("[data-set-dailyrev]").forEach(b => {
      b.addEventListener("click", () => {
        st.prefs.dailyRevCount = parseInt(b.dataset.setDailyrev, 10);
        saveState();
        render();
      });
    });
    const resetRevCur = c.querySelector("#memResetDailyRevCursor");
    if (resetRevCur) resetRevCur.addEventListener("click", () => {
      st.prefs.dailyRevCursorShat = 1;
      st.prefs.dailyRevCursorDurrah = 1;
      saveState();
      render();
    });
    const launchDailyRevFor = (matnMode) => {
      // قراءة «وصلت إلى» فورًا من الحقول إن لم يكن المستخدم قد ضغط حفظ بعد
      const rsIn = c.querySelector("#memQuickReachedShat") || c.querySelector("#memReachedShat");
      const rdIn = c.querySelector("#memQuickReachedDurrah") || c.querySelector("#memReachedDurrah");
      if (rsIn && parseInt(rsIn.value, 10) > 0) st.reached.shat = clampInt(rsIn.value, 0, TOTAL_MATN.shat, st.reached.shat);
      if (rdIn && parseInt(rdIn.value, 10) > 0) st.reached.durrah = clampInt(rdIn.value, 0, TOTAL_MATN.durrah, st.reached.durrah);
      const cntInput = c.querySelector("#memDailyRevCount");
      if (cntInput) st.prefs.dailyRevCount = clampInt(cntInput.value, 1, TOTAL_MATN.shat, st.prefs.dailyRevCount || 100);
      const savedMode = st.prefs.dailyRevMatn;
      st.prefs.dailyRevMatn = matnMode || savedMode;
      const ranges = getDailyRevRanges(st);
      if (matnMode) st.prefs.dailyRevMatn = savedMode;
      saveState();
      if (!ranges.length) {
        UI.reachedMsg = "⚠️ اكتب رقم «آخر بيت حفظته (وصلت إلى)» أولًا (مثال: 680 في الشاطبية أو 104 في الدرة).";
        render();
        return;
      }
      UI.dailyRevSession = { ranges, doneIdx: {} };
      UI.mode = "daily-rev";
      render();
      window.scrollTo({ top: 0, behavior: "smooth" });
    };
    const startDailyRevShat = c.querySelector("#memStartDailyRevShatBtn");
    if (startDailyRevShat) startDailyRevShat.addEventListener("click", () => launchDailyRevFor("shat"));
    const startDailyRevDurrah = c.querySelector("#memStartDailyRevDurrahBtn");
    if (startDailyRevDurrah) startDailyRevDurrah.addEventListener("click", () => launchDailyRevFor("durrah"));
    const startDailyRev = c.querySelector("#memStartDailyRevBtn");
    if (startDailyRev) startDailyRev.addEventListener("click", () => launchDailyRevFor(null));

    const crMatn = c.querySelector("#memCustomRevMatn");
    if (crMatn) crMatn.addEventListener("change", () => { st.prefs.customRevMatn = crMatn.value; saveState(); });
    const crInp = c.querySelector("#memCustomRevInput");
    if (crInp) crInp.addEventListener("change", () => { st.prefs.customRevInput = crInp.value; saveState(); });
    const crPer = c.querySelector("#memCustomRevPer");
    if (crPer) crPer.addEventListener("change", () => { st.prefs.customRevPerReps = clampInt(crPer.value, 1, 30, 3); saveState(); });
    const crLink = c.querySelector("#memCustomRevLink");
    if (crLink) crLink.addEventListener("change", () => { st.prefs.customRevLinkReps = clampInt(crLink.value, 1, 30, 3); saveState(); });
    const startCustomRev = c.querySelector("#memStartCustomRevBtn");
    if (startCustomRev) startCustomRev.addEventListener("click", () => {
      const matn = (crMatn && crMatn.value) || st.prefs.customRevMatn || "shat";
      const raw = (crInp && crInp.value) || st.prefs.customRevInput || "";
      const perR = clampInt(crPer && crPer.value, 1, 30, st.prefs.customRevPerReps || 3);
      const linkR = clampInt(crLink && crLink.value, 1, 30, st.prefs.customRevLinkReps || 3);
      st.prefs.customRevMatn = matn;
      st.prefs.customRevInput = raw;
      st.prefs.customRevPerReps = perR;
      st.prefs.customRevLinkReps = linkR;
      saveState();

      const nums = parseCustomVerseNums(raw, TOTAL_MATN[matn]);
      if (!nums.length) {
        UI.reachedMsg = "⚠️ اكتب أرقام الأبيات المنسية أولًا (مثال: 15, 22, 40-43).";
        render();
        return;
      }
      const list = getVersesByNums(matn, nums);
      startLadder(
        matn === "shat" ? list : [],
        matn === "durrah" ? list : [],
        "review",
        { perVerseReps: perR, linkReps: linkR }
      );
    });

    const pinTaskBtn = c.querySelector("#memPinCustomRevTaskBtn");
    if (pinTaskBtn) pinTaskBtn.addEventListener("click", () => {
      const matn = (crMatn && crMatn.value) || st.prefs.customRevMatn || "shat";
      const raw = ((crInp && crInp.value) || st.prefs.customRevInput || "").trim();
      const nums = parseCustomVerseNums(raw, TOTAL_MATN[matn]);
      if (!nums.length) {
        UI.reachedMsg = "⚠️ اكتب أرقام الأبيات المنسية أولًا (مثال: 15, 22, 40-43).";
        render();
        return;
      }
      st.prefs.customRevMatn = matn;
      st.prefs.customRevInput = raw;
      saveState();
      if (window.SD_PLANNER && window.SD_PLANNER.addForgottenAbyatTask) {
        window.SD_PLANNER.addForgottenAbyatTask(matn, raw, "مضافة من قسم حفظ ومراجعة المتن");
        UI.reachedMsg = `✓ تمت إضافة الأبيات (${raw}) لقائمة مهامك في «🎯 خطتي اليومية»!`;
      } else {
        UI.reachedMsg = "⚠️ تعذّر الوصول لقائمة المهام.";
      }
      render();
    });
    c.querySelectorAll("[data-daily-chunk]").forEach(b => {
      b.addEventListener("click", () => {
        if (!UI.dailyRevSession) return;
        const k = b.dataset.dailyChunk;
        UI.dailyRevSession.doneIdx[k] = !UI.dailyRevSession.doneIdx[k];
        render();
      });
    });
    const completeDailyRev = c.querySelector("#memCompleteDailyRevBtn");
    if (completeDailyRev) completeDailyRev.addEventListener("click", () => {
      if (!UI.dailyRevSession) return;
      let totalReviewed = 0;
      UI.dailyRevSession.ranges.forEach(r => {
        totalReviewed += r.count;
        const nextCur = r.end >= r.max ? 1 : (r.end + 1);
        if (r.matn === "shat") st.prefs.dailyRevCursorShat = nextCur;
        else st.prefs.dailyRevCursorDurrah = nextCur;
      });
      bumpDailyStat(0, totalReviewed, true);
      UI.reachedMsg = `✓ أحسنت! أتممت مراجعة ${toArNum(totalReviewed)} بيت اليوم وانتقل المؤشر لورد الغد.`;
      UI.dailyRevSession = null;
      UI.mode = "idle";
      saveState();
      playChime("finish");
      render();
    });

    // --- مشغّل التكرار ---
    const exitBtn = c.querySelector("#memExitPlayer");
    if (exitBtn) exitBtn.addEventListener("click", () => {
      try { if (window.speechSynthesis) speechSynthesis.cancel(); } catch {}
      UI.mode = "idle";
      render();
    });

    const ttsPlay = c.querySelector("#memTtsPlayBtn");
    if (ttsPlay) ttsPlay.addEventListener("click", () => {
      if (!("speechSynthesis" in window)) {
        alert("متصفحك لا يدعم القراءة الصوتية المدمجة.");
        return;
      }
      let targetVerses = [];
      if (UI.mode === "quiz" && UI.quiz.queue.length) {
        targetVerses = [UI.quiz.queue[0]];
      } else {
        const step = UI.ladder.steps[UI.ladder.stepIdx];
        if (step) targetVerses = step.verses;
      }
      if (!targetVerses.length) return;
      const text = targetVerses.map(v => `${v.h1 || ""}، ${v.h2 || ""}`).join(". ").trim();
      if (!text) return;
      const rateSel = c.querySelector("#memTtsRate");
      const rate = rateSel ? parseFloat(rateSel.value) || 0.9 : 0.9;
      speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.lang = "ar-SA";
      u.rate = rate;
      const voices = speechSynthesis.getVoices ? speechSynthesis.getVoices() : [];
      const arVoice = voices.find(v => (v.lang || "").toLowerCase().startsWith("ar"));
      if (arVoice) u.voice = arVoice;
      speechSynthesis.speak(u);
    });
    const ttsStop = c.querySelector("#memTtsStopBtn");
    if (ttsStop) ttsStop.addEventListener("click", () => {
      try { if (window.speechSynthesis) speechSynthesis.cancel(); } catch {}
    });

    const countBtn = c.querySelector("#memCountBtn");
    if (countBtn) countBtn.addEventListener("click", recordRep);

    const undoRep = c.querySelector("#memUndoRep");
    if (undoRep) undoRep.addEventListener("click", () => {
      if (UI.ladder.repCount > 0) {
        UI.ladder.repCount -= 1;
        UI.ladder.totalRepsDone = Math.max(0, UI.ladder.totalRepsDone - 1);
        render();
      }
    });
    const resetStep = c.querySelector("#memResetStep");
    if (resetStep) resetStep.addEventListener("click", () => { UI.ladder.repCount = 0; render(); });

    const prevStep = c.querySelector("#memPrevStep");
    if (prevStep) prevStep.addEventListener("click", () => {
      if (UI.ladder.stepIdx > 0) {
        UI.ladder.stepIdx -= 1;
        UI.ladder.repCount = 0;
        UI.ladder.peeked = {};
        UI.ladder.toast = "";
        render();
      }
    });
    const skipStep = c.querySelector("#memSkipStep");
    if (skipStep) skipStep.addEventListener("click", advanceLadderStep);

    c.querySelectorAll("[data-jump-step]").forEach(b => {
      b.addEventListener("click", () => {
        UI.ladder.stepIdx = parseInt(b.dataset.jumpStep, 10);
        UI.ladder.repCount = 0;
        UI.ladder.peeked = {};
        UI.ladder.toast = "";
        render();
      });
    });

    c.querySelectorAll("[data-vis]").forEach(b => {
      b.addEventListener("click", () => {
        UI.ladder.displayMode = b.dataset.vis;
        UI.ladder.peeked = {};
        render();
      });
    });

    c.querySelectorAll("[data-peek-key]").forEach(row => {
      row.addEventListener("click", () => {
        if (UI.mode === "ladder") {
          const isLastHidden = st.prefs.hideLastRep && (UI.ladder.repCount === UI.ladder.steps[UI.ladder.stepIdx].target - 1) && UI.ladder.displayMode === "full";
          if (UI.ladder.displayMode === "full" && !isLastHidden) return;
          const k = row.dataset.peekKey;
          UI.ladder.peeked[k] = !UI.ladder.peeked[k];
          render();
        } else if (UI.mode === "quiz") {
          UI.quiz.reveal = UI.quiz.reveal === "full" ? "hidden" : "full";
          render();
        }
      });
    });

    // --- شاشة إتمام التكرار ---
    const undoReached = c.querySelector("#memUndoReachedUpdate");
    if (undoReached) undoReached.addEventListener("click", () => {
      if (UI.ladder.prevReached) {
        st.reached = { ...UI.ladder.prevReached };
        UI.ladder.newReached = null;
        saveState();
        render();
      }
    });
    const nextSess = c.querySelector("#memNextSessionBtn");
    if (nextSess) nextSess.addEventListener("click", () => { UI.tab = "memorize"; UI.mode = "idle"; render(); });
    const quizSess = c.querySelector("#memQuizSessionBtn");
    if (quizSess) quizSess.addEventListener("click", () => startQuiz([...UI.ladder.shatVerses, ...UI.ladder.durrahVerses]));
    const repLadder = c.querySelector("#memRepeatLadderBtn");
    if (repLadder) repLadder.addEventListener("click", () => startLadder(UI.ladder.shatVerses, UI.ladder.durrahVerses, UI.sessionSource));
    const backSetup = c.querySelector("#memBackToSetupBtn");
    if (backSetup) backSetup.addEventListener("click", () => { UI.mode = "idle"; render(); });

    // --- المراجعة ---
    const saveReachedBtn = c.querySelector("#memSaveReachedBtn");
    if (saveReachedBtn) saveReachedBtn.addEventListener("click", () => {
      const rs = c.querySelector("#memReachedShat");
      const rd = c.querySelector("#memReachedDurrah");
      st.reached.shat = clampInt(rs.value, 0, TOTAL_MATN.shat, 0);
      st.reached.durrah = clampInt(rd.value, 0, TOTAL_MATN.durrah, 0);
      st.prefs.shatStart = getNextAvailableStart("shat", st.reached.shat);
      st.prefs.durrahStart = getNextAvailableStart("durrah", st.reached.durrah);
      UI.reachedMsg = "✓ تم حفظ موضعك وتحديث قائمة المراجعة وبداية الحفظ الجديد.";
      saveState();
      render();
    });

    const revMatn = c.querySelector("#memRevMatn");
    if (revMatn) revMatn.addEventListener("change", () => { st.prefs.reviewMatn = revMatn.value; saveState(); render(); });
    const revScope = c.querySelector("#memRevScope");
    if (revScope) revScope.addEventListener("change", () => { st.prefs.reviewScope = revScope.value; saveState(); render(); });
    bindNum("#memRevLastN", 1, 200, v => { st.prefs.reviewLastN = v; });
    bindNum("#memRevShatFrom", 1, TOTAL_MATN.shat, v => { st.prefs.reviewShatFrom = v; });
    bindNum("#memRevShatTo", 1, TOTAL_MATN.shat, v => { st.prefs.reviewShatTo = v; });
    bindNum("#memRevDurrahFrom", 1, TOTAL_MATN.durrah, v => { st.prefs.reviewDurrahFrom = v; });
    bindNum("#memRevDurrahTo", 1, TOTAL_MATN.durrah, v => { st.prefs.reviewDurrahTo = v; });
    bindCheck("#memRevShuffle", v => { st.prefs.reviewShuffle = v; });

    const startQuizBtn = c.querySelector("#memStartQuizBtn");
    if (startQuizBtn) startQuizBtn.addEventListener("click", () => startQuiz(getReviewCandidates()));

    const startRevLadderBtn = c.querySelector("#memStartRevLadderBtn");
    if (startRevLadderBtn) startRevLadderBtn.addEventListener("click", () => {
      const list = getReviewCandidates().slice(0, 10);
      startLadder(list.filter(v => v.matn === "shat"), list.filter(v => v.matn === "durrah"), "review");
    });

    c.querySelectorAll("[data-list-filter]").forEach(b => {
      b.addEventListener("click", () => { UI.reviewListFilter = b.dataset.listFilter; render(); });
    });

    c.querySelectorAll("[data-toggle-status]").forEach(b => {
      b.addEventListener("click", () => {
        const k = b.dataset.toggleStatus;
        const cur = st.status[k] || { state: "memorized", reps: 0, reviews: 0, lastDate: todayStr() };
        const nextMap = { memorized: "mastered", mastered: "weak", weak: "memorized" };
        cur.state = nextMap[cur.state] || "mastered";
        st.status[k] = cur;
        saveState();
        render();
      });
    });

    c.querySelectorAll("[data-drill-one]").forEach(b => {
      b.addEventListener("click", () => {
        const v = extractVerses().byKey.get(b.dataset.drillOne);
        if (!v) return;
        startLadder(v.matn === "shat" ? [v] : [], v.matn === "durrah" ? [v] : [], "review");
      });
    });

    // --- مشغّل التسميع ---
    const hFirst = c.querySelector("#memQuizHintFirst");
    if (hFirst) hFirst.addEventListener("click", () => { UI.quiz.reveal = "first"; render(); });
    const hSadr = c.querySelector("#memQuizHintSadr");
    if (hSadr) hSadr.addEventListener("click", () => { UI.quiz.reveal = "sadr"; render(); });
    const qRev = c.querySelector("#memQuizRevealBtn");
    if (qRev) qRev.addEventListener("click", () => { UI.quiz.reveal = "full"; render(); });
    const qWeak = c.querySelector("#memQuizWeakBtn");
    if (qWeak) qWeak.addEventListener("click", () => rateQuiz(false));
    const qGood = c.querySelector("#memQuizGoodBtn");
    if (qGood) qGood.addEventListener("click", () => rateQuiz(true));

    const drillWeak = c.querySelector("#memDrillWeakBtn");
    if (drillWeak) drillWeak.addEventListener("click", () => {
      const ws = UI.quiz.weak;
      startLadder(ws.filter(v => v.matn === "shat"), ws.filter(v => v.matn === "durrah"), "review");
    });
    const backRev = c.querySelector("#memBackToReviewBtn");
    if (backRev) backRev.addEventListener("click", () => { UI.tab = "review"; UI.mode = "idle"; render(); });

    // --- تصفّح المتن وإضافة أبيات ---
    const customMatn = c.querySelector("#memCustomMatn");
    if (customMatn) customMatn.addEventListener("change", () => {
      const startInput = c.querySelector("#memCustomStartNum");
      if (startInput) startInput.value = getNextAvailableStart(customMatn.value, st.reached[customMatn.value]);
    });

    const addCustomBtn = c.querySelector("#memAddCustomBtn");
    if (addCustomBtn) addCustomBtn.addEventListener("click", () => {
      const matn = c.querySelector("#memCustomMatn").value;
      const startNum = clampInt(c.querySelector("#memCustomStartNum").value, 1, 1200, 1);
      const raw = c.querySelector("#memCustomText").value;
      const lines = raw.split(/\r?\n/).map(l => l.trim()).filter(Boolean);
      if (!lines.length) { UI.customMsg = "اكتب بيتًا واحدًا على الأقل أولًا."; render(); return; }

      const existing = loadCustomVerses();
      let added = 0;
      lines.forEach((line, idx) => {
        const parts = line.split(/\s*(?:\||•|\t|\s{3,})\s*/);
        const h1 = cleanText(parts[0] || "");
        const h2 = cleanText(parts.slice(1).join(" "));
        const num = startNum + idx;
        const exIdx = existing.findIndex(x => x.matn === matn && x.num === num);
        const obj = { matn, num, h1, h2 };
        if (exIdx >= 0) existing[exIdx] = obj;
        else existing.push(obj);
        added++;
      });
      saveCustomVerses(existing);
      UI.customMsg = `✓ تمت إضافة/تحديث ${toArNum(added)} بيت في ${MATN_LABEL[matn]} (بداية من ${toArNum(startNum)}).`;
      UI.libMatn = matn;
      render();
    });

    const clearCustom = c.querySelector("#memClearCustomBtn");
    if (clearCustom) clearCustom.addEventListener("click", () => {
      if (confirm("هل تريد حذف جميع الأبيات التي أضفتها يدويًا؟")) {
        saveCustomVerses([]);
        UI.customMsg = "تم حذف الأبيات المضافة يدويًا.";
        render();
      }
    });

    c.querySelectorAll("[data-del-custom]").forEach(b => {
      b.addEventListener("click", () => {
        const [matn, nStr] = b.dataset.delCustom.split(":");
        const n = parseInt(nStr, 10);
        saveCustomVerses(loadCustomVerses().filter(x => !(x.matn === matn && x.num === n)));
        render();
      });
    });

    c.querySelectorAll("[data-lib-matn]").forEach(b => {
      b.addEventListener("click", () => { UI.libMatn = b.dataset.libMatn; render(); });
    });

    const libSearch = c.querySelector("#memLibSearch");
    if (libSearch) libSearch.addEventListener("input", () => {
      UI.libSearch = libSearch.value;
      const pos = libSearch.selectionStart;
      render();
      const nf = UI.container.querySelector("#memLibSearch");
      if (nf) { nf.focus(); try { nf.setSelectionRange(pos, pos); } catch {} }
    });

    // تصدير واستيراد ومسح
    const expBtn = c.querySelector("#memExportBtn");
    if (expBtn) expBtn.addEventListener("click", () => {
      const payload = { version: 1, exportedAt: todayStr(), state: loadState(), customVerses: loadCustomVerses() };
      const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `shatibiyyah-durrah-hifz-${todayStr()}.json`;
      a.click();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    });

    const impInput = c.querySelector("#memImportInput");
    if (impInput) impInput.addEventListener("change", () => {
      const file = impInput.files && impInput.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const data = JSON.parse(String(reader.result || "{}"));
          if (data.state) {
            localStorage.setItem(STATE_KEY, JSON.stringify(data.state));
            MEM_STATE = null;
          }
          if (Array.isArray(data.customVerses)) {
            saveCustomVerses(data.customVerses);
          }
          UI.customMsg = "✓ تم استيراد النسخة الاحتياطية بنجاح.";
          render();
        } catch {
          alert("تعذّر قراءة الملف. تأكد أنه ملف نسخة احتياطية JSON صحيح.");
        }
      };
      reader.readAsText(file);
    });

    const resetAll = c.querySelector("#memResetAllBtn");
    if (resetAll) resetAll.addEventListener("click", () => {
      if (confirm("هل تريد مسح تقدّم الحفظ والمراجعة (مع الإبقاء على الأبيات المضافة)؟")) {
        localStorage.removeItem(STATE_KEY);
        MEM_STATE = null;
        render();
      }
    });
  }

  function bindGlobalKeys() {
    if (UI.keyBound) return;
    UI.keyBound = true;
    document.addEventListener("keydown", e => {
      if (!UI.active || !UI.container || !document.body.contains(UI.container)) return;
      if (["INPUT", "TEXTAREA", "SELECT"].includes((e.target || {}).tagName)) return;

      if (UI.mode === "ladder") {
        if (e.code === "Space" || e.code === "Enter") {
          if ((e.target || {}).tagName === "BUTTON") return;
          e.preventDefault();
          recordRep();
        } else if (e.key === "Backspace" || e.key === "-") {
          if (UI.ladder.repCount > 0) {
            e.preventDefault();
            UI.ladder.repCount -= 1;
            UI.ladder.totalRepsDone = Math.max(0, UI.ladder.totalRepsDone - 1);
            render();
          }
        }
      } else if (UI.mode === "quiz") {
        if (e.code === "Space" && UI.quiz.reveal !== "full") {
          e.preventDefault();
          UI.quiz.reveal = "full";
          render();
        } else if (UI.quiz.reveal === "full" && e.key === "1") {
          rateQuiz(false);
        } else if (UI.quiz.reveal === "full" && e.key === "2") {
          rateQuiz(true);
        }
      }
    });
  }

  window.SD_MEMORIZE = {
    render,
    deactivate() { UI.active = false; },
    updateBadge,
    getStats: getSavedStats,
    setCustomReview(matn, range) {
      const st = loadState();
      st.prefs.customRevMatn = matn === "durrah" ? "durrah" : "shat";
      st.prefs.customRevInput = String(range || "").trim();
      st.prefs.customRevPerReps = st.prefs.customRevPerReps || 3;
      st.prefs.customRevLinkReps = st.prefs.customRevLinkReps || 3;
      UI.tab = "memorize";
      UI.mode = "idle";
      saveState();
    }
  };
})();
