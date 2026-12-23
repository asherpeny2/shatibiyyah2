/* =====================================================================
   البحور الزاخرة — الجزء ٢٠ كاملًا (النمل ٥٦–٩٣ + القصص + العنكبوت ١–٤٥)
   ٨ أرباع وفق مصحف المدينة (الأرباع ١٥٨–١٦٥)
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
    // ١: النمل ٥٦–٨١ (١٥٨ - مطلع الجزء ٢٠!)
    {
      id: "j20-naml-q03", juz: 20, hizb: 39, quarterNum: 158,
      badge: "الجزء ٢٠ • الحزب ٣٩ • الربع ١ (مطلع الجزء ٢٠)",
      title: "ربع ﴿فَمَا كَانَ جَوَابَ قَوْمِهِ﴾",
      surahRange: "النمل: ٥٦–٨١", status: "ready",
      items: [
        { kind: "farsh", ayah: "النمل: ٦٦", word: "﴿بَلِ ادَّارَكَ﴾", readings: "<strong>﴿بَلِ أَدْرَكَ﴾:</strong> ابن كثير، أبو عمرو، أبو جعفر، يعقوب.<br><strong>﴿بَلِ ادَّارَكَ﴾:</strong> الستة الباقون.", shatRef: "الشاطبية (النمل ٦٦)", shatVerse: "وَشَدِّدْ وَصِلْ وَامْدُدْ بَلِ ادَّارَكَ الَّذِي ذَكَا", durrahRef: "الدرة ١٧٥", durrahVerse: "أَدْرَكَ أَلَا", key: "قراءة «أَدْرَكَ»!" },
        { kind: "farsh", ayah: "النمل: ٨١", word: "﴿بِهَادِي الْعُمْيِ﴾", readings: "<strong>﴿تَهْدِي الْعُمْيَ﴾:</strong> حمزة، الكسائي، خلف العاشر.<br><strong>﴿بِهَادِي الْعُمْيِ﴾:</strong> السبعة الباقون.", shatRef: "الشاطبية (النمل ٨١)", shatVerse: "بِهَادِي مَعًا تَهْدِي فَشَا الْعُمْيِ نَاصِبًا", durrahRef: "الدرة ١٧٥", durrahVerse: "هَادِ", key: "هنا وفي الروم ٥٣!" },
        { kind: "idgham", ayah: "النمل: ٦٠", word: "﴿مَن يَّهْدِي﴾", readings: "إدغام النون الساكنة في الياء (في نظائر الربع: ﴿أَمَّن يُجِيبُ﴾ ٦٢!) <strong>بلا غنة</strong> لخلف عن حمزة وخلف العاشر، وبغنة للباقين!", shatRef: S_GHUNNA, shatVerse: SV_GHUNNA, durrahRef: D_GHUNNA, durrahVerse: DV_GHUNNA, key: "ترك الغنة لخلف مع الياء والواو!" },
        { kind: "imalah", ayah: "النمل: ٦٩", word: "﴿قُلْ سِيرُوا﴾", readings: "مثال هاء التأنيث في الربع: <strong>﴿قَرْيَتِكُمْ﴾</strong> / <strong>﴿رَحْمَةً﴾ (٧٧)</strong> وقفًا للكسائي وحده!", shatRef: S_IM_HA, shatVerse: SV_IM_HA, durrahRef: D_IM_NO, durrahVerse: DV_IM_NO, key: "هاء التأنيث وقفًا للكسائي." }
      ]
    },
    // ٢: النمل ٨٢–٩٣ (١٥٩ - ختام النمل!)
    {
      id: "j20-naml-q04", juz: 20, hizb: 39, quarterNum: 159,
      badge: "الجزء ٢٠ • الحزب ٣٩ • الربع ٢ (ختام سورة النمل)",
      title: "ربع ﴿وَإِذَا وَقَعَ الْقَوْلُ عَلَيْهِمْ﴾",
      surahRange: "النمل: ٨٢–٩٣", status: "ready",
      items: [
        { kind: "farsh", ayah: "النمل: ٩٣", word: "﴿عَمَّا تَعْمَلُونَ﴾", readings: "<strong>﴿يَعْمَلُونَ﴾ (الغيب):</strong> ابن كثير، أبو عمرو، يعقوب.<br><strong>﴿تَعْمَلُونَ﴾ (الخطاب):</strong> السبعة الباقون.", shatRef: "الشاطبية (النمل ٩٣)", shatVerse: "تَفْعَلُونَ الْغَيْبُ حَقٌّ لَهُ وَلَا", durrahRef: "الدرة (موافقة الأصول)", durrahVerse: "سكت ابن الجزري فوافق يعقوب أبا عمرو", key: "ختام سورة النمل!" },
        { kind: "idgham", ayah: "النمل: ٨٧", word: "﴿مَن شَاءَ﴾", readings: "إخفاء حقيقي؛ والإدغام بلا غنة في <strong>﴿مِن رَّبِّهِ﴾</strong> (أو نظائر الربع).", shatRef: S_LR, shatVerse: SV_LR, durrahRef: D_LR, durrahVerse: DV_LR, key: "لا غنة في اللام والراء اتفاقًا." },
        { kind: "imalah", ayah: "النمل: ٩٢", word: "﴿اهْتَدَىٰ﴾", readings: R_IM_YA, shatRef: S_IM_YA, shatVerse: SV_IM_YA, durrahRef: D_IM_YA, durrahVerse: DV_IM_YA, key: "ذات ياء — ختام النمل!" }
      ]
    },
    // ٣: القصص ١–١١ (١٦٠ - مطلع القصص!)
    {
      id: "j20-qasas-q01", juz: 20, hizb: 39, quarterNum: 160,
      badge: "الجزء ٢٠ • الحزب ٣٩ • الربع ٣ (مطلع سورة القصص)",
      title: "ربع ﴿طسم ۝ تِلْكَ آيَاتُ الْكِتَابِ﴾",
      surahRange: "القصص: ١–١١", status: "ready",
      items: [
        { kind: "farsh", ayah: "القصص: ٦", word: "﴿وَنُرِيَ فِرْعَوْنَ﴾", readings: "<strong>﴿وَيَرَى فِرْعَوْنُ وَهَامَانُ وَجُنُودُهُمَا﴾:</strong> حمزة، الكسائي، خلف العاشر.<br><strong>﴿وَنُرِيَ فِرْعَوْنَ﴾:</strong> السبعة الباقون.", shatRef: "الشاطبية (القصص ٦)", shatVerse: "وَفِي نُرِي الْفَتْحَانِ مَعْ أَلِفٍ وَيَائِهِ * وَثَلَاثٌ رَفْعُهَا بَعْدُ شُكِّلَا", durrahRef: "الدرة (موافقة الأصول)", durrahVerse: "سكت ابن الجزري فوافق خلف حمزة", key: "رفع الثلاثة مع الياء!" },
        { kind: "farsh", ayah: "القصص: ٨", word: "﴿وَحَزَنًا﴾", readings: "<strong>﴿وَحُزْنًا﴾:</strong> حمزة، الكسائي، خلف العاشر.<br><strong>﴿وَحَزَنًا﴾:</strong> السبعة الباقون.", shatRef: "الشاطبية (القصص ٨)", shatVerse: "وَحُزْنًا بِضَمٍّ مَعْ سُكُونٍ شَفَا", durrahRef: "الدرة (موافقة الأصول)", durrahVerse: "سكت ابن الجزري فوافق خلف حمزة", key: "«شفا» = حمزة + الكسائي!" },
        { kind: "idgham", ayah: "القصص: ١", word: "﴿طسم﴾", readings: "إدغام النون الساكنة من «سين» في ميم «ميم» بغنة لجميع القراء عدا حمزة في وجه الإظهار!", shatRef: "الشاطبية ٣٠٩", shatVerse: "وَعِنْدَ حَمْزَةَ إِظْهَارُ نُونِ سِينٍ", durrahRef: "الدرة ٤١", durrahVerse: "إدغام نون «سين» للثلاثة", key: "مثل مطلع الشعراء!" },
        { kind: "imalah", ayah: "القصص: ١", word: "﴿طسم﴾", readings: "<strong>إمالة الطاء:</strong> شعبة، حمزة، الكسائي، خلف العاشر.<br><strong>الفتح:</strong> الستة الباقون.", shatRef: "الشاطبية ٧٣٨", shatVerse: "طَا وَيَا صُحْبَةٌ وَلَا", durrahRef: D_IM_YA, durrahVerse: DV_IM_YA, key: "إمالة طاء فواتح «طسم»!" }
      ]
    },
    // ٤: القصص ١٢–٢٨ (١٦١)
    {
      id: "j20-qasas-q02", juz: 20, hizb: 39, quarterNum: 161,
      badge: "الجزء ٢٠ • الحزب ٣٩ • الربع ٤",
      title: "ربع ﴿وَحَرَّمْنَا عَلَيْهِ الْمَرَاضِعَ﴾",
      surahRange: "القصص: ١٢–٢٨", status: "ready",
      items: [
        { kind: "farsh", ayah: "القصص: ٢٣", word: "﴿يُصْدِرَ﴾", readings: "<strong>﴿يَصْدُرَ﴾:</strong> ابن عامر، أبو عمرو، أبو جعفر، يعقوب.<br><strong>﴿يُصْدِرَ﴾:</strong> الستة الباقون.", shatRef: "الشاطبية (القصص ٢٣)", shatVerse: "وَيَصْدُرَ اضْمُمْ وَكَسْرُ الضَّمِّ ظَامِيهِ أَنْهَلَا", durrahRef: "الدرة ١٧٦", durrahVerse: "يُصْدِرَ افْتَحْ ضُمَّ أُدْ", key: "فتح الياء وضم الدال لأبي جعفر!" },
        { kind: "idgham", ayah: "القصص: ١٤", word: "﴿مِن رَّبِّهِ﴾", readings: "إدغام النون الساكنة في الراء بلا غنة لجميع القراء العشرة!", shatRef: S_LR, shatVerse: SV_LR, durrahRef: D_LR, durrahVerse: DV_LR, key: "لا غنة في اللام والراء اتفاقًا." },
        { kind: "imalah", ayah: "القصص: ١٥", word: "﴿مُوسَىٰ﴾", readings: R_IM_YA, shatRef: S_IM_YA, shatVerse: SV_IM_YA, durrahRef: D_IM_YA, durrahVerse: DV_IM_YA, key: "ذات ياء مستقلة!" }
      ]
    },
    // ٥: القصص ٢٩–٥٠ (١٦٢ - مطلع الحزب ٤٠!)
    {
      id: "j20-qasas-q03", juz: 20, hizb: 40, quarterNum: 162,
      badge: "الجزء ٢٠ • الحزب ٤٠ • الربع ١",
      title: "ربع ﴿فَلَمَّا قَضَىٰ مُوسَى الْأَجَلَ﴾",
      surahRange: "القصص: ٢٩–٥٠", status: "ready",
      items: [
        { kind: "farsh", ayah: "القصص: ٢٩", word: "﴿جَذْوَةٍ﴾", readings: "<strong>﴿جُذْوَةٍ﴾:</strong> حمزة، خلف العاشر.<br><strong>﴿جِذْوَةٍ﴾:</strong> عاصم.<br><strong>﴿جَذْوَةٍ﴾:</strong> السبعة الباقون.", shatRef: "الشاطبية (القصص ٢٩)", shatVerse: "وَجِذْوَةٍ اضْمُمْ فُزْتَ وَالْفَتْحَ نَلْ", durrahRef: "الدرة (موافقة الأصول)", durrahVerse: "سكت ابن الجزري فوافق كلٌّ أصله", key: "مثلث الجيم في «جذوة»!" },
        { kind: "farsh", ayah: "القصص: ٣٢", word: "﴿الرَّهْبِ﴾", readings: "<strong>﴿الرُّهْبِ﴾:</strong> حفص، حمزة، الكسائي، خلف العاشر.<br><strong>﴿الرَّهْبِ﴾:</strong> الستة الباقون.", shatRef: "الشاطبية (القصص ٣٢)", shatVerse: "وَصُحْبَةٌ كَهْفُ ضَمِّ الرَّهْبِ وَاسْكِنْهُ ذُبَّلَا", durrahRef: "الدرة (موافقة الأصول)", durrahVerse: "سكت ابن الجزري فوافق كلٌّ أصله", key: "ضم الراء وإسكان الهاء!" },
        { kind: "farsh", ayah: "القصص: ٣٤", word: "﴿يُصَدِّقُنِي﴾", readings: "<strong>الجزم (﴿يُصَدِّقْنِي﴾):</strong> عاصم، حمزة، الكسائي، خلف العاشر.<br><strong>الرفع (﴿يُصَدِّقُنِي﴾):</strong> الستة الباقون.", shatRef: "الشاطبية (القصص ٣٤)", shatVerse: "يُصَدِّقُنِي ارْفَعْ جَزْمَهُ فِي نُصُوصِهِ", durrahRef: "الدرة ١٧٦", durrahVerse: "وَيُصَدِّقْ فِه", key: "الجزم للكوفيين وخلف العاشر!" },
        { kind: "farsh", ayah: "القصص: ٤٨", word: "﴿سِحْرَانِ﴾", readings: "<strong>﴿سَاحِرَانِ﴾:</strong> الكوفيون وخلف العاشر.<br><strong>﴿سِحْرَانِ﴾:</strong> الستة الباقون.", shatRef: "الشاطبية (القصص ٤٨)", shatVerse: "سِحْرَانِ ثِقْ فِي سَاحِرَانِ فَتُقْبَلَا", durrahRef: "الدرة (موافقة الأصول)", durrahVerse: "سكت ابن الجزري فوافق خلف حمزة", key: "قراءة «ساحران»!" },
        { kind: "idgham", ayah: "القصص: ٢٩", word: "﴿مِن جَانِبِ﴾", readings: "إخفاء حقيقي؛ والإدغام بلا غنة في <strong>﴿مِن رَّبِّهِ﴾</strong> (في نظائر الربع).", shatRef: S_LR, shatVerse: SV_LR, durrahRef: D_LR, durrahVerse: DV_LR, key: "لا غنة في اللام والراء اتفاقًا." },
        { kind: "imalah", ayah: "القصص: ٢٩", word: "﴿قَضَىٰ﴾", readings: R_IM_YA, shatRef: S_IM_YA, shatVerse: SV_IM_YA, durrahRef: D_IM_YA, durrahVerse: DV_IM_YA, key: "ذات ياء ثلاثية!" }
      ]
    },
    // ٦: القصص ٥١–٧٥ (١٦٣)
    {
      id: "j20-qasas-q04", juz: 20, hizb: 40, quarterNum: 163,
      badge: "الجزء ٢٠ • الحزب ٤٠ • الربع ٢",
      title: "ربع ﴿وَلَقَدْ وَصَّلْنَا لَهُمُ الْقَوْلَ﴾",
      surahRange: "القصص: ٥١–٧٥", status: "ready",
      items: [
        { kind: "farsh", ayah: "القصص: ٥٧", word: "﴿يُجْبَىٰ﴾", readings: "<strong>﴿تُجْبَىٰ﴾ (بالتاء):</strong> نافع، أبو جعفر، يعقوب.<br><strong>﴿يُجْبَىٰ﴾ (بالياء):</strong> السبعة الباقون.", shatRef: "الشاطبية (القصص ٥٧)", shatVerse: "تُجْبَى لنافع وحده", durrahRef: "الدرة ١٧٦", durrahVerse: "وَيُجْبَى فَأَنِّثْ طِبْ", key: "التأنيث لرويس ونافع وأبي جعفر!" },
        { kind: "idgham", ayah: "القصص: ٥٦", word: "﴿مَن يَشَاءُ﴾", readings: "إدغام النون الساكنة في الياء <strong>بلا غنة</strong> لخلف عن حمزة وخلف العاشر، وبغنة للباقين!", shatRef: S_GHUNNA, shatVerse: SV_GHUNNA, durrahRef: D_GHUNNA, durrahVerse: DV_GHUNNA, key: "ترك الغنة لخلف مع الياء والواو!" },
        { kind: "imalah", ayah: "القصص: ٦٠", word: "﴿الدُّنْيَا﴾", readings: R_IM_FALA, shatRef: S_IM_FALA, shatVerse: SV_IM_FALA, durrahRef: D_IM_YA, durrahVerse: DV_IM_YA, key: "«الدنيا» على وزن «فُعْلَى»!" }
      ]
    },
    // ٧: القصص ٧٦–٨٨ (١٦٤ - ختام القصص!)
    {
      id: "j20-qasas-q05", juz: 20, hizb: 40, quarterNum: 164,
      badge: "الجزء ٢٠ • الحزب ٤٠ • الربع ٣ (ختام سورة القصص)",
      title: "ربع ﴿إِنَّ قَارُونَ كَانَ مِن قَوْمِ مُوسَىٰ﴾",
      surahRange: "القصص: ٧٦–٨٨", status: "ready",
      items: [
        { kind: "farsh", ayah: "القصص: ٨٢", word: "﴿لَخَسَفَ﴾", readings: "<strong>﴿لَخُسِفَ﴾ (مجهول):</strong> حفص، يعقوب.<br><strong>﴿لَخَسَفَ﴾ (معلوم):</strong> الثمانية الباقون.", shatRef: "الشاطبية (القصص ٨٢)", shatVerse: "بناء المفعول لحفص", durrahRef: "الدرة ١٧٦", durrahVerse: "وَسَمِّ خُسِفْ", key: "بناء الفاعل/المفعول في «لخسف»!" },
        { kind: "idgham", ayah: "القصص: ٨٦", word: "﴿مِن رَّبِّكَ﴾", readings: "إدغام النون الساكنة في الراء بلا غنة لجميع القراء العشرة!", shatRef: S_LR, shatVerse: SV_LR, durrahRef: D_LR, durrahVerse: DV_LR, key: "لا غنة في اللام والراء اتفاقًا." },
        { kind: "imalah", ayah: "القصص: ٧٧", word: "﴿الدُّنْيَا﴾", readings: R_IM_FALA, shatRef: S_IM_FALA, shatVerse: SV_IM_FALA, durrahRef: D_IM_YA, durrahVerse: DV_IM_YA, key: "«الدنيا» على وزن «فُعْلَى» — ختام القصص!" }
      ]
    },
    // ٨: العنكبوت ١–٤٥ (١٦٥ - ختام الجزء ٢٠!)
    {
      id: "j20-ankabut-q01", juz: 20, hizb: 40, quarterNum: 165,
      badge: "الجزء ٢٠ • الحزب ٤٠ • الربع ٤ (مطلع العنكبوت وختام الجزء ٢٠)",
      title: "ربع ﴿الم ۝ أَحَسِبَ النَّاسُ أَن يُتْرَكُوا﴾",
      surahRange: "العنكبوت: ١–٤٥", status: "ready",
      items: [
        { kind: "farsh", ayah: "العنكبوت: ١٩", word: "﴿أَوَلَمْ يَرَوْا﴾", readings: "<strong>﴿تَرَوْا﴾ (بالتاء):</strong> شعبة، حمزة، الكسائي، خلف العاشر.<br><strong>﴿يَرَوْا﴾ (بالياء):</strong> الستة الباقون.", shatRef: "الشاطبية (العنكبوت ١٩)", shatVerse: "يَرَوْا صُحْبَةٌ خَاطِبْ", durrahRef: "الدرة (موافقة الأصول)", durrahVerse: "سكت ابن الجزري فوافق خلف حمزة", key: "الخطاب لصحبة وخلف!" },
        { kind: "farsh", ayah: "العنكبوت: ٢٠", word: "﴿النَّشْأَةَ﴾", readings: "<strong>﴿النَّشَاءَةَ﴾:</strong> ابن كثير، أبو عمرو، يعقوب.<br><strong>﴿النَّشْأَةَ﴾:</strong> السبعة الباقون.", shatRef: "الشاطبية (العنكبوت ٢٠)", shatVerse: "وَحَرِّكْ وَمُدَّ فِي النَّشَاءَةِ حَقًّا وَهْوَ حَيْثُ تَنَزَّلَا", durrahRef: "الدرة ١٧٧", durrahVerse: "وَنَشْأَةً حَافِظٌ", key: "هنا والنجم ٤٧ والواقعة ٦٢!" },
        { kind: "farsh", ayah: "العنكبوت: ٢٥", word: "﴿مَوَدَّةَ بَيْنِكُمْ﴾", readings: "<strong>﴿مَوَدَّةٌ بَيْنَكُمْ﴾:</strong> حق ويعقوب.<br><strong>﴿مَوَدَّةً بَيْنَكُمْ﴾:</strong> نافع، ابن عامر، شعبة، أبو جعفر.<br><strong>﴿مَوَدَّةَ بَيْنِكُمْ﴾:</strong> حفص، حمزة، الكسائي، خلف.", shatRef: "الشاطبية (العنكبوت ٢٥)", shatVerse: "مَوَدَّةَ الْمَرْفُوعُ حَقُّ رُوَاتِهِ * وَنَوِّنْهُ وَانْصِبْ بَيْنَكُمْ عَمَّ صَنْدَلَا", durrahRef: "الدرة ١٧٧–١٧٨", durrahVerse: "وَانْصِبْ مَوَدَّةُ يُجْتَلَا * وَنَوِّنْهُ وَانْصِبْ بَيْنَكُمْ", key: "ثلاث قراءات في «مودّة بينكم»!" },
        { kind: "idgham", ayah: "العنكبوت: ٢", word: "﴿أَن يُتْرَكُوا﴾", readings: "إدغام النون الساكنة في الياء <strong>بلا غنة</strong> لخلف عن حمزة وخلف العاشر، وبغنة للباقين!", shatRef: S_GHUNNA, shatVerse: SV_GHUNNA, durrahRef: D_GHUNNA, durrahVerse: DV_GHUNNA, key: "ترك الغنة لخلف مع الياء والواو!" },
        { kind: "imalah", ayah: "العنكبوت: ٤١", word: "﴿الْعَنكَبُوتُ﴾", readings: "مثال هاء التأنيث في الربع: <strong>﴿الْجَارِيَةَ / الصَّلَاةَ﴾ (٤٥)</strong> وقفًا للكسائي وحده — ختام الجزء ٢٠!", shatRef: S_IM_HA, shatVerse: SV_IM_HA, durrahRef: D_IM_NO, durrahVerse: DV_IM_NO, key: "ختام الجزء ٢٠!" }
      ]
    }
  ];

  ITEMS.forEach(q => window.SD_BUHUR_QUARTERS.push(q));
})();
