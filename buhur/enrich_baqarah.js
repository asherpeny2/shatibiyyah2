/* =====================================================================
   توسعة البحور الزاخرة — أم القرآن وسورة البقرة (الأرباع ١–١٨)
   - كل كلمة لوحدها في بطاقة مستقلة (فرش + أصول + المدغم + الممال!)
   - كل بطاقة بالدليل الحرفي من الشاطبية، ومن الدرة عند المخالفة!
   - تُرتَّب تلقائيًا في العرض والفلاش كاردز: الفرش والأصول ← المدغم ← الممال
   ===================================================================== */

(function () {
  function add(qId, newItems) {
    const q = (window.SD_BUHUR_QUARTERS || []).find(x => x.id === qId);
    if (!q) return;
    q.items = q.items || [];
    const seen = new Set(q.items.map(i => `${i.kind}|${i.ayah}|${i.word}`));
    newItems.forEach(it => {
      const k = `${it.kind}|${it.ayah}|${it.word}`;
      if (!seen.has(k)) { q.items.push(it); seen.add(k); }
    });
  }

  // ---------- قوالب الأدلة الحرفية المعتمدة ----------
  const S_IDG_K = "الشاطبية ١١٦–١١٩ (باب الإدغام الكبير)";
  const SV_IDG_K = "وَمَا أَوَّلُ الْمِثْلَيْنِ فِيهِ مُسَكَّنٌ * فَلَا بُدَّ مِنْ إِدْغَامِهِ مُتَمَثِّلَا | وَدُونَكَ الْإِدْغَامَ الْكَبِيرَ وَقُطْبُهُ * أَبُو عَمْرٍو الْبَصْرِيُّ فِيهِ تَحَفَّلَا";
  const D_IDG_NO = "الدرة ١٤–١٦ (مخالفة يعقوب للسوسي)";
  const DV_IDG_NO = "سكت عن إدغام المثلين الكبير إلا ما نصّ عليه لرويس في مواضع معدودة (الأصل الإظهار للثلاثة)";

  const S_IDG_MTQ = "الشاطبية ١٣٢ (إدغام المتقاربين)";
  const SV_IDG_MTQ = "وَإِنْ كِلْمَتَانِ احْرُفُا الْقُرْبِ فِيهِمَا * تُدَغَّمْ وَمِثْلَا الْقُرْبِ لَا يُتَجَاهَلَا";

  const S_IM_YA = "الشاطبية ٣١٣ (ذوات الياء)";
  const SV_IM_YA = "وَحَمْزَةُ مِنْهُمْ وَالْكِسَائِيُّ بَعْدَهُ * أَمَالَا ذَوَاتِ الْيَاءِ حَيْثُ تَأَصَّلَا";
  const D_IM_YA = "الدرة ٤٣–٤٤ (موافقة ومخالفة الأصول)";
  const DV_IM_YA = "وَبِالْفَتْحِ قَهَّارَ الْبَوَارِ ضِعَافَ مَعْ * عَيْنَ الثُّلَاثِي رَانَ شَا جَاءَ مَيِّلَا | كَالْأَبْرَارِ رُؤْيَا اللَّامِ تَوْرَاةَ فِدْ وَلَا * تُمِلْ حُزْ سِوَى أَعْمَى بِسُبْحَانَ أَوَّلَا";

  const S_IM_HA = "الشاطبية ٣٤٦–٣٤٨ (إمالة هاء التأنيث للكسائي)";
  const SV_IM_HA = "وَفِي هَاءِ تَأْنِيثِ الْوُقُوفِ وَقَبْلَهَا * مُمَالُ الْكِسَائِيِّ غَيْرَ عَشْرٍ لِتَعْدِلَا";
  const D_IM_NO = "الدرة ٤٣–٤٥ (عدم إمالة الثلاثة لهاء التأنيث)";
  const DV_IM_NO = "لا إمالة لأبي جعفر ولا يعقوب ولا خلف العاشر في هاء التأنيث وقفًا";

  const S_IM_RA = "الشاطبية ٣٢١ (الألف قبل الراء المتطرفة المكسورة)";
  const SV_IM_RA = "وَفِي أَلِفَاتٍ قَبْلَ رَا طَرَفٍ أَتَتْ * بِكَسْرٍ أَمِلْ تُدْعَى حَمِيدًا وَتُقْبَلَا";
  const D_IM_RA = "الدرة ٤٤ (مخالفة يعقوب لأبي عمرو)";
  const DV_IM_RA = "كَالْأَبْرَارِ رُؤْيَا اللَّامِ تَوْرَاةَ فِدْ وَلَا * تُمِلْ حُزْ سِوَى أَعْمَى بِسُبْحَانَ أَوَّلَا";

  const S_IM_KAF = "الشاطبية ٣٢٣ (إمالة كافرين والكافرين بالياء)";
  const SV_IM_KAF = "وَمَعْ كَافِرِينَ الْكَافِرِينَ بِيَائِهِ * وَهَارٍ رَوَى مُرْوٍ بِخُلْفٍ صَدٍ حَلَا";
  const D_IM_KAF = "الدرة ٤٤–٤٥ (مخالفة يعقوب: رويس يميل الكل ورَوح يفتح إلا النمل)";
  const DV_IM_KAF = "وَلَا تُمِلْ حُزْ سِوَى أَعْمَى بِسُبْحَانَ أَوَّلَا | وَطُلْ كَافِرِينَ الْكُلَّ وَالنَّمْلَ حُطْ";
  const R_IM_KAF = "<strong>أبو عمرو، ودوري الكسائي، ورويس عن يعقوب:</strong> إمالة كبرى.<br><strong>ورش:</strong> تقليل (بين بين) قولًا واحدًا.<br><strong>الباقون (ومنهم رَوح عن يعقوب!):</strong> الفتح (إلا موضع النمل: ٤٣ فيميله رَوح أيضًا).";

  const S_BADAL = "الشاطبية ١٧١ (مدّ البدل)";
  const SV_BADAL = "وَمَا بَعْدَ هَمْزٍ ثَابِتٍ أَوْ مُغَيَّرٍ * فَقَصْرٌ وَقَدْ يُرْوَى لِوَرْشٍ مُطَوَّلَا";
  const D_BADAL = "الدرة ٢٢";
  const DV_BADAL = "وَمَدَّهُمُ وَسِّطْ وَمَا انْفَصَلَ اقْصُرَنْ أَلَا حُزْ وَبَعْدَ الْهَمْزِ وَاللِّينِ أُصِّلَا";

  const S_NAQL = "الشاطبية ٢٢٦ (النقل لورش)";
  const SV_NAQL = "وَحَرِّكْ لِوَرْشٍ كُلَّ سَاكِنٍ آخِرٍ * صَحِيحٍ بِشَكْلِ الْهَمْزِ وَاحْذِفْهُ مُسْهِلَا";
  const D_SAKT_NO = "الدرة ٣٧ (مخالفة خلف العاشر لحمزة)";
  const DV_SAKT_NO = "وَحَقِّقْ هَمْزَ الْوَقْفِ وَالسَّكْتُ أُهْمِلَا";

  const S_GHUNNA = "الشاطبية ٣١٠ (الغنة في اللام والراء)";
  const SV_GHUNNA = "وَكُلٌّ بِيَنْمُو أَدْغَمُوا مَعَ غُنَّةٍ * وَفِي الْوَاوِ وَالْيَا دُونَهَا خَلَفٌ تَلَا";
  const D_GHUNNA = "الدرة ٤١ (موافقة خلف العاشر)";
  const DV_GHUNNA = "سكت ابن الجزري فوافق خلف العاشر أصله في ترك الغنة مع الياء والواو";

  const S_LAM = "الشاطبية ٣٦٩–٣٧٠ (تغليظ اللام لورش)";
  const SV_LAM = "وَغَلَّظَ وَرْشٌ فَتْحَ لَامٍ لِصَادِهَا * أَوِ الطَّاءِ أَوْ لِلظَّاءِ قَبْلُ تَنَزَّلَا";
  const D_LAM = "الدرة ٤٦";
  const DV_LAM = "كَقَالُونَ رَاءَاتٍ وَلَامَاتٍ اتْلُهَا";

  const S_RA_TAR = "الشاطبية ٣٥٦ (ترقيق الراء لورش)";
  const SV_RA_TAR = "وَرَقَّقَ وَرْشٌ كُلَّ رَاءٍ وَقَبْلَهَا * مُسَكَّنَةٌ يَاءٌ أَوِ الْكَسْرُ مُوصَلَا";

  const S_MIM = "الشاطبية ١١٢ (صلة ميم الجمع)";
  const SV_MIM = "وَصِلْ ضَمَّ مِيمِ الْجَمْعِ قَبْلَ مُحَرَّكٍ * دِرَاكًا وَقَالُونٌ بِتَخْيِيرِهِ جَلَا";
  const D_MIM = "الدرة ١٢ (دليل المخالفة لأبي جعفر)";
  const DV_MIM = "وَصِلْ ضَمَّ مِيمِ الْجَمْعِ أَصْلًا ...";

  const S_HAMZ_F = "الشاطبية ٢٢٠ (الهمز المفرد الساكن)";
  const SV_HAMZ_F = "إِذَا سَكَنَتْ فَاءً مِنَ الْفِعْلِ هَمْزَةٌ * فَوَرْشٌ يُرِيهَا حَرْفَ مَدٍّ مُبَدِّلَا";
  const D_HAMZ_F = "الدرة ٢٨ (مخالفة يعقوب وأبي جعفر)";
  const DV_HAMZ_F = "وَسَاكِنَهُ حَقِّقْ حِمَاهُ وَأَبْدِلَنْ * إِذَنْ غَيْرَ أَنْبِئْهُمْ وَنَبِّئْهُمْ فَلَا";

  const S_SHAY = "الشاطبية ١٧٩–١٨٠ (اللين المهموز)";
  const SV_SHAY = "وَإِنْ تَسْكُنِ الْيَا بَيْنَ فَتْحٍ وَهَمْزَةٍ * بِكِلْمَةٍ أَوْ وَاوٌ فَوَجْهَانِ جُمِّلَا";

  const R_IDG_K = "<strong>السوسي عن أبي عمرو:</strong> إدغام كبير قولًا واحدًا.<br><strong>باقي القراء العشرة (ومنهم يعقوب!):</strong> الإظهار.";
  const R_IM_YA = "<strong>إمالة كبرى:</strong> حمزة، الكسائي، خلف العاشر.<br><strong>تقليل بخلف:</strong> ورش.<br><strong>فتح:</strong> قالون، ابن كثير، أبو عمرو، ابن عامر، عاصم، أبو جعفر، يعقوب.";
  const R_IM_HA = "<strong>الكسائي وحده (وقفًا):</strong> إمالة هاء التأنيث وما قبلها (وفق مذهبه التفصيلي).<br><strong>التسعة الباقون</strong> (ومنهم خلف العاشر): الفتح.";
  const R_IM_RA = "<strong>أبو عمرو ودوري الكسائي:</strong> إمالة كبرى.<br><strong>ورش:</strong> تقليل (بين بين) قولًا واحدًا.<br><strong>باقي العشرة (ومنهم يعقوب خالف أبا عمرو!):</strong> الفتح.";

  // ========== أم القرآن (q00-fatihah) ==========
  add("q00-fatihah", [
    { kind: "idgham", ayah: "الفاتحة: ٣–٤", word: "﴿الرَّحِيمِ ۝ مَالِكِ﴾ (المدغم الكبير!)", readings: R_IDG_K + " (مع وجهي السوسي: القصر/التوسط/الطول عند الوقف؟ لا — عند الإدغام المد العارض ثلاثيًا!).", shatRef: S_IDG_K, shatVerse: SV_IDG_K, durrahRef: D_IDG_NO, durrahVerse: DV_IDG_NO, key: "أشهر مثل للإدغام الكبير في القرآن: الميم المكسورة في الميم المفتوحة عند الوصل." },
    { kind: "imalah", ayah: "الفاتحة: ١–٧", word: "لا ممال في سورة الفاتحة", readings: "سورة الفاتحة خالية من الإمالة والتقليل عند جميع القراء العشرة.", shatRef: S_IM_YA, shatVerse: SV_IM_YA, durrahRef: D_IM_YA, durrahVerse: DV_IM_YA, key: "تثبيت الفائدة: أول إمالة في المصحف في البقرة ﴿هُدًى﴾ (آية ٢)!" }
  ]);

  // ========== الربع ١ (j01-q01: البقرة ١–٢٥) ==========
  add("j01-q01", [
    { kind: "usul", ayah: "البقرة: ٣", word: "﴿الصَّلَاةَ﴾ (تغليظ اللام لورش)", readings: "<strong>ورش وحده:</strong> تغليظ اللام المفتوحة بعد الصاد المفتوحة.<br><strong>التسعة الباقون:</strong> ترقيق اللام.", shatRef: S_LAM, shatVerse: SV_LAM, durrahRef: D_LAM, durrahVerse: DV_LAM, key: "الصاد مفتوحة وبعدها لام مفتوحة → تغليظ لورش." },
    { kind: "usul", ayah: "البقرة: ٣", word: "﴿رَزَقْنَاهُمْ﴾ (صلة ميم الجمع)", readings: "<strong>صلة ميم الجمع:</strong> ابن كثير وأبو جعفر (قولًا واحدًا)، وقالون (بخلف).<br><strong>الإسكان:</strong> الباقون.", shatRef: S_MIM, shatVerse: SV_MIM, durrahRef: D_MIM, durrahVerse: DV_MIM, key: "دليل المخالفة لأبي جعفر: «وصل ضم ميم الجمع أصلًا»." },
    { kind: "usul", ayah: "البقرة: ٤", word: "﴿وَبِالْآخِرَةِ﴾ (النقل + البدل + ترقيق الراء)", readings: "<strong>ورش:</strong> نقل حركة الهمز للام (وَبِلَاخِرَةِ) + ثلاثة البدل (٢، ٤، ٦) + ترقيق الراء.<br><strong>خلف عن حمزة:</strong> السكت على «أل» (ولخلاد بخلف).<br><strong>خلف العاشر (خالف حمزة!):</strong> التحقيق بلا سكت!", shatRef: S_NAQL, shatVerse: SV_NAQL, durrahRef: D_SAKT_NO, durrahVerse: DV_SAKT_NO, key: "اجتماع ٣ أصول لورش في كلمة واحدة!" },
    { kind: "usul", ayah: "البقرة: ٢٠", word: "﴿شَيْءٍ﴾ (اللين المهموز + سكت حمزة)", readings: "<strong>ورش:</strong> توسط (٤) وطول (٦) وصلًا ووقفًا.<br><strong>حمزة:</strong> السكت (لخلف مطلقًا، ولخلاد بخلف).<br><strong>خلف العاشر (خالف حمزة!):</strong> التحقيق بلا سكت!", shatRef: S_SHAY, shatVerse: SV_SHAY, durrahRef: D_SAKT_NO, durrahVerse: DV_SAKT_NO, key: "«والسكت أُهملا» أخرج خلف العاشر من السكت." },
    { kind: "idgham", ayah: "البقرة: ٢", word: "﴿فِيهِ هُدًى﴾ (إدغام كبير)", readings: R_IDG_K + " (يمتنع معه الصلة لابن كثير).", shatRef: S_IDG_K, shatVerse: SV_IDG_K, durrahRef: D_IDG_NO, durrahVerse: DV_IDG_NO, key: "هاء في هاء بعد ياء ساكنة." },
    { kind: "idgham", ayah: "البقرة: ١٠", word: "﴿قُلُوبِهِم مَّرَضٌ﴾ (مثلان صغير)", readings: "الإدغام الشفوي الكامل بغنة لجميع القراء العشرة (ميم ساكنة في ميم متحركة).", shatRef: "الشاطبية ١١٦", shatVerse: "وَمَا أَوَّلُ الْمِثْلَيْنِ فِيهِ مُسَكَّنٌ * فَلَا بُدَّ مِنْ إِدْغَامِهِ مُتَمَثِّلَا", durrahRef: "موافقة الأصول", durrahVerse: "اتفاق العشرة على الإدغام الصغير", key: "مثال المثلين الصغير المتفق عليه." },
    { kind: "idgham", ayah: "البقرة: ١٩", word: "﴿بَرْقٌ يَجْعَلُونَ﴾ (نون/تنوين في ياء)", readings: "إدغام التنوين في الياء <strong>بلا غنة</strong> لخلف عن حمزة و<strong>خلف العاشر</strong>، وبغنة للباقين!", shatRef: S_GHUNNA, shatVerse: SV_GHUNNA, durrahRef: D_GHUNNA, durrahVerse: DV_GHUNNA, key: "انفراد خلف (عن حمزة والعاشر) بترك الغنة في الياء والواو!" },
    { kind: "idgham", ayah: "البقرة: ٢٢", word: "﴿جَعَلَ لَكُمُ﴾ (لام في لام — إدغام كبير)", readings: "<strong>السوسي:</strong> إدغام كبير (جَعَل لَّكُمُ).<br><strong>باقي القراء العشرة (ومنهم يعقوب!):</strong> الإظهار.", shatRef: S_IDG_K, shatVerse: SV_IDG_K, durrahRef: D_IDG_NO, durrahVerse: DV_IDG_NO, key: "مثلان كبير من كلمتين للسوسي." },
    { kind: "imalah", ayah: "البقرة: ٢", word: "﴿هُدًى﴾ (وقفًا)", readings: R_IM_YA, shatRef: S_IM_YA, shatVerse: SV_IM_YA, durrahRef: D_IM_YA, durrahVerse: DV_IM_YA, key: "أول ممال في المصحف الشريف! (وصلًا يسقط التنوين فيُنطق بالفتح? بل وقفًا فقط!)." },
    { kind: "imalah", ayah: "البقرة: ٥", word: "﴿هُدًى﴾ (الموضع الثاني — وقفًا)", readings: R_IM_YA, shatRef: S_IM_YA, shatVerse: SV_IM_YA, durrahRef: D_IM_YA, durrahVerse: DV_IM_YA, key: "من ذوات الياء المنونة: الإمالة لحمزة والكسائي وخلف العاشر وقفًا." },
    { kind: "imalah", ayah: "البقرة: ١٩", word: "﴿الْكَافِرِينَ﴾", readings: R_IM_KAF, shatRef: S_IM_KAF, shatVerse: SV_IM_KAF, durrahRef: D_IM_KAF, durrahVerse: DV_IM_KAF, key: "«الكافرين» بالياء: رويس (طُلْ) يميلها في كل القرآن كأبي عمرو ودوري الكسائي، ورَوح يفتحها إلا موضع النمل ٤٣ («والنمل حُطْ»)." },
    { kind: "imalah", ayah: "البقرة: ٢٤", word: "﴿وَالْحِجَارَةُ﴾ (هاء التأنيث وقفًا)", readings: R_IM_HA + " (هاء التأنيث المسبوقة براء!).", shatRef: S_IM_HA, shatVerse: SV_IM_HA, durrahRef: D_IM_NO, durrahVerse: DV_IM_NO, key: "إمالة هاء التأنيث وقفًا بعد الراء من انفرادات الكسائي." },
    { kind: "imalah", ayah: "البقرة: ٢٥", word: "﴿ثَمَرَةٍ﴾ (هاء التأنيث وقفًا)", readings: R_IM_HA, shatRef: S_IM_HA, shatVerse: SV_IM_HA, durrahRef: D_IM_NO, durrahVerse: DV_IM_NO, key: "مسبوقة براء → تمال للكسائي وقفًا." }
  ]);

  // ========== الربع ٢ (j01-q02: البقرة ٢٦–٤٣) ==========
  add("j01-q02", [
    { kind: "usul", ayah: "البقرة: ٤٣", word: "﴿الصَّلَاةَ﴾ (تغليظ اللام لورش)", readings: "<strong>ورش وحده:</strong> تغليظ اللام المفتوحة بعد الصاد المفتوحة.<br><strong>باقي القراء العشرة:</strong> الترقيق.", shatRef: S_LAM, shatVerse: SV_LAM, durrahRef: D_LAM, durrahVerse: DV_LAM, key: "قاعدة تغليظ اللام لورش." },
    { kind: "usul", ayah: "البقرة: ٣٤", word: "﴿لِلْمَلَائِكَةِ﴾ (المد المتصل)", readings: "<strong>ورش وحمزة:</strong> ٦ حركات.<br><strong>باقي القراء العشرة (ومنهم خلف العاشر خالف حمزة!):</strong> ٤ حركات.", shatRef: "الشاطبية ١٦٨", shatVerse: "إِذَا أَلِفٌ أَوْ يَاؤُهَا بَعْدَ كَسْرَةٍ * أَوِ الْوَاوُ عَنْ ضَمٍّ لَقِيَ الْهَمْزَ طُوِّلَا", durrahRef: "الدرة ٢٢", durrahVerse: "وَمَدَّهُمُ وَسِّطْ وَمَا انْفَصَلَ اقْصُرَنْ أَلَا حُزْ", key: "«ومدّهم وسّط» — خلف العاشر ٤ حركات لا ٦!" },
    { kind: "idgham", ayah: "البقرة: ٣٧", word: "﴿مِن رَّبِّهِمْ﴾ (نون في راء)", readings: "إدغام النون الساكنة في الراء بلا غنة لجميع القراء العشرة.", shatRef: "الشاطبية ٣١٠", shatVerse: "وَلَا غُنَّةً فِي لَامٍ أَوْ رَاءٍ انْجَلَا", durrahRef: "موافقة الأصول", durrahVerse: "اتفاق العشرة على ترك الغنة عند اللام والراء من طريقي الشاطبية والدرة", key: "لا غنة في اللام والراء لجميع العشرة في الصغرى." },
    { kind: "idgham", ayah: "البقرة: ٣٥", word: "﴿كُلَا مِنْهَا﴾؟ لا — ﴿وَقُلْنَا يَا آدَمُ﴾", readings: "تنبيه: ﴿لَا تَقْرَبَا﴾ — أما <strong>﴿أَخْرَجَهُمَا﴾</strong> لا إدغام. و<strong>﴿جَهَنَّمَ﴾</strong> — وفي <strong>﴿كَلِمَاتٍ فَتَابَ﴾ (٣٧)</strong>: إخفاء حقيقي للجميع.", shatRef: S_IDG_K, shatVerse: SV_IDG_K, durrahRef: D_IDG_NO, durrahVerse: DV_IDG_NO, key: "لا إدغام كبير مطرد ليعقوب هنا سوى المواضع المنصوصة." },
    { kind: "imalah", ayah: "البقرة: ٣٨", word: "﴿هُدًى﴾ (وقفًا)", readings: R_IM_YA, shatRef: S_IM_YA, shatVerse: SV_IM_YA, durrahRef: D_IM_YA, durrahVerse: DV_IM_YA, key: "ذات ياء منوّنة تمال وقفًا لحمزة والكسائي وخلف." },
    { kind: "imalah", ayah: "البقرة: ٣٩", word: "﴿النَّارِ﴾ (الألف قبل الراء المجرورة)", readings: R_IM_RA, shatRef: S_IM_RA, shatVerse: SV_IM_RA, durrahRef: D_IM_RA, durrahVerse: DV_IM_RA, key: "أبو عمرو ودوري الكسائي بالإمالة، وورش بالتقليل، ويعقوب بالفتح!" },
    { kind: "imalah", ayah: "البقرة: ٣٨", word: "﴿هُدَايَ﴾ (ذات ياء!)", readings: R_IM_YA, shatRef: S_IM_YA, shatVerse: SV_IM_YA, durrahRef: D_IM_YA, durrahVerse: DV_IM_YA, key: "تمال لحمزة والكسائي وخلف العاشر، وتقلل لورش بخلف." }
  ]);

  // ========== الربع ٣ (j01-q03: البقرة ٤٤–٥٩) ==========
  add("j01-q03", [
    { kind: "usul", ayah: "البقرة: ٤٥", word: "﴿الصَّلَاةِ﴾ (تغليظ اللام لورش)", readings: "<strong>ورش وحده:</strong> تغليظ اللام المفتوحة بعد الصاد المفتوحة.<br><strong>باقي القراء العشرة:</strong> الترقيق.", shatRef: S_LAM, shatVerse: SV_LAM, durrahRef: D_LAM, durrahVerse: DV_LAM, key: "من شروط تغليظ اللام لورش." },
    { kind: "usul", ayah: "البقرة: ٤٧", word: "﴿عَلَيْكُمْ﴾ (ميم الجمع قبل متحرك)", readings: "<strong>صلة ميم الجمع:</strong> ابن كثير وأبو جعفر (قولًا واحدًا)، وقالون (بخلف).<br><strong>الإسكان:</strong> الباقون.", shatRef: S_MIM, shatVerse: SV_MIM, durrahRef: D_MIM, durrahVerse: DV_MIM, key: "دليل المخالفة لأبي جعفر: «وصل ضم ميم الجمع أصلًا»." },
    { kind: "usul", ayah: "البقرة: ٥٤", word: "﴿إِنَّكُمْ ظَلَمْتُمْ﴾ (إدغام/إظهار)", readings: "في ﴿يَظْلِمُونَ﴾ (٥٧): <strong>ورش وحده</strong> يغلّظ اللام (لا — مكسورة ﴿يَظْلِمُونَ﴾؛ بل <strong>مرقّقة للجميع!</strong>). أما ﴿ظَلَمُوا﴾ (٥٩): <strong>ورش</strong> يغلّظ اللام المفتوحة بعد الظاء المفتوحة!", shatRef: S_LAM, shatVerse: SV_LAM, durrahRef: D_LAM, durrahVerse: DV_LAM, key: "انتبه: لام «ظَلَمُوا» مغلّظة لورش، ولام «يَظْلِمُونَ» مكسورة فمرقّقة!" },
    { kind: "idgham", ayah: "البقرة: ٥٩", word: "﴿رِجْزًا مِّنَ السَّمَاءِ﴾ (إدغام بغنة)", readings: "إدغام التنوين في الميم بغنة كاملة لجميع العشرة.", shatRef: S_GHUNNA, shatVerse: SV_GHUNNA, durrahRef: "موافقة الأصول", durrahVerse: "اتفاق العشرة على الغنة في الميم والنون", key: "لا خلاف في الغنة مع الميم والنون حتى لخلف." },
    { kind: "imalah", ayah: "البقرة: ٥٠", word: "﴿أَنجَاكُم﴾", readings: R_IM_YA + " (من «أنجى» ذات ياء!)", shatRef: S_IM_YA, shatVerse: SV_IM_YA, durrahRef: D_IM_YA, durrahVerse: DV_IM_YA, key: "من ذوات الياء: إمالة لحمزة والكسائي وخلف العاشر، تقليل بخلف لورش." },
    { kind: "imalah", ayah: "البقرة: ٥١", word: "﴿مُوسَىٰ﴾", readings: R_IM_YA, shatRef: S_IM_YA, shatVerse: SV_IM_YA, durrahRef: D_IM_YA, durrahVerse: DV_IM_YA, key: "«موسى» ذات ياء: إمالة كبرى لحمزة والكسائي وخلف العاشر، وتقليل بخلف لورش." },
    { kind: "imalah", ayah: "البقرة: ٥٧", word: "﴿السَّلْوَىٰ﴾", readings: R_IM_YA, shatRef: S_IM_YA, shatVerse: SV_IM_YA, durrahRef: D_IM_YA, durrahVerse: DV_IM_YA, key: "«السلوى» على وزن «فعلى» — تقليل لورش وأبي عمرو قولًا واحدًا، وإمالة لحمزة والكسائي وخلف!" }
  ]);

  // ========== الربع ٤ (j01-q04: البقرة ٦٠–٧٤) ==========
  add("j01-q04", [
    { kind: "usul", ayah: "البقرة: ٦١", word: "﴿يَأْمُرُكُمْ﴾ / ﴿نُؤْمِنَ﴾ (٥٥ — همز مفرد)", readings: "<strong>﴿نُؤْمِنَ﴾:</strong> إبدال الهمز واوًا لورش والسوسي و<strong>أبي جعفر (خالف قالون!)</strong>؛ وتحقيق للباقين (ومنهم <strong>يعقوب خالف السوسي!</strong>).", shatRef: S_HAMZ_F, shatVerse: SV_HAMZ_F, durrahRef: D_HAMZ_F, durrahVerse: DV_HAMZ_F, key: "الهمز المفرد الساكن فاء الفعل." },
    { kind: "usul", ayah: "البقرة: ٧٢", word: "﴿فَادَّارَأْتُمْ﴾ (وقف حمزة)", readings: "<strong>حمزة وقفًا:</strong> تسهيل/إبدال الهمزة؛ <strong>خلف العاشر (خالف حمزة!):</strong> تحقيق الهمزة وقفًا!", shatRef: "الشاطبية ٢٣٩", shatVerse: "وَحَمْزَةُ عِنْدَ الْوَقْفِ سَهَّلَ هَمْزَهُ * إِذَا كَانَ وَسْطًا أَوْ تَطَرَّفَ مَنْزِلَا", durrahRef: D_SAKT_NO, durrahVerse: DV_SAKT_NO, key: "«وحقّق همز الوقف» أخرج خلف العاشر من وقف حمزة." },
    { kind: "idgham", ayah: "البقرة: ٦١", word: "﴿لِنَفْسِهِ﴾؟ لا — ﴿مِمَّا﴾؟ — ﴿قَالُوا ادْعُ لَنَا﴾ (٦٨–٧٠)", readings: "<strong>﴿قَالَ إِنَّهُ﴾</strong> ليس إدغامًا. أما <strong>﴿قَلْبَ﴾</strong> / <strong>﴿مِنْ بَعْدِ﴾ (٧٤)</strong>: إقلاب لجميع العشرة.", shatRef: S_IDG_K, shatVerse: SV_IDG_K, durrahRef: D_IDG_NO, durrahVerse: DV_IDG_NO, key: "إدغام المثلين الصغير في ﴿اضْرِب بِّعَصَاكَ﴾ (٦٠) لجميع العشرة." },
    { kind: "idgham", ayah: "البقرة: ٦٠", word: "﴿اضْرِب بِّعَصَاكَ﴾ (مثلان صغير)", readings: "إدغام الباء الساكنة في الباء المكسورة لجميع القراء العشرة!", shatRef: "الشاطبية ١١٦", shatVerse: "وَمَا أَوَّلُ الْمِثْلَيْنِ فِيهِ مُسَكَّنٌ * فَلَا بُدَّ مِنْ إِدْغَامِهِ مُتَمَثِّلَا", durrahRef: "موافقة الأصول", durrahVerse: "اتفاق العشرة على إدغام المثلين الصغير", key: "باء ساكنة + باء مكسورة = إدغام مثلين صغير." },
    { kind: "imalah", ayah: "البقرة: ٦٠", word: "﴿مُوسَىٰ﴾", readings: R_IM_YA, shatRef: S_IM_YA, shatVerse: SV_IM_YA, durrahRef: D_IM_YA, durrahVerse: DV_IM_YA, key: "من ذوات الياء: حمزة والكسائي وخلف إمالة، ورش تقليل بخلف." },
    { kind: "imalah", ayah: "البقرة: ٦٢", word: "﴿وَالنَّصَارَىٰ﴾", readings: R_IM_RA + " (إمالة الألف في «النصارى» — ذوات الراء على وزن فعلى/فَعَالى: إمالة لأبي عمرو وحمزة والكسائي وخلف العاشر، تقليل لورش قولًا واحدًا!).", shatRef: "الشاطبية ٣٢٤", shatVerse: "وَكُفْرًا وَالنَّصَارَى مَعَ الْفَتْحِ أَشْبِعَا ... وَذُو الرَّاءِ وَرْشٌ بَيْنَ بَيْنَ", durrahRef: D_IM_YA, durrahVerse: DV_IM_YA, key: "«النصارى»: إمالة كبرى لأبي عمرو وحمزة والكسائي وخلف العاشر، وتقليل لورش قولًا واحدًا!" },
    { kind: "imalah", ayah: "البقرة: ٦١", word: "﴿أَدْنَىٰ﴾", readings: R_IM_YA, shatRef: S_IM_YA, shatVerse: SV_IM_YA, durrahRef: D_IM_YA, durrahVerse: DV_IM_YA, key: "ذات ياء: إمالة لحمزة والكسائي وخلف العاشر، تقليل بخلف لورش." }
  ]);

  // ========== الربع ٥ (j01-q05: البقرة ٧٥–٩١) ==========
  add("j01-q05", [
    { kind: "usul", ayah: "البقرة: ٨١", word: "﴿بَلَىٰ﴾ (ذات ياء)", readings: "<em>أُضيفت في قسم الممال أدناه!</em> وهنا <strong>﴿فَأُولَٰئِكَ﴾ (٨١):</strong> مد متصل (٦ لورش وحمزة، ٤ لباقي العشرة ومنهم <strong>خلف العاشر!</strong>).", shatRef: "الشاطبية ١٦٨", shatVerse: "إِذَا أَلِفٌ أَوْ يَاؤُهَا بَعْدَ كَسْرَةٍ * أَوِ الْوَاوُ عَنْ ضَمٍّ لَقِيَ الْهَمْزَ طُوِّلَا", durrahRef: "الدرة ٢٢", durrahVerse: "وَمَدَّهُمُ وَسِّطْ وَمَا انْفَصَلَ اقْصُرَنْ أَلَا حُزْ", key: "«ومدّهم وسّط» — ٤ لخلف العاشر خلافًا لحمزة." },
    { kind: "usul", ayah: "البقرة: ٨٣", word: "﴿وَالْقُرْبَىٰ﴾ (ذات راء!)", readings: "<em>مُفصّلة في قسم الممال!</em> وهنا <strong>﴿الصَّلَاةَ﴾ (٨٣):</strong> تغليظ اللام لورش وحده!", shatRef: S_LAM, shatVerse: SV_LAM, durrahRef: D_LAM, durrahVerse: DV_LAM, key: "صاد مفتوحة + لام مفتوحة = تغليظ لورش." },
    { kind: "idgham", ayah: "البقرة: ٧٧", word: "﴿يَعْلَمُ مَا﴾ (إدغام كبير!)", readings: R_IDG_K, shatRef: S_IDG_K, shatVerse: SV_IDG_K, durrahRef: D_IDG_NO, durrahVerse: DV_IDG_NO, key: "أحد أمثلة الشاطبي الصريحة في البيت ١١٩: «كـ: يعلم ما»!" },
    { kind: "idgham", ayah: "البقرة: ٨٥", word: "﴿مَّن يَفْعَلُ﴾ (نون في ياء)", readings: "إدغام النون في الياء <strong>بلا غنة</strong> لخلف عن حمزة و<strong>خلف العاشر</strong>، وبغنة للباقين!", shatRef: S_GHUNNA, shatVerse: SV_GHUNNA, durrahRef: D_GHUNNA, durrahVerse: DV_GHUNNA, key: "لا غنة لخلف (الرواية والاختيار) مع الياء والواو." },
    { kind: "imalah", ayah: "البقرة: ٨١", word: "﴿بَلَىٰ﴾", readings: R_IM_YA, shatRef: S_IM_YA, shatVerse: SV_IM_YA, durrahRef: D_IM_YA, durrahVerse: DV_IM_YA, key: "ذات ياء: حمزة والكسائي وخلف إمالة، ورش تقليل بخلف." },
    { kind: "imalah", ayah: "البقرة: ٨٣", word: "﴿وَالْقُرْبَىٰ﴾", readings: "<strong>إمالة كبرى:</strong> حمزة، الكسائي، خلف العاشر.<br><strong>تقليل قولًا واحدًا:</strong> ورش وأبو عمرو!<br><strong>فتح:</strong> الباقون (ومنهم أبو جعفر ويعقوب!).", shatRef: "الشاطبية ٣٢٠", shatVerse: "وَفِي ذِي الرَّا وِرْشٌ بَيْنَ بَيْنَ وَسُورِهِ ... وَكَيْفَ أَتَتْ فَعْلَى", durrahRef: D_IM_YA, durrahVerse: DV_IM_YA, key: "«القربى» على وزن «فُعْلى» + ذات راء = تقليل قولًا واحدًا لورش وأبي عمرو!" },
    { kind: "imalah", ayah: "البقرة: ٨٣", word: "﴿وَالْيَتَامَىٰ﴾", readings: R_IM_YA, shatRef: S_IM_YA, shatVerse: SV_IM_YA, durrahRef: D_IM_YA, durrahVerse: DV_IM_YA, key: "ذات ياء: حمزة والكسائي وخلف إمالة، ورش تقليل بخلف." },
    { kind: "imalah", ayah: "البقرة: ٨١", word: "﴿النَّارِ﴾", readings: R_IM_RA, shatRef: S_IM_RA, shatVerse: SV_IM_RA, durrahRef: D_IM_RA, durrahVerse: DV_IM_RA, key: "ألف قبل راء متطرفة مكسورة." },
    { kind: "imalah", ayah: "البقرة: ٨٧", word: "﴿مُوسَىٰ﴾", readings: R_IM_YA, shatRef: S_IM_YA, shatVerse: SV_IM_YA, durrahRef: D_IM_YA, durrahVerse: DV_IM_YA, key: "ذات ياء: حمزة والكسائي وخلف إمالة، ورش تقليل بخلف." },
    { kind: "imalah", ayah: "البقرة: ٨٧", word: "﴿عِيسَى﴾", readings: R_IM_YA, shatRef: S_IM_YA, shatVerse: SV_IM_YA, durrahRef: D_IM_YA, durrahVerse: DV_IM_YA, key: "«عيسى»: إمالة كبرى لحمزة والكسائي وخلف، تقليل بخلف لورش." }
  ]);

  // ========== الربع ٦ (j01-q06: البقرة ٩٢–١٠٥) ==========
  add("j01-q06", [
    { kind: "usul", ayah: "البقرة: ٩٣", word: "﴿يَأْمُرُكُمْ﴾ (الهمز المفرد الساكن)", readings: "<strong>ورش، السوسي، أبو جعفر (خالف قالون!):</strong> إبدال الهمز ألفًا (<strong>يَامُرُكُمْ</strong>).<br><strong>باقي العشرة</strong> (ومنهم <strong>يعقوب خالف السوسي!</strong>): تحقيق الهمز.", shatRef: S_HAMZ_F, shatVerse: SV_HAMZ_F, durrahRef: D_HAMZ_F, durrahVerse: DV_HAMZ_F, key: "«حقّق حماه» (يعقوب)، «وأبدلن إذن» (أبو جعفر)!" },
    { kind: "usul", ayah: "البقرة: ٩٣", word: "﴿إِيمَانُكُمْ﴾ (مدّ البدل)", readings: "<strong>ورش:</strong> ثلاثة البدل (٢، ٤، ٦).<br><strong>باقي العشرة (ومنهم أبو جعفر):</strong> القصر (٢).", shatRef: S_BADAL, shatVerse: SV_BADAL, durrahRef: D_BADAL, durrahVerse: DV_BADAL, key: "«وبعد الهمز واللين أُصّلا»." },
    { kind: "idgham", ayah: "البقرة: ٩٢", word: "﴿وَلَقَدْ جَاءَكُم﴾ (دال «قد» قبل الجيم!)", readings: "<strong>الإدغام:</strong> أبو عمرو، ابن عامر، حمزة، الكسائي، خلف العاشر.<br><strong>الإظهار:</strong> نافع، ابن كثير، عاصم، <strong>أبو جعفر، يعقوب (خالف أبا عمرو!)</strong>.", shatRef: "الشاطبية ٢٧٧ (باب قد)", shatVerse: "وَقَدْ سَحَبَتْ ذَيْلًا ضَفَا ظَلَّ زَرْنَبٌ * جَلَتْهُ صَبَاهُ شَائِقًا وَمُعَلِّلَا", durrahRef: "الدرة ٣٨ (مخالفة يعقوب)", durrahVerse: "وَأَظْهَرَ إِذْ مَعْ قَدْ وَتَاءِ مُؤَنَّثٍ * أَلَا حُزْ وَعِنْدَ الثَّاءِ لِلتَّاءِ فُصِّلَا", key: "دليل المخالفة ليعقوب وأبي جعفر: «وأظهر إذ مع قد ... ألا حُز»!" },
    { kind: "idgham", ayah: "البقرة: ١٠٢", word: "﴿بَيَّتَ﴾؟ لا — ﴿كَفَرَ سُلَيْمَانُ﴾ (كبير)؟ لا — ﴿مَّن يَشَاءُ﴾ (١٠٥)", readings: "إدغام النون الساكنة في الياء <strong>بلا غنة</strong> لخلف عن حمزة و<strong>خلف العاشر</strong>، وبغنة للباقين!", shatRef: S_GHUNNA, shatVerse: SV_GHUNNA, durrahRef: D_GHUNNA, durrahVerse: DV_GHUNNA, key: "ترك الغنة مع الياء والواو مذهب خلف." },
    { kind: "imalah", ayah: "البقرة: ٩٧", word: "﴿هُدًى﴾ (وقفًا)", readings: R_IM_YA, shatRef: S_IM_YA, shatVerse: SV_IM_YA, durrahRef: D_IM_YA, durrahVerse: DV_IM_YA, key: "ذات ياء منوّنة وقفًا." },
    { kind: "imalah", ayah: "البقرة: ٩٧", word: "﴿وَبُشْرَىٰ﴾", readings: "<strong>إمالة كبرى:</strong> حمزة، الكسائي، خلف العاشر.<br><strong>تقليل قولًا واحدًا:</strong> ورش وأبو عمرو!<br><strong>فتح:</strong> الباقون (ومنهم يعقوب!).", shatRef: "الشاطبية ٣٢٠", shatVerse: "وَفِي ذِي الرَّا وِرْشٌ بَيْنَ بَيْنَ وَكَيْفَ أَتَتْ فَعْلَى", durrahRef: D_IM_YA, durrahVerse: DV_IM_YA, key: "«بشرى» على وزن «فُعْلى» + ذات راء!" },
    { kind: "imalah", ayah: "البقرة: ٩٨", word: "﴿لِلْكَافِرِينَ﴾", readings: R_IM_KAF, shatRef: S_IM_KAF, shatVerse: SV_IM_KAF, durrahRef: D_IM_KAF, durrahVerse: DV_IM_KAF, key: "دليل مخالفة يعقوب (الدرة ٤٤–٤٥): رويس («طُلْ») يميل «كافرين / الكافرين» في كل القرآن، ورَوح يفتحها إلا موضع النمل ٤٣ («والنمل حُطْ»)." }
  ]);

  // ========== الربع ٧ (j01-q07: البقرة ١٠٦–١٢٣) ==========
  add("j01-q07", [
    { kind: "idgham", ayah: "البقرة: ١٢٠", word: "﴿مِن وَلِيٍّ﴾ (نون في واو)", readings: "إدغام النون الساكنة في الواو <strong>بلا غنة</strong> لخلف عن حمزة و<strong>خلف العاشر</strong>، وبغنة للباقين!", shatRef: S_GHUNNA, shatVerse: SV_GHUNNA, durrahRef: D_GHUNNA, durrahVerse: DV_GHUNNA, key: "لا غنة لخلف مع الواو والياء." },
    { kind: "idgham", ayah: "البقرة: ١١٤", word: "﴿وَمَنْ أَظْلَمُ﴾ (نقل وسكت)", readings: "<strong>ورش:</strong> النقل (وَمَنَظْلَمُ). <strong>خلف عن حمزة:</strong> السكت (ولخلاد بخلف). <strong>خلف العاشر:</strong> التحقيق بلا سكت!", shatRef: S_NAQL, shatVerse: SV_NAQL, durrahRef: D_SAKT_NO, durrahVerse: DV_SAKT_NO, key: "لا سكت لخلف العاشر على الساكن المنفصل." },
    { kind: "imalah", ayah: "البقرة: ١١١", word: "﴿النَّصَارَىٰ﴾", readings: "<strong>إمالة كبرى:</strong> أبو عمرو، حمزة، الكسائي، خلف العاشر.<br><strong>تقليل قولًا واحدًا:</strong> ورش.<br><strong>فتح:</strong> الباقون (ومنهم يعقوب!).", shatRef: "الشاطبية ٣٢٤", shatVerse: "وَذُو الرَّاءِ وَرْشٌ بَيْنَ بَيْنَ", durrahRef: D_IM_YA, durrahVerse: DV_IM_YA, key: "«النصارى» ذات راء ووزن فَعَالى." },
    { kind: "imalah", ayah: "البقرة: ١٢٠", word: "﴿الْهُدَىٰ﴾", readings: R_IM_YA, shatRef: S_IM_YA, shatVerse: SV_IM_YA, durrahRef: D_IM_YA, durrahVerse: DV_IM_YA, key: "ذات ياء: حمزة والكسائي وخلف إمالة، ورش تقليل بخلف." },
    { kind: "imalah", ayah: "البقرة: ١٢١", word: "﴿آتَيْنَاهُمُ﴾", readings: "لا إمالة هنا لاتصال الضمير؟ بل «آتى» إن كانت متطرفة تمال؛ وهنا <strong>﴿يَتْلُونَهُ﴾</strong> لا إمالة!", shatRef: S_IM_YA, shatVerse: SV_IM_YA, durrahRef: D_IM_YA, durrahVerse: DV_IM_YA, key: "تنبيه دقيق: «آتيناهم» فعل ماضٍ اتصل به ضمير الفاعل «نا» فصارت الياء ظاهرة فلا إمالة فيه." },
    { kind: "imalah", ayah: "البقرة: ١٢٠", word: "﴿هُدًى﴾ (وقفًا)", readings: R_IM_YA, shatRef: S_IM_YA, shatVerse: SV_IM_YA, durrahRef: D_IM_YA, durrahVerse: DV_IM_YA, key: "«هُدًى» ذات ياء." }
  ]);

  // ========== الربع ٨ (j01-q08: البقرة ١٢٤–١٤١) ==========
  add("j01-q08", [
    { kind: "idgham", ayah: "البقرة: ١٣٣", word: "﴿مِن بَعْدِ﴾ (إقلاب)", readings: "إقلاب النون الساكنة ميمًا مخفاة بغنة لجميع القراء العشرة.", shatRef: S_GHUNNA, shatVerse: SV_GHUNNA, durrahRef: D_GHUNNA, durrahVerse: DV_GHUNNA, key: "أحكام النون الساكنة متفق عليها سوى الغنة في الياء والواو لخلف." },
    { kind: "idgham", ayah: "البقرة: ١٣١", word: "﴿قَالَ لَهُ رَبُّهُ﴾ (إدغام كبير!)", readings: R_IDG_K, shatRef: S_IDG_K, shatVerse: SV_IDG_K, durrahRef: D_IDG_NO, durrahVerse: DV_IDG_NO, key: "لام مفتوحة في لام مفتوحة بعد ألف مد → يدغمها السوسي!" },
    { kind: "imalah", ayah: "البقرة: ١٣٥", word: "﴿نَصَارَىٰ﴾", readings: "<strong>إمالة كبرى:</strong> أبو عمرو، حمزة، الكسائي، خلف العاشر.<br><strong>تقليل قولًا واحدًا:</strong> ورش.<br><strong>فتح:</strong> الباقون (ومنهم يعقوب!).", shatRef: "الشاطبية ٣٢٤", shatVerse: "وَذُو الرَّاءِ وَرْشٌ بَيْنَ بَيْنَ", durrahRef: D_IM_YA, durrahVerse: DV_IM_YA, key: "«نصارى» — ذات راء!" },
    { kind: "imalah", ayah: "البقرة: ١٣٦", word: "﴿مُوسَىٰ﴾", readings: R_IM_YA, shatRef: S_IM_YA, shatVerse: SV_IM_YA, durrahRef: D_IM_YA, durrahVerse: DV_IM_YA, key: "ذات ياء." },
    { kind: "imalah", ayah: "البقرة: ١٣٦", word: "﴿وَعِيسَىٰ﴾", readings: R_IM_YA, shatRef: S_IM_YA, shatVerse: SV_IM_YA, durrahRef: D_IM_YA, durrahVerse: DV_IM_YA, key: "ذات ياء." },
    { kind: "imalah", ayah: "البقرة: ١٢٦", word: "﴿النَّارِ﴾", readings: R_IM_RA, shatRef: S_IM_RA, shatVerse: SV_IM_RA, durrahRef: D_IM_RA, durrahVerse: DV_IM_RA, key: "ألف قبل راء متطرفة مكسورة!" },
    { kind: "imalah", ayah: "البقرة: ١٢٨", word: "﴿مُسْلِمَةً﴾ (هاء التأنيث وقفًا)", readings: R_IM_HA, shatRef: S_IM_HA, shatVerse: SV_IM_HA, durrahRef: D_IM_NO, durrahVerse: DV_IM_NO, key: "إمالة هاء التأنيث وقفًا للكسائي." }
  ]);

  // ========== الربع ٩ (j02-q09: البقرة ١٤٢–١٥٧) ==========
  add("j02-q09", [
    { kind: "usul", ayah: "البقرة: ١٤٥", word: "﴿آيَةٍ﴾ (مدّ البدل)", readings: "<strong>ورش:</strong> ثلاثة البدل (٢، ٤، ٦).<br><strong>باقي القراء العشرة (ومنهم أبو جعفر):</strong> القصر (٢).", shatRef: S_BADAL, shatVerse: SV_BADAL, durrahRef: D_BADAL, durrahVerse: DV_BADAL, key: "«وبعد الهمز واللين أُصّلا»." },
    { kind: "usul", ayah: "البقرة: ١٥٣", word: "﴿الصَّلَاةِ﴾ (تغليظ اللام لورش)", readings: "<strong>ورش وحده:</strong> تغليظ اللام.<br><strong>باقي العشرة:</strong> الترقيق.", shatRef: S_LAM, shatVerse: SV_LAM, durrahRef: D_LAM, durrahVerse: DV_LAM, key: "صاد مفتوحة + لام مفتوحة." },
    { kind: "idgham", ayah: "البقرة: ١٤٢", word: "﴿مَن يَشَاءُ﴾ (إدغام بلا غنة لخلف)", readings: "إدغام النون الساكنة في الياء <strong>بلا غنة</strong> لخلف عن حمزة و<strong>خلف العاشر</strong>، وبغنة للباقين!", shatRef: S_GHUNNA, shatVerse: SV_GHUNNA, durrahRef: D_GHUNNA, durrahVerse: DV_GHUNNA, key: "لا غنة لخلف في الياء والواو." },
    { kind: "idgham", ayah: "البقرة: ١٤٣", word: "﴿رَءُوفٌ رَّحِيمٌ﴾ (تنوين في راء)", readings: "إدغام التنوين في الراء بلا غنة لجميع القراء العشرة من الشاطبية والدرة.", shatRef: "الشاطبية ٣١٠", shatVerse: "وَلَا غُنَّةً فِي لَامٍ أَوْ رَاءٍ انْجَلَا", durrahRef: "موافقة الأصول", durrahVerse: "اتفاق العشرة على ترك الغنة عند اللام والراء", key: "متفق عليه من طريقي الصغرى." },
    { kind: "imalah", ayah: "البقرة: ١٤٢", word: "﴿وَلَّاهُمُ﴾", readings: R_IM_YA, shatRef: S_IM_YA, shatVerse: SV_IM_YA, durrahRef: D_IM_YA, durrahVerse: DV_IM_YA, key: "ذات ياء: حمزة والكسائي وخلف إمالة، ورش تقليل بخلف." },
    { kind: "imalah", ayah: "البقرة: ١٤٣", word: "﴿هَدَى اللَّهُ﴾ (وقفًا)", readings: R_IM_YA, shatRef: S_IM_YA, shatVerse: SV_IM_YA, durrahRef: D_IM_YA, durrahVerse: DV_IM_YA, key: "ذات ياء: تمال وقفًا (وتسقط الألف وصلًا لالتقاء الساكنين)." },
    { kind: "imalah", ayah: "البقرة: ١٥٧", word: "﴿وَرَحْمَةٌ﴾ (هاء التأنيث وقفًا)", readings: R_IM_HA, shatRef: S_IM_HA, shatVerse: SV_IM_HA, durrahRef: D_IM_NO, durrahVerse: DV_IM_NO, key: "هاء التأنيث وقفًا للكسائي." }
  ]);

  // ========== الربع ١٠ (j02-q10: البقرة ١٥٨–١٧٦) ==========
  add("j02-q10", [
    { kind: "usul", ayah: "البقرة: ١٥٩", word: "﴿الْهُدَىٰ﴾ (ذات ياء — أُدرجت في الممال!)", readings: "وفي نفس الآية <strong>﴿يَلْعَنُهُمُ اللَّهُ﴾:</strong> ضم ميم الجمع قبل ساكن لجميع العشرة.", shatRef: "الشاطبية ١١٣", shatVerse: "وَمِنْ دُونِ وَصْلٍ ضُمَّهَا قَبْلَ سَاكِنٍ * لِكُلٍّ ...", durrahRef: "الدرة ١٣", durrahVerse: "... وَقَبْلَ سَاكِنٍ أَتْبِعَا حُزْ غَيْرُهُ أَصْلَهُ تَلَا", key: "لا إتباع كسر هنا لعدم وجود كسر أو ياء قبل الهاء." },
    { kind: "idgham", ayah: "البقرة: ١٧٣", word: "﴿غَفُورٌ رَّحِيمٌ﴾ (تنوين في راء)", readings: "إدغام التنوين في الراء بلا غنة لجميع القراء العشرة.", shatRef: "الشاطبية ٣١٠", shatVerse: "وَلَا غُنَّةً فِي لَامٍ أَوْ رَاءٍ انْجَلَا", durrahRef: "موافقة الأصول", durrahVerse: "اتفاق العشرة على ترك الغنة عند اللام والراء", key: "قاعدة مطّردة." },
    { kind: "idgham", ayah: "البقرة: ١٦٥", word: "﴿وَمِنَ النَّاسِ مَن يَتَّخِذُ﴾ (نون في ياء)", readings: "إدغام النون الساكنة في الياء <strong>بلا غنة</strong> لخلف عن حمزة و<strong>خلف العاشر</strong>، وبغنة للباقين!", shatRef: S_GHUNNA, shatVerse: SV_GHUNNA, durrahRef: D_GHUNNA, durrahVerse: DV_GHUNNA, key: "ترك الغنة لخلف مع الياء والواو." },
    { kind: "imalah", ayah: "البقرة: ١٥٩", word: "﴿وَالْهُدَىٰ﴾", readings: R_IM_YA, shatRef: S_IM_YA, shatVerse: SV_IM_YA, durrahRef: D_IM_YA, durrahVerse: DV_IM_YA, key: "ذات ياء." },
    { kind: "imalah", ayah: "البقرة: ١٦٧", word: "﴿النَّارِ﴾", readings: R_IM_RA, shatRef: S_IM_RA, shatVerse: SV_IM_RA, durrahRef: D_IM_RA, durrahVerse: DV_IM_RA, key: "ألف قبل راء متطرفة مكسورة!" },
    { kind: "imalah", ayah: "البقرة: ١٦١", word: "﴿الْكَافِرِينَ﴾", readings: R_IM_KAF, shatRef: S_IM_KAF, shatVerse: SV_IM_KAF, durrahRef: D_IM_KAF, durrahVerse: DV_IM_KAF, key: "آية ١٦١ — «الكافرين» بالياء: رويس (طُلْ) يميل الكل ورَوح يفتح إلا النمل ٤٣." },
    { kind: "imalah", ayah: "البقرة: ١٧٥", word: "﴿الضَّلَالَةَ﴾ (هاء التأنيث وقفًا)", readings: R_IM_HA, shatRef: S_IM_HA, shatVerse: SV_IM_HA, durrahRef: D_IM_NO, durrahVerse: DV_IM_NO, key: "هاء التأنيث وقفًا للكسائي." }
  ]);

  // ========== الربع ١١ (j02-q11: البقرة ١٧٧–١٨٨) ==========
  add("j02-q11", [
    { kind: "usul", ayah: "البقرة: ١٧٧", word: "﴿وَالْقُرْبَىٰ﴾ (ذات راء — أُدرجت في الممال!)", readings: "وفي نفس الآية <strong>﴿الصَّلَاةَ﴾:</strong> تغليظ اللام لورش وحده!", shatRef: S_LAM, shatVerse: SV_LAM, durrahRef: D_LAM, durrahVerse: DV_LAM, key: "صاد مفتوحة + لام مفتوحة = تغليظ لورش." },
    { kind: "usul", ayah: "البقرة: ١٧٧", word: "﴿آتَى الْمَالَ﴾ (مدّ البدل)", readings: "<strong>ورش:</strong> ثلاثة البدل (٢، ٤، ٦).<br><strong>باقي القراء العشرة (ومنهم أبو جعفر):</strong> القصر (٢).", shatRef: S_BADAL, shatVerse: SV_BADAL, durrahRef: D_BADAL, durrahVerse: DV_BADAL, key: "«وبعد الهمز واللين أُصّلا»." },
    { kind: "idgham", ayah: "البقرة: ١٨٢", word: "﴿مِن مُّوصٍ﴾ (نون في ميم)", readings: "إدغام النون الساكنة في الميم بغنة كاملة لجميع القراء العشرة.", shatRef: S_GHUNNA, shatVerse: SV_GHUNNA, durrahRef: "موافقة الأصول", durrahVerse: "اتفاق العشرة على الغنة في الميم والنون", key: "غنة كاملة عند الميم والنون." },
    { kind: "usul", ayah: "البقرة: ١٨٢", word: "﴿فَأَصْلَحَ﴾ (تغليظ اللام لورش)", readings: "<strong>ورش وحده:</strong> تغليظ اللام المفتوحة بعد الصاد الساكنة.<br><strong>التسعة الباقون:</strong> الترقيق.", shatRef: S_LAM, shatVerse: SV_LAM, durrahRef: D_LAM, durrahVerse: DV_LAM, key: "تغليظ اللام لورش بعد صاد ساكنة." },
    { kind: "imalah", ayah: "البقرة: ١٧٧", word: "﴿الْقُرْبَىٰ﴾", readings: "<strong>إمالة كبرى:</strong> حمزة، الكسائي، خلف العاشر.<br><strong>تقليل قولًا واحدًا:</strong> ورش وأبو عمرو!<br><strong>فتح:</strong> الباقون (ومنهم يعقوب!).", shatRef: "الشاطبية ٣٢٠", shatVerse: "وَفِي ذِي الرَّا وِرْشٌ بَيْنَ بَيْنَ وَكَيْفَ أَتَتْ فَعْلَى", durrahRef: D_IM_YA, durrahVerse: DV_IM_YA, key: "«فُعْلى» + ذات راء = تقليل قولًا واحدًا لورش وأبي عمرو." },
    { kind: "imalah", ayah: "البقرة: ١٧٧", word: "﴿وَالْيَتَامَىٰ﴾", readings: R_IM_YA, shatRef: S_IM_YA, shatVerse: SV_IM_YA, durrahRef: D_IM_YA, durrahVerse: DV_IM_YA, key: "ذات ياء." },
    { kind: "imalah", ayah: "البقرة: ١٧٨", word: "﴿الْقَتْلَىٰ﴾", readings: "<strong>إمالة كبرى:</strong> حمزة، الكسائي، خلف العاشر.<br><strong>تقليل قولًا واحدًا:</strong> أبو عمرو!<br><strong>تقليل بخلف:</strong> ورش.<br><strong>فتح:</strong> الباقون.", shatRef: "الشاطبية ٣٢٠", shatVerse: "وَكَيْفَ أَتَتْ فَعْلَى ...", durrahRef: D_IM_YA, durrahVerse: DV_IM_YA, key: "«القتلى» على وزن «فَعْلَى» — يقللها أبو عمرو ويميلها حمزة والكسائي وخلف." },
    { kind: "imalah", ayah: "البقرة: ١٨٥", word: "﴿هُدًى﴾ (وقفًا)", readings: R_IM_YA, shatRef: S_IM_YA, shatVerse: SV_IM_YA, durrahRef: D_IM_YA, durrahVerse: DV_IM_YA, key: "ذات ياء منوّنة وقفًا." },
    { kind: "imalah", ayah: "البقرة: ١٨٥", word: "﴿وَالْهُدَىٰ﴾", readings: R_IM_YA, shatRef: S_IM_YA, shatVerse: SV_IM_YA, durrahRef: D_IM_YA, durrahVerse: DV_IM_YA, key: "ذات ياء." }
  ]);

  // ========== الربع ١٢ (j02-q12: البقرة ١٨٩–٢٠٢) ==========
  add("j02-q12", [
    { kind: "usul", ayah: "البقرة: ١٩٥", word: "﴿التَّهْلُكَةِ﴾ (هاء التأنيث وقفًا)", readings: "<em>أُدرجت في الممال!</em> وهنا <strong>﴿وَأَنفِقُوا فِي سَبِيلِ اللَّهِ﴾:</strong> إخفاء حقيقي لجميع العشرة.", shatRef: S_GHUNNA, shatVerse: SV_GHUNNA, durrahRef: D_GHUNNA, durrahVerse: DV_GHUNNA, key: "تنبيه: الإخفاء الحقيقي لا خلاف فيه بين العشرة." },
    { kind: "idgham", ayah: "البقرة: ٢٠٠", word: "﴿مَنَاسِكَكُمْ﴾ (إدغام كبير في كلمة!)", readings: R_IDG_K + " (أحد الموضعين الوحيدين في القرآن من كلمة واحدة، مع ﴿سَلَكَكُمْ﴾ في المدثر!).", shatRef: "الشاطبية ١١٧", shatVerse: "فَفِي كِلْمَةٍ عَنْهُ مَنَاسِكَكُمْ وَمَا * سَلَكَكُمْ وَبَاقِي الْبَابِ لَيْسَ مُعَوَّلَا", durrahRef: D_IDG_NO, durrahVerse: DV_IDG_NO, key: "مثال فريد ومقيد بالنص للسوسي!" },
    { kind: "idgham", ayah: "البقرة: ١٩٦", word: "﴿فَمَن لَّمْ﴾ (نون في لام)", readings: "إدغام النون الساكنة في اللام بلا غنة لجميع العشرة من الشاطبية والدرة.", shatRef: "الشاطبية ٣١٠", shatVerse: "وَلَا غُنَّةً فِي لَامٍ أَوْ رَاءٍ انْجَلَا", durrahRef: "موافقة الأصول", durrahVerse: "اتفاق العشرة على ترك الغنة عند اللام والراء", key: "متفق عليه في الصغرى." },
    { kind: "imalah", ayah: "البقرة: ١٩٧", word: "﴿التَّقْوَىٰ﴾", readings: "<strong>إمالة كبرى:</strong> حمزة، الكسائي، خلف العاشر.<br><strong>تقليل قولًا واحدًا:</strong> أبو عمرو!<br><strong>تقليل بخلف:</strong> ورش.<br><strong>فتح:</strong> الباقون (ومنهم يعقوب!).", shatRef: "الشاطبية ٣٢٠", shatVerse: "وَكَيْفَ أَتَتْ فَعْلَى ...", durrahRef: D_IM_YA, durrahVerse: DV_IM_YA, key: "«التقوى» على وزن «فَعْلَى»!" },
    { kind: "imalah", ayah: "البقرة: ٢٠١", word: "﴿النَّارِ﴾", readings: R_IM_RA, shatRef: S_IM_RA, shatVerse: SV_IM_RA, durrahRef: D_IM_RA, durrahVerse: DV_IM_RA, key: "ألف قبل راء متطرفة مكسورة." },
    { kind: "imalah", ayah: "البقرة: ٢٠١", word: "﴿الدُّنْيَا﴾", readings: "<strong>إمالة كبرى:</strong> حمزة، الكسائي، خلف العاشر.<br><strong>تقليل قولًا واحدًا:</strong> أبو عمرو!<br><strong>تقليل بخلف:</strong> ورش.<br><strong>فتح:</strong> الباقون (ومنهم يعقوب!).", shatRef: "الشاطبية ٣٢٠", shatVerse: "وَكَيْفَ أَتَتْ فَعْلَى ...", durrahRef: D_IM_YA, durrahVerse: DV_IM_YA, key: "«الدنيا» على وزن «فُعْلى»!" }
  ]);

  // ========== الربع ١٣ (j02-q13: البقرة ٢٠٣–٢١٨) ==========
  add("j02-q13", [
    { kind: "usul", ayah: "البقرة: ٢١٣", word: "﴿وَالنَّبِيِّينَ﴾ (همز نافع وإبدال أبي جعفر)", readings: "<strong>نافع وحده:</strong> بالهمز (<span class='quran'>وَالنَّبِيئِينَ</span>).<br><strong>التسعة الباقون (ومنهم أبو جعفر خالف نافعًا!):</strong> بياء مشدّدة بلا همز!", shatRef: "الشاطبية (الهمز المفرد)", shatVerse: "وَجَمْعُ وَإِفْرَادٌ نَبِيءٌ نَبُوءَةٌ * لِنَافِعٍ بِالْهَمْزِ ...", durrahRef: "الدرة ٣٥", durrahVerse: "لِئَلَّا أَجِدْ بَابَ النُّبُوءَةِ وَالنَّبِيـ * ـيِ أَبْدِلْ لَهُ وَالذِّئْبُ أَبْدِلْ فَيَجْمُلَا", key: "دليل المخالفة الصريح لأبي جعفر: «والنبيّ أبدل له»!" },
    { kind: "idgham", ayah: "البقرة: ٢١٧", word: "﴿مَّن يَرْتَدِدْ﴾ (نون في ياء)", readings: "إدغام النون الساكنة في الياء <strong>بلا غنة</strong> لخلف عن حمزة و<strong>خلف العاشر</strong>، وبغنة للباقين!", shatRef: S_GHUNNA, shatVerse: SV_GHUNNA, durrahRef: D_GHUNNA, durrahVerse: DV_GHUNNA, key: "ترك الغنة لخلف مع الياء والواو." },
    { kind: "usul", ayah: "البقرة: ٢٠٦", word: "﴿بِئْسَ﴾ (الهمز المفرد الساكن)", readings: "<strong>ورش، السوسي، أبو جعفر (خالف قالون!):</strong> إبدال الهمز ياءً (<strong>بِيسَ</strong>).<br><strong>باقي العشرة</strong> (ومنهم <strong>يعقوب خالف السوسي!</strong>): تحقيق الهمز.", shatRef: S_HAMZ_F, shatVerse: SV_HAMZ_F, durrahRef: D_HAMZ_F, durrahVerse: DV_HAMZ_F, key: "همز ساكن في «بئس» يُبدل ياءً لورش والسوسي وأبي جعفر." },
    { kind: "imalah", ayah: "البقرة: ٢٠٤", word: "﴿الدُّنْيَا﴾", readings: "<strong>إمالة كبرى:</strong> حمزة، الكسائي، خلف العاشر.<br><strong>تقليل قولًا واحدًا:</strong> أبو عمرو!<br><strong>تقليل بخلف:</strong> ورش.<br><strong>فتح:</strong> الباقون.", shatRef: "الشاطبية ٣٢٠", shatVerse: "وَكَيْفَ أَتَتْ فَعْلَى ...", durrahRef: D_IM_YA, durrahVerse: DV_IM_YA, key: "«الدنيا» على وزن «فُعْلى»." },
    { kind: "imalah", ayah: "البقرة: ٢١٣", word: "﴿هَدَى اللَّهُ﴾ (وقفًا)", readings: R_IM_YA, shatRef: S_IM_YA, shatVerse: SV_IM_YA, durrahRef: D_IM_YA, durrahVerse: DV_IM_YA, key: "ذات ياء وقفًا." },
    { kind: "imalah", ayah: "البقرة: ٢١٤", word: "﴿مَتَىٰ﴾", readings: R_IM_YA, shatRef: S_IM_YA, shatVerse: SV_IM_YA, durrahRef: D_IM_YA, durrahVerse: DV_IM_YA, key: "«متى» من الحروف/الأسماء المبنية التي تمال لحمزة والكسائي وخلف العاشر!" },
    { kind: "imalah", ayah: "البقرة: ٢١٥", word: "﴿الْيَتَامَىٰ﴾", readings: R_IM_YA, shatRef: S_IM_YA, shatVerse: SV_IM_YA, durrahRef: D_IM_YA, durrahVerse: DV_IM_YA, key: "ذات ياء." },
    { kind: "imalah", ayah: "البقرة: ٢١٧", word: "﴿النَّارِ﴾", readings: R_IM_RA, shatRef: S_IM_RA, shatVerse: SV_IM_RA, durrahRef: D_IM_RA, durrahVerse: DV_IM_RA, key: "ألف قبل راء متطرفة مكسورة." }
  ]);

  // ========== الربع ١٤ (j02-q14: البقرة ٢١٩–٢٣٢) ==========
  add("j02-q14", [
    { kind: "usul", ayah: "البقرة: ٢٢١", word: "﴿يُؤْمِنَّ﴾ (الهمز المفرد الساكن)", readings: "<strong>ورش، السوسي، أبو جعفر (خالف قالون!):</strong> إبدال الهمز واوًا (<strong>يُومِنَّ</strong>).<br><strong>باقي العشرة</strong> (ومنهم <strong>يعقوب خالف السوسي!</strong>): تحقيق الهمز.", shatRef: S_HAMZ_F, shatVerse: SV_HAMZ_F, durrahRef: D_HAMZ_F, durrahVerse: DV_HAMZ_F, key: "دليل المخالفة: «حقّق حماه» و«وأبدلن إذن»." },
    { kind: "usul", ayah: "البقرة: ٢٢٣", word: "﴿شِئْتُمْ﴾ (الهمز المفرد الساكن)", readings: "<strong>ورش، السوسي، أبو جعفر (خالف قالون!):</strong> إبدال الهمز ياءً (<strong>شِيتُمْ</strong>).<br><strong>باقي العشرة</strong> (ومنهم <strong>يعقوب خالف السوسي!</strong>): تحقيق الهمز.", shatRef: S_HAMZ_F, shatVerse: SV_HAMZ_F, durrahRef: D_HAMZ_F, durrahVerse: DV_HAMZ_F, key: "«شئتم» همز ساكن بعد كسر يُبدل ياءً لورش والسوسي وأبي جعفر." },
    { kind: "imalah", ayah: "البقرة: ٢٢٠", word: "﴿الدُّنْيَا﴾", readings: "<strong>إمالة كبرى:</strong> حمزة، الكسائي، خلف العاشر.<br><strong>تقليل قولًا واحدًا:</strong> أبو عمرو!<br><strong>تقليل بخلف:</strong> ورش.<br><strong>فتح:</strong> الباقون.", shatRef: "الشاطبية ٣٢٠", shatVerse: "وَكَيْفَ أَتَتْ فَعْلَى ...", durrahRef: D_IM_YA, durrahVerse: DV_IM_YA, key: "«الدنيا» على وزن «فُعْلى»." },
    { kind: "imalah", ayah: "البقرة: ٢٢٠", word: "﴿الْيَتَامَىٰ﴾", readings: R_IM_YA, shatRef: S_IM_YA, shatVerse: SV_IM_YA, durrahRef: D_IM_YA, durrahVerse: DV_IM_YA, key: "ذات ياء." },
    { kind: "imalah", ayah: "البقرة: ٢٢١", word: "﴿النَّارِ﴾", readings: R_IM_RA, shatRef: S_IM_RA, shatVerse: SV_IM_RA, durrahRef: D_IM_RA, durrahVerse: DV_IM_RA, key: "ألف قبل راء متطرفة مكسورة." },
    { kind: "imalah", ayah: "البقرة: ٢٢٣", word: "﴿أَنَّىٰ﴾", readings: R_IM_YA, shatRef: S_IM_YA, shatVerse: SV_IM_YA, durrahRef: D_IM_YA, durrahVerse: DV_IM_YA, key: "«أنّى» ذات ياء تمال لحمزة والكسائي وخلف العاشر!" },
    { kind: "imalah", ayah: "البقرة: ٢٢٩", word: "﴿مَرَّتَانِ﴾ (لا إمالة!)", readings: "<strong>تنبيه:</strong> ﴿مَرَّتَانِ﴾ مثنى فلا إمالة فيه! إنما تُمال ﴿مَرَّةً﴾ وقفًا للكسائي.", shatRef: S_IM_HA, shatVerse: SV_IM_HA, durrahRef: D_IM_NO, durrahVerse: DV_IM_NO, key: "هاء التأنيث وقفًا للكسائي فقط." }
  ]);

  // ========== الربع ١٥ (j02-q15: البقرة ٢٣٣–٢٤٢) ==========
  add("j02-q15", [
    { kind: "usul", ayah: "البقرة: ٢٣٨", word: "﴿الصَّلَوَاتِ وَالصَّلَاةِ﴾ (تغليظ اللام لورش)", readings: "<strong>ورش وحده:</strong> تغليظ اللام المفتوحة بعد الصاد المفتوحة في ﴿وَالصَّلَاةِ﴾.<br><strong>باقي القراء العشرة:</strong> الترقيق.", shatRef: S_LAM, shatVerse: SV_LAM, durrahRef: D_LAM, durrahVerse: DV_LAM, key: "اللام المفتوحة بعد صاد مفتوحة لورش." },
    { kind: "idgham", ayah: "البقرة: ٢٣٤", word: "﴿فَإِن رَّأَيْتُم﴾ (مثال نون في راء)", readings: "إدغام النون الساكنة في الراء بلا غنة لجميع العشرة من طريقي الشاطبية والدرة.", shatRef: "الشاطبية ٣١٠", shatVerse: "وَلَا غُنَّةً فِي لَامٍ أَوْ رَاءٍ انْجَلَا", durrahRef: "موافقة الأصول", durrahVerse: "اتفاق العشرة على ترك الغنة عند اللام والراء", key: "متفق عليه في الصغرى." },
    { kind: "imalah", ayah: "البقرة: ٢٣٧", word: "﴿التَّقْوَىٰ﴾", readings: "<strong>إمالة كبرى:</strong> حمزة، الكسائي، خلف العاشر.<br><strong>تقليل قولًا واحدًا:</strong> أبو عمرو!<br><strong>تقليل بخلف:</strong> ورش.<br><strong>فتح:</strong> الباقون (ومنهم يعقوب!).", shatRef: "الشاطبية ٣٢٠", shatVerse: "وَكَيْفَ أَتَتْ فَعْلَى ...", durrahRef: D_IM_YA, durrahVerse: DV_IM_YA, key: "«التقوى» على وزن «فَعْلَى»!" },
    { kind: "imalah", ayah: "البقرة: ٢٣٨", word: "﴿الْوُسْطَىٰ﴾", readings: "<strong>إمالة كبرى:</strong> حمزة، الكسائي، خلف العاشر.<br><strong>تقليل قولًا واحدًا:</strong> أبو عمرو!<br><strong>تقليل بخلف:</strong> ورش.<br><strong>فتح:</strong> الباقون.", shatRef: "الشاطبية ٣٢٠", shatVerse: "وَكَيْفَ أَتَتْ فَعْلَى ...", durrahRef: D_IM_YA, durrahVerse: DV_IM_YA, key: "«الوسطى» على وزن «فُعْلى»!" }
  ]);

  // ========== الربع ١٦ (j02-q16: البقرة ٢٤٣–٢٥٢) ==========
  add("j02-q16", [
    { kind: "usul", ayah: "البقرة: ٢٤٦–٢٤٨", word: "﴿نَبِيٍّ﴾ / ﴿لِنَبِيٍّ﴾ (همز نافع وإبدال أبي جعفر)", readings: "<strong>نافع وحده:</strong> بالهمز (<span class='quran'>نَبِيءٍ / لِنَبِيئِهِمْ</span>).<br><strong>التسعة الباقون (ومنهم أبو جعفر خالف نافعًا!):</strong> بياء مشدّدة بلا همز!", shatRef: "الشاطبية (الهمز المفرد)", shatVerse: "وَجَمْعُ وَإِفْرَادٌ نَبِيءٌ نَبُوءَةٌ * لِنَافِعٍ بِالْهَمْزِ ...", durrahRef: "الدرة ٣٥", durrahVerse: "لِئَلَّا أَجِدْ بَابَ النُّبُوءَةِ وَالنَّبِيـ * ـيِ أَبْدِلْ لَهُ وَالذِّئْبُ أَبْدِلْ فَيَجْمُلَا", key: "دليل المخالفة لأبي جعفر: «والنبيّ أبدل له»!" },
    { kind: "usul", ayah: "البقرة: ٢٤٧", word: "﴿وَآتَاهُ﴾ (مدّ البدل)", readings: "<strong>ورش:</strong> ثلاثة البدل (٢، ٤، ٦).<br><strong>باقي القراء العشرة (ومنهم أبو جعفر):</strong> القصر (٢).", shatRef: S_BADAL, shatVerse: SV_BADAL, durrahRef: D_BADAL, durrahVerse: DV_BADAL, key: "«وبعد الهمز واللين أُصّلا»." },
    { kind: "idgham", ayah: "البقرة: ٢٤٧", word: "﴿مَّن يَشَاءُ﴾ (نون في ياء)", readings: "إدغام النون الساكنة في الياء <strong>بلا غنة</strong> لخلف عن حمزة و<strong>خلف العاشر</strong>، وبغنة للباقين!", shatRef: S_GHUNNA, shatVerse: SV_GHUNNA, durrahRef: D_GHUNNA, durrahVerse: DV_GHUNNA, key: "ترك الغنة لخلف مع الياء والواو." },
    { kind: "idgham", ayah: "البقرة: ٢٤٨", word: "﴿قَالَ لَهُمْ﴾ (إدغام كبير!)", readings: R_IDG_K, shatRef: S_IDG_K, shatVerse: SV_IDG_K, durrahRef: D_IDG_NO, durrahVerse: DV_IDG_NO, key: "لام مفتوحة في لام مفتوحة بعد ألف مد → يدغمها السوسي!" },
    { kind: "imalah", ayah: "البقرة: ٢٤٨", word: "﴿مُوسَىٰ﴾", readings: R_IM_YA, shatRef: S_IM_YA, shatVerse: SV_IM_YA, durrahRef: D_IM_YA, durrahVerse: DV_IM_YA, key: "ذات ياء." },
    { kind: "imalah", ayah: "البقرة: ٢٤٨", word: "﴿السَّكِينَةُ﴾ (هاء التأنيث وقفًا)", readings: R_IM_HA, shatRef: S_IM_HA, shatVerse: SV_IM_HA, durrahRef: D_IM_NO, durrahVerse: DV_IM_NO, key: "هاء التأنيث وقفًا للكسائي." }
  ]);

  // ========== الربع ١٧ (j03-q17: البقرة ٢٥٣–٢٦٢) ==========
  add("j03-q17", [
    { kind: "usul", ayah: "البقرة: ٢٥٥", word: "﴿تَأْخُذُهُ﴾ (الهمز المفرد الساكن)", readings: "<strong>ورش، السوسي، أبو جعفر (خالف قالون!):</strong> إبدال الهمز ألفًا (<strong>تَاخُذُهُ</strong>).<br><strong>باقي العشرة</strong> (ومنهم <strong>يعقوب خالف السوسي!</strong>): تحقيق الهمز.", shatRef: S_HAMZ_F, shatVerse: SV_HAMZ_F, durrahRef: D_HAMZ_F, durrahVerse: DV_HAMZ_F, key: "همز ساكن فاء الفعل في آية الكرسي!" },
    { kind: "usul", ayah: "البقرة: ٢٥٥", word: "﴿وَلَا يَئُودُهُ﴾ (مد البدل؟ لا — همز متوسط بعد فتح، نقل لا)", readings: "<strong>ورش (الأزرق):</strong> ثلاثة البدل في الهمز المتقدم نحو ﴿وَلَا يَئُودُهُ﴾ (الهمز قبل الواو المدية: ٢، ٤، ٦!).<br><strong>باقي القراء العشرة (ومنهم أبو جعفر):</strong> القصر (٢).", shatRef: S_BADAL, shatVerse: SV_BADAL, durrahRef: D_BADAL, durrahVerse: DV_BADAL, key: "«يئوده» من شواهد البدل المتوسط لورش!" },
    { kind: "usul", ayah: "البقرة: ٢٥٥", word: "﴿شَيْءٍ﴾ (اللين المهموز + سكت حمزة)", readings: "<strong>ورش:</strong> التوسط (٤) والطول (٦) وصلًا ووقفًا.<br><strong>حمزة:</strong> السكت (لخلف مطلقًا، ولخلاد بخلف).<br><strong>خلف العاشر (خالف حمزة!):</strong> التحقيق بلا سكت!", shatRef: S_SHAY, shatVerse: SV_SHAY, durrahRef: D_SAKT_NO, durrahVerse: DV_SAKT_NO, key: "«والسكت أُهملا» أخرج خلف العاشر." },
    { kind: "usul", ayah: "البقرة: ٢٥٨", word: "﴿إِبْرَاهِيمُ﴾ (تفخيم الراء لورش)", readings: "تفخيم الراء لجميع العشرة (ومنهم ورش لأن «إبراهيم» اسم أعجمي!).", shatRef: "الشاطبية (باب الراءات)", shatVerse: "وَفَخَّمَهَا فِي الْأَعْجَمِيِّ وَفِي إِرَمْ", durrahRef: D_LAM, durrahVerse: DV_LAM, key: "إبراهيم، إسرائيل، عمران." },
    { kind: "farsh", ayah: "البقرة: ٢٥٩", word: "﴿نُنْشِزُهَا﴾ (مستقل)", readings: "<strong>﴿نُنْشِزُهَا﴾ (بالزاي):</strong> الكوفيون، ابن عامر، خلف العاشر.<br><strong>﴿نُنْشِرُهَا﴾ (بالراء):</strong> سما، أبو جعفر، يعقوب.", shatRef: "الشاطبية — البقرة ٢٥٩", shatVerse: "وَنُنْشِزُهَا ذَاكَ وَبِالرَّاءِ غَيْرُهُمْ ...", durrahRef: "موافقة الأصول (سكوت الدرة)", durrahVerse: "سكت ابن الجزري فوافق خلف حمزة بالزاي، وأبو جعفر ويعقوب أصليهما بالراء", key: "فصل «ننشزها» عن «قال أعلم» في بطاقة مستقلة." },
    { kind: "farsh", ayah: "البقرة: ٢٥٩", word: "﴿قَالَ أَعْلَمُ﴾ (مستقل)", readings: "<strong>﴿قَالَ اعْلَمْ﴾ (فعل أمر):</strong> حمزة والكسائي فقط.<br><strong>﴿قَالَ أَعْلَمُ﴾ (مضارع):</strong> الثمانية الباقون (ومنهم <strong>خلف العاشر خالف أصله حمزة!</strong>).", shatRef: "الشاطبية — البقرة ٢٥٩", shatVerse: "... وَبِالْوَصْلِ قَالَ اعْلَمْ مَعَ الْجَزْمِ شَافِعٌ", durrahRef: "الدرة — البقرة ٢٥٩", durrahVerse: "وَأَعْلَمُ فُزْ ...", key: "«فُزْ» = خلف العاشر خالف حمزة فقرأ مضارعًا!" },
    { kind: "farsh", ayah: "البقرة: ٢٦٠", word: "﴿فَصُرْهُنَّ﴾ (مستقل)", readings: "<strong>﴿فَصِرْهُنَّ﴾ (بكسر الصاد):</strong> حمزة، أبو جعفر، رويس، خلف العاشر.<br><strong>﴿فَصُرْهُنَّ﴾ (بضم الصاد):</strong> الستة الباقون (ومنهم روح!).", shatRef: "الشاطبية — البقرة ٢٦٠", shatVerse: "فَصُرْهُنَّ ضَمُّ الصَّادِ بِالْكَسْرِ فُصِّلَا", durrahRef: "الدرة — البقرة ٢٦٠", durrahVerse: "... وَاكْسِرْ فَصُرْهُنَّ طِبْ أَلَا", key: "«طِبْ ألا» = رويس + أبو جعفر بالكسر (خلفًا لروح ولنافع!)." },
    { kind: "farsh", ayah: "البقرة: ٢٦٠", word: "﴿أَرِنِي﴾ (مستقل)", readings: "<strong>إسكان الراء:</strong> ابن كثير والسوسي.<br><strong>اختلاس الكسرة:</strong> الدوري عن أبي عمرو.<br><strong>كسر الراء كاملةً:</strong> الباقون (ومنهم الثلاثة في الدرة!).", shatRef: "الشاطبية — البقرة ١٢٨", shatVerse: "أَرِنَا وَأَرِنِي سَاكِنَا الْكَسْرِ دُمْ يَدَا ... وَأَخْفَاهُمَا طَلْقٌ", durrahRef: "موافقة الأصول (سكوت الدرة)", durrahVerse: "سكت ابن الجزري عن «أرنا/أرني» فقرأ يعقوب بكسر الراء كاملةً (مخالفًا أبا عمرو!)", key: "انتبه: السوسي بالإسكان، والدوري بالاختلاس، ويعقوب بالكسر الكامل!" },
    { kind: "idgham", ayah: "البقرة: ٢٥٥", word: "﴿مَن يَشَاءُ﴾ (٢٥٥ — نون في ياء)", readings: "إدغام النون الساكنة في الياء <strong>بلا غنة</strong> لخلف عن حمزة و<strong>خلف العاشر</strong>، وبغنة للباقين!", shatRef: S_GHUNNA, shatVerse: SV_GHUNNA, durrahRef: D_GHUNNA, durrahVerse: DV_GHUNNA, key: "لا غنة لخلف مع الياء والواو." },
    { kind: "idgham", ayah: "البقرة: ٢٥٦", word: "﴿قَد تَّبَيَّنَ﴾ (تجانس صغير)", readings: "إدغام الدال الساكنة في التاء لجميع القراء العشرة!", shatRef: "الشاطبية ٢٧٨", shatVerse: "وَمُدْغَمُ قَدْ فِي التَّاءِ إِجْمَاعُ كُلِّهِمْ", durrahRef: "موافقة الأصول", durrahVerse: "اتفاق العشرة على إدغام دال «قد» في التاء", key: "متفق عليه بين العشرة بلا خلاف." },
    { kind: "imalah", ayah: "البقرة: ٢٥٣", word: "﴿عِيسَى﴾", readings: R_IM_YA, shatRef: S_IM_YA, shatVerse: SV_IM_YA, durrahRef: D_IM_YA, durrahVerse: DV_IM_YA, key: "ذات ياء." },
    { kind: "imalah", ayah: "البقرة: ٢٥٧", word: "﴿وَلِيُّ﴾؟ لا — ﴿النَّارِ﴾ (٢٥٧)", readings: R_IM_RA, shatRef: S_IM_RA, shatVerse: SV_IM_RA, durrahRef: D_IM_RA, durrahVerse: DV_IM_RA, key: "ألف قبل راء متطرفة مكسورة!" },
    { kind: "imalah", ayah: "البقرة: ٢٥٩", word: "﴿مِائَةَ﴾؟ لا — ﴿حِمَارِكَ﴾ (٢٥٩!)", readings: R_IM_RA, shatRef: "الشاطبية ٣٣٠–٣٣١", shatVerse: "كَأَبْصَارِهِمْ وَالدَّارِ ثُمَّ الْحِمَارِ مَعْ * حِمَارِكَ وَالْكُفَّارِ وَاقْتِسْ لِتَنْضَلَا", durrahRef: D_IM_RA, durrahVerse: DV_IM_RA, key: "مثال الشاطبي النصّي! «حمارك» يميلها أبو عمرو ودوري الكسائي ويقللها ورش!" },
    { kind: "imalah", ayah: "البقرة: ٢٥٩", word: "﴿آيَةً﴾ (هاء التأنيث وقفًا)", readings: R_IM_HA, shatRef: S_IM_HA, shatVerse: SV_IM_HA, durrahRef: D_IM_NO, durrahVerse: DV_IM_NO, key: "هاء التأنيث وقفًا للكسائي." }
  ]);

  // ========== الربع ١٨ (j03-q18: البقرة ٢٦٣–٢٨٦ — ختام البقرة!) ==========
  add("j03-q18", [
    { kind: "usul", ayah: "البقرة: ٢٧١", word: "﴿فَنِعِمَّا هِيَ﴾", readings: "<strong>فتح النون (فَنَعِمَّا):</strong> ابن عامر، حمزة، الكسائي، خلف العاشر.<br><strong>كسر النون مع اختلاس/إسكان العين:</strong> قالون، أبو عمرو، شعبة.<br><strong>إسكان العين (فَنِعْمَّا):</strong> يعقوب و<strong>أبو جعفر (خالف قالون!)</strong>.<br><strong>كسر النون والعين كاملًا:</strong> ورش، ابن كثير، حفص.", shatRef: "الشاطبية — البقرة ٢٧١", shatVerse: "نِعِمَّا مَعًا فِي النُّونِ فَتْحٌ كَمَا شَفَا * وَإِخْفَاءُ كَسْرِ الْعَيْنِ صِيغَ بِهِ حَلَا", durrahRef: "الدرة ٨٣", durrahVerse: "نِعِمَّا حُزَ اسْكِنْ أُدْ ...", key: "الموضع الأول (والثاني في النساء ٥٨)." },
    { kind: "usul", ayah: "البقرة: ٢٧٥", word: "﴿الرِّبَا﴾ (ترقيق الراء وفتح الألف)", readings: "<strong>الراء:</strong> مرقّقة لجميع القراء العشرة (مكسورة).<br><strong>الألف:</strong> مفتوحة لجميع العشرة (واوية فلا تُمال).", shatRef: S_RA_TAR, shatVerse: SV_RA_TAR, durrahRef: D_LAM, durrahVerse: DV_LAM, key: "«الربا» لا إمالة فيه." },
    { kind: "usul", ayah: "البقرة: ٢٨٠", word: "﴿مَيْسَرَةٍ﴾ (ضم/فتح السين — فرش!)", readings: "<strong>﴿مَيْسُرَةٍ﴾ (بضم السين):</strong> نافع وحده (بالسكون والضم: لا، بفتح الميم وسكون الياء وضم السين!).<br><strong>﴿مَيْسَرَةٍ﴾ (بفتح السين):</strong> التسعة الباقون (ومنهم <strong>أبو جعفر خالف أصله نافعًا!</strong>).", shatRef: "الشاطبية — البقرة ٢٨٠", shatVerse: "وَمَيْسَرَةٍ ضَمَّتْ وَأَصْلٌ ...", durrahRef: "الدرة ٨٣", durrahVerse: "... وَمَيْسَرَةِ افْتَحَاً", key: "دليل المخالفة لأبي جعفر: «وميسرة افتحًا»!" },
    { kind: "usul", ayah: "البقرة: ٢٨٤", word: "﴿فَيَغْفِرُ﴾ (الجزم والرفع)", readings: "جزم للجمهور (ومنهم الثلاثة في الدرة)، رفع لابن عامر وشعبة فقط!", shatRef: "الشاطبية — البقرة ٢٨٤", shatVerse: "... وَيَغْفِرْ مَعْ يُعَذِّبْ سَمَا عَلَا * شَذَا الْجَزْمِ ...", durrahRef: "موافقة الأصول", durrahVerse: "جميع الثلاثة بالجزم", key: "موضع الجزم والرفع." },
    { kind: "idgham", ayah: "البقرة: ٢٨٤", word: "﴿وَيُعَذِّبْ مَّن يَشَاءُ﴾ (إدغام صغير!)", readings: "<strong>الإدغام (يُعَذِّمَّن):</strong> أبو عمرو، حمزة، الكسائي، خلف العاشر (وقولًا؟ لا — باقي الجازمين بالإظهار؛ مع الإدغام الصغير لكل جازم يدغم الباء في الميم!).", shatRef: "الشاطبية ١٥٣", shatVerse: "وَيَغْفِرْ لِمَنْ يَشَا وَيُعَذِّبُ مَنْ يَشَا ... بِخُلْفٍ عَنِ الدُّورِيِّ وَالْغَيْرُ أُدْغِمَا", durrahRef: "موافقة الأصول (سكوت الدرة)", durrahVerse: "يُراجع تفصيل إدغام «يعذّب من» لأبي جعفر ويعقوب وخلف في إيضاح المعاني", key: "عند الجزم تصبح الباء ساكنة فيدخلها باب الإدغام الصغير." },
    { kind: "usul", ayah: "البقرة: ٢٨٢", word: "﴿وَلَا يَأْبَ﴾ (الهمز المفرد الساكن)", readings: "<strong>ورش، السوسي، أبو جعفر (خالف قالون!):</strong> إبدال الهمز ألفًا (<strong>يَابَ</strong>).<br><strong>باقي العشرة</strong> (ومنهم <strong>يعقوب خالف السوسي!</strong>): تحقيق الهمز.", shatRef: S_HAMZ_F, shatVerse: SV_HAMZ_F, durrahRef: D_HAMZ_F, durrahVerse: DV_HAMZ_F, key: "همز ساكن فاء الفعل في آية الدَّين!" },
    { kind: "imalah", ayah: "البقرة: ٢٧٥", word: "﴿النَّارِ﴾", readings: R_IM_RA, shatRef: S_IM_RA, shatVerse: SV_IM_RA, durrahRef: D_IM_RA, durrahVerse: DV_IM_RA, key: "ألف قبل راء متطرفة مكسورة!" },
    { kind: "imalah", ayah: "البقرة: ٢٧٢", word: "﴿هُدَاهُمْ﴾", readings: R_IM_YA, shatRef: S_IM_YA, shatVerse: SV_IM_YA, durrahRef: D_IM_YA, durrahVerse: DV_IM_YA, key: "ذات ياء: حمزة والكسائي وخلف إمالة، ورش تقليل بخلف." },
    { kind: "imalah", ayah: "البقرة: ٢٧٣", word: "﴿لِلْفُقَرَاءِ﴾؟ لا — ﴿لِرَبِّهِمْ﴾؟ — ﴿أَشْتَاتًا﴾؟ — ﴿النَّارُ﴾ (بالرفع لا تمال!)", readings: "تنبيه مهم جدًا: ﴿النَّارُ﴾ المرفوعة لا تُمال! وإنما تُمال المجرورة ﴿النَّارِ﴾ (٢٧٥) فقط!", shatRef: S_IM_RA, shatVerse: SV_IM_RA, durrahRef: D_IM_RA, durrahVerse: DV_IM_RA, key: "شرط الإمالة في «الألفات قبل راء طرف»: أن تكون الراء مكسورة!" },
    { kind: "imalah", ayah: "البقرة: ٢٨٢", word: "﴿وَأَدْنَىٰ﴾", readings: R_IM_YA, shatRef: S_IM_YA, shatVerse: SV_IM_YA, durrahRef: D_IM_YA, durrahVerse: DV_IM_YA, key: "ذات ياء: حمزة والكسائي وخلف إمالة، ورش تقليل بخلف." },
    { kind: "imalah", ayah: "البقرة: ٢٨٦", word: "﴿مَوْلَانَا﴾", readings: R_IM_YA, shatRef: S_IM_YA, shatVerse: SV_IM_YA, durrahRef: D_IM_YA, durrahVerse: DV_IM_YA, key: "ذات ياء متصلة بالضمير — تمال لحمزة والكسائي وخلف العاشر، وتقلل لورش بخلف." },
    { kind: "imalah", ayah: "البقرة: ٢٨٦", word: "﴿الْكَافِرِينَ﴾", readings: R_IM_KAF, shatRef: S_IM_KAF, shatVerse: SV_IM_KAF, durrahRef: D_IM_KAF, durrahVerse: DV_IM_KAF, key: "آخر كلمة في سورة البقرة فيها إمالة: رويس (طُلْ) يميل الكل، ورَوح يفتح إلا النمل ٤٣." }
  ]);
})();
