/* =====================================================================
   البحور الزاخرة — الجزء ٢٢ كاملًا (الأحزاب ٣١–٧٣ + سبأ + فاطر + يس ١–٢٧)
   ٨ أرباع وفق مصحف المدينة (الأرباع ١٧٤–١٨١)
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
    // ١: الأحزاب ٣١–٥٠ (١٧٤ - مطلع الجزء ٢٢!)
    {
      id: "j22-ahzab-q02", juz: 22, hizb: 43, quarterNum: 174,
      badge: "الجزء ٢٢ • الحزب ٤٣ • الربع ١ (مطلع الجزء ٢٢)",
      title: "ربع ﴿وَمَن يَقْنُتْ مِنكُنَّ لِلَّهِ وَرَسُولِهِ﴾",
      surahRange: "الأحزاب: ٣١–٥٠", status: "ready",
      items: [
        { kind: "idgham", ayah: "الأحزاب: ٣١", word: "﴿وَمَن يَقْنُتْ﴾", readings: "إدغام النون الساكنة في الياء <strong>بلا غنة</strong> لخلف عن حمزة وخلف العاشر، وبغنة للباقين!", shatRef: S_GHUNNA, shatVerse: SV_GHUNNA, durrahRef: D_GHUNNA, durrahVerse: DV_GHUNNA, key: "ترك الغنة لخلف مع الياء والواو!" },
        { kind: "imalah", ayah: "الأحزاب: ٣٧", word: "﴿أَخْفَىٰ / قَضَىٰ﴾", readings: R_IM_YA, shatRef: S_IM_YA, shatVerse: SV_IM_YA, durrahRef: D_IM_YA, durrahVerse: DV_IM_YA, key: "ذات ياء ثلاثية!" }
      ]
    },
    // ٢: الأحزاب ٥١–٥٩ (١٧٥)
    {
      id: "j22-ahzab-q03", juz: 22, hizb: 43, quarterNum: 175,
      badge: "الجزء ٢٢ • الحزب ٤٣ • الربع ٢",
      title: "ربع ﴿تُرْجِي مَن تَشَاءُ مِنْهُنَّ﴾",
      surahRange: "الأحزاب: ٥١–٥٩", status: "ready",
      items: [
        { kind: "farsh", ayah: "الأحزاب: ٥١", word: "﴿تُرْجِي﴾", readings: "<strong>﴿تُرْجِئُ﴾ (بالهمز):</strong> ابن كثير، أبو عمرو، ابن عامر، شعبة، يعقوب.<br><strong>﴿تُرْجِي﴾ (بلا همز):</strong> نافع، حفص، حمزة، الكسائي، أبو جعفر، خلف العاشر.", shatRef: "الشاطبية (التوبة ١٠٦)", shatVerse: "مُرْجَوْنَ بِالْهَمْزِ صَفْوُ حُلْوِ كَمَالِهِ", durrahRef: "الدرة (موافقة الأصول)", durrahVerse: "أبو جعفر بلا همز كنافع، ويعقوب بالهمز كأبي عمرو", key: "إلحاق «ترجي» بأصل «مرجئون»!" },
        { kind: "idgham", ayah: "الأحزاب: ٥٣", word: "﴿مِن وَرَاءِ﴾", readings: "إدغام النون الساكنة في الواو <strong>بلا غنة</strong> لخلف عن حمزة وخلف العاشر، وبغنة للباقين!", shatRef: S_GHUNNA, shatVerse: SV_GHUNNA, durrahRef: D_GHUNNA, durrahVerse: DV_GHUNNA, key: "ترك الغنة لخلف مع الياء والواو!" },
        { kind: "imalah", ayah: "الأحزاب: ٥١", word: "﴿أَدْنَىٰ﴾", readings: R_IM_YA, shatRef: S_IM_YA, shatVerse: SV_IM_YA, durrahRef: D_IM_YA, durrahVerse: DV_IM_YA, key: "ذات ياء!" }
      ]
    },
    // ٣: الأحزاب ٦٠–٧٣ (١٧٦ - ختام الأحزاب!)
    {
      id: "j22-ahzab-q04", juz: 22, hizb: 43, quarterNum: 176,
      badge: "الجزء ٢٢ • الحزب ٤٣ • الربع ٣ (ختام سورة الأحزاب)",
      title: "ربع ﴿لَّئِن لَّمْ يَنتَهِ الْمُنَافِقُونَ﴾",
      surahRange: "الأحزاب: ٦٠–٧٣", status: "ready",
      items: [
        { kind: "farsh", ayah: "الأحزاب: ٦٦", word: "﴿الرَّسُولَا﴾", readings: "<strong>حذف وصلًا وإثبات وقفًا:</strong> حفص، حق، يعقوب، خلف.<br><strong>إثبات فيهما:</strong> نافع، ابن عامر، شعبة، أبو جعفر.<br><strong>حذف فيهما:</strong> حمزة، الكسائي.", shatRef: "الشاطبية (الأحزاب ٦٦)", shatVerse: "وَحَقَّ صِحَابٍ قَصْرُ وَصْلِ الظُّنُونِ وَالرَّسُولِ السَّبِيلَا", durrahRef: "الدرة ١٨٢", durrahVerse: "وَالظُّنُونَ قِفْ مَعَ اخْتَيْهِ مَدًّا فُقْ", key: "وكذا ﴿السَّبِيلَا﴾ في الآية ٦٧!" },
        { kind: "farsh", ayah: "الأحزاب: ٦٧", word: "﴿سَادَتَنَا﴾", readings: "<strong>﴿سَادَاتِنَا﴾ (جمعًا):</strong> ابن عامر، أبو جعفر.<br><strong>﴿سَادَتَنَا﴾ (إفرادًا):</strong> الثمانية الباقون.", shatRef: "الشاطبية (الأحزاب ٦٧)", shatVerse: "وَسَادَاتِنَا جمع لابن عامر", durrahRef: "الدرة ١٨٣", durrahVerse: "وَسَادَاتِنَا اجْمَعْ", key: "جمع «ساداتنا»!" },
        { kind: "idgham", ayah: "الأحزاب: ٦٠", word: "﴿لَّئِن لَّمْ﴾", readings: "إدغام النون الساكنة في اللام بلا غنة لجميع القراء العشرة!", shatRef: S_LR, shatVerse: SV_LR, durrahRef: D_LR, durrahVerse: DV_LR, key: "لا غنة في اللام والراء اتفاقًا." },
        { kind: "imalah", ayah: "الأحزاب: ٦٩", word: "﴿مُوسَىٰ﴾", readings: R_IM_YA, shatRef: S_IM_YA, shatVerse: SV_IM_YA, durrahRef: D_IM_YA, durrahVerse: DV_IM_YA, key: "ذات ياء — ختام الأحزاب!" }
      ]
    },
    // ٤: سبأ ١–٢٣ (١٧٧ - مطلع سبأ!)
    {
      id: "j22-saba-q01", juz: 22, hizb: 43, quarterNum: 177,
      badge: "الجزء ٢٢ • الحزب ٤٣ • الربع ٤ (مطلع سورة سبأ)",
      title: "ربع ﴿الْحَمْدُ لِلَّهِ الَّذِي لَهُ مَا فِي السَّمَاوَاتِ﴾",
      surahRange: "سبأ: ١–٢٣", status: "ready",
      items: [
        { kind: "farsh", ayah: "سبأ: ٩", word: "﴿نَخْسِفْ﴾", readings: "<strong>بالياء (﴿يَخْسِفْ ... يُسْقِطْ﴾):</strong> حمزة، الكسائي، خلف العاشر.<br><strong>بالنون:</strong> السبعة الباقون.", shatRef: "الشاطبية ٩٧٦", shatVerse: "وَنَخْسِفْ نَشَأْ نُسْقِطْ بِهَا الْيَاءُ شَمْلَلَا", durrahRef: "الدرة (موافقة الأصول)", durrahVerse: "سكت ابن الجزري فوافق خلف حمزة", key: "الياء لشمللا!" },
        { kind: "farsh", ayah: "سبأ: ١٤", word: "﴿مِنسَأَتَهُ﴾", readings: "<strong>﴿مِنسَاتَهُ﴾ (ألف):</strong> أبو عمرو، ورش، أبو جعفر.<br><strong>﴿مِنسَأْتَهُ﴾ (سكون):</strong> قالون، ابن ذكوان.<br><strong>﴿مِنسَأَتَهُ﴾ (تحقيق وفتح):</strong> الباقون (ومنهم يعقوب!).", shatRef: "الشاطبية ٩٧٧", shatVerse: "مِنْسَأَتَهْ سُكُونُ هَمْزَتِهِ مَاضٍ وَأَبْدِلْهُ إِذْ حَلَا", durrahRef: "الدرة ١٨٤", durrahVerse: "وَمِنْسَأْتَهْ حَمَى الْهَمْزَ فَاتِحًا", key: "مخالفة يعقوب لأبي عمرو بالتحقيق!" },
        { kind: "farsh", ayah: "سبأ: ١٩", word: "﴿بَاعِدْ﴾", readings: "<strong>﴿بَعِّدْ﴾:</strong> ابن كثير، أبو عمرو، يعقوب.<br><strong>﴿بَاعِدْ﴾:</strong> السبعة الباقون.", shatRef: "الشاطبية ٩٨٠", shatVerse: "وَحَقُّ لِوَا بَاعِدْ بِقَصْرٍ مُشَدَّدَا", durrahRef: "الدرة ١٨٦", durrahVerse: "بَاعَدَ رَبُّنَا افْتَحِ ارْفَعْ", key: "«حق» = ابن كثير + أبو عمرو!" },
        { kind: "idgham", ayah: "سبأ: ١٢", word: "﴿مِن رَّبِّهِ﴾", readings: "إدغام النون الساكنة في الراء بلا غنة لجميع القراء العشرة!", shatRef: S_LR, shatVerse: SV_LR, durrahRef: D_LR, durrahVerse: DV_LR, key: "لا غنة في اللام والراء اتفاقًا." },
        { kind: "imalah", ayah: "سبأ: ٢", word: "﴿آخِرَةِ / رَحْمَةً﴾", readings: R_IM_HA, shatRef: S_IM_HA, shatVerse: SV_IM_HA, durrahRef: D_IM_NO, durrahVerse: DV_IM_NO, key: "هاء التأنيث وقفًا للكسائي." }
      ]
    },
    // ٥: سبأ ٢٤–٥٤ (١٧٨ - ختام سبأ!)
    {
      id: "j22-saba-q02", juz: 22, hizb: 44, quarterNum: 178,
      badge: "الجزء ٢٢ • الحزب ٤٤ • الربع ١ (ختام سورة سبأ)",
      title: "ربع ﴿قُلْ مَن يَرْزُقُكُم مِّنَ السَّمَاوَاتِ﴾",
      surahRange: "سبأ: ٢٤–٥٤", status: "ready",
      items: [
        { kind: "farsh", ayah: "سبأ: ٣٧", word: "﴿الْغُرُفَاتِ﴾", readings: "<strong>الإفراد:</strong> حمزة وحده!<br><strong>الجمع:</strong> التسعة (ومنهم خلف العاشر خالف أصله!).", shatRef: "الشاطبية ٩٨٢", shatVerse: "وَفِي الْغُرْفَةِ التَّوْحِيدُ فَازَ", durrahRef: "الدرة ١٨٧", durrahVerse: "وَفِي الْغُرْفَةِ اجْمَعْ فُزْ", key: "مخالفة خلف العاشر لحمزة!" },
        { kind: "farsh", ayah: "سبأ: ٥٢", word: "﴿التَّنَاوُشُ﴾", readings: "<strong>الهمز (﴿التَّنَاؤُشُ﴾):</strong> أبو عمرو، شعبة، حمزة، الكسائي، خلف.<br><strong>الواو (﴿التَّنَاوُشُ﴾):</strong> الخمسة (ومنهم يعقوب خالف أصله!).", shatRef: "الشاطبية ٩٨٢", shatVerse: "وَيُهْمَزُ التَّنَاوُشُ حُلْوًا صُحْبَةً", durrahRef: "الدرة ١٨٧", durrahVerse: "تَنَاؤُشُ وَاوُ حُمْ", key: "مخالفة يعقوب لأبي عمرو!" },
        { kind: "idgham", ayah: "سبأ: ٢٤", word: "﴿مَن يَرْزُقُكُم﴾", readings: "إدغام النون الساكنة في الياء <strong>بلا غنة</strong> لخلف عن حمزة وخلف العاشر، وبغنة للباقين!", shatRef: S_GHUNNA, shatVerse: SV_GHUNNA, durrahRef: D_GHUNNA, durrahVerse: DV_GHUNNA, key: "ترك الغنة لخلف مع الياء والواو!" },
        { kind: "imalah", ayah: "سبأ: ٢٤", word: "﴿هُدًى﴾", readings: R_IM_YA, shatRef: S_IM_YA, shatVerse: SV_IM_YA, durrahRef: D_IM_YA, durrahVerse: DV_IM_YA, key: "ذات ياء — ختام سبأ!" }
      ]
    },
    // ٦: فاطر ١–١٤ (١٧٩ - مطلع فاطر!)
    {
      id: "j22-fatir-q01", juz: 22, hizb: 44, quarterNum: 179,
      badge: "الجزء ٢٢ • الحزب ٤٤ • الربع ٢ (مطلع سورة فاطر)",
      title: "ربع ﴿الْحَمْدُ لِلَّهِ فَاطِرِ السَّمَاوَاتِ﴾",
      surahRange: "فاطر: ١–١٤", status: "ready",
      items: [
        { kind: "farsh", ayah: "فاطر: ٣", word: "﴿غَيْرُ اللَّهِ﴾", readings: "<strong>بالخفض:</strong> حمزة، الكسائي، خلف العاشر.<br><strong>بالرفع:</strong> السبعة الباقون.", shatRef: "الشاطبية ٩٨٣", shatVerse: "وَقُلْ رَفْعُ غَيْرُ اللَّهِ بِالْخَفْضِ شُكِّلَا", durrahRef: "الدرة ١٨٧", durrahVerse: "وَغَيْرُ اخْفِضَنْ", key: "الخفض لحمزة والكسائي وخلف!" },
        { kind: "farsh", ayah: "فاطر: ١١", word: "﴿يُنْقَصُ﴾", readings: "<strong>﴿يَنْقُصُ﴾:</strong> يعقوب وحده!<br><strong>﴿يُنْقَصُ﴾:</strong> التسعة الباقون.", shatRef: "الشاطبية (السكوت = يُنْقَصُ)", shatVerse: "قرأ السبعة بضم الياء وفتح القاف", durrahRef: "الدرة ١٨٨", durrahVerse: "يُنْقَصُ افْتَحْ وَضُمَّ حُزْ", key: "انفراد يعقوب!" },
        { kind: "idgham", ayah: "فاطر: ٢", word: "﴿مِن رَّحْمَةٍ﴾", readings: "إدغام النون الساكنة في الراء بلا غنة لجميع القراء العشرة!", shatRef: S_LR, shatVerse: SV_LR, durrahRef: D_LR, durrahVerse: DV_LR, key: "لا غنة في اللام والراء اتفاقًا." },
        { kind: "imalah", ayah: "فاطر: ٥", word: "﴿الدُّنْيَا﴾", readings: R_IM_FALA, shatRef: S_IM_FALA, shatVerse: SV_IM_FALA, durrahRef: D_IM_YA, durrahVerse: DV_IM_YA, key: "«الدنيا» على وزن «فُعْلَى»!" }
      ]
    },
    // ٧: فاطر ١٥–٤٥ (١٨٠ - ختام فاطر!)
    {
      id: "j22-fatir-q02", juz: 22, hizb: 44, quarterNum: 180,
      badge: "الجزء ٢٢ • الحزب ٤٤ • الربع ٣ (ختام سورة فاطر)",
      title: "ربع ﴿يَا أَيُّهَا النَّاسُ أَنتُمُ الْفُقَرَاءُ﴾",
      surahRange: "فاطر: ١٥–٤٥", status: "ready",
      items: [
        { kind: "farsh", ayah: "فاطر: ٣٦", word: "﴿نَجْزِي كُلَّ﴾", readings: "<strong>﴿يُجْزَى كُلُّ﴾:</strong> أبو عمرو، يعقوب.<br><strong>﴿نَجْزِي كُلَّ﴾:</strong> الثمانية الباقون.", shatRef: "الشاطبية ٩٨٤", shatVerse: "وَنَجْزِي بِيَاءٍ ضُمَّ مَعْ فَتْحِ زَايِهِ * وَكُلَّ بِهِ ارْفَعْ وَهْوَ عَنْ وَلَدِ الْعَلَا", durrahRef: "الدرة ١٨٦", durrahVerse: "كَذَلِكَ نَجْزِي كُلَّ", key: "موافقة يعقوب لأبي عمرو!" },
        { kind: "farsh", ayah: "فاطر: ٤٣", word: "﴿السَّيِّئِ﴾", readings: "<strong>إسكان الهمزة وصلًا:</strong> حمزة وحده!<br><strong>كسرها وصلًا:</strong> التسعة (ومنهم خلف العاشر خالف أصله!).", shatRef: "الشاطبية ٩٨٥", shatVerse: "وَفِي السَّيِّئِ الْمَخْفُوضِ هَمْزًا سُكُونُهُ * فَشَا", durrahRef: "الدرة ١٨٨", durrahVerse: "وَفِي السَّيِّءِ اكْسِرْ هَمْزَهُ فُتُبَجَّلَا", key: "مخالفة خلف العاشر لحمزة!" },
        { kind: "idgham", ayah: "فاطر: ١٦", word: "﴿إِن يَشَأْ﴾", readings: "إدغام النون الساكنة في الياء <strong>بلا غنة</strong> لخلف عن حمزة وخلف العاشر، وبغنة للباقين!", shatRef: S_GHUNNA, shatVerse: SV_GHUNNA, durrahRef: D_GHUNNA, durrahVerse: DV_GHUNNA, key: "ترك الغنة لخلف مع الياء والواو!" },
        { kind: "imalah", ayah: "فاطر: ٢٥", word: "﴿الْبَيِّنَاتِ﴾", readings: "مثال هاء التأنيث في الربع: <strong>﴿الْجَنَّةَ / مِثْلِهَا﴾</strong> (٣٥: ﴿دَارَ الْمُقَامَةِ﴾) وقفًا للكسائي وحده!", shatRef: S_IM_HA, shatVerse: SV_IM_HA, durrahRef: D_IM_NO, durrahVerse: DV_IM_NO, key: "ختام سورة فاطر!" }
      ]
    },
    // ٨: يس ١–٢٧ (١٨١ - مطلع يس وختام الجزء ٢٢!)
    {
      id: "j22-yasin-q01", juz: 22, hizb: 44, quarterNum: 181,
      badge: "الجزء ٢٢ • الحزب ٤٤ • الربع ٤ (مطلع يس وختام الجزء ٢٢!)",
      title: "ربع ﴿يس ۝ وَالْقُرْآنِ الْحَكِيمِ﴾",
      surahRange: "يس: ١–٢٧", status: "ready",
      items: [
        { kind: "farsh", ayah: "يس: ٥", word: "﴿تَنزِيلُ﴾", readings: "<strong>بالنصب (﴿تَنزِيلَ﴾):</strong> ابن عامر، شعبة، حمزة، الكسائي، خلف العاشر.<br><strong>بالرفع:</strong> الستة الباقون.", shatRef: "الشاطبية ٩٨٦", shatVerse: "وَتَنْزِيلُ نَصْبُ الرَّفْعِ كَهْفُ صِحَابِهِ", durrahRef: "الدرة (موافقة الأصول)", durrahVerse: "سكت ابن الجزري فوافق خلف حمزة", key: "النصب لابن عامر وصحبة وخلف!" },
        { kind: "farsh", ayah: "يس: ١٤", word: "﴿فَعَزَّزْنَا﴾", readings: "<strong>﴿فَعَزَزْنَا﴾ (تخفيف):</strong> شعبة وحده!<br><strong>﴿فَعَزَّزْنَا﴾ (تشديد):</strong> التسعة الباقون.", shatRef: "الشاطبية ٩٨٦", shatVerse: "وَخَفِّفْ فَعَزَّزْنَا لِشُعْبَةَ مُحْمِلَا", durrahRef: "الدرة (موافقة الأصول)", durrahVerse: "سكت ابن الجزري فوافق الثلاثة التشديد", key: "انفراد شعبة!" },
        { kind: "idgham", ayah: "يس: ١–٢", word: "﴿يس ۝ وَالْقُرْآنِ﴾", readings: "الإظهار لـ نون «سين» عند الواو لـ <strong>حفص وابن كثير وعاصم وابن عامر وأبي جعفر ويعقوب</strong>؛ والإدغام بغنة لنافع وأبي عمرو وحمزة والكسائي؛ وبلا غنة لخلف عن حمزة!", shatRef: "الشاطبية ٣٠٩", shatVerse: "وَيَسْ وَنُونٍ إِظْهَارُ حَفْصٍ وَمَعْهُمُو", durrahRef: "الدرة ٤١", durrahVerse: "الإظهار لأبي جعفر ويعقوب، والإدغام بلا غنة لخلف العاشر", key: "من أشهر مواضع إظهار وإدغام الحروف المقطعة!" },
        { kind: "imalah", ayah: "يس: ١", word: "﴿يس﴾", readings: "<strong>إمالة الياء:</strong> شعبة، حمزة، الكسائي، روح، خلف العاشر.<br><strong>تقليل الياء:</strong> ورش.<br><strong>الفتح:</strong> الباقون.", shatRef: "الشاطبية ٧٣٨", shatVerse: "طَا وَيَا صُحْبَةٌ وَلَا", durrahRef: D_IM_YA, durrahVerse: DV_IM_YA, key: "إمالة ياء «يس» — ختام الجزء ٢٢!" }
      ]
    }
  ];

  ITEMS.forEach(q => window.SD_BUHUR_QUARTERS.push(q));
})();
