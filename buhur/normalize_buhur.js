/* =====================================================================
   مدقّق وموحّد بطاقات «البحور الزاخرة» لجميع الأرباع الـ ٢٧٩ (٣٠ جزءًا)
   ١) يفصل تلقائيًّا أي بطاقة فرش/أصول تجمع أكثر من كلمة قرآنية (﴿...﴾)
      إلى بطاقات مستقلة — كلمة واحدة في كل بطاقة — مع استثناء الإدغام والإمالة.
   ٢) يكمل تلقائيًّا الأدلة الحرفية الناقصة من الشاطبية والدرة (المتصل،
      المنفصل، إمالة جاء/شاء، البدل، ميم الجمع، النقل والسكت، الهمز المفرد،
      هاء الكناية قبل ساكن) ويزيل الشرطات الفارغة «—».
   ٣) يعمل محليًّا عبر file:// قبل تشغيل buhur.js و buhur_flashcards.js.
   ===================================================================== */

(function () {
  const quarters = window.SD_BUHUR_QUARTERS;
  if (!Array.isArray(quarters) || !quarters.length) return;

  function norm(str) {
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

  // ---------- الشواهد الحرفية المعتمدة ----------
  const PROOFS = {
    muttasil: {
      shatRef: "الشاطبية ١٦٨ (المد المتصل)",
      shatVerse: "إِذَا أَلِفٌ أَوْ يَاؤُهَا بَعْدَ كَسْرَةٍ * أَوِ الْوَاوُ عَنْ ضَمٍّ لَقِيَ الْهَمْزَ طُوِّلَا",
      durrahRef: "الدرة ٢٢ (المد المتصل)",
      durrahVerse: "وَمَدَّهُمُ وَسِّطْ وَمَا انْفَصَلَ اقْصُرَنْ * أَلَا حُزْ",
      hasShat: s => s.includes("اذا الف") || s.includes("لقي الهمز"),
      hasDurrah: s => s.includes("ومدهم وسط")
    },
    munfasil: {
      shatRef: "الشاطبية ١٦٩ (المد المنفصل)",
      shatVerse: "فَإِنْ يَنْفَصِلْ فَالْقَصْرَ بَادِرْهُ طَالِبًا * بِخُلْفِهِمَا يُرْوِيكَ دَرًّا وَمُخْضَلَا",
      durrahRef: "الدرة ٢٢ (المد المنفصل)",
      durrahVerse: "وَمَدَّهُمُ وَسِّطْ وَمَا انْفَصَلَ اقْصُرَنْ * أَلَا حُزْ",
      hasShat: s => s.includes("فان ينفصل") || s.includes("فالقصر بادره"),
      hasDurrah: s => s.includes("وما انفصل اقصرن") || s.includes("ومدهم وسط")
    },
    jaa: {
      shatRef: "الشاطبية ٣٢٠ (إمالة جاء/شاء/زاد)",
      shatVerse: "وَحَاقَ وَزَاغُوا جَاءَ شَاءَ وَزَادَ فُزْ * وَجَاءَ ابْنُ ذَكْوَانٍ وَفِي شَاءَ مَيَّلَا",
      durrahRef: "الدرة ٤٣ (إمالة خلف العاشر)",
      durrahVerse: "وَبِالْفَتْحِ قَهَّارَ الْبَوَارِ ضِعَافَ مَعْ * عَيْنَ الثُّلَاثِي رَانَ شَا جَاءَ مَيِّلَا",
      hasShat: s => s.includes("وحاق وزاغوا") || s.includes("وجاء ابن ذكوان"),
      hasDurrah: s => s.includes("ران شا جاء") || s.includes("عين الثلاثي")
    },
    badal: {
      shatRef: "الشاطبية ١٧١ (مد البدل)",
      shatVerse: "وَمَا بَعْدَ هَمْزٍ ثَابِتٍ أَوْ مُغَيَّرٍ * فَقَصْرٌ وَقَدْ يُرْوَى لِوَرْشٍ مُطَوَّلَا",
      durrahRef: "الدرة ٢٢ (مد البدل)",
      durrahVerse: "وَبَعْدَ الْهَمْزِ وَاللِّينِ أُصِّلَا",
      hasShat: s => s.includes("بعد همز ثابت") || s.includes("يروي لورش مطولا"),
      hasDurrah: s => s.includes("وبعد الهمز واللين") || s.includes("واللين اصلا")
    },
    mim: {
      shatRef: "الشاطبية ١١١ (صلة ميم الجمع)",
      shatVerse: "وَصِلْ ضَمَّ مِيمِ الْجَمْعِ قَبْلَ مُحَرَّكٍ * دِرَاكًا وَقَالُونُ بِتَخْيِيرِهِ جَلَا",
      durrahRef: "الدرة ١٣ (صلة ميم الجمع)",
      durrahVerse: "وَصِلْ ضَمَّ مِيمِ الْجَمْعِ أَصْلٌ",
      hasShat: s => s.includes("وصل ضم ميم الجمع"),
      hasDurrah: s => s.includes("ميم الجمع اصل")
    },
    hamzMufrad: {
      shatRef: "الشاطبية ٢٢٠ (الهمز المفرد الساكن)",
      shatVerse: "إِذَا سَكَنَتْ فَاءً مِنَ الْفِعْلِ هَمْزَةٌ * فَوَرْشٌ يُرِيهَا حَرْفَ مَدٍّ مُبَدِّلَا",
      durrahRef: "الدرة ٢٨ (الهمز المفرد الساكن)",
      durrahVerse: "وَسَاكِنَهُ حَقِّقْ حِمَاهُ وَأَبْدِلَنْ * إِذَنْ غَيْرَ أَنْبِئْهُمْ وَنَبِّئْهُمْ فَلَا",
      hasShat: s => s.includes("اذا سكنت فاء"),
      hasDurrah: s => s.includes("وساكنه حقق حماه")
    },
    naql: {
      shatRef: "الشاطبية ٢٢٦ (النقل لورش)",
      shatVerse: "وَحَرِّكْ لِوَرْشٍ كُلَّ سَاكِنٍ آخِرٍ * صَحِيحٍ بِشَكْلِ الْهَمْزِ وَاحْذِفْهُ مُسْهِلَا",
      durrahRef: "الدرة ٣٧ (ترك السكت)",
      durrahVerse: "وَحَقِّقْ هَمْزَ الْوَقْفِ وَالسَّكْتُ أُهْمِلَا",
      hasShat: s => s.includes("وحرك لورش"),
      hasDurrah: s => s.includes("والسكت اهملا")
    },
    haSakin: {
      shatRef: "الشاطبية ١٥٨ (هاء الكناية قبل ساكن)",
      shatVerse: "وَلَمْ يَصِلُوا هَا مُضْمَرٍ قَبْلَ سَاكِنٍ * وَمَا قَبْلَهُ التَّحْرِيكُ لِلْكُلِّ وُصِّلَا",
      durrahRef: "الدرة ١٨ (موافقة الأصول)",
      durrahVerse: "سكت ابن الجزري فوافق الثلاثة السبعة على عدم صلة الهاء قبل ساكن",
      hasShat: s => s.includes("ولم يصلوا ها مضمر"),
      hasDurrah: s => s.includes("قبل ساكن") || s.includes("سكت ابن الجزري")
    },
    kafirin: {
      shatRef: "الشاطبية ٣٢٣ (إمالة كافرين والكافرين بالياء)",
      shatVerse: "وَمَعْ كَافِرِينَ الْكَافِرِينَ بِيَائِهِ * وَهَارٍ رَوَى مُرْوٍ بِخُلْفٍ صَدٍ حَلَا",
      durrahRef: "الدرة ٤٤–٤٥ (مخالفة يعقوب: رويس يميل الكل ورَوح يفتح إلا النمل)",
      durrahVerse: "وَلَا تُمِلْ حُزْ سِوَى أَعْمَى بِسُبْحَانَ أَوَّلَا | وَطُلْ كَافِرِينَ الْكُلَّ وَالنَّمْلَ حُطْ",
      hasShat: s => s.includes("ومع كافرين الكافرين") && s.includes("وهار روي"),
      hasDurrah: s => s.includes("وطل كافرين الكل") && s.includes("والنمل حط")
    },
    yaqubNoImalah: {
      shatRef: "الشاطبية ٣٢١ (الألف قبل راء طرف مكسورة)",
      shatVerse: "وَفِي أَلِفَاتٍ قَبْلَ رَا طَرَفٍ أَتَتْ * بِكَسْرٍ أَمِلْ تُدْعَى حَمِيدًا وَتُقْبَلَا",
      durrahRef: "الدرة ٤٤ (مخالفة يعقوب لأبي عمرو)",
      durrahVerse: "كَالْأَبْرَارِ رُؤْيَا اللَّامِ تَوْرَاةَ فِدْ وَلَا * تُمِلْ حُزْ سِوَى أَعْمَى بِسُبْحَانَ أَوَّلَا",
      hasShat: s => s.includes("قبل را طرف") || s.includes("قبل راء طرف") || s.includes("ذوات الياء") || s.includes("فعلي") || s.includes("ذو الرا") || s.includes("الابرار"),
      hasDurrah: s => s.includes("ولا تمل حز") || s.includes("تمل حز")
    },
    qadIdh: {
      shatRef: "الشاطبية ٢٧٧ (باب دال قد)",
      shatVerse: "وَقَدْ سَحَبَتْ ذَيْلًا ضَفَا ظَلَّ زَرْنَبٌ * جَلَتْهُ صَبَاهُ شَائِقًا وَمُعَلِّلَا",
      durrahRef: "الدرة ٣٨ (مخالفة يعقوب لأبي عمرو)",
      durrahVerse: "وَأَظْهَرَ إِذْ مَعْ قَدْ وَتَاءِ مُؤَنَّثٍ * أَلَا حُزْ وَعِنْدَ الثَّاءِ لِلتَّاءِ فُصِّلَا",
      hasShat: s => s.includes("وقد سحبت ذيلا"),
      hasDurrah: s => s.includes("واظهر اذ مع قد")
    }
  };

  function appendProof(item, proof) {
    const sn = norm(item.shatVerse);
    const dn = norm(item.durrahVerse);
    if (!proof.hasShat(sn)) {
      item.shatRef = item.shatRef ? `${item.shatRef} + ${proof.shatRef}` : proof.shatRef;
      item.shatVerse = (item.shatVerse && item.shatVerse !== "—")
        ? `${item.shatVerse} | ${proof.shatVerse}`
        : proof.shatVerse;
    }
    if (!proof.hasDurrah(dn)) {
      item.durrahRef = item.durrahRef ? `${item.durrahRef} + ${proof.durrahRef}` : proof.durrahRef;
      item.durrahVerse = (item.durrahVerse && item.durrahVerse !== "—")
        ? `${item.durrahVerse} | ${proof.durrahVerse}`
        : proof.durrahVerse;
    }
  }

  function enrichProofs(item) {
    // تنظيف الشرطات الفارغة
    if (!item.shatVerse || item.shatVerse.trim() === "—") {
      item.shatVerse = "موافقة أصل القراءة في الشاطبية (انظر المرجع أعلاه)";
    }
    if (!item.durrahVerse || item.durrahVerse.trim() === "—") {
      item.durrahVerse = "سكت ابن الجزري في الدرة فوافق كلٌّ أصله في الشاطبية";
    }

    const txt = norm(`${item.word} ${item.readings} ${item.key}`);

    // تصحيح نسبة التقليل لورش في «جاء» إن وُجدت
    if (norm(item.word).includes("جاء") || txt.includes("جاءهم")) {
      item.readings = String(item.readings || "")
        .replace(/ولورش إمالة\/تقليل/g, "ولا تقليل لورش في «جاء»")
        .replace(/تقليل لورش في «جاء»/g, "لا تقليل لورش في «جاء»");
    }

    if (txt.includes("متصل") || norm(item.word).includes("اولئك")) {
      appendProof(item, PROOFS.muttasil);
    }
    if (txt.includes("منفصل") || txt.includes("بما انزل") || txt.includes("وما انزل") || txt.includes("ما امر")) {
      appendProof(item, PROOFS.munfasil);
    }
    if (
      (txt.includes("جاء") || txt.includes("شاء") || txt.includes("زاد") || txt.includes("زاغوا") || txt.includes("حاق")) &&
      (txt.includes("امال") || txt.includes("يميل") || txt.includes("تمال") || txt.includes("ميل") || item.kind === "imalah")
    ) {
      appendProof(item, PROOFS.jaa);
    }
    if (txt.includes("مد بدل") || txt.includes("مد البدل") || txt.includes("ثلاثه البدل")) {
      appendProof(item, PROOFS.badal);
    }
    if (txt.includes("ميم الجمع")) {
      appendProof(item, PROOFS.mim);
    }
    if (txt.includes("همز مفرد") || txt.includes("الهمز الساكن") || txt.includes("همز ساكن")) {
      appendProof(item, PROOFS.hamzMufrad);
    }
    if (txt.includes("النقل لورش") || txt.includes("سكت على ال") || txt.includes("السكت لخلف")) {
      appendProof(item, PROOFS.naql);
    }
    if ((txt.includes("هاء الكنايه") || txt.includes("هاء الضمير")) && txt.includes("قبل ساكن")) {
      appendProof(item, PROOFS.haSakin);
    }

    // تصحيح شامل لمواضع «كافرين / الكافرين / للكافرين / بالكافرين» (دون «كافرون»!) لكل البحور
    const wn = norm(item.word);
    if (wn.includes("كافرين") && !wn.includes("كافرون")) {
      const isNaml43 = norm(item.ayah).includes("النمل") && (String(item.ayah).includes("٤٣") || String(item.ayah).includes("43"));
      const rawR = String(item.readings || "");
      if (rawR.includes("ومنهم يعقوب") || rawR.includes("ويعقوب فتح") || !rawR.includes("رويس")) {
        item.readings = isNaml43
          ? "<strong>أبو عمرو، ودوري الكسائي، ويعقوب براوييه (رويس ورَوح):</strong> إمالة كبرى.<br><strong>ورش:</strong> تقليل (بين بين) قولًا واحدًا.<br><strong>الباقون:</strong> الفتح."
          : "<strong>أبو عمرو، ودوري الكسائي، ورويس عن يعقوب:</strong> إمالة كبرى.<br><strong>ورش:</strong> تقليل (بين بين) قولًا واحدًا.<br><strong>الباقون (ومنهم رَوح عن يعقوب!):</strong> الفتح (إلا موضع النمل: ٤٣ فيميله رَوح أيضًا).";
      }
      if (!PROOFS.kafirin.hasShat(norm(item.shatVerse))) {
        item.shatRef = PROOFS.kafirin.shatRef;
        item.shatVerse = PROOFS.kafirin.shatVerse;
      }
      if (!PROOFS.kafirin.hasDurrah(norm(item.durrahVerse))) {
        item.durrahRef = PROOFS.kafirin.durrahRef;
        item.durrahVerse = PROOFS.kafirin.durrahVerse;
      }
      if (String(item.shatRef || "").includes("الشاطبية ٣٢٤")) {
        item.shatRef = String(item.shatRef).replace("الشاطبية ٣٢٤", "الشاطبية ٣٢٣");
      }
    }

    // استبدال الشرح النثري لمخالفة يعقوب في الإمالة بالشاهد الحرفي من الدرة ٤٤ لكل البحور
    const dvNorm = norm(item.durrahVerse);
    if (
      dvNorm.includes("يعقوب يفتح الالف قبل الراء") ||
      dvNorm.includes("ابو جعفر ويعقوب علي الفتح وخلف العاشر علي الاماله")
    ) {
      item.durrahRef = "الدرة ٤٣–٤٤ (مخالفة يعقوب لأبي عمرو)";
      item.durrahVerse = dvNorm.includes("ابو جعفر")
        ? "وَبِالْفَتْحِ قَهَّارَ الْبَوَارِ ضِعَافَ مَعْ * عَيْنَ الثُّلَاثِي رَانَ شَا جَاءَ مَيِّلَا | كَالْأَبْرَارِ رُؤْيَا اللَّامِ تَوْرَاةَ فِدْ وَلَا * تُمِلْ حُزْ سِوَى أَعْمَى بِسُبْحَانَ أَوَّلَا"
        : PROOFS.yaqubNoImalah.durrahVerse;
    } else if (
      item.kind === "imalah" &&
      !PROOFS.yaqubNoImalah.hasDurrah(dvNorm) &&
      (txt.includes("يعقوب") || txt.includes("خالف ابا عمرو")) &&
      !wn.includes("كافرين") &&
      !dvNorm.includes("ران شا جاء") &&
      !dvNorm.includes("هاء التانيث")
    ) {
      appendProof(item, PROOFS.yaqubNoImalah);
    }

    // استبدال الشرح النثري لمخالفة يعقوب وأبي جعفر في دال «قد» بالشاهد الحرفي من الدرة ٣٨
    if (dvNorm.includes("يظهران دال قد") || dvNorm.includes("يظهران دال «قد»")) {
      item.durrahRef = PROOFS.qadIdh.durrahRef;
      item.durrahVerse = PROOFS.qadIdh.durrahVerse;
    } else if (
      item.kind === "idgham" &&
      (wn.includes("قد ") || txt.includes("دال قد") || txt.includes("دال «قد»")) &&
      txt.includes("يعقوب") &&
      !PROOFS.qadIdh.hasDurrah(dvNorm)
    ) {
      appendProof(item, PROOFS.qadIdh);
    }
  }

  // ---------- استخراج القراءة الموافقة لكل كلمة عند الفصل ----------
  function pickReadingsForWord(fullReadings, segment) {
    const html = String(fullReadings || "");
    const lines = html.split(/<br\s*\/?>/i).map(l => l.trim()).filter(Boolean);
    if (lines.length <= 1) return html;

    const segClean = norm(segment.replace(/[﴿﴾]/g, ""));
    if (!segClean) return html;

    const parts = segClean.split(/\s+/).filter(w => w.length >= 2);
    const matched = lines.filter(line => {
      const ln = norm(line);
      if (ln.includes(segClean)) return true;
      return parts.some(p => p.length >= 3 && ln.includes(p));
    });

    return matched.length ? matched.join("<br>") : html;
  }

  // ---------- فصل البطاقات متعددة الكلمات (فرش + أصول فقط؛ مع إبقاء الإدغام والإمالة!) ----------
  function extractQuranSegments(wordStr) {
    const s = String(wordStr || "");
    const matches = s.match(/﴿[^﴾]+﴾/g);
    let rawSegs = null;

    if (matches && matches.length > 1) {
      // التأكد أن الكلمات مفصولة بـ "/" أو "،" أو "و" بين قوسين قرآنيين (وليست آية متصلة واحدة)
      const between = s.match(/﴾([^﴿]+)﴿/g) || [];
      const hasMultiSeparator = between.some(b => {
        const mid = b.slice(1, -1).trim();
        return mid === "/" || mid === "و" || mid === "،" || mid === "," || mid === "أو" || mid === "+" || mid === "|";
      });
      if (hasMultiSeparator) rawSegs = matches;
    } else if (matches && matches.length === 1) {
      // دعم حالة جمع عدة كلمات داخل قوس قرآني واحد مثل: ﴿أ / ب﴾ أو ﴿أ، ب﴾
      const inner = matches[0].slice(1, -1).trim();
      if (/[\/،,|+]/.test(inner)) {
        const parts = inner.split(/\s*[\/،,|+]+\s*/).map(p => p.trim()).filter(Boolean);
        if (parts.length > 1) rawSegs = parts.map(p => `﴿${p}﴾`);
      }
    }

    if (!rawSegs) return null;

    // تجاهل الكلمات المتطابقة داخل نفس العنوان (مثل ﴿أُفٍّ﴾ / ﴿أُفٍّ﴾)
    const uniq = [];
    const seen = new Set();
    rawSegs.forEach(m => {
      const nm = norm(m);
      if (!seen.has(nm)) { seen.add(nm); uniq.push(m); }
    });
    return uniq.length > 1 ? uniq : null;
  }

  function processQuarter(q) {
    const srcItems = Array.isArray(q.items) ? q.items : [];
    const out = [];
    const seenKeys = new Set();

    // أولًا: سجل الكلمات المفردة الموجودة فعلًا لتفادي التكرار عند الفصل
    srcItems.forEach(it => {
      const segs = extractQuranSegments(it.word);
      if (!segs) {
        seenKeys.add(`${it.kind}|${norm(it.word)}`);
      }
    });

    srcItems.forEach(it => {
      // استثناء صريح: لا نفصل الإدغام الكبير ولا الإمالات
      if (it.kind === "idgham" || it.kind === "imalah") {
        const copy = Object.assign({}, it);
        enrichProofs(copy);
        out.push(copy);
        return;
      }

      const segs = extractQuranSegments(it.word);
      if (!segs) {
        const copy = Object.assign({}, it);
        enrichProofs(copy);
        out.push(copy);
        return;
      }

      // فصل البطاقة إلى بطاقات مفردة — كلمة واحدة لكل بطاقة!
      segs.forEach(seg => {
        const dedupKey = `${it.kind}|${norm(seg)}`;
        if (seenKeys.has(dedupKey)) return; // موجودة مسبقًا كبطاقة مستقلة
        seenKeys.add(dedupKey);

        const sub = Object.assign({}, it, {
          word: seg,
          readings: pickReadingsForWord(it.readings, seg)
        });
        enrichProofs(sub);
        out.push(sub);
      });
    });

    q.items = out;
  }

  quarters.forEach(processQuarter);
})();
