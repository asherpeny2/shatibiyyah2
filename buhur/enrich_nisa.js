/* =====================================================================
   توسعة البحور الزاخرة — سورة النساء (١٢ ربعًا كاملة: ١–١٧٦)
   - كل كلمة لوحدها في بطاقة مستقلة (فرش + أصول + المدغم + الممال!)
   - كل بطاقة بالدليل الحرفي من الشاطبية، ومن الدرة عند المخالفة!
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

  const S_IDG_K = "الشاطبية ١١٦–١١٩ (الإدغام الكبير)";
  const SV_IDG_K = "وَمَا أَوَّلُ الْمِثْلَيْنِ فِيهِ مُسَكَّنٌ * فَلَا بُدَّ مِنْ إِدْغَامِهِ مُتَمَثِّلَا | وَدُونَكَ الْإِدْغَامَ الْكَبِيرَ وَقُطْبُهُ * أَبُو عَمْرٍو الْبَصْرِيُّ فِيهِ تَحَفَّلَا";
  const D_IDG_NO = "الدرة ١٤–١٦ (مخالفة يعقوب للسوسي)";
  const DV_IDG_NO = "الأصل الإظهار ليعقوب والثلاثة إلا المواضع المنصوصة لرويس";

  const S_GHUNNA = "الشاطبية ٣١٠ (الغنة مع الياء والواو)";
  const SV_GHUNNA = "وَكُلٌّ بِيَنْمُو أَدْغَمُوا مَعَ غُنَّةٍ * وَفِي الْوَاوِ وَالْيَا دُونَهَا خَلَفٌ تَلَا";
  const D_GHUNNA = "الدرة ٤١ (موافقة خلف العاشر)";
  const DV_GHUNNA = "سكت ابن الجزري فوافق خلف العاشر أصله في ترك الغنة مع الياء والواو";

  const S_IM_YA = "الشاطبية ٣١٣ (ذوات الياء)";
  const SV_IM_YA = "وَحَمْزَةُ مِنْهُمْ وَالْكِسَائِيُّ بَعْدَهُ * أَمَالَا ذَوَاتِ الْيَاءِ حَيْثُ تَأَصَّلَا";
  const D_IM_YA = "الدرة ٤٣–٤٤ (موافقة ومخالفة الأصول)";
  const DV_IM_YA = "وَبِالْفَتْحِ قَهَّارَ الْبَوَارِ ضِعَافَ مَعْ * عَيْنَ الثُّلَاثِي رَانَ شَا جَاءَ مَيِّلَا | كَالْأَبْرَارِ رُؤْيَا اللَّامِ تَوْرَاةَ فِدْ وَلَا * تُمِلْ حُزْ سِوَى أَعْمَى بِسُبْحَانَ أَوَّلَا";

  const S_IM_FALA = "الشاطبية ٣٢٠ (وزن فَعْلَى/فُعْلَى/فِعْلَى)";
  const SV_IM_FALA = "وَكَيْفَ أَتَتْ فَعْلَى وَآخِرُ آيِ مَا * تَقَدَّمَ لِلْبَصْرِي سِوَى رَاهُمَا اعْتَلَا";

  const S_IM_RA = "الشاطبية ٣٢١ (الألف قبل راء طرف مكسورة)";
  const SV_IM_RA = "وَفِي أَلِفَاتٍ قَبْلَ رَا طَرَفٍ أَتَتْ * بِكَسْرٍ أَمِلْ تُدْعَى حَمِيدًا وَتُقْبَلَا";
  const D_IM_RA = "الدرة ٤٤ (مخالفة يعقوب لأبي عمرو)";
  const DV_IM_RA = "كَالْأَبْرَارِ رُؤْيَا اللَّامِ تَوْرَاةَ فِدْ وَلَا * تُمِلْ حُزْ سِوَى أَعْمَى بِسُبْحَانَ أَوَّلَا";

  const S_IM_KAF = "الشاطبية ٣٢٣ (إمالة كافرين والكافرين بالياء)";
  const SV_IM_KAF = "وَمَعْ كَافِرِينَ الْكَافِرِينَ بِيَائِهِ * وَهَارٍ رَوَى مُرْوٍ بِخُلْفٍ صَدٍ حَلَا";
  const D_IM_KAF = "الدرة ٤٤–٤٥ (مخالفة يعقوب: رويس يميل الكل ورَوح يفتح إلا النمل)";
  const DV_IM_KAF = "وَلَا تُمِلْ حُزْ سِوَى أَعْمَى بِسُبْحَانَ أَوَّلَا | وَطُلْ كَافِرِينَ الْكُلَّ وَالنَّمْلَ حُطْ";
  const R_IM_KAF = "<strong>أبو عمرو، ودوري الكسائي، ورويس عن يعقوب:</strong> إمالة كبرى.<br><strong>ورش:</strong> تقليل (بين بين) قولًا واحدًا.<br><strong>الباقون (ومنهم رَوح عن يعقوب!):</strong> الفتح (إلا موضع النمل: ٤٣ فيميله رَوح أيضًا).";

  const S_IM_HA = "الشاطبية ٣٤٦–٣٤٨ (هاء التأنيث وقفًا للكسائي)";
  const SV_IM_HA = "وَفِي هَاءِ تَأْنِيثِ الْوُقُوفِ وَقَبْلَهَا * مُمَالُ الْكِسَائِيِّ غَيْرَ عَشْرٍ لِتَعْدِلَا";
  const D_IM_NO = "الدرة ٤٣–٤٥";
  const DV_IM_NO = "لا إمالة للثلاثة في هاء التأنيث وقفًا";

  const R_IDG_K = "<strong>السوسي عن أبي عمرو:</strong> إدغام كبير قولًا واحدًا.<br><strong>باقي العشرة (ومنهم يعقوب!):</strong> الإظهار.";
  const R_IM_YA = "<strong>إمالة كبرى:</strong> حمزة، الكسائي، خلف العاشر.<br><strong>تقليل بخلف:</strong> ورش.<br><strong>فتح:</strong> الباقون (ومنهم أبو جعفر ويعقوب).";
  const R_IM_FALA = "<strong>إمالة كبرى:</strong> حمزة، الكسائي، خلف العاشر.<br><strong>تقليل قولًا واحدًا:</strong> أبو عمرو!<br><strong>تقليل بخلف:</strong> ورش.<br><strong>فتح:</strong> الباقون (ومنهم يعقوب!).";
  const R_IM_RA = "<strong>أبو عمرو ودوري الكسائي:</strong> إمالة كبرى.<br><strong>ورش:</strong> تقليل قولًا واحدًا.<br><strong>الباقون (ومنهم يعقوب خالف أبا عمرو!):</strong> الفتح.";
  const R_IM_HA = "<strong>الكسائي وحده (وقفًا):</strong> إمالة هاء التأنيث وما قبلها.<br><strong>التسعة الباقون (ومنهم خلف العاشر):</strong> الفتح.";

  // النساء ربع ١ (١–١١)
  add("j04-nisa-q01", [
    { kind: "idgham", ayah: "النساء: ٦", word: "﴿فَإِنْ آنَسْتُم مِّنْهُمْ﴾ (مثلان صغير)", readings: "إدغام الميم الساكنة في الميم المكسورة بغنة كاملة لجميع القراء العشرة.", shatRef: "الشاطبية ١١٦", shatVerse: "وَمَا أَوَّلُ الْمِثْلَيْنِ فِيهِ مُسَكَّنٌ * فَلَا بُدَّ مِنْ إِدْغَامِهِ مُتَمَثِّلَا", durrahRef: "موافقة الأصول", durrahVerse: "اتفاق العشرة على الإدغام الشفوي الصغير", key: "إدغام مثلين صغير." },
    { kind: "idgham", ayah: "النساء: ١", word: "﴿نَفْسٍ وَاحِدَةٍ﴾ (تنوين في واو)", readings: "إدغام التنوين في الواو <strong>بلا غنة</strong> لخلف عن حمزة و<strong>خلف العاشر</strong>، وبغنة للباقين!", shatRef: S_GHUNNA, shatVerse: SV_GHUNNA, durrahRef: D_GHUNNA, durrahVerse: DV_GHUNNA, key: "ترك الغنة لخلف مع الواو والياء." },
    { kind: "imalah", ayah: "النساء: ٢", word: "﴿الْيَتَامَىٰ﴾ (لوحدها)", readings: R_IM_YA, shatRef: S_IM_YA, shatVerse: SV_IM_YA, durrahRef: D_IM_YA, durrahVerse: DV_IM_YA, key: "ذات ياء مستقلة." },
    { kind: "imalah", ayah: "النساء: ٣", word: "﴿أَدْنَىٰ﴾ (لوحدها)", readings: R_IM_YA, shatRef: S_IM_YA, shatVerse: SV_IM_YA, durrahRef: D_IM_YA, durrahVerse: DV_IM_YA, key: "ذات ياء مستقلة." },
    { kind: "imalah", ayah: "النساء: ٣", word: "﴿مَثْنَىٰ﴾ (لوحدها)", readings: R_IM_FALA, shatRef: S_IM_FALA, shatVerse: SV_IM_FALA, durrahRef: D_IM_YA, durrahVerse: DV_IM_YA, key: "«مثنى» من ذوات الياء." },
    { kind: "imalah", ayah: "النساء: ٤", word: "﴿نِحْلَةً﴾ (هاء التأنيث وقفًا)", readings: R_IM_HA, shatRef: S_IM_HA, shatVerse: SV_IM_HA, durrahRef: D_IM_NO, durrahVerse: DV_IM_NO, key: "هاء التأنيث وقفًا للكسائي." },
    { kind: "imalah", ayah: "النساء: ١١", word: "﴿أُنثَىٰ﴾ (لوحدها)", readings: R_IM_FALA, shatRef: S_IM_FALA, shatVerse: SV_IM_FALA, durrahRef: D_IM_YA, durrahVerse: DV_IM_YA, key: "«أنثى» على وزن «فُعْلى»!" }
  ]);

  // النساء ربع ٢ (١٢–٢٣)
  add("j04-nisa-q02", [
    { kind: "idgham", ayah: "النساء: ١٣", word: "﴿وَمَن يُطِعِ﴾ (نون في ياء)", readings: "إدغام النون الساكنة في الياء <strong>بلا غنة</strong> لخلف عن حمزة و<strong>خلف العاشر</strong>، وبغنة للباقين!", shatRef: S_GHUNNA, shatVerse: SV_GHUNNA, durrahRef: D_GHUNNA, durrahVerse: DV_GHUNNA, key: "ترك الغنة لخلف مع الياء والواو." },
    { kind: "idgham", ayah: "النساء: ١٤", word: "﴿وَمَن يَعْصِ﴾ (نون في ياء)", readings: "إدغام النون الساكنة في الياء <strong>بلا غنة</strong> لخلف عن حمزة و<strong>خلف العاشر</strong>، وبغنة للباقين!", shatRef: S_GHUNNA, shatVerse: SV_GHUNNA, durrahRef: D_GHUNNA, durrahVerse: DV_GHUNNA, key: "ترك الغنة لخلف مع الياء والواو." },
    { kind: "imalah", ayah: "النساء: ١٥", word: "﴿يَتَوَفَّاهُنَّ﴾ (وقفًا/ذات ياء)", readings: R_IM_YA, shatRef: S_IM_YA, shatVerse: SV_IM_YA, durrahRef: D_IM_YA, durrahVerse: DV_IM_YA, key: "ذات ياء مستقلة." },
    { kind: "imalah", ayah: "النساء: ١٩", word: "﴿بِفَاحِشَةٍ﴾ (هاء التأنيث وقفًا)", readings: R_IM_HA, shatRef: S_IM_HA, shatVerse: SV_IM_HA, durrahRef: D_IM_NO, durrahVerse: DV_IM_NO, key: "هاء التأنيث وقفًا للكسائي." },
    { kind: "imalah", ayah: "النساء: ٢٣", word: "﴿اللَّاتِي﴾ (تنبيه: لا إمالة!)", readings: "<strong>تنبيه مهم:</strong> ﴿اللَّاتِي﴾ ليس فيها إمالة (ياء ظاهرة لا ألف يائية).", shatRef: S_IM_YA, shatVerse: SV_IM_YA, durrahRef: D_IM_YA, durrahVerse: DV_IM_YA, key: "دقة التمييز بين ما يُمال وما لا يُمال." }
  ]);

  // النساء ربع ٣ (٢٤–٣٥)
  add("j05-nisa-q03", [
    { kind: "idgham", ayah: "النساء: ٢٢–٢٣", word: "﴿قَدْ سَلَفَ﴾ (دال «قد» قبل السين!)", readings: "<strong>الإدغام:</strong> أبو عمرو، هشام، حمزة، الكسائي، خلف العاشر.<br><strong>الإظهار:</strong> نافع، ابن كثير، ابن ذكوان، عاصم، <strong>أبو جعفر، يعقوب (خالف أبا عمرو!)</strong>.", shatRef: "الشاطبية ٢٧٧", shatVerse: "وَقَدْ سَحَبَتْ ذَيْلًا ضَفَا ظَلَّ زَرْنَبٌ * جَلَتْهُ صَبَاهُ شَائِقًا وَمُعَلِّلَا", durrahRef: "الدرة ٣٨", durrahVerse: "وَأَظْهَرَ إِذْ مَعْ قَدْ وَتَاءِ مُؤَنَّثٍ * أَلَا حُزْ وَعِنْدَ الثَّاءِ لِلتَّاءِ فُصِّلَا", key: "دليل المخالفة ليعقوب وأبي جعفر: «وأظهر إذ مع قد ... ألا حُز»!" },
    { kind: "idgham", ayah: "النساء: ٣٠", word: "﴿وَمَن يَفْعَلْ﴾ (نون في ياء)", readings: "إدغام النون الساكنة في الياء <strong>بلا غنة</strong> لخلف عن حمزة و<strong>خلف العاشر</strong>، وبغنة للباقين!", shatRef: S_GHUNNA, shatVerse: SV_GHUNNA, durrahRef: D_GHUNNA, durrahVerse: DV_GHUNNA, key: "ترك الغنة لخلف مع الياء والواو." },
    { kind: "imalah", ayah: "النساء: ٢٩", word: "﴿تَجَارَةً﴾ (هاء التأنيث وقفًا)", readings: R_IM_HA, shatRef: S_IM_HA, shatVerse: SV_IM_HA, durrahRef: D_IM_NO, durrahVerse: DV_IM_NO, key: "هاء التأنيث وقفًا للكسائي." },
    { kind: "imalah", ayah: "النساء: ٣٠", word: "﴿النَّارَ﴾ (تنبيه: لا إمالة!)", readings: "<strong>تنبيه:</strong> ﴿النَّارَ﴾ (٣٠) منصوبة فلا تُمال! تُمال المجرورة ﴿النَّارِ﴾ فقط.", shatRef: S_IM_RA, shatVerse: SV_IM_RA, durrahRef: D_IM_RA, durrahVerse: DV_IM_RA, key: "شرط الإمالة كسر الراء المتطرفة." }
  ]);

  // النساء ربع ٤ (٣٦–٥٧)
  add("j05-nisa-q04", [
    { kind: "idgham", ayah: "النساء: ٣٨", word: "﴿وَمَن يَكُ﴾ (نون في ياء)", readings: "إدغام النون الساكنة في الياء <strong>بلا غنة</strong> لخلف عن حمزة و<strong>خلف العاشر</strong>، وبغنة للباقين!", shatRef: S_GHUNNA, shatVerse: SV_GHUNNA, durrahRef: D_GHUNNA, durrahVerse: DV_GHUNNA, key: "ترك الغنة لخلف مع الياء والواو." },
    { kind: "idgham", ayah: "النساء: ٤٨", word: "﴿مَن يَشَاءُ﴾ (نون في ياء)", readings: "إدغام النون الساكنة في الياء <strong>بلا غنة</strong> لخلف عن حمزة و<strong>خلف العاشر</strong>، وبغنة للباقين!", shatRef: S_GHUNNA, shatVerse: SV_GHUNNA, durrahRef: D_GHUNNA, durrahVerse: DV_GHUNNA, key: "ترك الغنة لخلف مع الياء والواو." },
    { kind: "imalah", ayah: "النساء: ٣٦", word: "﴿الْقُرْبَىٰ﴾ (لوحدها)", readings: "<strong>إمالة كبرى:</strong> حمزة، الكسائي، خلف العاشر.<br><strong>تقليل قولًا واحدًا:</strong> ورش وأبو عمرو!<br><strong>فتح:</strong> الباقون (ومنهم يعقوب!).", shatRef: S_IM_FALA, shatVerse: SV_IM_FALA, durrahRef: D_IM_YA, durrahVerse: DV_IM_YA, key: "«فُعْلى» + ذات راء!" },
    { kind: "imalah", ayah: "النساء: ٣٦", word: "﴿وَالْيَتَامَىٰ﴾ (لوحدها)", readings: R_IM_YA, shatRef: S_IM_YA, shatVerse: SV_IM_YA, durrahRef: D_IM_YA, durrahVerse: DV_IM_YA, key: "ذات ياء مستقلة." },
    { kind: "imalah", ayah: "النساء: ٤٣", word: "﴿سُكَارَىٰ﴾ (لوحدها)", readings: "<strong>إمالة كبرى:</strong> حمزة، الكسائي، خلف العاشر.<br><strong>تقليل قولًا واحدًا:</strong> ورش وأبو عمرو!<br><strong>فتح:</strong> الباقون (ومنهم يعقوب!).", shatRef: "الشاطبية ٣٢٤", shatVerse: "وَفِي أُسَارَى مَعْ كُسَالَى وَسُكَارَى ...", durrahRef: D_IM_YA, durrahVerse: DV_IM_YA, key: "«سكارى» (فُعالى) — إمالة لحمزة والكسائي وخلف، وتقليل قولًا واحدًا لورش وأبي عمرو!" },
    { kind: "imalah", ayah: "النساء: ٥٦", word: "﴿النَّارِ﴾", readings: R_IM_RA, shatRef: S_IM_RA, shatVerse: SV_IM_RA, durrahRef: D_IM_RA, durrahVerse: DV_IM_RA, key: "ألف قبل راء متطرفة مكسورة (﴿سَنُصْلِيهِمْ نَارًا﴾ لا تُمال لأنها منصوبة!)." }
  ]);

  // النساء ربع ٥ (٥٨–٧٣)
  add("j05-nisa-q05", [
    { kind: "idgham", ayah: "النساء: ٦٤", word: "﴿إِذ ظَّلَمُوا﴾ (تجانس صغير)", readings: "إدغام الذال الساكنة في الظاء لجميع القراء العشرة!", shatRef: "الشاطبية ٢٧٢", shatVerse: "نَعَمْ إِذْ تَمَشَّتْ زَيْنَبٌ صَالَ دَلُّهَا * سَمِيَّ جَمَالٍ وَاصِلًا مَنْ تَوَصَّلَا", durrahRef: "موافقة الأصول", durrahVerse: "اتفاق العشرة على إدغام الذال في الظاء (تجانس!)", key: "الذال في الظاء متجانسان متفق عليه." },
    { kind: "idgham", ayah: "النساء: ٦٩", word: "﴿وَمَن يُطِعِ﴾ (نون في ياء)", readings: "إدغام النون الساكنة في الياء <strong>بلا غنة</strong> لخلف عن حمزة و<strong>خلف العاشر</strong>، وبغنة للباقين!", shatRef: S_GHUNNA, shatVerse: SV_GHUNNA, durrahRef: D_GHUNNA, durrahVerse: DV_GHUNNA, key: "ترك الغنة لخلف مع الياء والواو." },
    { kind: "imalah", ayah: "النساء: ٦٨", word: "﴿لَهَدَيْنَاهُمْ﴾ (تنبيه: لا إمالة!)", readings: "تنبيه: ﴿لَهَدَيْنَاهُمْ﴾ لا إمالة فيها لظهور الياء واتصال الضمير.", shatRef: S_IM_YA, shatVerse: SV_IM_YA, durrahRef: D_IM_YA, durrahVerse: DV_IM_YA, key: "قلة الممالات في هذا الربع مع التنبيه الدقيق." }
  ]);

  // النساء ربع ٦ (٧٤–٨٧)
  add("j05-nisa-q06", [
    { kind: "idgham", ayah: "النساء: ٨١", word: "﴿بَيَّتَ طَائِفَةٌ﴾ (تاء في طاء — إدغام خاص!)", readings: "<strong>بالإدغام (بَيَّطَّائِفَةٌ):</strong> أبو عمرو، حمزة، يعقوب، خلف العاشر.<br><strong>بالإظهار:</strong> الستة الباقون.", shatRef: "الشاطبية ٦٠٢", shatVerse: "... إِدْغَامُ بَيَّتَ فِي حُلَا", durrahRef: "موافقة الأصول", durrahVerse: "سكت ابن الجزري فوافق يعقوب وخلف أصليهما بالإدغام", key: "«في حلا» = ف (حمزة) + ح (أبو عمرو)!" },
    { kind: "idgham", ayah: "النساء: ٨٠", word: "﴿مَّن يُطِعِ﴾ (نون في ياء)", readings: "إدغام النون الساكنة في الياء <strong>بلا غنة</strong> لخلف عن حمزة و<strong>خلف العاشر</strong>، وبغنة للباقين!", shatRef: S_GHUNNA, shatVerse: SV_GHUNNA, durrahRef: D_GHUNNA, durrahVerse: DV_GHUNNA, key: "ترك الغنة لخلف مع الياء والواو." },
    { kind: "imalah", ayah: "النساء: ٧٤", word: "﴿الدُّنْيَا﴾ (لوحدها)", readings: R_IM_FALA, shatRef: S_IM_FALA, shatVerse: SV_IM_FALA, durrahRef: D_IM_YA, durrahVerse: DV_IM_YA, key: "«الدنيا» على وزن «فُعْلى»." },
    { kind: "imalah", ayah: "النساء: ٨٥", word: "﴿شَفَاعَةً﴾ (هاء التأنيث وقفًا)", readings: R_IM_HA, shatRef: S_IM_HA, shatVerse: SV_IM_HA, durrahRef: D_IM_NO, durrahVerse: DV_IM_NO, key: "هاء التأنيث وقفًا للكسائي." },
    { kind: "imalah", ayah: "النساء: ٨٧", word: "﴿الْقِيَامَةِ﴾ (هاء التأنيث وقفًا)", readings: R_IM_HA, shatRef: S_IM_HA, shatVerse: SV_IM_HA, durrahRef: D_IM_NO, durrahVerse: DV_IM_NO, key: "هاء التأنيث وقفًا للكسائي." }
  ]);

  // النساء ربع ٧ (٨٨–٩٩)
  add("j05-nisa-q07", [
    { kind: "idgham", ayah: "النساء: ٩٠", word: "﴿حَصِرَتْ صُدُورُهُمْ﴾ (تاء التأنيث قبل الصاد!)", readings: "<strong>الإدغام (حَصِرَصُّدُورُهُمْ):</strong> أبو عمرو، ابن عامر، حمزة، الكسائي، خلف العاشر.<br><strong>الإظهار:</strong> نافع، ابن كثير، عاصم، أبو جعفر.<br><em>ويعقوب قرأ ﴿حَصِرَةً صُدُورُهُمْ﴾ منوّنًا فلا يدغم هنا!</em>", shatRef: "الشاطبية ٢٨٢ (تاء التأنيث)", shatVerse: "وَأَبْدَتْ سَنَا ثَغْرٍ صَفَتْ زُرْقُ ظَلْمِهِ ... جَمَعْنَ وُرُودًا بَارِدًا عَطِرَ الطِّلَا", durrahRef: "الدرة ٩٦ (انفراد يعقوب)", durrahVerse: "... وَحُزْ حَصِرَتْ فَنَوْ * وِنِ انْصِبْ ...", key: "يعقوب خرج عن الإدغام أصلًا لأنه قرأها اسمًا منوّنًا «حَصِرَةً»!" },
    { kind: "idgham", ayah: "النساء: ٩٢", word: "﴿وَمَن يَقْتُلْ﴾ (٩٣ — نون في ياء)", readings: "إدغام النون الساكنة في الياء <strong>بلا غنة</strong> لخلف عن حمزة و<strong>خلف العاشر</strong>، وبغنة للباقين!", shatRef: S_GHUNNA, shatVerse: SV_GHUNNA, durrahRef: D_GHUNNA, durrahVerse: DV_GHUNNA, key: "ترك الغنة لخلف مع الياء والواو." },
    { kind: "imalah", ayah: "النساء: ٩٤", word: "﴿الدُّنْيَا﴾ (لوحدها)", readings: R_IM_FALA, shatRef: S_IM_FALA, shatVerse: SV_IM_FALA, durrahRef: D_IM_YA, durrahVerse: DV_IM_YA, key: "«الدنيا» على وزن «فُعْلى»." },
    { kind: "imalah", ayah: "النساء: ٩٧", word: "﴿مَأْوَاهُمْ﴾ (لوحدها — مع إبدال الهمز!)", readings: R_IM_YA + " (وفي الهمز: إبدال ألفًا لورش والسوسي وأبي جعفر!)", shatRef: S_IM_YA, shatVerse: SV_IM_YA, durrahRef: D_IM_YA, durrahVerse: DV_IM_YA, key: "«مأوى» ذات ياء! (ويُبدل همزها ورش والسوسي وأبو جعفر)." }
  ]);

  // النساء ربع ٨ (١٠٠–١١٣)
  add("j05-nisa-q08", [
    { kind: "idgham", ayah: "النساء: ١٠٠", word: "﴿وَمَن يُهَاجِرْ﴾ (نون في ياء)", readings: "إدغام النون الساكنة في الياء <strong>بلا غنة</strong> لخلف عن حمزة و<strong>خلف العاشر</strong>، وبغنة للباقين!", shatRef: S_GHUNNA, shatVerse: SV_GHUNNA, durrahRef: D_GHUNNA, durrahVerse: DV_GHUNNA, key: "ترك الغنة لخلف مع الياء والواو." },
    { kind: "idgham", ayah: "النساء: ١٠٩", word: "﴿مَّن يَكُونُ﴾ (نون في ياء)", readings: "إدغام النون الساكنة في الياء <strong>بلا غنة</strong> لخلف عن حمزة و<strong>خلف العاشر</strong>، وبغنة للباقين!", shatRef: S_GHUNNA, shatVerse: SV_GHUNNA, durrahRef: D_GHUNNA, durrahVerse: DV_GHUNNA, key: "ترك الغنة لخلف مع الياء والواو." },
    { kind: "imalah", ayah: "النساء: ١٠٩", word: "﴿الْقِيَامَةِ﴾ (هاء التأنيث وقفًا)", readings: R_IM_HA, shatRef: S_IM_HA, shatVerse: SV_IM_HA, durrahRef: D_IM_NO, durrahVerse: DV_IM_NO, key: "هاء التأنيث وقفًا للكسائي." },
    { kind: "imalah", ayah: "النساء: ١٠٥", word: "﴿أَرَاكَ﴾ (لوحدها — «أراك» المخطّب/الضمير!)", readings: "<strong>إمالة كبرى:</strong> أبو عمرو، حمزة، الكسائي، خلف العاشر.<br><strong>تقليل قولًا واحدًا:</strong> ورش.<br><strong>فتح:</strong> الباقون (ومنهم يعقوب!).", shatRef: "الشاطبية ٣٢٥", shatVerse: "وَذُو الرَّاءِ وَرْشٌ بَيْنَ بَيْنَ وَفِي أَرَاكَهُمْ ...", durrahRef: D_IM_YA, durrahVerse: DV_IM_YA, key: "«أراك» ذات راء متوسطة — يميلها حمزة والكسائي وخلف (وأبو عمرو بخلفه/المشهور)، ويقللها ورش!" }
  ]);

  // النساء ربع ٩ (١١٤–١٣٤)
  add("j05-nisa-q09", [
    { kind: "idgham", ayah: "النساء: ١١٤", word: "﴿مَّن يَفْعَلْ﴾ (نون في ياء)", readings: "إدغام النون الساكنة في الياء <strong>بلا غنة</strong> لخلف عن حمزة و<strong>خلف العاشر</strong>، وبغنة للباقين!", shatRef: S_GHUNNA, shatVerse: SV_GHUNNA, durrahRef: D_GHUNNA, durrahVerse: DV_GHUNNA, key: "ترك الغنة لخلف مع الياء والواو." },
    { kind: "idgham", ayah: "النساء: ١٢٣", word: "﴿مَّن يَعْمَلْ﴾ (نون في ياء)", readings: "إدغام النون الساكنة في الياء <strong>بلا غنة</strong> لخلف عن حمزة و<strong>خلف العاشر</strong>، وبغنة للباقين!", shatRef: S_GHUNNA, shatVerse: SV_GHUNNA, durrahRef: D_GHUNNA, durrahVerse: DV_GHUNNA, key: "ترك الغنة لخلف مع الياء والواو." },
    { kind: "imalah", ayah: "النساء: ١١٥", word: "﴿الْهُدَىٰ﴾ (لوحدها)", readings: R_IM_YA, shatRef: S_IM_YA, shatVerse: SV_IM_YA, durrahRef: D_IM_YA, durrahVerse: DV_IM_YA, key: "ذات ياء مستقلة." },
    { kind: "imalah", ayah: "النساء: ١١٥", word: "﴿تَوَلَّىٰ﴾ (لوحدها)", readings: R_IM_YA, shatRef: S_IM_YA, shatVerse: SV_IM_YA, durrahRef: D_IM_YA, durrahVerse: DV_IM_YA, key: "ذات ياء مستقلة." },
    { kind: "imalah", ayah: "النساء: ١٢١", word: "﴿مَأْوَاهُمْ﴾ (لوحدها)", readings: R_IM_YA, shatRef: S_IM_YA, shatVerse: SV_IM_YA, durrahRef: D_IM_YA, durrahVerse: DV_IM_YA, key: "ذات ياء (مع إبدال الهمز لورش والسوسي وأبي جعفر!)." },
    { kind: "imalah", ayah: "النساء: ١٢٤", word: "﴿أُنثَىٰ﴾ (لوحدها)", readings: R_IM_FALA, shatRef: S_IM_FALA, shatVerse: SV_IM_FALA, durrahRef: D_IM_YA, durrahVerse: DV_IM_YA, key: "«أنثى» على وزن «فُعْلى»!" },
    { kind: "imalah", ayah: "النساء: ١٣٤", word: "﴿الدُّنْيَا﴾ (لوحدها)", readings: R_IM_FALA, shatRef: S_IM_FALA, shatVerse: SV_IM_FALA, durrahRef: D_IM_YA, durrahVerse: DV_IM_YA, key: "«الدنيا» على وزن «فُعْلى»!" }
  ]);

  // النساء ربع ١٠ (١٣٥–١٤٧)
  add("j05-nisa-q10", [
    { kind: "idgham", ayah: "النساء: ١٣٦", word: "﴿وَمَن يَكْفُرْ﴾ (نون في ياء)", readings: "إدغام النون الساكنة في الياء <strong>بلا غنة</strong> لخلف عن حمزة و<strong>خلف العاشر</strong>، وبغنة للباقين!", shatRef: S_GHUNNA, shatVerse: SV_GHUNNA, durrahRef: D_GHUNNA, durrahVerse: DV_GHUNNA, key: "ترك الغنة لخلف مع الياء والواو." },
    { kind: "idgham", ayah: "النساء: ١٤٢", word: "﴿وَإِذَا قَامُوا إِلَى﴾ — ﴿مَّن يَشَاءُ﴾ (لا)", readings: "في <strong>﴿يُرَاءُونَ﴾</strong> / <strong>﴿الْكَافِرِينَ﴾ (١٣٩، ١٤١، ١٤٤)</strong>: لا إدغام كبير في هذا الموضع للسوسي؛ وتُراعى أحكام النون والمد.", shatRef: S_IDG_K, shatVerse: SV_IDG_K, durrahRef: D_IDG_NO, durrahVerse: DV_IDG_NO, key: "ضبط مواضع الإدغام الكبير." },
    { kind: "imalah", ayah: "النساء: ١٣٩", word: "﴿الْكَافِرِينَ﴾ (لوحدها)", readings: R_IM_KAF, shatRef: S_IM_KAF, shatVerse: SV_IM_KAF, durrahRef: D_IM_KAF, durrahVerse: DV_IM_KAF, key: "«الكافرين» بالياء: رويس (طُلْ) يميل الكل ورَوح يفتح إلا النمل ٤٣." },
    { kind: "imalah", ayah: "النساء: ١٤٢", word: "﴿كُسَالَىٰ﴾ (لوحدها!)", readings: "<strong>إمالة كبرى:</strong> حمزة، الكسائي، خلف العاشر.<br><strong>تقليل قولًا واحدًا:</strong> ورش وأبو عمرو!<br><strong>فتح:</strong> الباقون (ومنهم يعقوب!).", shatRef: "الشاطبية ٣٢٤", shatVerse: "وَفِي أُسَارَى مَعْ كُسَالَى وَسُكَارَى ...", durrahRef: D_IM_YA, durrahVerse: DV_IM_YA, key: "«كسالى» من ألفاظ «فُعالى» المشهورة!" },
    { kind: "imalah", ayah: "النساء: ١٤٥", word: "﴿النَّارِ﴾ (لوحدها)", readings: R_IM_RA, shatRef: S_IM_RA, shatVerse: SV_IM_RA, durrahRef: D_IM_RA, durrahVerse: DV_IM_RA, key: "ألف قبل راء متطرفة مكسورة!" }
  ]);

  // النساء ربع ١١ (١٤٨–١٦٢)
  add("j06-nisa-q11", [
    { kind: "idgham", ayah: "النساء: ١٥٣", word: "﴿فَقَدْ سَأَلُوا﴾ (دال «قد» قبل السين)", readings: "<strong>الإدغام:</strong> أبو عمرو، هشام، حمزة، الكسائي، خلف العاشر.<br><strong>الإظهار:</strong> نافع، ابن كثير، ابن ذكوان، عاصم، <strong>أبو جعفر، يعقوب (خالف أبا عمرو!)</strong>.", shatRef: "الشاطبية ٢٧٧", shatVerse: "وَقَدْ سَحَبَتْ ذَيْلًا ضَفَا ظَلَّ زَرْنَبٌ * جَلَتْهُ صَبَاهُ شَائِقًا وَمُعَلِّلَا", durrahRef: "الدرة ٣٨", durrahVerse: "وَأَظْهَرَ إِذْ مَعْ قَدْ وَتَاءِ مُؤَنَّثٍ * أَلَا حُزْ وَعِنْدَ الثَّاءِ لِلتَّاءِ فُصِّلَا", key: "دليل المخالفة ليعقوب وأبي جعفر: «وأظهر إذ مع قد ... ألا حُز»!" },
    { kind: "imalah", ayah: "النساء: ١٥١", word: "﴿الْكَافِرِينَ﴾", readings: R_IM_KAF, shatRef: S_IM_KAF, shatVerse: SV_IM_KAF, durrahRef: D_IM_KAF, durrahVerse: DV_IM_KAF, key: "«الكافرين» بالياء: رويس (طُلْ) يميل الكل ورَوح يفتح إلا النمل ٤٣ (وموضع آخر في ١٦١)." },
    { kind: "imalah", ayah: "النساء: ١٥٣", word: "﴿مُوسَىٰ﴾ (لوحدها)", readings: R_IM_YA, shatRef: S_IM_YA, shatVerse: SV_IM_YA, durrahRef: D_IM_YA, durrahVerse: DV_IM_YA, key: "ذات ياء مستقلة." },
    { kind: "imalah", ayah: "النساء: ١٥٧", word: "﴿عِيسَى﴾ (لوحدها)", readings: R_IM_YA, shatRef: S_IM_YA, shatVerse: SV_IM_YA, durrahRef: D_IM_YA, durrahVerse: DV_IM_YA, key: "ذات ياء مستقلة." },
    { kind: "imalah", ayah: "النساء: ١٥٩", word: "﴿الْقِيَامَةِ﴾ (هاء التأنيث وقفًا)", readings: R_IM_HA, shatRef: S_IM_HA, shatVerse: SV_IM_HA, durrahRef: D_IM_NO, durrahVerse: DV_IM_NO, key: "هاء التأنيث وقفًا للكسائي." }
  ]);

  // النساء ربع ١٢ (١٦٣–١٧٦)
  add("j06-nisa-q12", [
    { kind: "idgham", ayah: "النساء: ١٦٤", word: "﴿قَدْ قَصَصْنَاهُمْ﴾ — ﴿قَالُوا﴾ — ﴿مَّن يَشَاءُ﴾ (١٧٢–١٧٥)", readings: "<strong>﴿وَلَقَدْ﴾ / ﴿مِن رَّبِّكُمْ﴾ (١٧٠):</strong> إدغام النون الساكنة في الراء بلا غنة لجميع العشرة.", shatRef: "الشاطبية ٣١٠", shatVerse: "وَلَا غُنَّةً فِي لَامٍ أَوْ رَاءٍ انْجَلَا", durrahRef: "موافقة الأصول", durrahVerse: "اتفاق العشرة", key: "لا غنة في اللام والراء من طريقي الصغرى." },
    { kind: "idgham", ayah: "النساء: ١٧٠", word: "﴿فَقَدْ جَاءَكُم﴾ (دال «قد» قبل الجيم!)", readings: "<strong>الإدغام:</strong> أبو عمرو، ابن عامر، حمزة، الكسائي، خلف العاشر.<br><strong>الإظهار:</strong> نافع، ابن كثير، عاصم، <strong>أبو جعفر، يعقوب (خالف أبا عمرو!)</strong>.", shatRef: "الشاطبية ٢٧٧", shatVerse: "وَقَدْ سَحَبَتْ ذَيْلًا ضَفَا ظَلَّ زَرْنَبٌ * جَلَتْهُ صَبَاهُ شَائِقًا وَمُعَلِّلَا", durrahRef: "الدرة ٣٨", durrahVerse: "وَأَظْهَرَ إِذْ مَعْ قَدْ وَتَاءِ مُؤَنَّثٍ * أَلَا حُزْ وَعِنْدَ الثَّاءِ لِلتَّاءِ فُصِّلَا", key: "دليل المخالفة ليعقوب وأبي جعفر: «وأظهر إذ مع قد ... ألا حُز»!" },
    { kind: "imalah", ayah: "النساء: ١٦٤", word: "﴿مُوسَىٰ﴾", readings: R_IM_YA, shatRef: S_IM_YA, shatVerse: SV_IM_YA, durrahRef: D_IM_YA, durrahVerse: DV_IM_YA, key: "«موسى» ذات ياء مستقلة." },
    { kind: "imalah", ayah: "النساء: ١٧١", word: "﴿عِيسَى﴾", readings: R_IM_YA, shatRef: S_IM_YA, shatVerse: SV_IM_YA, durrahRef: D_IM_YA, durrahVerse: DV_IM_YA, key: "ذات ياء مستقلة." },
    { kind: "imalah", ayah: "النساء: ١٧٦", word: "﴿الْكَلَالَةِ﴾ (هاء التأنيث وقفًا)", readings: R_IM_HA, shatRef: S_IM_HA, shatVerse: SV_IM_HA, durrahRef: D_IM_NO, durrahVerse: DV_IM_NO, key: "هاء التأنيث وقفًا للكسائي." }
  ]);
})();
