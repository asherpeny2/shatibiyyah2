/* =====================================================================
   البحور الزاخرة — الجزء ٢٤ (الزمر ٣٢–٧٥ + غافر كاملةً ١–٨٥)
   ٦ أرباع وفق مصحف المدينة (الأرباع ١٩٠–١٩٥) — إتمام ٤٠ سورة كاملةً!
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
    // ١: الزمر ٣٢–٥٢ (١٩٠ - مطلع الجزء ٢٤!)
    {
      id: "j24-zumar-q02", juz: 24, hizb: 47, quarterNum: 190,
      badge: "الجزء ٢٤ • الحزب ٤٧ • الربع ١ (مطلع الجزء ٢٤)",
      title: "ربع ﴿فَمَنْ أَظْلَمُ مِمَّن كَذَبَ عَلَى اللَّهِ﴾",
      surahRange: "الزمر: ٣٢–٥٢", status: "ready",
      items: [
        { kind: "farsh", ayah: "الزمر: ٣٦", word: "﴿عَبْدَهُ﴾", readings: "<strong>الإفراد (﴿عَبْدَهُ﴾):</strong> حمزة، الكسائي، خلف العاشر.<br><strong>الجمع (﴿عِبَادَهُ﴾):</strong> السبعة الباقون.", shatRef: "الشاطبية (الزمر ٣٦)", shatVerse: "الإفراد لشفا والجمع للباقين", durrahRef: "الدرة (الزمر ٣٦)", durrahVerse: "عِبَادَهُ أَوْصَلَا", key: "الإفراد لثلاثة!" },
        { kind: "idgham", ayah: "الزمر: ٣٦", word: "﴿وَمَن يُضْلِلِ﴾", readings: "إدغام النون الساكنة في الياء <strong>بلا غنة</strong> لخلف عن حمزة وخلف العاشر، وبغنة للباقين!", shatRef: S_GHUNNA, shatVerse: SV_GHUNNA, durrahRef: D_GHUNNA, durrahVerse: DV_GHUNNA, key: "ترك الغنة لخلف مع الياء والواو!" },
        { kind: "imalah", ayah: "الزمر: ٤٠", word: "﴿شَهَادَةً / كَلِمَةُ﴾", readings: R_IM_HA, shatRef: S_IM_HA, shatVerse: SV_IM_HA, durrahRef: D_IM_NO, durrahVerse: DV_IM_NO, key: "هاء التأنيث وقفًا للكسائي." }
      ]
    },
    // ٢: الزمر ٥٣–٧٥ (١٩١ - ختام الزمر!)
    {
      id: "j24-zumar-q03", juz: 24, hizb: 47, quarterNum: 191,
      badge: "الجزء ٢٤ • الحزب ٤٧ • الربع ٢ (ختام سورة الزمر)",
      title: "ربع ﴿قُلْ يَا عِبَادِيَ الَّذِينَ أَسْرَفُوا﴾",
      surahRange: "الزمر: ٥٣–٧٥", status: "ready",
      items: [
        { kind: "farsh", ayah: "الزمر: ٥٦", word: "﴿يَا حَسْرَتَا﴾", readings: "<strong>إثبات الياء (﴿حَسْرَتَايْ﴾):</strong> أبو جعفر!<br><strong>إمالة كبرى:</strong> حمزة، الكسائي، خلف العاشر، دوري أبي عمرو (وجه).", shatRef: "الشاطبية (الفتح والإمالة)", shatVerse: "وَيَا وَيْلَتَى أَنَّى وَيَا حَسْرَتَى طَوَوْا", durrahRef: "الدرة (الزمر ٥٦)", durrahVerse: "وَقُلْ حَسْرَتَايْ أَعْلَمْ", key: "ياء أبي جعفر + إمالة «يا حسرتا»!" },
        { kind: "farsh", ayah: "الزمر: ٦٤", word: "﴿تَأْمُرُونِّي﴾", readings: "<strong>نونان:</strong> ابن عامر.<br><strong>مشددة بالإدغام:</strong> الكوفيون وخلف.<br><strong>مخففة واحدة:</strong> سما، أبو جعفر، يعقوب.", shatRef: "الشاطبية (الزمر ٦٤)", shatVerse: "تَأْمُرُونِّي ثلاث لغات", durrahRef: "الدرة (موافقة الأصول)", durrahVerse: "سكت ابن الجزري فوافق كلٌّ أصله", key: "من أشهر مسائل النون!" },
        { kind: "idgham", ayah: "الزمر: ٥٣", word: "﴿مِن رَّحْمَةِ﴾", readings: "إدغام النون الساكنة في الراء بلا غنة لجميع القراء العشرة!", shatRef: S_LR, shatVerse: SV_LR, durrahRef: D_LR, durrahVerse: DV_LR, key: "لا غنة في اللام والراء اتفاقًا." },
        { kind: "imalah", ayah: "الزمر: ٥٦", word: "﴿يَا حَسْرَتَا﴾", readings: R_IM_YA, shatRef: S_IM_YA, shatVerse: SV_IM_YA, durrahRef: D_IM_YA, durrahVerse: DV_IM_YA, key: "ختام سورة الزمر!" }
      ]
    },
    // ٣: غافر ١–٢٠ (١٩٢ - مطلع غافر!)
    {
      id: "j24-ghafir-q01", juz: 24, hizb: 47, quarterNum: 192,
      badge: "الجزء ٢٤ • الحزب ٤٧ • الربع ٣ (مطلع سورة غافر)",
      title: "ربع ﴿حم ۝ تَنزِيلُ الْكِتَابِ مِنَ اللَّهِ﴾",
      surahRange: "غافر: ١–٢٠", status: "ready",
      items: [
        { kind: "farsh", ayah: "غافر: ٢٠", word: "﴿يَدْعُونَ﴾", readings: "<strong>بالتاء (﴿تَدْعُونَ﴾):</strong> نافع، ابن عامر، أبو جعفر.<br><strong>بالياء:</strong> الباقون.", shatRef: "الشاطبية (غافر ٢٠)", shatVerse: "وَيَدْعُونَ خَاطِبْ إِذْ لَوَى", durrahRef: "الدرة (موافقة الأصول)", durrahVerse: "سكت ابن الجزري فوافق أبو جعفر نافعًا", key: "الخطاب لنافع وابن عامر وأبي جعفر!" },
        { kind: "idgham", ayah: "غافر: ١٣", word: "﴿مَن يُنِيبُ﴾", readings: "إدغام النون الساكنة في الياء <strong>بلا غنة</strong> لخلف عن حمزة وخلف العاشر، وبغنة للباقين!", shatRef: S_GHUNNA, shatVerse: SV_GHUNNA, durrahRef: D_GHUNNA, durrahVerse: DV_GHUNNA, key: "ترك الغنة لخلف مع الياء والواو!" },
        { kind: "imalah", ayah: "غافر: ١", word: "﴿حم﴾", readings: "<strong>إمالة الحاء:</strong> ابن ذكوان، أبو عمرو، شعبة، حمزة، الكسائي، خلف العاشر.<br><strong>تقليل الحاء:</strong> ورش.<br><strong>فتح الحاء:</strong> قالون، ابن كثير، هشام، حفص، أبو جعفر، يعقوب.", shatRef: "الشاطبية ٧٣٩", shatVerse: "وَحَا مِيمَ صِحْبَةٌ حَلَا", durrahRef: D_IM_YA, durrahVerse: DV_IM_YA, key: "أول الحواميم السبع!" }
      ]
    },
    // ٤: غافر ٢١–٤٠ (١٩٣)
    {
      id: "j24-ghafir-q02", juz: 24, hizb: 47, quarterNum: 193,
      badge: "الجزء ٢٤ • الحزب ٤٧ • الربع ٤",
      title: "ربع ﴿أَوَلَمْ يَسِيرُوا فِي الْأَرْضِ﴾",
      surahRange: "غافر: ٢١–٤٠", status: "ready",
      items: [
        { kind: "farsh", ayah: "غافر: ٢٦", word: "﴿أَوْ أَن يُظْهِرَ﴾", readings: "<strong>﴿وَأَن﴾:</strong> ابن كثير، أبو عمرو، عاصم، يعقوب.<br><strong>﴿أَوْ أَن﴾:</strong> الستة الباقون.", shatRef: "الشاطبية (غافر ٢٦)", shatVerse: "أَوْ أَنْ زِدِ الْهَمْزَ ثُمَّلَا", durrahRef: "الدرة (موافقة الأصول)", durrahVerse: "سكت ابن الجزري فوافق كلٌّ أصله", key: "قراءة «وأن» مقابل «أو أن»!" },
        { kind: "farsh", ayah: "غافر: ٣٧", word: "﴿فَأَطَّلِعَ﴾", readings: "<strong>الرفع (﴿فَأَطَّلِعُ﴾):</strong> حفص وحده!<br><strong>النصب:</strong> التسعة الباقون.", shatRef: "الشاطبية (غافر ٣٧)", shatVerse: "انفراد حفص برفع «فأطلعُ»", durrahRef: "الدرة (موافقة الأصول)", durrahVerse: "سكت ابن الجزري فوافق الثلاثة النصب", key: "انفراد حفص بالرفع!" },
        { kind: "idgham", ayah: "غافر: ٢١", word: "﴿مِن وَاقٍ﴾", readings: "إدغام النون الساكنة في الواو <strong>بلا غنة</strong> لخلف عن حمزة وخلف العاشر، وبغنة للباقين!", shatRef: S_GHUNNA, shatVerse: SV_GHUNNA, durrahRef: D_GHUNNA, durrahVerse: DV_GHUNNA, key: "ترك الغنة لخلف مع الياء والواو!" },
        { kind: "imalah", ayah: "غافر: ٣٩", word: "﴿الدُّنْيَا﴾", readings: R_IM_FALA, shatRef: S_IM_FALA, shatVerse: SV_IM_FALA, durrahRef: D_IM_YA, durrahVerse: DV_IM_YA, key: "«الدنيا» على وزن «فُعْلَى»!" }
      ]
    },
    // ٥: غافر ٤١–٦٥ (١٩٤ - مطلع الحزب ٤٨!)
    {
      id: "j24-ghafir-q03", juz: 24, hizb: 48, quarterNum: 194,
      badge: "الجزء ٢٤ • الحزب ٤٨ • الربع ١",
      title: "ربع ﴿وَيَا قَوْمِ مَا لِي أَدْعُوكُمْ إِلَى النَّجَاةِ﴾",
      surahRange: "غافر: ٤١–٦٥", status: "ready",
      items: [
        { kind: "farsh", ayah: "غافر: ٤٦", word: "﴿أَدْخِلُوا﴾", readings: "<strong>همزة قطع مضمومة (﴿أَدْخِلُوا﴾):</strong> ابن كثير، أبو عمرو، يعقوب، حمزة، الكسائي، خلف.<br><strong>همزة وصل (﴿ادْخُلُوا﴾):</strong> نافع، ابن عامر، عاصم، أبو جعفر.", shatRef: "الشاطبية (غافر ٤٦)", shatVerse: "همزة القطع لغير نافع وابن عامر وعاصم", durrahRef: "الدرة (غافر ٤٦)", durrahVerse: "أَدْخِلُوا حَمْ", key: "قراءة «أَدْخِلُوا» vs «ادْخُلُوا»!" },
        { kind: "farsh", ayah: "غافر: ٥٨", word: "﴿يَتَذَكَّرُونَ﴾", readings: "<strong>بالتاء:</strong> نافع، ابن عامر، أبو جعفر، يعقوب.<br><strong>بالياء:</strong> الستة الباقون.", shatRef: "الشاطبية (غافر ٥٨)", shatVerse: "الخطاب لنافع وابن عامر", durrahRef: "الدرة (موافقة الأصول)", durrahVerse: "سكت ابن الجزري فوافق كلٌّ أصله", key: "الخطاب في «تتذكرون»!" },
        { kind: "farsh", ayah: "غافر: ٦٠", word: "﴿سَيَدْخُلُونَ﴾", readings: "<strong>المجهول (﴿سَيُدْخَلُونَ﴾):</strong> أبو عمرو، شعبة، يعقوب.<br><strong>المعلوم:</strong> السبعة الباقون.", shatRef: "الشاطبية (غافر ٦٠)", shatVerse: "البناء للمفعول لأبي عمرو وشعبة", durrahRef: "الدرة (غافر ٦٠)", durrahVerse: "سَيَدْخُلُونَ جَهْلُ أَبْلَى طِبْ", key: "موافقة يعقوب لأبي عمرو!" },
        { kind: "idgham", ayah: "غافر: ٤٥", word: "﴿مِن رَّبِّهِمْ﴾", readings: "إدغام النون الساكنة في الراء بلا غنة لجميع القراء العشرة!", shatRef: S_LR, shatVerse: SV_LR, durrahRef: D_LR, durrahVerse: DV_LR, key: "لا غنة في اللام والراء اتفاقًا." },
        { kind: "imalah", ayah: "غافر: ٤١", word: "﴿النَّجَاةِ﴾", readings: R_IM_HA, shatRef: S_IM_HA, shatVerse: SV_IM_HA, durrahRef: D_IM_NO, durrahVerse: DV_IM_NO, key: "هاء التأنيث وقفًا للكسائي." }
      ]
    },
    // ٦: غافر ٦٦–٨٥ (١٩٥ - ختام غافر — إتمام ٤٠ سورة كاملةً!)
    {
      id: "j24-ghafir-q04", juz: 24, hizb: 48, quarterNum: 195,
      badge: "الجزء ٢٤ • الحزب ٤٨ • الربع ٢ (ختام سورة غافر — ٤٠ سورة كاملةً!)",
      title: "ربع ﴿قُلْ إِنِّي نُهِيتُ أَنْ أَعْبُدَ﴾",
      surahRange: "غافر: ٦٦–٨٥", status: "ready",
      items: [
        { kind: "idgham", ayah: "غافر: ٦٦", word: "﴿مِن رَّبِّي﴾", readings: "إدغام النون الساكنة في الراء بلا غنة لجميع القراء العشرة!", shatRef: S_LR, shatVerse: SV_LR, durrahRef: D_LR, durrahVerse: DV_LR, key: "لا غنة في اللام والراء اتفاقًا!" },
        { kind: "imalah", ayah: "غافر: ٦٧", word: "﴿نُّطْفَةٍ﴾", readings: R_IM_HA, shatRef: S_IM_HA, shatVerse: SV_IM_HA, durrahRef: D_IM_NO, durrahVerse: DV_IM_NO, key: "هاء التأنيث وقفًا للكسائي — إتمام ٤٠ سورة كاملةً!" }
      ]
    }
  ];

  ITEMS.forEach(q => window.SD_BUHUR_QUARTERS.push(q));
})();
