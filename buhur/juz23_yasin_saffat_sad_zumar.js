/* =====================================================================
   البحور الزاخرة — الجزء ٢٣ كاملًا (يس ٢٨–٨٣ + الصافات + ص + الزمر ١–٣١)
   ٨ أرباع وفق مصحف المدينة (الأرباع ١٨٢–١٨٩)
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
  const S_IM_FALA = "الشاطبية ٣٢٠ (وزن فَعْلَى/فُعْلَى/فِعْلَى)";
  const SV_IM_FALA = "وَكَيْفَ أَتَتْ فَعْلَى وَآخِرُ آيِ مَا * تَقَدَّمَ لِلْبَصْرِي سِوَى رَاهُمَا اعْتَلَا";
  const S_IM_HA = "الشاطبية ٣٤٦–٣٤٨ (هاء التأنيث وقفًا للكسائي)";
  const SV_IM_HA = "وَفِي هَاءِ تَأْنِيثِ الْوُقُوفِ وَقَبْلَهَا * مُمَالُ الْكِسَائِيِّ غَيْرَ عَشْرٍ لِتَعْدِلَا";
  const D_IM_NO = "الدرة ٤٣–٤٥";
  const DV_IM_NO = "لا إمالة للثلاثة في هاء التأنيث وقفًا";

  const R_IM_YA = "<strong>إمالة كبرى:</strong> حمزة، الكسائي، خلف العاشر.<br><strong>تقليل بخلف:</strong> ورش.<br><strong>فتح:</strong> الباقون (ومنهم أبو جعفر ويعقوب).";
  const R_IM_FALA = "<strong>إمالة كبرى:</strong> حمزة، الكسائي، خلف العاشر.<br><strong>تقليل قولًا واحدًا:</strong> أبو عمرو!<br><strong>تقليل بخلف:</strong> ورش.<br><strong>فتح:</strong> الباقون (ومنهم يعقوب!).";
  const R_IM_HA = "<strong>الكسائي وحده (وقفًا):</strong> إمالة هاء التأنيث وما قبلها.<br><strong>التسعة الباقون (ومنهم خلف العاشر):</strong> الفتح.";

  const ITEMS = [
    // ١: يس ٢٨–٥٩ (١٨٢ - مطلع الجزء ٢٣!)
    {
      id: "j23-yasin-q02", juz: 23, hizb: 45, quarterNum: 182,
      badge: "الجزء ٢٣ • الحزب ٤٥ • الربع ١ (مطلع الجزء ٢٣)",
      title: "ربع ﴿وَمَا أَنزَلْنَا عَلَىٰ قَوْمِهِ مِن بَعْدِهِ﴾",
      surahRange: "يس: ٢٨–٥٩", status: "ready",
      items: [
        { kind: "farsh", ayah: "يس: ٣٥", word: "﴿وَمَا عَمِلَتْهُ﴾", readings: "<strong>حذف الهاء:</strong> شعبة، حمزة، الكسائي، خلف العاشر.<br><strong>إثبات الهاء:</strong> الستة الباقون.", shatRef: "الشاطبية ٩٨٧", shatVerse: "وَمَا عَمِلَتْهُ يَحْذِفُ الْهَاءَ صُحْبَةٌ", durrahRef: "الدرة (موافقة الأصول)", durrahVerse: "سكت ابن الجزري فوافق خلف حمزة", key: "حذف الهاء لصحبة وخلف!" },
        { kind: "farsh", ayah: "يس: ٣٩", word: "﴿وَالْقَمَرَ﴾", readings: "<strong>الرفع:</strong> نافع، ابن كثير، أبو عمرو، أبو جعفر.<br><strong>النصب:</strong> ابن عامر، الكوفيون، خلف، ويعقوب (خالف أبا عمرو!).", shatRef: "الشاطبية ٩٨٧", shatVerse: "وَوَالْقَمَرَ ارْفَعْهُ سَمَا", durrahRef: "الدرة ١٩٠", durrahVerse: "وَنَصْبُ الْقَمَرْ إِذْ طَابَ", key: "مخالفة يعقوب لأبي عمرو!" },
        { kind: "farsh", ayah: "يس: ٤٩", word: "﴿يَخِصِّمُونَ﴾", readings: "<strong>إسكان وتخفيف:</strong> حمزة، أبو جعفر، قالون (وجه).<br><strong>فتح وتشديد:</strong> سما، ابن عامر، الكسائي، يعقوب.<br><strong>كسر وتشديد:</strong> عاصم، خلف العاشر.", shatRef: "الشاطبية ٩٨٨", shatVerse: "وَخَا يَخْصِمُونَ افْتَحْ سَمَا لُذْ وَأَخْفِ حُلْوَ بَرٍّ وَسَكِّنْهُ وَخَفِّفْ", durrahRef: "الدرة ١٩٠", durrahVerse: "يَخْصِمُونَ اسْكِنْ أَلَا اكْسِرْ فِتًى حَلَا", key: "ثلاث قراءات في «يخصمون»!" },
        { kind: "farsh", ayah: "يس: ٥٦", word: "﴿فِي ظِلَالٍ﴾", readings: "<strong>﴿فِي ظُلَلٍ﴾:</strong> حمزة، الكسائي، خلف العاشر.<br><strong>﴿فِي ظِلَالٍ﴾:</strong> السبعة الباقون.", shatRef: "الشاطبية ٩٨٩", shatVerse: "وَكَسْرُ فِي ظِلَالٍ بِضَمٍّ وَاقْصُرِ اللَّامَ شُلْشُلَا", durrahRef: "الدرة (موافقة الأصول)", durrahVerse: "سكت ابن الجزري فوافق خلف حمزة", key: "«شلشلا» = حمزة + الكسائي!" },
        { kind: "idgham", ayah: "يس: ٤٥", word: "﴿لَعَلَّكُمْ تُرْحَمُونَ﴾", readings: "الإدغام بلا غنة في <strong>﴿مِن رَّبِّهِمْ﴾</strong> (٤٦) لجميع القراء العشرة!", shatRef: S_LR, shatVerse: SV_LR, durrahRef: D_LR, durrahVerse: DV_LR, key: "لا غنة في اللام والراء اتفاقًا." },
        { kind: "imalah", ayah: "يس: ٤٩", word: "﴿صَيْحَةً﴾", readings: R_IM_HA, shatRef: S_IM_HA, shatVerse: SV_IM_HA, durrahRef: D_IM_NO, durrahVerse: DV_IM_NO, key: "هاء التأنيث وقفًا للكسائي." }
      ]
    },
    // ٢: يس ٦٠–٨٣ (١٨٣ - ختام يس!)
    {
      id: "j23-yasin-q03", juz: 23, hizb: 45, quarterNum: 183,
      badge: "الجزء ٢٣ • الحزب ٤٥ • الربع ٢ (ختام سورة يس)",
      title: "ربع ﴿أَلَمْ أَعْهَدْ إِلَيْكُمْ يَا بَنِي آدَمَ﴾",
      surahRange: "يس: ٦٠–٨٣", status: "ready",
      items: [
        { kind: "farsh", ayah: "يس: ٦٨", word: "﴿نُنَكِّسْهُ﴾", readings: "<strong>﴿نَنْكُسْهُ﴾:</strong> عاصم، حمزة، خلف العاشر.<br><strong>﴿نُنَكِّسْهُ﴾:</strong> السبعة الباقون.", shatRef: "الشاطبية ٩٩١", shatVerse: "وَتَنْكُسْهُ فَاضْمُمْهُ وَحَرِّكْ لِعَاصِمٍ * وَحَمْزَةَ", durrahRef: "الدرة ١٩٢", durrahVerse: "نَنْكُسْ افْتَحْ ضُمَّ خَفِّفْ فَدَا", key: "قراءة «نَنْكُسْهُ»!" },
        { kind: "farsh", ayah: "يس: ٧٠", word: "﴿لِّيُنذِرَ﴾", readings: "<strong>﴿لِتُنذِرَ﴾ (بالتاء):</strong> نافع، ابن عامر، أبو جعفر، يعقوب.<br><strong>﴿لِّيُنذِرَ﴾ (بالياء):</strong> الستة الباقون.", shatRef: "الشاطبية ٩٩٢", shatVerse: "لِيُنْذِرَ دُمْ غُصْنًا", durrahRef: "الدرة ١٩٢", durrahVerse: "لِيُنْذِرَ خَاطِبْ", key: "الخطاب لنافع وابن عامر وأبي جعفر ويعقوب!" },
        { kind: "idgham", ayah: "يس: ٨١", word: "﴿مِثْلَهُمْ ۚ بَلَىٰ﴾", readings: "الإدغام بلا غنة في <strong>﴿أَن يَخْلُقَ﴾</strong> (٨١) لخلف عن حمزة وخلف العاشر، وبغنة للباقين!", shatRef: S_GHUNNA, shatVerse: SV_GHUNNA, durrahRef: D_GHUNNA, durrahVerse: DV_GHUNNA, key: "ترك الغنة لخلف مع الياء والواو!" },
        { kind: "imalah", ayah: "يس: ٨١", word: "﴿بَلَىٰ﴾", readings: R_IM_YA, shatRef: S_IM_YA, shatVerse: SV_IM_YA, durrahRef: D_IM_YA, durrahVerse: DV_IM_YA, key: "«بلى» ذات ياء — ختام يس!" }
      ]
    },
    // ٣: الصافات ١–٨٢ (١٨٤ - مطلع الصافات!)
    {
      id: "j23-saffat-q01", juz: 23, hizb: 45, quarterNum: 184,
      badge: "الجزء ٢٣ • الحزب ٤٥ • الربع ٣ (مطلع سورة الصافات)",
      title: "ربع ﴿وَالصَّافَّاتِ صَفًّا﴾",
      surahRange: "الصافات: ١–٨٢", status: "ready",
      items: [
        { kind: "farsh", ayah: "الصافات: ٦", word: "﴿بِزِينَةٍ الْكَوَاكِبِ﴾", readings: "<strong>تنوين + نصب:</strong> شعبة، حمزة، خلف.<br><strong>بلا تنوين + خفض:</strong> الجمهور (الدرة ١٩٣: ﴿زِينَةٍ﴾ بلا تنوين لخلف? راجع!).", shatRef: "الشاطبية (الصافات ٦)", shatVerse: "بِزِينَةٍ نَوِّنْ فِي نَدًى وَالْكَوَاكِبِ انْصِبُوا صَفْوَةً", durrahRef: "الدرة ١٩٣", durrahVerse: "وَاحْذِفْ لِتَنْوِينِ زِينَةٍ فَتًى", key: "قراءة «بزينةٍ الكواكبَ»!" },
        { kind: "farsh", ayah: "الصافات: ٨", word: "﴿يَسَّمَّعُونَ﴾", readings: "<strong>التشديد:</strong> حفص، حمزة، الكسائي، خلف العاشر.<br><strong>التخفيف (﴿يَسْمَعُونَ﴾):</strong> الستة الباقون.", shatRef: "الشاطبية (الصافات ٨)", shatVerse: "يَسَّمَّعُونَ شَذًا عَلَا", durrahRef: "الدرة (موافقة الأصول)", durrahVerse: "سكت ابن الجزري فوافق خلف حمزة", key: "«شذًا علا» = حمزة + الكسائي + حفص!" },
        { kind: "idgham", ayah: "الصافات: ١", word: "﴿وَالصَّافَّاتِ صَفًّا﴾", readings: "إدغام التاء في الصاد في ﴿وَالصَّافَّاتِ صَفًّا﴾ للسوسي وأبي عمرو وحمزة والكسائي، وإظهارها للباقين!", shatRef: "الشاطبية ١٣٥", shatVerse: "وَإِدْغَامُ تَاءِ الصَّافَّاتِ لِحَمْزَةَ وَالْبَصْرِيِّ", durrahRef: "الدرة ٣٩", durrahVerse: "خلف العاشر بالإدغام كحمزة", key: "من أشهر إدغامات أوائل السور!" },
        { kind: "imalah", ayah: "الصافات: ٦", word: "﴿الدُّنْيَا﴾", readings: R_IM_FALA, shatRef: S_IM_FALA, shatVerse: SV_IM_FALA, durrahRef: D_IM_YA, durrahVerse: DV_IM_YA, key: "«الدنيا» على وزن «فُعْلَى»!" }
      ]
    },
    // ٤: الصافات ٨٣–١٤٤ (١٨٥)
    {
      id: "j23-saffat-q02", juz: 23, hizb: 45, quarterNum: 185,
      badge: "الجزء ٢٣ • الحزب ٤٥ • الربع ٤",
      title: "ربع ﴿وَإِنَّ مِن شِيعَتِهِ لَإِبْرَاهِيمَ﴾",
      surahRange: "الصافات: ٨٣–١٤٤", status: "ready",
      items: [
        { kind: "farsh", ayah: "الصافات: ٩٤", word: "﴿يَزِفُّونَ﴾", readings: "<strong>ضم الياء (﴿يُزِفُّونَ﴾):</strong> حمزة وحده!<br><strong>فتح الياء:</strong> التسعة (ومنهم خلف العاشر خالف أصله!).", shatRef: "الشاطبية (الصافات ٩٤)", shatVerse: "يَزِفُّونَ ضَمُّ الْيَاءِ فَازَ", durrahRef: "الدرة ١٩٤", durrahVerse: "يَزِفْ فَافْتَحْ فَتًى", key: "مخالفة خلف العاشر لحمزة!" },
        { kind: "farsh", ayah: "الصافات: ١٣٠", word: "﴿إِلْ يَاسِينَ﴾", readings: "<strong>﴿آلِ يَاسِينَ﴾:</strong> نافع، ابن عامر، أبو جعفر، يعقوب.<br><strong>﴿إِلْ يَاسِينَ﴾:</strong> الستة الباقون.", shatRef: "الشاطبية (الصافات ١٣٠)", shatVerse: "وَآلَ يَسَ ارْفَعْ", durrahRef: "الدرة ١٩٥", durrahVerse: "وَإِلْيَاسِينَ كَالْبَزِّ أَدْ", key: "همزة مد مكسورة اللام!" },
        { kind: "idgham", ayah: "الصافات: ٩٤", word: "﴿إِلَيْهِ يَزِفُّونَ﴾", readings: "الإدغام بلا غنة في <strong>﴿مِن رَّبِّ الْعَالَمِينَ﴾</strong> (٨٧).", shatRef: S_LR, shatVerse: SV_LR, durrahRef: D_LR, durrahVerse: DV_LR, key: "لا غنة في اللام والراء اتفاقًا." },
        { kind: "imalah", ayah: "الصافات: ١٠٢", word: "﴿أَرَىٰ﴾", readings: R_IM_YA, shatRef: S_IM_YA, shatVerse: SV_IM_YA, durrahRef: D_IM_YA, durrahVerse: DV_IM_YA, key: "ذات ياء وراء!" }
      ]
    },
    // ٥: الصافات ١٤٥–١٨٢ (١٨٦ - ختام الصافات!)
    {
      id: "j23-saffat-q03", juz: 23, hizb: 46, quarterNum: 186,
      badge: "الجزء ٢٣ • الحزب ٤٦ • الربع ١ (ختام سورة الصافات)",
      title: "ربع ﴿فَنَبَذْنَاهُ بِالْعَرَاءِ وَهُوَ سَقِيمٌ﴾",
      surahRange: "الصافات: ١٤٥–١٨٢", status: "ready",
      items: [
        { kind: "farsh", ayah: "الصافات: ١٥٣", word: "﴿أَصْطَفَى﴾", readings: "<strong>همزة وصل (﴿اصْطَفَى﴾):</strong> يعقوب وأبو عمرو والبزي/الجمهور وصلًا؛ وانفرد يعقوب بترجيح الوصل!", shatRef: "الشاطبية (الصافات ١٥٣)", shatVerse: "همزة وصل عند الجمهور", durrahRef: "الدرة ١٩٥", durrahVerse: "حَلَا وَصْلَ اصْطَفَى أَصْلَهُ اعْتَلَا", key: "ختام سورة الصافات!" },
        { kind: "idgham", ayah: "الصافات: ١٤٦", word: "﴿مِن يَقْطِينٍ﴾", readings: "إدغام النون الساكنة في الياء <strong>بلا غنة</strong> لخلف عن حمزة وخلف العاشر، وبغنة للباقين!", shatRef: S_GHUNNA, shatVerse: SV_GHUNNA, durrahRef: D_GHUNNA, durrahVerse: DV_GHUNNA, key: "ترك الغنة لخلف مع الياء والواو!" },
        { kind: "imalah", ayah: "الصافات: ١٤٦", word: "﴿شَجَرَةً﴾", readings: R_IM_HA, shatRef: S_IM_HA, shatVerse: SV_IM_HA, durrahRef: D_IM_NO, durrahVerse: DV_IM_NO, key: "هاء التأنيث وقفًا للكسائي — ختام الصافات!" }
      ]
    },
    // ٦: ص ١–٥١ (١٨٧ - مطلع ص!)
    {
      id: "j23-sad-q01", juz: 23, hizb: 46, quarterNum: 187,
      badge: "الجزء ٢٣ • الحزب ٤٦ • الربع ٢ (مطلع سورة ص)",
      title: "ربع ﴿ص ۚ وَالْقُرْآنِ ذِي الذِّكْرِ﴾",
      surahRange: "ص: ١–٥١", status: "ready",
      items: [
        { kind: "farsh", ayah: "ص: ١٥", word: "﴿فَوَاقٍ﴾", readings: "<strong>ضم الفاء (﴿فُوَاقٍ﴾):</strong> حمزة، الكسائي، خلف العاشر.<br><strong>فتح الفاء:</strong> السبعة الباقون.", shatRef: "الشاطبية (ص ١٥)", shatVerse: "وَضَمُّ فَوَاقٍ شَاعَ", durrahRef: "الدرة (موافقة الأصول)", durrahVerse: "سكت ابن الجزري فوافق خلف حمزة", key: "«شاع» = حمزة + الكسائي!" },
        { kind: "farsh", ayah: "ص: ٢٩", word: "﴿لِّيَدَّبَّرُوا﴾", readings: "<strong>الخطاب:</strong> أبو جعفر!<br><strong>الغيب:</strong> الباقون.", shatRef: "الشاطبية (السكوت = الغيب)", shatVerse: "الغيب لجميع السبعة", durrahRef: "الدرة (ص ٢٩)", durrahVerse: "لِيَدَّبَّرُوا خَاطِبْ", key: "انفراد أبي جعفر!" },
        { kind: "farsh", ayah: "ص: ٤٦", word: "﴿بِخَالِصَةٍ ذِكْرَى﴾", readings: "<strong>الإضافة بلا تنوين:</strong> نافع، هشام، أبو جعفر.<br><strong>التنوين:</strong> السبعة الباقون.", shatRef: "الشاطبية (ص ٤٦)", shatVerse: "خَالِصَةٍ أَضِفْ لَهُ", durrahRef: "الدرة (موافقة الأصول)", durrahVerse: "سكت ابن الجزري فوافق أبو جعفر نافعًا", key: "الإضافة لنافع وهشام وأبي جعفر!" },
        { kind: "idgham", ayah: "ص: ١٥", word: "﴿مِّن فَوَاقٍ﴾", readings: "إخفاء حقيقي؛ والإدغام بلا غنة في <strong>﴿مِن رَّبِّهِمْ﴾</strong> (٢٧ / نظائر الربع).", shatRef: S_LR, shatVerse: SV_LR, durrahRef: D_LR, durrahVerse: DV_LR, key: "لا غنة في اللام والراء اتفاقًا." },
        { kind: "imalah", ayah: "ص: ٢٦", word: "﴿الْهَوَىٰ﴾", readings: R_IM_YA, shatRef: S_IM_YA, shatVerse: SV_IM_YA, durrahRef: D_IM_YA, durrahVerse: DV_IM_YA, key: "«الهوى» ذات ياء ثلاثية!" }
      ]
    },
    // ٧: ص ٥٢–٨٨ (١٨٨ - ختام ص!)
    {
      id: "j23-sad-q02", juz: 23, hizb: 46, quarterNum: 188,
      badge: "الجزء ٢٣ • الحزب ٤٦ • الربع ٣ (ختام سورة ص)",
      title: "ربع ﴿وَعِندَهُمْ قَاصِرَاتُ الطَّرْفِ أَتْرَابٌ﴾",
      surahRange: "ص: ٥٢–٨٨", status: "ready",
      items: [
        { kind: "farsh", ayah: "ص: ٥٣", word: "﴿مَا تُوعَدُونَ﴾", readings: "<strong>الياء (﴿يُوعَدُونَ﴾):</strong> ابن كثير، أبو عمرو.<br><strong>التاء (﴿تُوعَدُونَ﴾):</strong> الثمانية (ومنهم يعقوب خالف أبا عمرو!).", shatRef: "الشاطبية (ص ٥٣)", shatVerse: "الياء لحق (ابن كثير + أبو عمرو)", durrahRef: "الدرة (ص ٥٣)", durrahVerse: "وَحُزْ يُوعَدُوا خَاطِبْ", key: "مخالفة يعقوب لأبي عمرو!" },
        { kind: "farsh", ayah: "ص: ٦٣", word: "﴿أَتَّخَذْنَاهُمْ﴾", readings: "<strong>همزة الاستفهام:</strong> الكوفيون وخلف العاشر.<br><strong>همزة الوصل:</strong> الستة الباقون.", shatRef: "الشاطبية (ص ٦٣)", shatVerse: "الاستفهام للكوفيين", durrahRef: "الدرة (موافقة الأصول)", durrahVerse: "سكت ابن الجزري فوافق كلٌّ أصله", key: "الاستفهام لثق وخلف!" },
        { kind: "idgham", ayah: "ص: ٧٦", word: "﴿مِن نَّارٍ﴾", readings: "إدغام النون الساكنة في النون بغنة حركتين لجميع القراء العشرة!", shatRef: S_GHUNNA, shatVerse: SV_GHUNNA, durrahRef: D_GHUNNA, durrahVerse: DV_GHUNNA, key: "الغنة في النون والميم اتفاقًا!" },
        { kind: "imalah", ayah: "ص: ٦٣", word: "﴿سِخْرِيًّا﴾", readings: "تنبيه فرشي: ضم السين لنافع وحمزة والكسائي وأبي جعفر وخلف العاشر؛ وكسرها للخمسة الباقين (هنا والمؤمنون ١١٠).", shatRef: "الشاطبية ٩٠٩", shatVerse: "وَكَسْرُكَ سُخْرِيًّا بِهَا وَبِصَادِهَا عَلَى ضَمِّهِ أَعْطَى شِفَاءً", durrahRef: "الدرة (موافقة الأصول)", durrahVerse: "سكت ابن الجزري فوافق كلٌّ أصله", key: "ختام سورة ص!" }
      ]
    },
    // ٨: الزمر ١–٣١ (١٨٩ - مطلع الزمر وختام الجزء ٢٣!)
    {
      id: "j23-zumar-q01", juz: 23, hizb: 46, quarterNum: 189,
      badge: "الجزء ٢٣ • الحزب ٤٦ • الربع ٤ (مطلع الزمر وختام الجزء ٢٣!)",
      title: "ربع ﴿تَنزِيلُ الْكِتَابِ مِنَ اللَّهِ﴾",
      surahRange: "الزمر: ١–٣١", status: "ready",
      items: [
        { kind: "farsh", ayah: "الزمر: ٩", word: "﴿أَمَّنْ هُوَ قَانِتٌ﴾", readings: "<strong>﴿أَمِنْ﴾ (تخفيف الميم وكسرها):</strong> نافع، ابن كثير، حمزة، الكسائي، أبو جعفر، خلف.<br><strong>﴿أَمَّنْ﴾ (تشديد الميم وفتحها):</strong> أبو عمرو، ابن عامر، عاصم، يعقوب.", shatRef: "الشاطبية (الزمر ٩)", shatVerse: "تخفيف «أَمِنْ» لحرمي وشفا", durrahRef: "الدرة (الزمر ٩)", durrahVerse: "أَمِنْ شَدِّدِ أَعْلَمْ فَدْ", key: "تخفيف «أَمِنْ» مقابل «أَمَّنْ»!" },
        { kind: "idgham", ayah: "الزمر: ٢٢", word: "﴿مِن رَّبِّهِ﴾", readings: "إدغام النون الساكنة في الراء بلا غنة لجميع القراء العشرة!", shatRef: S_LR, shatVerse: SV_LR, durrahRef: D_LR, durrahVerse: DV_LR, key: "لا غنة في اللام والراء اتفاقًا." },
        { kind: "imalah", ayah: "الزمر: ١٨", word: "﴿هُدًى / هَدَاهُمُ﴾", readings: R_IM_YA, shatRef: S_IM_YA, shatVerse: SV_IM_YA, durrahRef: D_IM_YA, durrahVerse: DV_IM_YA, key: "ذوات ياء — ختام الجزء ٢٣!" }
      ]
    }
  ];

  ITEMS.forEach(q => window.SD_BUHUR_QUARTERS.push(q));
})();
