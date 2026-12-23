/* =====================================================================
   البحور الزاخرة — الجزء ٢٦ (الأحقاف + محمد + الفتح + الحجرات + ق + الذاريات ١–٣٠)
   ٨ أرباع وفق مصحف المدينة (الأرباع ٢٠٥–٢١٢)
   ضوابط التحرير: كل كلمة لوحدها | الفرش والأصول ← المدغم ← الممال
   ===================================================================== */

(function () {
  window.SD_BUHUR_QUARTERS = window.SD_BUHUR_QUARTERS || [];

  const S_GHUNNA = "الشاطبية ٣١٠ (الغنة مع الياء والواو)";
  const SV_GHUNNA = "وَكُلٌّ بِيَنْمُو أَدْغَمُوا مَعَ غُنَّةٍ * وَفِي الْوَاوِ وَالْيَا دُونَهَا خَلَفٌ تَلَا";
  const D_GHUNNA = "الدرة ٤١ (موافقة خلف العاشر)";
  const DV_GHUNNA = "سكت ابن الجزري فوافق خلف العاشر أصله في ترك الغنة مع الياء والواو";
  const S_LR = "الشاطبية ٣١٠";
  const SV_LR = "وَلَا غُنَّةً فِي لَامٍ أَوْ رَاءٍ انْجَلَا";
  const D_LR = "الدرة ٤١";
  const DV_LR = "اتفاق العشرة على ترك الغنة عند اللام والراء";

  const S_IM_YA = "الشاطبية ٣١٣ (ذوات الياء)";
  const SV_IM_YA = "وَحَمْزَةُ مِنْهُمْ وَالْكِسَائِيُّ بَعْدَهُ * أَمَالَا ذَوَاتِ الْيَاءِ حَيْثُ تَأَصَّلَا";
  const D_IM_YA = "الدرة ٤٣";
  const DV_IM_YA = "أبو جعفر ويعقوب على الفتح، وخلف العاشر على الإمالة كحمزة";
  const S_IM_HA = "الشاطبية ٣٤٦–٣٤٨ (هاء التأنيث وقفًا للكسائي)";
  const SV_IM_HA = "وَفِي هَاءِ تَأْنِيثِ الْوُقُوفِ وَقَبْلَهَا * مُمَالُ الْكِسَائِيِّ غَيْرَ عَشْرٍ لِتَعْدِلَا";
  const D_IM_NO = "الدرة ٤٣–٤٥";
  const DV_IM_NO = "لا إمالة للثلاثة في هاء التأنيث وقفًا";

  const R_IM_YA = "<strong>إمالة كبرى:</strong> حمزة، الكسائي، خلف العاشر.<br><strong>تقليل بخلف:</strong> ورش.<br><strong>فتح:</strong> الباقون (ومنهم أبو جعفر ويعقوب).";
  const R_IM_HA = "<strong>الكسائي وحده (وقفًا):</strong> إمالة هاء التأنيث وما قبلها.<br><strong>التسعة الباقون (ومنهم خلف العاشر):</strong> الفتح.";

  const ITEMS = [
    // ١: الأحقاف ١–٢٠ (٢٠٥)
    {
      id: "j26-ahqaf-q01", juz: 26, hizb: 51, quarterNum: 205,
      badge: "الجزء ٢٦ • الحزب ٥١ • الربع ١ (مطلع سورة الأحقاف والجزء ٢٦)",
      title: "ربع ﴿حم ۝ تَنزِيلُ الْكِتَابِ﴾ (الأحقاف)",
      surahRange: "الأحقاف: ١–٢٠", status: "ready",
      items: [
        { kind: "farsh", ayah: "الأحقاف: ١٥", word: "﴿كُرْهًا﴾", readings: "<strong>فتح الكاف (﴿كَرْهًا﴾):</strong> ابن كثير، أبو عمرو، ابن عامر، شعبة، يعقوب.<br><strong>ضم الكاف:</strong> نافع، حفص، حمزة، الكسائي، أبو جعفر، خلف.", shatRef: "الشاطبية (الأحقاف ١٥)", shatVerse: "الفتح لغير نافع وحفص وحمزة والكسائي", durrahRef: "الدرة (الأحقاف ١٥)", durrahVerse: "وَحُزْ فَصْلُهُ كُرْهًا", key: "في الموضعين بالآية ١٥!" },
        { kind: "farsh", ayah: "الأحقاف: ١٧", word: "﴿أُفٍّ﴾", readings: "<strong>كسر + تنوين:</strong> نافع، حفص، أبو جعفر.<br><strong>فتح بلا تنوين:</strong> ابن كثير، ابن عامر.<br><strong>كسر بلا تنوين:</strong> الخمسة الباقون.", shatRef: "الشاطبية ٨١٨", shatVerse: "وَعَنْ كُلِّهِمْ شَدِّدْ وَفَا أُفِّ كُلِّهَا * بِفَتْحٍ دَنَا كُفْؤًا وَنَوِّنْ عَلَى اعْتِلَا", durrahRef: "الدرة (موافقة الأصول)", durrahVerse: "سكت ابن الجزري فوافق كلٌّ أصله", key: "الموضع الثالث والأخير لـ «أفٍّ»!" },
        { kind: "idgham", ayah: "الأحقاف: ١٣", word: "﴿مَن قَالَ﴾", readings: "إخفاء حقيقي؛ والإدغام بلا غنة في <strong>﴿مِن رَّبِّي﴾</strong> (في نظائر الربع).", shatRef: S_LR, shatVerse: SV_LR, durrahRef: D_LR, durrahVerse: DV_LR, key: "لا غنة في اللام والراء اتفاقًا." },
        { kind: "imalah", ayah: "الأحقاف: ١", word: "﴿حم﴾", readings: "<strong>إمالة الحاء:</strong> ابن ذكوان، أبو عمرو، شعبة، حمزة، الكسائي، خلف.<br><strong>تقليل:</strong> ورش.", shatRef: "الشاطبية ٧٣٩", shatVerse: "وَحَا مِيمَ صِحْبَةٌ حَلَا", durrahRef: D_IM_YA, durrahVerse: DV_IM_YA, key: "سابع وآخر الحواميم السبع!" }
      ]
    },
    // ٢: الأحقاف ٢١–٣٥ (٢٠٦ - ختام الأحقاف!)
    {
      id: "j26-ahqaf-q02", juz: 26, hizb: 51, quarterNum: 206,
      badge: "الجزء ٢٦ • الحزب ٥١ • الربع ٢ (ختام سورة الأحقاف)",
      title: "ربع ﴿وَاذْكُرْ أَخَا عَادٍ﴾",
      surahRange: "الأحقاف: ٢١–٣٥", status: "ready",
      items: [
        { kind: "farsh", ayah: "الأحقاف: ٢٥", word: "﴿يُرَىٰ إِلَّا مَسَاكِنُهُمْ﴾", readings: "<strong>﴿تَرَىٰ إِلَّا مَسَاكِنَهُمْ﴾:</strong> حمزة، الكسائي، خلف العاشر.<br><strong>﴿يُرَىٰ إِلَّا مَسَاكِنُهُمْ﴾:</strong> السبعة الباقون.", shatRef: "الشاطبية (الأحقاف ٢٥)", shatVerse: "الخطاب والنصب لحمزة والكسائي", durrahRef: "الدرة (الأحقاف ٢٥)", durrahVerse: "تَرَى وَالْوِلَا كَعَاصِمٍ", key: "ختام سورة الأحقاف!" },
        { kind: "idgham", ayah: "الأحقاف: ٣٢", word: "﴿وَمَن لَّا يُجِبْ﴾", readings: "إدغام النون الساكنة في اللام بلا غنة لجميع القراء العشرة!", shatRef: S_LR, shatVerse: SV_LR, durrahRef: D_LR, durrahVerse: DV_LR, key: "لا غنة في اللام والراء اتفاقًا." },
        { kind: "imalah", ayah: "الأحقاف: ٣٠", word: "﴿بَيْنَ يَدَيْهِ﴾", readings: "مثال ذات الياء في الربع: <strong>﴿مُوسَىٰ﴾ (٣٠)</strong>!", shatRef: S_IM_YA, shatVerse: SV_IM_YA, durrahRef: D_IM_YA, durrahVerse: DV_IM_YA, key: "ذات ياء مستقلة!" }
      ]
    },
    // ٣: محمد ١–٣٨ (٢٠٧ - سورة محمد كاملةً!)
    {
      id: "j26-muhammad-q01", juz: 26, hizb: 51, quarterNum: 207,
      badge: "الجزء ٢٦ • الحزب ٥١ • الربع ٣ (سورة محمد كاملةً)",
      title: "ربع ﴿الَّذِينَ كَفَرُوا وَصَدُّوا﴾",
      surahRange: "محمد: ١–٣٨", status: "ready",
      items: [
        { kind: "farsh", ayah: "محمد: ٤", word: "﴿قَاتَلُوا﴾", readings: "<strong>﴿قُتِلُوا﴾:</strong> أبو عمرو، حفص، يعقوب.<br><strong>﴿قَاتَلُوا﴾:</strong> السبعة الباقون.", shatRef: "الشاطبية (محمد ٤)", shatVerse: "وَبِالضَّمِّ وَاقْصُرْ وَاكْسِرِ التَّاءَ قَاتَلُوا * عَلَى حُجَّةٍ", durrahRef: "الدرة (موافقة الأصول)", durrahVerse: "سكت ابن الجزري فوافق يعقوب أبا عمرو", key: "«على حجة» = حفص + أبو عمرو!" },
        { kind: "farsh", ayah: "محمد: ١٥", word: "﴿آسِنٍ﴾", readings: "<strong>القصر (﴿أَسِنٍ﴾):</strong> ابن كثير وحده!<br><strong>المد:</strong> التسعة الباقون.", shatRef: "الشاطبية (محمد ١٥)", shatVerse: "وَالْقَصْرُ فِي آسِنٍ دَلَا", durrahRef: "الدرة (موافقة الأصول)", durrahVerse: "سكت ابن الجزري فوافق الثلاثة المد", key: "انفراد ابن كثير!" },
        { kind: "farsh", ayah: "محمد: ٢٦", word: "﴿أَسْرَارَهُمْ﴾", readings: "<strong>كسر الهمزة (﴿إِسْرَارَهُمْ﴾):</strong> حفص، حمزة، الكسائي، خلف العاشر.<br><strong>فتح الهمزة:</strong> الستة الباقون.", shatRef: "الشاطبية (محمد ٢٦)", shatVerse: "وَأَسْرَارَهُمْ فَاكْسِرْ صِحَابًا", durrahRef: "الدرة (موافقة الأصول)", durrahVerse: "سكت ابن الجزري فوافق خلف حمزة", key: "«صحابا» = حفص + حمزة + الكسائي!" },
        { kind: "idgham", ayah: "محمد: ١٥", word: "﴿مِن مَّاءٍ﴾", readings: "إدغام النون الساكنة في الميم بغنة حركتين لجميع القراء العشرة!", shatRef: S_GHUNNA, shatVerse: SV_GHUNNA, durrahRef: D_GHUNNA, durrahVerse: DV_GHUNNA, key: "الغنة في النون والميم اتفاقًا!" },
        { kind: "imalah", ayah: "محمد: ١٧", word: "﴿تَقْوَىٰ﴾", readings: R_IM_YA, shatRef: S_IM_YA, shatVerse: SV_IM_YA, durrahRef: D_IM_YA, durrahVerse: DV_IM_YA, key: "ذات ياء — ختام سورة محمد!" }
      ]
    },
    // ٤: الفتح ١–١٧ (٢٠٨)
    {
      id: "j26-fath-q01", juz: 26, hizb: 51, quarterNum: 208,
      badge: "الجزء ٢٦ • الحزب ٥١ • الربع ٤ (مطلع سورة الفتح)",
      title: "ربع ﴿إِنَّا فَتَحْنَا لَكَ فَتْحًا مُّبِينًا﴾",
      surahRange: "الفتح: ١–١٧", status: "ready",
      items: [
        { kind: "farsh", ayah: "الفتح: ٩", word: "﴿لِّتُؤْمِنُوا﴾", readings: "<strong>الياء (في الثلاثة بعدها):</strong> ابن كثير، أبو عمرو.<br><strong>التاء (الخطاب):</strong> الباقون (ومنهم يعقوب خالف أبا عمرو!).", shatRef: "الشاطبية (الفتح ٩)", shatVerse: "وَفِي يُؤْمِنُوا حَقٌّ وَبَعْدُ ثَلَاثَةٍ", durrahRef: "الدرة (الفتح ٩)", durrahVerse: "يُؤْمِنُوا وَالثَّلَاثَ خَاطِبًا حُزْ", key: "مخالفة يعقوب لأبي عمرو!" },
        { kind: "farsh", ayah: "الفتح: ١٠", word: "﴿عَلَيْهُ اللَّهَ﴾", readings: "<strong>ضم الهاء:</strong> حفص وحده!<br><strong>كسر الهاء:</strong> التسعة الباقون.", shatRef: "الشاطبية (الكهف ٦٣)", shatVerse: "وَمَا أَنْسَانِيهُ ضُمَّ لِحَفْصِهِمْ", durrahRef: "الدرة (موافقة الأصول)", durrahVerse: "سكت ابن الجزري فوافق الثلاثة الكسر", key: "إحدى انفرادتي حفص بضم الهاء!" },
        { kind: "idgham", ayah: "الفتح: ١٧", word: "﴿وَمَن يُطِعِ﴾", readings: "إدغام النون الساكنة في الياء <strong>بلا غنة</strong> لخلف عن حمزة وخلف العاشر، وبغنة للباقين!", shatRef: S_GHUNNA, shatVerse: SV_GHUNNA, durrahRef: D_GHUNNA, durrahVerse: DV_GHUNNA, key: "ترك الغنة لخلف مع الياء والواو!" },
        { kind: "imalah", ayah: "الفتح: ٤", word: "﴿السَّكِينَةَ﴾", readings: R_IM_HA, shatRef: S_IM_HA, shatVerse: SV_IM_HA, durrahRef: D_IM_NO, durrahVerse: DV_IM_NO, key: "هاء التأنيث وقفًا للكسائي." }
      ]
    },
    // ٥: الفتح ١٨–٢٩ (٢٠٩ - ختام الفتح!)
    {
      id: "j26-fath-q02", juz: 26, hizb: 52, quarterNum: 209,
      badge: "الجزء ٢٦ • الحزب ٥٢ • الربع ١ (ختام سورة الفتح)",
      title: "ربع ﴿لَّقَدْ رَضِيَ اللَّهُ عَنِ الْمُؤْمِنِينَ﴾",
      surahRange: "الفتح: ١٨–٢٩", status: "ready",
      items: [
        { kind: "farsh", ayah: "الفتح: ٢٩", word: "﴿شَطْأَهُ﴾", readings: "<strong>فتح الطاء (﴿شَطَأَهُ﴾):</strong> ابن كثير، ابن ذكوان.<br><strong>سكون الطاء:</strong> الثمانية الباقون.", shatRef: "الشاطبية (الفتح ٢٩)", shatVerse: "حَرِّكْ شَطْأَهُ دَعَا مَاجِدٌ", durrahRef: "الدرة (موافقة الأصول)", durrahVerse: "سكت ابن الجزري فوافق الثلاثة الإسكان", key: "«دعا ماجد» = ابن كثير + ابن ذكوان!" },
        { kind: "farsh", ayah: "الفتح: ٢٩", word: "﴿فَآزَرَهُ﴾", readings: "<strong>القصر (﴿فَأَزَرَهُ﴾):</strong> ابن ذكوان وحده!<br><strong>المد:</strong> التسعة الباقون.", shatRef: "الشاطبية (الفتح ٢٩)", shatVerse: "وَاقْصُرْ فَآزَرَهُ مَلَا", durrahRef: "الدرة (موافقة الأصول)", durrahVerse: "سكت ابن الجزري فوافق الثلاثة المد", key: "انفراد ابن ذكوان!" },
        { kind: "idgham", ayah: "الفتح: ٢٢", word: "﴿وَلِيًّا وَلَا﴾", readings: "إدغام التنوين في الواو <strong>بلا غنة</strong> لخلف عن حمزة وخلف العاشر، وبغنة للباقين!", shatRef: S_GHUNNA, shatVerse: SV_GHUNNA, durrahRef: D_GHUNNA, durrahVerse: DV_GHUNNA, key: "ترك الغنة لخلف مع الواو والياء!" },
        { kind: "imalah", ayah: "الفتح: ٢٨", word: "﴿الْهُدَىٰ﴾", readings: R_IM_YA, shatRef: S_IM_YA, shatVerse: SV_IM_YA, durrahRef: D_IM_YA, durrahVerse: DV_IM_YA, key: "ذات ياء — ختام سورة الفتح!" }
      ]
    },
    // ٦: الحجرات ١–١٨ (٢١٠ - الحجرات كاملةً!)
    {
      id: "j26-hujurat-q01", juz: 26, hizb: 52, quarterNum: 210,
      badge: "الجزء ٢٦ • الحزب ٥٢ • الربع ٢ (سورة الحجرات كاملةً)",
      title: "ربع ﴿يَا أَيُّهَا الَّذِينَ آمَنُوا لَا تُقَدِّمُوا﴾",
      surahRange: "الحجرات: ١–١٨", status: "ready",
      items: [
        { kind: "farsh", ayah: "الحجرات: ١", word: "﴿تُقَدِّمُوا﴾", readings: "<strong>﴿تَقْدَمُوا﴾:</strong> يعقوب وحده!<br><strong>﴿تُقَدِّمُوا﴾:</strong> التسعة الباقون.", shatRef: "الشاطبية (السكوت = تُقَدِّمُوا)", shatVerse: "قرأ السبعة بضم التاء وتشديد الدال", durrahRef: "الدرة (الحجرات ١)", durrahVerse: "وَفَتْحَا تُقَدِّمُوا حَوَى", key: "انفراد يعقوب!" },
        { kind: "farsh", ayah: "الحجرات: ٤", word: "﴿الْحُجُرَاتِ﴾", readings: "<strong>فتح الجيم (﴿الْحُجَرَاتِ﴾):</strong> أبو جعفر وحده!<br><strong>ضم الجيم:</strong> التسعة الباقون.", shatRef: "الشاطبية (السكوت = ضم الجيم)", shatVerse: "قرأ السبعة بضم الجيم", durrahRef: "الدرة (الحجرات ٤)", durrahVerse: "حُجُرَاتِ الْفَتْحُ فِي الْجِيمِ أُعْمِلَا", key: "انفراد أبي جعفر!" },
        { kind: "idgham", ayah: "الحجرات: ١", word: "﴿وَرَسُولِهِ ۖ وَاتَّقُوا﴾", readings: "الإدغام بلا غنة في <strong>﴿مِن رَّبِّكُمْ﴾</strong> (أو ﴿مِن رَّحْمَتِهِ﴾ في نظائر الربع).", shatRef: S_LR, shatVerse: SV_LR, durrahRef: D_LR, durrahVerse: DV_LR, key: "لا غنة في اللام والراء اتفاقًا." },
        { kind: "imalah", ayah: "الحجرات: ١٣", word: "﴿أُنثَىٰ﴾", readings: R_IM_YA, shatRef: S_IM_YA, shatVerse: SV_IM_YA, durrahRef: D_IM_YA, durrahVerse: DV_IM_YA, key: "«أنثى» على وزن «فُعْلَى» — ختام الحجرات!" }
      ]
    },
    // ٧: ق ١–٤٥ (٢١١ - سورة ق كاملةً!)
    {
      id: "j26-qaf-q01", juz: 26, hizb: 52, quarterNum: 211,
      badge: "الجزء ٢٦ • الحزب ٥٢ • الربع ٣ (سورة ق كاملةً)",
      title: "ربع ﴿ق ۚ وَالْقُرْآنِ الْمَجِيدِ﴾",
      surahRange: "ق: ١–٤٥", status: "ready",
      items: [
        { kind: "farsh", ayah: "ق: ٣٠", word: "﴿نَقُولُ لِجَهَنَّمَ﴾", readings: "<strong>الياء (﴿يَقُولُ﴾):</strong> نافع، شعبة.<br><strong>النون (﴿نَقُولُ﴾):</strong> الثمانية (ومنهم أبو جعفر خالف أصله!).", shatRef: "الشاطبية (ق ٣٠)", shatVerse: "يَقُولُ بِيَاءٍ إِذْ صَفَا", durrahRef: "الدرة (ق ٣٠)", durrahVerse: "وَنُونَ يَقُولُ أُدْ", key: "مخالفة أبي جعفر لنافع!" },
        { kind: "farsh", ayah: "ق: ٤٠", word: "﴿أَدْبَارَ السُّجُودِ﴾", readings: "<strong>كسر الهمزة (﴿إِدْبَارَ﴾):</strong> نافع، ابن كثير، حمزة، أبو جعفر.<br><strong>فتح الهمزة:</strong> الباقون.", shatRef: "الشاطبية (ق ٤٠)", shatVerse: "وَاكْسِرُوا أَدْبَارَ إِذْ فَازَ دُخْلُلَا", durrahRef: "الدرة (موافقة الأصول)", durrahVerse: "سكت ابن الجزري فوافق أبو جعفر نافعًا", key: "هنا وفي الطور ٤٩!" },
        { kind: "idgham", ayah: "ق: ٣٧", word: "﴿لِمَن كَانَ﴾", readings: "الإدغام بلا غنة في <strong>﴿مِن رَّبِّكَ﴾</strong> / <strong>﴿مِن قَوْلٍ﴾</strong> (إخفاء).", shatRef: S_LR, shatVerse: SV_LR, durrahRef: D_LR, durrahVerse: DV_LR, key: "لا غنة في اللام والراء اتفاقًا." },
        { kind: "imalah", ayah: "ق: ٤٥", word: "﴿بِجَبَّارٍ﴾", readings: "ألف قبل راء طرف مكسورة: <strong>إمالة كبرى</strong> لأبي عمرو ودوري الكسائي؛ <strong>تقليل</strong> لورش قولًا واحدًا؛ فتح ليعقوب!", shatRef: "الشاطبية ٣٣٠–٣٣١", shatVerse: "وَفِي أَلِفَاتٍ قَبْلَ رَاءٍ طَرَفْ أَتَتْ * بِكَسْرٍ أَمِلْ تُدْعَى حَمِيدًا وَتُقْبَلَا", durrahRef: "الدرة ٤٣", durrahVerse: "يعقوب بالفتح خلافًا لأبي عمرو", key: "ختام سورة ق!" }
      ]
    },
    // ٨: الذاريات ١–٣٠ (٢١٢ - ختام الجزء ٢٦!)
    {
      id: "j26-dhariyat-q01", juz: 26, hizb: 52, quarterNum: 212,
      badge: "الجزء ٢٦ • الحزب ٥٢ • الربع ٤ (ختام الجزء ٢٦!)",
      title: "ربع ﴿وَالذَّارِيَاتِ ذَرْوًا﴾",
      surahRange: "الذاريات: ١–٣٠", status: "ready",
      items: [
        { kind: "farsh", ayah: "الذاريات: ٢٣", word: "﴿مِثْلَ مَا أَنَّكُمْ﴾", readings: "<strong>الرفع (﴿مِثْلُ﴾):</strong> حمزة، الكسائي، خلف العاشر.<br><strong>النصب (﴿مِثْلَ﴾):</strong> السبعة الباقون.", shatRef: "الشاطبية (الذاريات ٢٣)", shatVerse: "الرفع لحمزة والكسائي", durrahRef: "الدرة (موافقة الأصول)", durrahVerse: "سكت ابن الجزري فوافق خلف حمزة", key: "ختام الجزء ٢٦!" },
        { kind: "idgham", ayah: "الذاريات: ١", word: "﴿وَالذَّارِيَاتِ ذَرْوًا﴾", readings: "إدغام التاء في الذال للسوسي وحمزة والكسائي، وإظهارها للباقين!", shatRef: "الشاطبية ١٣٥", shatVerse: "وَإِدْغَامُ تَاءِ وَالذَّارِيَاتِ ذَرْوًا", durrahRef: "الدرة ٣٩", durrahVerse: "خلف العاشر بالإدغام كحمزة", key: "إدغام أول الذاريات!" },
        { kind: "imalah", ayah: "الذاريات: ١١", word: "﴿غَمْرَةٍ﴾", readings: R_IM_HA, shatRef: S_IM_HA, shatVerse: SV_IM_HA, durrahRef: D_IM_NO, durrahVerse: DV_IM_NO, key: "هاء التأنيث وقفًا للكسائي — ختام الجزء ٢٦!" }
      ]
    }
  ];

  ITEMS.forEach(q => window.SD_BUHUR_QUARTERS.push(q));
})();
