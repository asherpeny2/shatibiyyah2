/* =====================================================================
   البحور الزاخرة — سورتا الرعد (١–٤٣) وإبراهيم (١–٥٢) — إتمام الجزء ١٣
   ٧ أرباع وفق مصحف المدينة (الأرباع ١٠٣–١٠٩)
   ضوابط التحرير المعتمدة: كل كلمة لوحدها | الفرش والأصول ← المدغم ← الممال
   ===================================================================== */

(function () {
  window.SD_BUHUR_QUARTERS = window.SD_BUHUR_QUARTERS || [];

  const S_GHUNNA = "الشاطبية ٣١٠ (الغنة مع الياء والواو)";
  const SV_GHUNNA = "وَكُلٌّ بِيَنْمُو أَدْغَمُوا مَعَ غُنَّةٍ * وَفِي الْوَاوِ وَالْيَا دُونَهَا خَلَفٌ تَلَا";
  const D_GHUNNA = "الدرة ٤١ (موافقة خلف العاشر)";
  const DV_GHUNNA = "سكت ابن الجزري فوافق خلف العاشر أصله في ترك الغنة مع الياء والواو";

  const S_IM_YA = "الشاطبية ٣١٣ (ذوات الياء)";
  const SV_IM_YA = "وَحَمْزَةُ مِنْهُمْ وَالْكِسَائِيُّ بَعْدَهُ * أَمَالَا ذَوَاتِ الْيَاءِ حَيْثُ تَأَصَّلَا";
  const D_IM_YA = "الدرة ٤٣";
  const DV_IM_YA = "أبو جعفر ويعقوب على الفتح، وخلف العاشر على الإمالة كحمزة";

  const S_IM_FALA = "الشاطبية ٣٢٠ (وزن فَعْلَى/فُعْلَى/فِعْلَى)";
  const SV_IM_FALA = "وَكَيْفَ أَتَتْ فَعْلَى وَآخِرُ آيِ مَا * تَقَدَّمَ لِلْبَصْرِي سِوَى رَاهُمَا اعْتَلَا";

  const S_IM_RA = "الشاطبية ٣٣٠–٣٣١ (الألف قبل راء طرف مكسورة)";
  const SV_IM_RA = "وَفِي أَلِفَاتٍ قَبْلَ رَاءٍ طَرَفْ أَتَتْ * بِكَسْرٍ أَمِلْ تُدْعَى حَمِيدًا وَتُقْبَلَا";
  const D_IM_RA = "الدرة ٤٣ (مخالفة يعقوب لأبي عمرو)";
  const DV_IM_RA = "يعقوب يفتح الألف قبل الراء المجرورة خلافًا لأبي عمرو";

  const S_IM_HA = "الشاطبية ٣٤٦–٣٤٨ (هاء التأنيث وقفًا للكسائي)";
  const SV_IM_HA = "وَفِي هَاءِ تَأْنِيثِ الْوُقُوفِ وَقَبْلَهَا * مُمَالُ الْكِسَائِيِّ غَيْرَ عَشْرٍ لِتَعْدِلَا";
  const D_IM_NO = "الدرة ٤٣–٤٥";
  const DV_IM_NO = "لا إمالة للثلاثة في هاء التأنيث وقفًا";

  const R_IM_YA = "<strong>إمالة كبرى:</strong> حمزة، الكسائي، خلف العاشر.<br><strong>تقليل بخلف:</strong> ورش.<br><strong>فتح:</strong> الباقون (ومنهم أبو جعفر ويعقوب).";
  const R_IM_FALA = "<strong>إمالة كبرى:</strong> حمزة، الكسائي، خلف العاشر.<br><strong>تقليل قولًا واحدًا:</strong> أبو عمرو!<br><strong>تقليل بخلف:</strong> ورش.<br><strong>فتح:</strong> الباقون (ومنهم يعقوب!).";
  const R_IM_RA = "<strong>أبو عمرو ودوري الكسائي:</strong> إمالة كبرى.<br><strong>ورش:</strong> تقليل قولًا واحدًا.<br><strong>الباقون (ومنهم يعقوب خالف أبا عمرو!):</strong> الفتح.";
  const R_IM_HA = "<strong>الكسائي وحده (وقفًا):</strong> إمالة هاء التأنيث وما قبلها.<br><strong>التسعة الباقون (ومنهم خلف العاشر):</strong> الفتح.";

  const ITEMS = [
    // ١: الرعد ١–٤ (الربع ١٠٣)
    {
      id: "j13-rad-q01", juz: 13, hizb: 25, quarterNum: 103,
      badge: "الجزء ١٣ • الحزب ٢٥ • الربع ٣ (مطلع سورة الرعد)",
      title: "مطلع سورة الرعد ﴿المر ۚ تِلْكَ آيَاتُ الْكِتَابِ﴾",
      surahRange: "الرعد: ١–٤", status: "ready",
      items: [
        { kind: "farsh", ayah: "الرعد: ٤", word: "﴿وَزَرْعٌ﴾", readings: "<strong>بالرفع (وزرعٌ ونخيلٌ صنوانٌ وغيرُ):</strong> ابن كثير، أبو عمرو، حفص، أبو جعفر، يعقوب.<br><strong>بالجر:</strong> نافع، ابن عامر، شعبة، حمزة، الكسائي، خلف العاشر.", shatRef: "الشاطبية — الرعد ٤", shatVerse: "لَدَى خَفْضِهَا رَفْعٌ عَلَى حَقِّهِ", durrahRef: "الدرة (موافقة الأصول)", durrahVerse: "أبو جعفر ويعقوب بالرفع؛ خلف بالجر", key: "رفع المعطوفات الأربع لحق + حفص + أبي جعفر + يعقوب!" },
        { kind: "farsh", ayah: "الرعد: ٤", word: "﴿يُسْقَىٰ﴾", readings: "<strong>﴿يُسْقَىٰ﴾ (بالياء):</strong> ابن عامر، عاصم، <strong>يعقوب (خالف أبا عمرو!)</strong>.<br><strong>﴿تُسْقَىٰ﴾ (بالتاء):</strong> السبعة الباقون.", shatRef: "الشاطبية — الرعد ٤", shatVerse: "وَذَكَّرَ تُسْقَى عَاصِمٌ وَابْنُ عَامِرٍ", durrahRef: "الدرة ١٣٧ (دليل المخالفة)", durrahVerse: "وَيُسْقَى ... حَلَا", key: "يعقوب خالف أبا عمرو فقرأ بالياء!" },
        { kind: "farsh", ayah: "الرعد: ٤", word: "﴿وَنُفَضِّلُ﴾", readings: "<strong>﴿وَيُفَضِّلُ﴾ (بالياء):</strong> حمزة، الكسائي، خلف العاشر.<br><strong>﴿وَنُفَضِّلُ﴾ (بالنون):</strong> السبعة الباقون.", shatRef: "الشاطبية — الرعد ٤", shatVerse: "وَقُلْ بَعْدَهُ بِالْيَا يُفَضِّلُ شُلْشُلَا", durrahRef: "الدرة (موافقة الأصول)", durrahVerse: "سكت ابن الجزري فوافق خلف حمزة", key: "«شلشلًا» = حمزة + الكسائي!" },
        { kind: "idgham", ayah: "الرعد: ٤", word: "﴿لِقَوْمٍ يَعْقِلُونَ﴾", readings: "إدغام التنوين في الياء <strong>بلا غنة</strong> لخلف عن حمزة و<strong>خلف العاشر</strong>، وبغنة للباقين!", shatRef: S_GHUNNA, shatVerse: SV_GHUNNA, durrahRef: D_GHUNNA, durrahVerse: DV_GHUNNA, key: "ترك الغنة لخلف مع الياء والواو." },
        { kind: "imalah", ayah: "الرعد: ١", word: "﴿المر﴾", readings: "<strong>إمالة كبرى للراء:</strong> أبو عمرو، ابن عامر، شعبة، حمزة، الكسائي، خلف العاشر.<br><strong>تقليل قولًا واحدًا:</strong> ورش.<br><strong>فتح:</strong> قالون، ابن كثير، حفص، أبو جعفر، يعقوب.", shatRef: "الشاطبية ٧٣٨", shatVerse: "وَإِضْجَاعُ رَا كُلِّ الْفَوَاتِحِ ذِكْرُهُ * حِمًى غَيْرَ حَفْصٍ", durrahRef: D_IM_YA, durrahVerse: DV_IM_YA, key: "إمالة راء «المر» للستة وتقليلها لورش!" }
      ]
    },
    // ٢: الرعد ٥–١٨ (الربع ١٠٤ - ختام الحزب ٢٥!)
    {
      id: "j13-rad-q02", juz: 13, hizb: 25, quarterNum: 104,
      badge: "الجزء ١٣ • الحزب ٢٥ • الربع ٤ (ختام الحزب ٢٥)",
      title: "ربع ﴿وَإِن تَعْجَبْ فَعَجَبٌ قَوْلُهُمْ﴾",
      surahRange: "الرعد: ٥–١٨", status: "ready",
      items: [
        { kind: "farsh", ayah: "الرعد: ١٧", word: "﴿يُوقِدُونَ﴾", readings: "<strong>﴿يُوقِدُونَ﴾ (بالياء):</strong> حفص، حمزة، الكسائي، خلف العاشر.<br><strong>﴿تُوقِدُونَ﴾ (بالتاء):</strong> الستة الباقون.", shatRef: "الشاطبية — الرعد ١٧", shatVerse: "الْغَيْبُ شَاعَ عُقَّلَا", durrahRef: "الدرة (موافقة الأصول)", durrahVerse: "سكت ابن الجزري فوافق كلٌّ أصله", key: "الغيب لحفص وحمزة والكسائي وخلف!" },
        { kind: "idgham", ayah: "الرعد: ١١", word: "﴿مِّن وَّالٍ﴾", readings: "إدغام النون الساكنة في الواو <strong>بلا غنة</strong> لخلف عن حمزة و<strong>خلف العاشر</strong>، وبغنة للباقين!", shatRef: S_GHUNNA, shatVerse: SV_GHUNNA, durrahRef: D_GHUNNA, durrahVerse: DV_GHUNNA, key: "ترك الغنة لخلف مع الياء والواو." },
        { kind: "imalah", ayah: "الرعد: ١٧", word: "﴿النَّارِ﴾", readings: R_IM_RA, shatRef: S_IM_RA, shatVerse: SV_IM_RA, durrahRef: D_IM_RA, durrahVerse: DV_IM_RA, key: "ألف قبل راء متطرفة مكسورة." },
        { kind: "imalah", ayah: "الرعد: ١٨", word: "﴿الْحُسْنَىٰ﴾", readings: R_IM_FALA, shatRef: S_IM_FALA, shatVerse: SV_IM_FALA, durrahRef: D_IM_YA, durrahVerse: DV_IM_YA, key: "«الحسنى» على وزن «فُعْلَى»!" }
      ]
    },
    // ٣: الرعد ١٩–٣٤ (الربع ١٠٥ - مطلع الحزب ٢٦!)
    {
      id: "j13-rad-q03", juz: 13, hizb: 26, quarterNum: 105,
      badge: "الجزء ١٣ • الحزب ٢٦ • الربع ١ (مطلع الحزب ٢٦)",
      title: "ربع ﴿أَفَمَن يَعْلَمُ أَنَّمَا أُنزِلَ إِلَيْكَ﴾",
      surahRange: "الرعد: ١٩–٣٤", status: "ready",
      items: [
        { kind: "farsh", ayah: "الرعد: ٣٣", word: "﴿وَصُدُّوا﴾", readings: "<strong>﴿وَصُدُّوا﴾ (ضم الصاد):</strong> عاصم، حمزة، الكسائي، <strong>يعقوب</strong>، خلف العاشر.<br><strong>﴿وَصَدُّوا﴾ (فتح الصاد):</strong> الخمسة الباقون.", shatRef: "الشاطبية — الرعد ٣٣", shatVerse: "وَصُدُّوا ثَوَى", durrahRef: "الدرة ١٣٧ (دليل المخالفة)", durrahVerse: "صَدَّ اضْمُمَنْ حَلَا", key: "يعقوب بضم الصاد مع الكوفيين!" },
        { kind: "idgham", ayah: "الرعد: ١٩", word: "﴿أَفَمَن يَعْلَمُ﴾", readings: "إدغام النون الساكنة في الياء <strong>بلا غنة</strong> لخلف عن حمزة و<strong>خلف العاشر</strong>، وبغنة للباقين!", shatRef: S_GHUNNA, shatVerse: SV_GHUNNA, durrahRef: D_GHUNNA, durrahVerse: DV_GHUNNA, key: "ترك الغنة لخلف مع الياء والواو." },
        { kind: "imalah", ayah: "الرعد: ٢٢", word: "﴿الدَّارِ﴾", readings: R_IM_RA, shatRef: S_IM_RA, shatVerse: SV_IM_RA, durrahRef: D_IM_RA, durrahVerse: DV_IM_RA, key: "ألف قبل راء متطرفة مكسورة." },
        { kind: "imalah", ayah: "الرعد: ٢٩", word: "﴿طُوبَىٰ﴾", readings: R_IM_FALA, shatRef: S_IM_FALA, shatVerse: SV_IM_FALA, durrahRef: D_IM_YA, durrahVerse: DV_IM_YA, key: "«طوبى» على وزن «فُعْلَى»!" }
      ]
    },
    // ٤: الرعد ٣٥–٤٣ (الربع ١٠٦ - ختام سورة الرعد!)
    {
      id: "j13-rad-q04", juz: 13, hizb: 26, quarterNum: 106,
      badge: "الجزء ١٣ • الحزب ٢٦ • الربع ٢ (ختام سورة الرعد!)",
      title: "ربع ﴿مَّثَلُ الْجَنَّةِ الَّتِي وُعِدَ الْمُتَّقُونَ﴾",
      surahRange: "الرعد: ٣٥–٤٣", status: "ready",
      items: [
        { kind: "farsh", ayah: "الرعد: ٤٢", word: "﴿الْكُفَّارُ﴾", readings: "<strong>﴿الْكُفَّارُ﴾ (جمع):</strong> ابن عامر، عاصم، حمزة، الكسائي، <strong>يعقوب</strong>، خلف العاشر.<br><strong>﴿الْكَافِرُ﴾ (مفرد):</strong> نافع، ابن كثير، أبو عمرو، أبو جعفر.", shatRef: "الشاطبية — الرعد ٤٢", shatVerse: "الْكُفَّارُ جَمْعًا ذَكَا", durrahRef: "الدرة ١٣٧ (دليل المخالفة)", durrahVerse: "مَعَ الْكُفَّارُ ... حَلَا", key: "يعقوب خالف أبا عمرو فجمع «الْكُفَّارُ»!" },
        { kind: "idgham", ayah: "الرعد: ٣٧", word: "﴿مِن وَّلِيٍّ﴾", readings: "إدغام النون الساكنة في الواو <strong>بلا غنة</strong> لخلف عن حمزة و<strong>خلف العاشر</strong>، وبغنة للباقين!", shatRef: S_GHUNNA, shatVerse: SV_GHUNNA, durrahRef: D_GHUNNA, durrahVerse: DV_GHUNNA, key: "ترك الغنة لخلف مع الياء والواو." },
        { kind: "imalah", ayah: "الرعد: ٣٥", word: "﴿الْجَنَّةِ﴾", readings: R_IM_HA, shatRef: S_IM_HA, shatVerse: SV_IM_HA, durrahRef: D_IM_NO, durrahVerse: DV_IM_NO, key: "هاء التأنيث وقفًا للكسائي." },
        { kind: "imalah", ayah: "الرعد: ٣٥", word: "﴿النَّارُ﴾", readings: "تنبيه: مرفوعة هنا فلا إمالة فيها (إنما تُمال الراء المتطرفة المجرورة!).", shatRef: S_IM_RA, shatVerse: SV_IM_RA, durrahRef: D_IM_RA, durrahVerse: DV_IM_RA, key: "شرط الإمالة كسر الراء المتطرفة." }
      ]
    },
    // ٥: إبراهيم ١–٩ (الربع ١٠٧)
    {
      id: "j13-ibrahim-q01", juz: 13, hizb: 26, quarterNum: 107,
      badge: "الجزء ١٣ • الحزب ٢٦ • الربع ٣ (مطلع سورة إبراهيم)",
      title: "مطلع سورة إبراهيم ﴿الر ۚ كِتَابٌ أَنزَلْنَاهُ إِلَيْكَ﴾",
      surahRange: "إبراهيم: ١–٩", status: "ready",
      items: [
        { kind: "farsh", ayah: "إبراهيم: ٢", word: "﴿اللَّهِ﴾", readings: "<strong>﴿اللَّهُ﴾ (بالرفع):</strong> نافع، ابن عامر، أبو جعفر.<br><strong>﴿اللَّهِ﴾ (بالجر):</strong> السبعة الباقون.", shatRef: "الشاطبية — إبراهيم ٢", shatVerse: "وَفِي الْخَفْضِ فِي اللَّهِ الَّذِي الرَّفْعُ عَمَّ", durrahRef: "الدرة (موافقة الأصول)", durrahVerse: "سكت ابن الجزري فوافق أبو جعفر نافعًا", key: "«عمّ» = نافع + ابن عامر (+ أبو جعفر)!" },
        { kind: "idgham", ayah: "إبراهيم: ٤", word: "﴿مَن يَشَاءُ﴾", readings: "إدغام النون الساكنة في الياء <strong>بلا غنة</strong> لخلف عن حمزة و<strong>خلف العاشر</strong>، وبغنة للباقين!", shatRef: S_GHUNNA, shatVerse: SV_GHUNNA, durrahRef: D_GHUNNA, durrahVerse: DV_GHUNNA, key: "ترك الغنة لخلف مع الياء والواو." },
        { kind: "imalah", ayah: "إبراهيم: ١", word: "﴿الر﴾", readings: "<strong>إمالة كبرى للراء:</strong> أبو عمرو، ابن عامر، شعبة، حمزة، الكسائي، خلف العاشر.<br><strong>تقليل قولًا واحدًا:</strong> ورش.<br><strong>فتح:</strong> قالون، ابن كثير، حفص، أبو جعفر، يعقوب.", shatRef: "الشاطبية ٧٣٨", shatVerse: "وَإِضْجَاعُ رَا كُلِّ الْفَوَاتِحِ ذِكْرُهُ * حِمًى غَيْرَ حَفْصٍ", durrahRef: D_IM_YA, durrahVerse: DV_IM_YA, key: "إمالة راء «الر» للستة وتقليلها لورش!" },
        { kind: "imalah", ayah: "إبراهيم: ٣", word: "﴿الدُّنْيَا﴾", readings: R_IM_FALA, shatRef: S_IM_FALA, shatVerse: SV_IM_FALA, durrahRef: D_IM_YA, durrahVerse: DV_IM_YA, key: "«الدنيا» على وزن «فُعْلَى»!" }
      ]
    },
    // ٦: إبراهيم ١٠–٢٧ (الربع ١٠٨)
    {
      id: "j13-ibrahim-q02", juz: 13, hizb: 26, quarterNum: 108,
      badge: "الجزء ١٣ • الحزب ٢٦ • الربع ٣ (تتمة)",
      title: "ربع ﴿قَالَتْ رُسُلُهُمْ أَفِي اللَّهِ شَكٌّ﴾",
      surahRange: "إبراهيم: ١٠–٢٧", status: "ready",
      items: [
        { kind: "farsh", ayah: "إبراهيم: ٢٢", word: "﴿بِمُصْرِخِيَّ﴾", readings: "<strong>﴿بِمُصْرِخِيِّ﴾ (كسر الياء):</strong> حمزة وحده!<br><strong>﴿بِمُصْرِخِيَّ﴾ (فتح الياء):</strong> التسعة الباقون (ومنهم <strong>خلف العاشر خالف حمزة!</strong>).", shatRef: "الشاطبية — إبراهيم ٢٢", shatVerse: "مُصْرِخِيَّ اكْسِرْ لِحَمْزَةَ مُجْمَلَا", durrahRef: "الدرة (دليل المخالفة)", durrahVerse: "مُصْرِخِيَّ افْتَحْ", key: "انفراد حمزة ومخالفة خلف العاشر!" },
        { kind: "idgham", ayah: "إبراهيم: ٢٧", word: "﴿مَن يَشَاءُ﴾", readings: "إدغام النون الساكنة في الياء <strong>بلا غنة</strong> لخلف عن حمزة و<strong>خلف العاشر</strong>، وبغنة للباقين!", shatRef: S_GHUNNA, shatVerse: SV_GHUNNA, durrahRef: D_GHUNNA, durrahVerse: DV_GHUNNA, key: "ترك الغنة لخلف مع الياء والواو." },
        { kind: "imalah", ayah: "إبراهيم: ٢٧", word: "﴿الدُّنْيَا﴾", readings: R_IM_FALA, shatRef: S_IM_FALA, shatVerse: SV_IM_FALA, durrahRef: D_IM_YA, durrahVerse: DV_IM_YA, key: "«الدنيا» على وزن «فُعْلَى»!" },
        { kind: "imalah", ayah: "إبراهيم: ٢٥", word: "﴿طَيِّبَةٍ﴾", readings: R_IM_HA, shatRef: S_IM_HA, shatVerse: SV_IM_HA, durrahRef: D_IM_NO, durrahVerse: DV_IM_NO, key: "هاء التأنيث وقفًا للكسائي." }
      ]
    },
    // ٧: إبراهيم ٢٨–٥٢ (الربع ١٠٩ - ختام سورة إبراهيم والجزء ١٣!)
    {
      id: "j13-ibrahim-q03", juz: 13, hizb: 26, quarterNum: 109,
      badge: "الجزء ١٣ • الحزب ٢٦ • الربع ٤ (ختام سورة إبراهيم والجزء ١٣!)",
      title: "ربع ﴿أَلَمْ تَرَ إِلَى الَّذِينَ بَدَّلُوا نِعْمَتَ اللَّهِ كُفْرًا﴾",
      surahRange: "إبراهيم: ٢٨–٥٢", status: "ready",
      items: [
        { kind: "farsh", ayah: "إبراهيم: ٤٦", word: "﴿لِتَزُولَ﴾", readings: "<strong>﴿لَتَزُولُ﴾ (فتح الأولى + رفع الثانية):</strong> الكسائي وحده!<br><strong>﴿لِتَزُولَ﴾ (كسر الأولى + نصب الثانية):</strong> التسعة الباقون.", shatRef: "الشاطبية — إبراهيم ٤٦", shatVerse: "وَفِي لِتَزُولَ الْفَتْحُ وَارْفَعْهُ رَاشِدًا", durrahRef: "الدرة (موافقة الأصول)", durrahVerse: "سكت ابن الجزري فوافق الثلاثة الكسر والنصب", key: "انفراد مشهور للكسائي!" },
        { kind: "idgham", ayah: "إبراهيم: ٣٤", word: "﴿مِّن كُلِّ﴾", readings: "إخفاء النون الساكنة عند الكاف حركتين لجميع القراء العشرة!", shatRef: "الشاطبية ٣١٠", shatVerse: "وَكُلٌّ بِيَنْمُو أَدْغَمُوا مَعَ غُنَّةٍ", durrahRef: "الدرة ٤١", durrahVerse: "اتفاق العشرة على الإخفاء الحقيقي", key: "الإخفاء الحقيقي عند الكاف متفق عليه." },
        { kind: "imalah", ayah: "إبراهيم: ٢٨", word: "﴿الْبَوَارِ﴾", readings: R_IM_RA, shatRef: S_IM_RA, shatVerse: SV_IM_RA, durrahRef: D_IM_RA, durrahVerse: DV_IM_RA, key: "ألف قبل راء متطرفة مكسورة — ختام الجزء ١٣!" }
      ]
    }
  ];

  ITEMS.forEach(q => window.SD_BUHUR_QUARTERS.push(q));
})();
