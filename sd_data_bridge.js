/* =====================================================================
   جسر توحيد البيانات (Adapter):
   يحوّل تلقائيًا بيانات الأبواب ch61–ch155 المحفوظة في window.SD_DATA
   إلى البنية المعتمدة في window.SD_CHAPTERS (sections / basicQA / flashcards / bank)
   لتعمل بسلاسة داخل app.js ومحرّك الفلاش كاردز flashcards.js.
   ===================================================================== */

(function () {
  const src = window.SD_DATA || {};
  const list = window.SD_CHAPTERS || [];

  list.forEach(ch => {
    const d = src[ch.id];
    if (!d) return;

    // 1) قسم الشرح
    if ((!ch.sections || !ch.sections.length) && d.study) {
      ch.sections = [
        {
          title: d.subtitle ? `${d.title} — ${d.subtitle}` : (d.title || ch.title),
          html: d.study
        }
      ];
    }

    // 2) الأسئلة الأساسية
    if ((!ch.basicQA || !ch.basicQA.length) && Array.isArray(d.basic)) {
      ch.basicQA = d.basic.map(item => ({
        q: item.q || "",
        a: item.a || "",
        ref: item.ref || ""
      }));
    }

    // 3) بطاقات الفلاش كاردز
    if ((!ch.flashcards || !ch.flashcards.length) && Array.isArray(d.cards)) {
      ch.flashcards = d.cards.map(c => ({
        cat: c.cat || "فرش بالدليل",
        f: c.f || c.q || "",
        b: c.b || c.a || "",
        ref: c.ref || ""
      }));
    }

    // 4) بنك الاختيار من متعدد والتطبيقات
    if (!ch.bank) {
      ch.bank = { mcq: [], applied: [] };
    }
    if ((!ch.bank.mcq || !ch.bank.mcq.length) && Array.isArray(d.mcq)) {
      ch.bank.mcq = d.mcq.map(m => ({
        q: m.q || "",
        opts: m.opts || m.options || [],
        ans: (typeof m.ans === "number") ? m.ans : (typeof m.correct === "number" ? m.correct : 0),
        exp: m.exp || ""
      }));
    }
    if ((!ch.bank.applied || !ch.bank.applied.length) && Array.isArray(d.essay)) {
      ch.bank.applied = d.essay.map(e => ({
        type: e.type || "تحرير وتطبيق",
        q: e.q || "",
        a: e.a || "",
        ref: e.ref || ""
      }));
    }
  });
})();
