/* =====================================================================
   توسعة البحور الزاخرة — سورة آل عمران (الأرباع ١٩–٢٩: الآيات ١–٢٠٠)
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

  const S_IM_FALA = "الشاطبية ٣٢٠ (وزن فَعْلَى/فُعْلَى/فِعْلَى)";
  const SV_IM_FALA = "وَكَيْفَ أَتَتْ فَعْلَى وَآخِرُ آيِ مَا * تَقَدَّمَ لِلْبَصْرِي سِوَى رَاهُمَا اعْتَلَا";

  const R_IDG_K = "<strong>السوسي عن أبي عمرو:</strong> إدغام كبير قولًا واحدًا.<br><strong>باقي القراء العشرة (ومنهم يعقوب!):</strong> الإظهار.";
  const R_IM_YA = "<strong>إمالة كبرى:</strong> حمزة، الكسائي، خلف العاشر.<br><strong>تقليل بخلف:</strong> ورش.<br><strong>فتح:</strong> الباقون (ومنهم أبو جعفر ويعقوب).";
  const R_IM_RA = "<strong>أبو عمرو ودوري الكسائي:</strong> إمالة كبرى.<br><strong>ورش:</strong> تقليل قولًا واحدًا.<br><strong>الباقون (ومنهم يعقوب خالف أبا عمرو!):</strong> الفتح.";
  const R_IM_HA = "<strong>الكسائي وحده (وقفًا):</strong> إمالة هاء التأنيث وما قبلها.<br><strong>التسعة الباقون (ومنهم خلف العاشر):</strong> الفتح.";
  const R_IM_FALA = "<strong>إمالة كبرى:</strong> حمزة، الكسائي، خلف العاشر.<br><strong>تقليل قولًا واحدًا:</strong> أبو عمرو!<br><strong>تقليل بخلف:</strong> ورش.<br><strong>فتح:</strong> الباقون (ومنهم يعقوب!).";

  // Q19: آل عمران ١–١٤
  add("j03-q19", [
    { kind: "idgham", ayah: "آل عمران: ١٢", word: "﴿قُل لِّلَّذِينَ﴾ (لام في لام — مثلان صغير)", readings: "إدغام اللام الساكنة في اللام المكسورة لجميع القراء العشرة (مثلان صغير).", shatRef: "الشاطبية ١١٦", shatVerse: "وَمَا أَوَّلُ الْمِثْلَيْنِ فِيهِ مُسَكَّنٌ * فَلَا بُدَّ مِنْ إِدْغَامِهِ مُتَمَثِّلَا", durrahRef: "موافقة الأصول", durrahVerse: "اتفاق العشرة على إدغام المثلين الصغير", key: "إدغام مثلين صغير متفق عليه." },
    { kind: "idgham", ayah: "آل عمران: ١٣", word: "﴿مَن يَشَاءُ﴾ (نون في ياء)", readings: "إدغام النون في الياء <strong>بلا غنة</strong> لخلف عن حمزة و<strong>خلف العاشر</strong>، وبغنة للباقين!", shatRef: S_GHUNNA, shatVerse: SV_GHUNNA, durrahRef: D_GHUNNA, durrahVerse: DV_GHUNNA, key: "ترك الغنة مع الياء والواو لخلف." },
    { kind: "imalah", ayah: "آل عمران: ٤", word: "﴿هُدًى﴾ (وقفًا)", readings: R_IM_YA, shatRef: S_IM_YA, shatVerse: SV_IM_YA, durrahRef: D_IM_YA, durrahVerse: DV_IM_YA, key: "ذات ياء منونة وقفًا." },
    { kind: "imalah", ayah: "آل عمران: ١٣", word: "﴿أُخْرَىٰ﴾", readings: R_IM_FALA, shatRef: S_IM_FALA, shatVerse: SV_IM_FALA, durrahRef: D_IM_YA, durrahVerse: DV_IM_YA, key: "«أخرى» على وزن «فُعْلى» + ذات راء = تقليل قولًا واحدًا لورش وأبي عمرو!" },
    { kind: "imalah", ayah: "آل عمران: ١٤", word: "﴿الدُّنْيَا﴾", readings: R_IM_FALA, shatRef: S_IM_FALA, shatVerse: SV_IM_FALA, durrahRef: D_IM_YA, durrahVerse: DV_IM_YA, key: "«الدنيا» على وزن «فُعْلى»." },
    { kind: "imalah", ayah: "آل عمران: ١٤", word: "﴿الْمُقَنطَرَةِ﴾ (هاء التأنيث وقفًا)", readings: R_IM_HA, shatRef: S_IM_HA, shatVerse: SV_IM_HA, durrahRef: D_IM_NO, durrahVerse: DV_IM_NO, key: "هاء التأنيث وقفًا للكسائي." }
  ]);

  // Q20: آل عمران ١٥–٣٢
  add("j03-q20", [
    { kind: "idgham", ayah: "آل عمران: ١٥", word: "﴿مِن رَّبِّهِمْ﴾ (نون في راء)", readings: "إدغام النون الساكنة في الراء بلا غنة لجميع القراء العشرة.", shatRef: "الشاطبية ٣١٠", shatVerse: "وَلَا غُنَّةً فِي لَامٍ أَوْ رَاءٍ انْجَلَا", durrahRef: "موافقة الأصول", durrahVerse: "اتفاق العشرة", key: "لا غنة في اللام والراء في الصغرى." },
    { kind: "idgham", ayah: "آل عمران: ٢٦", word: "﴿مَّن يَشَاءُ﴾ (نون في ياء)", readings: "إدغام النون في الياء <strong>بلا غنة</strong> لخلف عن حمزة و<strong>خلف العاشر</strong>، وبغنة للباقين!", shatRef: S_GHUNNA, shatVerse: SV_GHUNNA, durrahRef: D_GHUNNA, durrahVerse: DV_GHUNNA, key: "ترك الغنة لخلف مع الياء والواو." },
    { kind: "imalah", ayah: "آل عمران: ١٦", word: "﴿النَّارِ﴾", readings: R_IM_RA, shatRef: S_IM_RA, shatVerse: SV_IM_RA, durrahRef: D_IM_RA, durrahVerse: DV_IM_RA, key: "ألف قبل راء متطرفة مكسورة." },
    { kind: "imalah", ayah: "آل عمران: ٢٧", word: "﴿النَّهَارِ﴾", readings: R_IM_RA, shatRef: S_IM_RA, shatVerse: SV_IM_RA, durrahRef: D_IM_RA, durrahVerse: DV_IM_RA, key: "«النهارِ»: ألف قبل راء متطرفة مكسورة." },
    { kind: "imalah", ayah: "آل عمران: ٢٢", word: "﴿الدُّنْيَا﴾", readings: R_IM_FALA, shatRef: S_IM_FALA, shatVerse: SV_IM_FALA, durrahRef: D_IM_YA, durrahVerse: DV_IM_YA, key: "«الدنيا» على وزن «فُعْلى»." },
    { kind: "imalah", ayah: "آل عمران: ٢٤", word: "﴿النَّارُ﴾ (بالرفع)", readings: "<strong>تنبيه مهم:</strong> ﴿النَّارُ﴾ المرفوعة لا تُمال! تُمال المجرورة ﴿النَّارِ﴾ فقط (كآية ١٦).", shatRef: S_IM_RA, shatVerse: SV_IM_RA, durrahRef: D_IM_RA, durrahVerse: DV_IM_RA, key: "شرط إمالة ألف الراء المتطرفة: كسر الراء." }
  ]);

  // Q21: آل عمران ٣٣–٥١
  add("j03-q21", [
    { kind: "idgham", ayah: "آل عمران: ٣٧", word: "﴿وَيَرْزُقُ مَن يَشَاءُ﴾ (نون في ياء)", readings: "إدغام النون الساكنة في الياء <strong>بلا غنة</strong> لخلف عن حمزة و<strong>خلف العاشر</strong>، وبغنة للباقين!", shatRef: S_GHUNNA, shatVerse: SV_GHUNNA, durrahRef: D_GHUNNA, durrahVerse: DV_GHUNNA, key: "ترك الغنة لخلف مع الياء والواو." },
    { kind: "idgham", ayah: "آل عمران: ٤١", word: "﴿رَبَّكَ كَثِيرًا﴾ (كاف في كاف!)", readings: R_IDG_K, shatRef: S_IDG_K, shatVerse: SV_IDG_K, durrahRef: D_IDG_NO, durrahVerse: DV_IDG_NO, key: "إدغام كبير للسوسي في المثلين (كاف + كاف)." },
    { kind: "imalah", ayah: "آل عمران: ٣٣", word: "﴿اصْطَفَىٰ﴾", readings: R_IM_YA, shatRef: S_IM_YA, shatVerse: SV_IM_YA, durrahRef: D_IM_YA, durrahVerse: DV_IM_YA, key: "ذات ياء مستقلة." },
    { kind: "imalah", ayah: "آل عمران: ٣٧", word: "﴿أَنَّىٰ﴾", readings: R_IM_YA, shatRef: S_IM_YA, shatVerse: SV_IM_YA, durrahRef: D_IM_YA, durrahVerse: DV_IM_YA, key: "ذات ياء مستقلة." },
    { kind: "imalah", ayah: "آل عمران: ٣٧", word: "﴿زَكَرِيَّا﴾ (وقفًا)", readings: R_IM_YA, shatRef: S_IM_YA, shatVerse: SV_IM_YA, durrahRef: D_IM_YA, durrahVerse: DV_IM_YA, key: "«زكرياء/زكريا» بالمد لنافع وحمزة والكسائي وأبي جعفر (وحفص بالقصر)." },
    { kind: "imalah", ayah: "آل عمران: ٤٥", word: "﴿عِيسَى﴾", readings: R_IM_YA, shatRef: S_IM_YA, shatVerse: SV_IM_YA, durrahRef: D_IM_YA, durrahVerse: DV_IM_YA, key: "ذات ياء مستقلة." },
    { kind: "imalah", ayah: "آل عمران: ٤٤", word: "﴿نُوحِيهِ﴾ (تنبيه: لا إمالة!)", readings: "تنبيه: ﴿نُوحِيهِ﴾ (٤٤) ليس فيها إمالة (ياء ساكنة لا ألف مقصورة)!", shatRef: S_IM_YA, shatVerse: SV_IM_YA, durrahRef: D_IM_YA, durrahVerse: DV_IM_YA, key: "تمييز دقيق بين الياء الساكنة والألف المقصورة." },
    { kind: "imalah", ayah: "آل عمران: ٤٥", word: "﴿الدُّنْيَا﴾", readings: R_IM_FALA, shatRef: S_IM_FALA, shatVerse: SV_IM_FALA, durrahRef: D_IM_YA, durrahVerse: DV_IM_YA, key: "«الدنيا» على وزن «فُعْلى»." },
    { kind: "imalah", ayah: "آل عمران: ٤١", word: "﴿وَالْإِبْكَارِ﴾", readings: R_IM_RA, shatRef: S_IM_RA, shatVerse: SV_IM_RA, durrahRef: D_IM_RA, durrahVerse: DV_IM_RA, key: "ألف قبل راء متطرفة مكسورة!" },
    { kind: "imalah", ayah: "آل عمران: ٣٨", word: "﴿طَيِّبَةً﴾ (هاء التأنيث وقفًا)", readings: R_IM_HA, shatRef: S_IM_HA, shatVerse: SV_IM_HA, durrahRef: D_IM_NO, durrahVerse: DV_IM_NO, key: "هاء التأنيث وقفًا للكسائي." }
  ]);

  // Q22: آل عمران ٥٢–٧٤
  add("j03-q22", [
    { kind: "idgham", ayah: "آل عمران: ٦٩", word: "﴿وَدَّت طَّائِفَةٌ﴾ (تجانس صغير)", readings: "إدغام التاء الساكنة في الطاء إدغامًا كاملًا لجميع القراء العشرة!", shatRef: "الشاطبية ٢٨٢", shatVerse: "وَفِي دَالِ وَدَّتْ وَالْمُؤَنَّثِ طَاؤُهُ", durrahRef: "موافقة الأصول", durrahVerse: "اتفاق العشرة", key: "متجانسان صغير متفق عليه." },
    { kind: "idgham", ayah: "آل عمران: ٧٢", word: "﴿طَائِفَةٌ مِّنْ﴾ (مثلان/إدغام بغنة)", readings: "إدغام التنوين في الميم بغنة كاملة لجميع العشرة.", shatRef: S_GHUNNA, shatVerse: SV_GHUNNA, durrahRef: "موافقة الأصول", durrahVerse: "اتفاق العشرة", key: "غنة كاملة عند الميم والنون." },
    { kind: "imalah", ayah: "آل عمران: ٥٢", word: "﴿عِيسَى﴾", readings: R_IM_YA, shatRef: S_IM_YA, shatVerse: SV_IM_YA, durrahRef: D_IM_YA, durrahVerse: DV_IM_YA, key: "ذات ياء مستقلة." },
    { kind: "imalah", ayah: "آل عمران: ٥٦", word: "﴿الدُّنْيَا﴾", readings: R_IM_FALA, shatRef: S_IM_FALA, shatVerse: SV_IM_FALA, durrahRef: D_IM_YA, durrahVerse: DV_IM_YA, key: "«الدنيا» على وزن «فُعْلى»." },
    { kind: "imalah", ayah: "آل عمران: ٦٧", word: "﴿نَصْرَانِيًّا﴾ (لا إمالة!) — ﴿النَّصَارَىٰ﴾ (في غيرها)", readings: "<strong>تنبيه مهم:</strong> ﴿نَصْرَانِيًّا﴾ (٦٧) ليس فيها إمالة! بخلاف ﴿النَّصَارَىٰ﴾.", shatRef: S_IM_YA, shatVerse: SV_IM_YA, durrahRef: D_IM_YA, durrahVerse: DV_IM_YA, key: "انتبه للفارق الصرفي بين «نصرانيّ» و«نصارى»." },
    { kind: "imalah", ayah: "آل عمران: ٧٣", word: "﴿الْهُدَىٰ﴾", readings: R_IM_YA, shatRef: S_IM_YA, shatVerse: SV_IM_YA, durrahRef: D_IM_YA, durrahVerse: DV_IM_YA, key: "ذات ياء مستقلة." }
  ]);

  // Q23: آل عمران ٧٥–٩١
  add("j03-q23", [
    { kind: "idgham", ayah: "آل عمران: ٧٦", word: "﴿مَنْ أَوْفَىٰ﴾ (نقل وسكت)", readings: "<strong>ورش:</strong> النقل (مَنَوْفَى). <strong>خلف عن حمزة:</strong> السكت (ولخلاد بخلف). <strong>خلف العاشر:</strong> التحقيق بلا سكت!", shatRef: "الشاطبية ٢٢٦", shatVerse: "وَحَرِّكْ لِوَرْشٍ كُلَّ سَاكِنٍ آخِرٍ * صَحِيحٍ بِشَكْلِ الْهَمْزِ وَاحْذِفْهُ مُسْهِلَا", durrahRef: "الدرة ٣٧", durrahVerse: "وَحَقِّقْ هَمْزَ الْوَقْفِ وَالسَّكْتُ أُهْمِلَا", key: "لا سكت لخلف العاشر." },
    { kind: "idgham", ayah: "آل عمران: ٨٥", word: "﴿فَلَن يُقْبَلَ﴾ (نون في ياء)", readings: "إدغام النون الساكنة في الياء <strong>بلا غنة</strong> لخلف عن حمزة و<strong>خلف العاشر</strong>، وبغنة للباقين!", shatRef: S_GHUNNA, shatVerse: SV_GHUNNA, durrahRef: D_GHUNNA, durrahVerse: DV_GHUNNA, key: "ترك الغنة لخلف مع الياء والواو." },
    { kind: "imalah", ayah: "آل عمران: ٧٦", word: "﴿بَلَىٰ﴾", readings: R_IM_YA, shatRef: S_IM_YA, shatVerse: SV_IM_YA, durrahRef: D_IM_YA, durrahVerse: DV_IM_YA, key: "ذات ياء مستقلة." },
    { kind: "imalah", ayah: "آل عمران: ٨٤", word: "﴿مُوسَىٰ﴾", readings: R_IM_YA, shatRef: S_IM_YA, shatVerse: SV_IM_YA, durrahRef: D_IM_YA, durrahVerse: DV_IM_YA, key: "ذات ياء مستقلة." },
    { kind: "imalah", ayah: "آل عمران: ٨٤", word: "﴿وَعِيسَىٰ﴾", readings: R_IM_YA, shatRef: S_IM_YA, shatVerse: SV_IM_YA, durrahRef: D_IM_YA, durrahVerse: DV_IM_YA, key: "ذات ياء مستقلة." },
    { kind: "imalah", ayah: "آل عمران: ٨٥", word: "﴿يُتَوَفَّىٰ﴾ (ذات ياء)", readings: R_IM_YA, shatRef: S_IM_YA, shatVerse: SV_IM_YA, durrahRef: D_IM_YA, durrahVerse: DV_IM_YA, key: "ذوات الياء في هذا الربع مفردة." }
  ]);

  // Q24: آل عمران ٩٢–١١٢
  add("j04-q24", [
    { kind: "idgham", ayah: "آل عمران: ١٠١", word: "﴿وَمَن يَعْتَصِم﴾ (نون في ياء)", readings: "إدغام النون الساكنة في الياء <strong>بلا غنة</strong> لخلف عن حمزة و<strong>خلف العاشر</strong>، وبغنة للباقين!", shatRef: S_GHUNNA, shatVerse: SV_GHUNNA, durrahRef: D_GHUNNA, durrahVerse: DV_GHUNNA, key: "ترك الغنة لخلف مع الياء والواو." },
    { kind: "idgham", ayah: "آل عمران: ٩٦", word: "﴿لِلنَّاسِ لَلَّذِي﴾ (لام مكسورة في لام)", readings: R_IDG_K, shatRef: S_IDG_K, shatVerse: SV_IDG_K, durrahRef: D_IDG_NO, durrahVerse: DV_IDG_NO, key: "مثلان كبير من كلمتين للسوسي (مع إمالة «الناس» المجرور لدوري أبي عمرو لا السوسي)." },
    { kind: "imalah", ayah: "آل عمران: ١٠١", word: "﴿تُتْلَىٰ﴾", readings: R_IM_YA, shatRef: S_IM_YA, shatVerse: SV_IM_YA, durrahRef: D_IM_YA, durrahVerse: DV_IM_YA, key: "ذات ياء مستقلة." },
    { kind: "imalah", ayah: "آل عمران: ١٠٢", word: "﴿تُقَاتِهِ﴾ (تنبيه: لا إمالة!)", readings: "في ﴿تُقَاتِهِ﴾ التاء مضافة للضمير فلا تُمال وقفًا.", shatRef: S_IM_HA, shatVerse: SV_IM_HA, durrahRef: D_IM_NO, durrahVerse: DV_IM_NO, key: "من شروط إمالة هاء التأنيث للكسائي: ألا تُضاف لضمير." },
    { kind: "imalah", ayah: "آل عمران: ١٠٣", word: "﴿النَّارِ﴾", readings: R_IM_RA, shatRef: S_IM_RA, shatVerse: SV_IM_RA, durrahRef: D_IM_RA, durrahVerse: DV_IM_RA, key: "ألف قبل راء متطرفة مكسورة." }
  ]);

  // Q25: آل عمران ١١٣–١٣٢
  add("j04-q25", [
    { kind: "idgham", ayah: "آل عمران: ١٢٩", word: "﴿مَّن يَشَاءُ﴾ (نون في ياء)", readings: "إدغام النون الساكنة في الياء <strong>بلا غنة</strong> لخلف عن حمزة و<strong>خلف العاشر</strong>، وبغنة للباقين!", shatRef: S_GHUNNA, shatVerse: SV_GHUNNA, durrahRef: D_GHUNNA, durrahVerse: DV_GHUNNA, key: "ترك الغنة لخلف مع الياء والواو." },
    { kind: "idgham", ayah: "آل عمران: ١٢٤", word: "﴿مِن رَّبِّكُمْ﴾ (نون في راء)", readings: "إدغام النون الساكنة في الراء بلا غنة لجميع القراء العشرة.", shatRef: "الشاطبية ٣١٠", shatVerse: "وَلَا غُنَّةً فِي لَامٍ أَوْ رَاءٍ انْجَلَا", durrahRef: "موافقة الأصول", durrahVerse: "اتفاق العشرة", key: "قاعدة مطّردة." },
    { kind: "imalah", ayah: "آل عمران: ١١٧", word: "﴿الدُّنْيَا﴾", readings: R_IM_FALA, shatRef: S_IM_FALA, shatVerse: SV_IM_FALA, durrahRef: D_IM_YA, durrahVerse: DV_IM_YA, key: "«الدنيا» على وزن «فُعْلى»." },
    { kind: "imalah", ayah: "آل عمران: ١٢٥", word: "﴿بَلَىٰ﴾", readings: R_IM_YA, shatRef: S_IM_YA, shatVerse: SV_IM_YA, durrahRef: D_IM_YA, durrahVerse: DV_IM_YA, key: "ذات ياء مستقلة." },
    { kind: "imalah", ayah: "آل عمران: ١٣١", word: "﴿النَّارَ﴾ (بالنصب — لا تُمال!)", readings: "<strong>تنبيه مهم:</strong> ﴿النَّارَ﴾ (١٣١) منصوبة فلا تُمال! تُمال المجرورة ﴿النَّارِ﴾ فقط.", shatRef: S_IM_RA, shatVerse: SV_IM_RA, durrahRef: D_IM_RA, durrahVerse: DV_IM_RA, key: "شرط الإمالة كسر الراء المتطرفة!" },
    { kind: "imalah", ayah: "آل عمران: ١٣١", word: "﴿لِلْكَافِرِينَ﴾", readings: R_IM_KAF, shatRef: S_IM_KAF, shatVerse: SV_IM_KAF, durrahRef: D_IM_KAF, durrahVerse: DV_IM_KAF, key: "«الكافرين» بالياء: رويس (طُلْ) يميل الكل ورَوح يفتح إلا النمل ٤٣." }
  ]);

  // Q26: آل عمران ١٣٣–١٥٢
  add("j04-q26", [
    { kind: "idgham", ayah: "آل عمران: ١٤٥", word: "﴿مَن يُرِدْ﴾ (الموضعان — نون في ياء)", readings: "إدغام النون الساكنة في الياء <strong>بلا غنة</strong> لخلف عن حمزة و<strong>خلف العاشر</strong>، وبغنة للباقين!", shatRef: S_GHUNNA, shatVerse: SV_GHUNNA, durrahRef: D_GHUNNA, durrahVerse: DV_GHUNNA, key: "ترك الغنة لخلف مع الياء والواو." },
    { kind: "idgham", ayah: "آل عمران: ١٥٢", word: "﴿قَدْ صَدَقَكُمُ﴾ (دال «قد» قبل الصاد!)", readings: "<strong>الإدغام:</strong> أبو عمرو، ابن عامر، حمزة، الكسائي، خلف العاشر.<br><strong>الإظهار:</strong> نافع، ابن كثير، عاصم، <strong>أبو جعفر، يعقوب (خالف أبا عمرو!)</strong>.", shatRef: "الشاطبية ٢٧٧", shatVerse: "وَقَدْ سَحَبَتْ ذَيْلًا ضَفَا ظَلَّ زَرْنَبٌ * جَلَتْهُ صَبَاهُ شَائِقًا وَمُعَلِّلَا", durrahRef: "الدرة ٣٨", durrahVerse: "وَأَظْهَرَ إِذْ مَعْ قَدْ وَتَاءِ مُؤَنَّثٍ * أَلَا حُزْ وَعِنْدَ الثَّاءِ لِلتَّاءِ فُصِّلَا", key: "دليل المخالفة ليعقوب وأبي جعفر: «وأظهر إذ مع قد ... ألا حُز»!" },
    { kind: "imalah", ayah: "آل عمران: ١٣٣", word: "﴿وَسَارِعُوا﴾ (لا — ﴿الضَّرَّاءِ﴾ لا!)", readings: "في هذا الربع: <strong>﴿الْكَافِرِينَ﴾ (١٤١)</strong> و<strong>﴿الدُّنْيَا﴾ (١٤٥)</strong> و<strong>﴿الْقَاسِطِينَ﴾؟</strong> (كل كلمة في بطاقة مستقلة أدناه).", shatRef: S_IM_YA, shatVerse: SV_IM_YA, durrahRef: D_IM_YA, durrahVerse: DV_IM_YA, key: "دقة التمييز بين ما يُمال وما لا يُمال." },
    { kind: "imalah", ayah: "آل عمران: ١٣٨", word: "﴿هُدًى﴾ (وقفًا)", readings: R_IM_YA, shatRef: S_IM_YA, shatVerse: SV_IM_YA, durrahRef: D_IM_YA, durrahVerse: DV_IM_YA, key: "ذات ياء منوّنة وقفًا." },
    { kind: "imalah", ayah: "آل عمران: ١٤١", word: "﴿الْكَافِرِينَ﴾", readings: R_IM_KAF, shatRef: S_IM_KAF, shatVerse: SV_IM_KAF, durrahRef: D_IM_KAF, durrahVerse: DV_IM_KAF, key: "«الكافرين» بالياء: رويس (طُلْ) يميل الكل ورَوح يفتح إلا النمل ٤٣." },
    { kind: "imalah", ayah: "آل عمران: ١٤٥", word: "﴿الدُّنْيَا﴾", readings: R_IM_FALA, shatRef: S_IM_FALA, shatVerse: SV_IM_FALA, durrahRef: D_IM_YA, durrahVerse: DV_IM_YA, key: "«الدنيا» على وزن «فُعْلى»." },
    { kind: "imalah", ayah: "آل عمران: ١٥١", word: "﴿النَّارُ﴾ (لا تُمال لأنها مرفوعة!)", readings: "تنبيه: ﴿النَّارُ﴾ (١٥١) مرفوعة فلا إمالة فيها.", shatRef: S_IM_RA, shatVerse: SV_IM_RA, durrahRef: D_IM_RA, durrahVerse: DV_IM_RA, key: "كسر الراء المتطرفة شرط الإمالة." }
  ]);

  // Q27: آل عمران ١٥٣–١٧٠
  add("j04-q27", [
    { kind: "idgham", ayah: "آل عمران: ١٥٣", word: "﴿مَّن يَرِيدُ﴾ (١٥٢ — نون في ياء)", readings: "إدغام النون الساكنة في الياء <strong>بلا غنة</strong> لخلف عن حمزة و<strong>خلف العاشر</strong>، وبغنة للباقين!", shatRef: S_GHUNNA, shatVerse: SV_GHUNNA, durrahRef: D_GHUNNA, durrahVerse: DV_GHUNNA, key: "ترك الغنة لخلف مع الياء والواو." },
    { kind: "idgham", ayah: "آل عمران: ١٦٠", word: "﴿إِن يَنصُرْكُمُ﴾ (نون في ياء)", readings: "إدغام النون الساكنة في الياء <strong>بلا غنة</strong> لخلف عن حمزة و<strong>خلف العاشر</strong>، وبغنة للباقين!", shatRef: S_GHUNNA, shatVerse: SV_GHUNNA, durrahRef: D_GHUNNA, durrahVerse: DV_GHUNNA, key: "ترك الغنة لخلف مع الياء والواو." },
    { kind: "imalah", ayah: "آل عمران: ١٥٣", word: "﴿أُخْرَاكُمْ﴾", readings: R_IM_FALA, shatRef: S_IM_FALA, shatVerse: SV_IM_FALA, durrahRef: D_IM_YA, durrahVerse: DV_IM_YA, key: "«أخرى» على وزن «فُعْلى» + ذات راء!" },
    { kind: "imalah", ayah: "آل عمران: ١٥٤", word: "﴿يَغْشَىٰ﴾ / ﴿تَغْشَىٰ﴾", readings: R_IM_YA, shatRef: S_IM_YA, shatVerse: SV_IM_YA, durrahRef: D_IM_YA, durrahVerse: DV_IM_YA, key: "ذات ياء مستقلة!" },
    { kind: "imalah", ayah: "آل عمران: ١٦١", word: "﴿الْقِيَامَةِ﴾ (هاء التأنيث وقفًا)", readings: R_IM_HA, shatRef: S_IM_HA, shatVerse: SV_IM_HA, durrahRef: D_IM_NO, durrahVerse: DV_IM_NO, key: "هاء التأنيث وقفًا للكسائي." }
  ]);

  // Q28: آل عمران ١٧١–١٨٥
  add("j04-q28", [
    { kind: "idgham", ayah: "آل عمران: ١٨١", word: "﴿لَقَدْ سَمِعَ﴾ (دال «قد» قبل السين!)", readings: "<strong>الإدغام (لَقَسَّمِعَ):</strong> أبو عمرو، هشام، حمزة، الكسائي، خلف العاشر.<br><strong>الإظهار:</strong> نافع، ابن كثير، ابن ذكوان، عاصم، <strong>أبو جعفر، يعقوب (خالف أبا عمرو!)</strong>.", shatRef: "الشاطبية ٢٧٧", shatVerse: "وَقَدْ سَحَبَتْ ذَيْلًا ضَفَا ظَلَّ زَرْنَبٌ * جَلَتْهُ صَبَاهُ شَائِقًا وَمُعَلِّلَا", durrahRef: "الدرة ٣٨", durrahVerse: "وَأَظْهَرَ إِذْ مَعْ قَدْ وَتَاءِ مُؤَنَّثٍ * أَلَا حُزْ وَعِنْدَ الثَّاءِ لِلتَّاءِ فُصِّلَا", key: "دليل المخالفة ليعقوب وأبي جعفر: «وأظهر إذ مع قد ... ألا حُز»!" },
    { kind: "idgham", ayah: "آل عمران: ١٨٠", word: "﴿مَّن يَبْخَلُ﴾ (نون في ياء)", readings: "إدغام النون الساكنة في الياء <strong>بلا غنة</strong> لخلف عن حمزة و<strong>خلف العاشر</strong>، وبغنة للباقين!", shatRef: S_GHUNNA, shatVerse: SV_GHUNNA, durrahRef: D_GHUNNA, durrahVerse: DV_GHUNNA, key: "ترك الغنة لخلف مع الياء والواو." },
    { kind: "imalah", ayah: "آل عمران: ١٨٥", word: "﴿الدُّنْيَا﴾", readings: R_IM_FALA, shatRef: S_IM_FALA, shatVerse: SV_IM_FALA, durrahRef: D_IM_YA, durrahVerse: DV_IM_YA, key: "«الدنيا» على وزن «فُعْلى»." },
    { kind: "imalah", ayah: "آل عمران: ١٨٥", word: "﴿النَّارِ﴾", readings: R_IM_RA, shatRef: S_IM_RA, shatVerse: SV_IM_RA, durrahRef: D_IM_RA, durrahVerse: DV_IM_RA, key: "ألف قبل راء متطرفة مكسورة!" },
    { kind: "imalah", ayah: "آل عمران: ١٨٥", word: "﴿الْقِيَامَةِ﴾ (هاء التأنيث وقفًا)", readings: R_IM_HA, shatRef: S_IM_HA, shatVerse: SV_IM_HA, durrahRef: D_IM_NO, durrahVerse: DV_IM_NO, key: "هاء التأنيث وقفًا للكسائي." }
  ]);

  // Q29: آل عمران ١٨٦–٢٠٠ (ختام آل عمران — فصل كل ممال لوحده!)
  add("j04-q29", [
    { kind: "idgham", ayah: "آل عمران: ١٩٣", word: "﴿رَبَّنَا﴾ / ﴿مَن يُضْلِلِ﴾ (مثال الإدغام الصغير)", readings: "إدغام النون الساكنة والتنوين في الياء والواو بلا غنة لخلف، وفي اللام والراء بلا غنة للجميع.", shatRef: S_GHUNNA, shatVerse: SV_GHUNNA, durrahRef: D_GHUNNA, durrahVerse: DV_GHUNNA, key: "قواعد الإدغام الصغير مطردة في ختام آل عمران." },
    { kind: "imalah", ayah: "آل عمران: ١٩٠", word: "﴿النَّهَارِ﴾ (لوحدها)", readings: R_IM_RA, shatRef: S_IM_RA, shatVerse: SV_IM_RA, durrahRef: D_IM_RA, durrahVerse: DV_IM_RA, key: "ألف قبل راء متطرفة مكسورة." },
    { kind: "imalah", ayah: "آل عمران: ١٩١", word: "﴿النَّارِ﴾ (لوحدها)", readings: R_IM_RA, shatRef: S_IM_RA, shatVerse: SV_IM_RA, durrahRef: D_IM_RA, durrahVerse: DV_IM_RA, key: "ألف قبل راء متطرفة مكسورة." },
    { kind: "imalah", ayah: "آل عمران: ١٩٣", word: "﴿الْأَبْرَارِ﴾ (لوحدها)", readings: R_IM_RA, shatRef: "الشاطبية ٣٣١", shatVerse: "وَإِضْجَاعُ ذِي رَاءَيْنِ حَجَّ رُوَاتُهُ * كَالْأَبْرَارِ وَالتَّقْلِيلُ جَادَ فَيْصَلَا", durrahRef: D_IM_RA, durrahVerse: DV_IM_RA, key: "«الأبرارِ» مثال الشاطبي النصي — أبو عمرو ودوري الكسائي إمالة، ورش تقليل!" },
    { kind: "imalah", ayah: "آل عمران: ١٩٥", word: "﴿أُنثَىٰ﴾ (لوحدها)", readings: R_IM_FALA, shatRef: S_IM_FALA, shatVerse: SV_IM_FALA, durrahRef: D_IM_YA, durrahVerse: DV_IM_YA, key: "«أنثى» على وزن «فُعْلى»!" },
    { kind: "imalah", ayah: "آل عمران: ١٩٦", word: "﴿الْبِلَادِ﴾ (لا إمالة!) — ﴿مَتَاعٌ﴾ (لا) — ﴿الدُّنْيَا﴾؟ لا — ﴿تَجْرِي﴾ (لا) — ﴿الْقَصَصُ﴾", readings: "تنبيه: ﴿الْبِلَادِ﴾ ليس فيها إمالة؛ والممالات في ١٩٠–١٩٩ هي ﴿النَّهَارِ﴾، ﴿النَّارِ﴾، ﴿الْأَبْرَارِ﴾، ﴿أُنثَىٰ﴾!", shatRef: S_IM_RA, shatVerse: SV_IM_RA, durrahRef: D_IM_RA, durrahVerse: DV_IM_RA, key: "إتمام جميع كلمات الممال والمدغم في سورة آل عمران." }
  ]);
})();
