/* =====================================================================
   البحور الزاخرة — بقية الجزء ٢٨ (الصف، الجمعة، المنافقون، التغابن، الطلاق، التحريم)
   ٦ أرباع (الأرباع ٢٢٥–٢٣٠) — إتمام الجزء ٢٨ كاملًا!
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
    {
      id: "j28-saff-q01", juz: 28, hizb: 55, quarterNum: 225,
      badge: "الجزء ٢٨ • الحزب ٥٥ • الربع ٤ (سورة الصف كاملةً)",
      title: "سورة الصف ﴿سَبَّحَ لِلَّهِ مَا فِي السَّمَاوَاتِ﴾",
      surahRange: "الصف: ١–١٤", status: "ready",
      items: [
        { kind: "farsh", ayah: "الصف: ٨", word: "﴿مُتِمُّ نُورِهِ﴾", readings: "<strong>بالتنوين والنصب:</strong> نافع، حمزة، الكسائي، خلف العاشر.<br><strong>بالإضافة:</strong> الستة الباقون.", shatRef: "الشاطبية (الصف ٨)", shatVerse: "التنوين والنصب لنافع وحمزة والكسائي", durrahRef: "الدرة (موافقة الأصول)", durrahVerse: "سكت ابن الجزري فوافق خلف حمزة", key: "قراءة «متمٌّ نورَه»!" },
        { kind: "farsh", ayah: "الصف: ١٤", word: "﴿أَنصَارَ اللَّهِ﴾", readings: "<strong>بالإضافة:</strong> ابن عامر، الكوفيون، خلف.<br><strong>بالتنوين واللام:</strong> نافع، ابن كثير، أبو عمرو، أبو جعفر، يعقوب.", shatRef: "الشاطبية (الصف ١٤)", shatVerse: "الإضافة لابن عامر والكوفيين", durrahRef: "الدرة (الصف ١٤)", durrahVerse: "مَعْ أَنْصَارِ حَاوٍ كَحَفْصِهِمُ", key: "ختام سورة الصف!" },
        { kind: "idgham", ayah: "الصف: ١٤", word: "﴿أَيَّدْنَا﴾", readings: "الإدغام بلا غنة في <strong>﴿مِن رَّسُولًا / مِّن بَعْدِي﴾</strong> (إقلاب).", shatRef: S_LR, shatVerse: SV_LR, durrahRef: D_LR, durrahVerse: DV_LR, key: "لا غنة في اللام والراء اتفاقًا." },
        { kind: "imalah", ayah: "الصف: ٦", word: "﴿عِيسَى﴾", readings: R_IM_YA, shatRef: S_IM_YA, shatVerse: SV_IM_YA, durrahRef: D_IM_YA, durrahVerse: DV_IM_YA, key: "ذات ياء!" }
      ]
    },
    {
      id: "j28-jumuah-q01", juz: 28, hizb: 56, quarterNum: 226,
      badge: "الجزء ٢٨ • الحزب ٥٦ • الربع ١ (سورة الجمعة كاملةً)",
      title: "سورة الجمعة ﴿يُسَبِّحُ لِلَّهِ مَا فِي السَّمَاوَاتِ﴾",
      surahRange: "الجمعة: ١–١١", status: "ready",
      items: [
        { kind: "usul", ayah: "الجمعة: ٢", word: "﴿الْأُمِّيِّينَ﴾", readings: "<strong>النقل:</strong> ورش.<br><strong>السكت:</strong> خلف عن حمزة.<br><strong>التحقيق:</strong> الباقون.", shatRef: "الشاطبية ٢٢٦", shatVerse: "وَحَرِّكْ لِوَرْشٍ كُلَّ سَاكِنٍ آخِرٍ * صَحِيحٍ بِشَكْلِ الْهَمْزِ", durrahRef: "الدرة ٣٧", durrahVerse: "وَحَقِّقْ هَمْزَ الْوَقْفِ وَالسَّكْتُ أُهْمِلَا", key: "أبرز أصل في الجمعة!" },
        { kind: "idgham", ayah: "الجمعة: ٤", word: "﴿مَن يَشَاءُ﴾", readings: "إدغام النون الساكنة في الياء <strong>بلا غنة</strong> لخلف عن حمزة وخلف العاشر، وبغنة للباقين!", shatRef: S_GHUNNA, shatVerse: SV_GHUNNA, durrahRef: D_GHUNNA, durrahVerse: DV_GHUNNA, key: "ترك الغنة لخلف مع الياء والواو!" },
        { kind: "imalah", ayah: "الجمعة: ٩", word: "﴿الصَّلَاةِ﴾", readings: R_IM_HA, shatRef: S_IM_HA, shatVerse: SV_IM_HA, durrahRef: D_IM_NO, durrahVerse: DV_IM_NO, key: "هاء التأنيث وقفًا للكسائي!" }
      ]
    },
    {
      id: "j28-munafiqun-q01", juz: 28, hizb: 56, quarterNum: 227,
      badge: "الجزء ٢٨ • الحزب ٥٦ • الربع ٢ (سورة المنافقون كاملةً)",
      title: "سورة المنافقون ﴿إِذَا جَاءَكَ الْمُنَافِقُونَ﴾",
      surahRange: "المنافقون: ١–١١", status: "ready",
      items: [
        { kind: "farsh", ayah: "المنافقون: ٤", word: "﴿خُشُبٌ﴾", readings: "<strong>إسكان الشين (﴿خُشْبٌ﴾):</strong> ابن كثير، أبو عمرو، الكسائي، يعقوب.<br><strong>ضمتان:</strong> الستة الباقون.", shatRef: "الشاطبية (المنافقون ٤)", shatVerse: "إسكان الشين لابن كثير وأبي عمرو والكسائي", durrahRef: "الدرة (موافقة الأصول)", durrahVerse: "سكت ابن الجزري فوافق يعقوب أبا عمرو", key: "قراءة «خُشْبٌ»!" },
        { kind: "farsh", ayah: "المنافقون: ١٠", word: "﴿وَأَكُن﴾", readings: "<strong>الرفع (﴿وَأَكُونُ﴾):</strong> أبو عمرو وحده!<br><strong>الجزم:</strong> التسعة الباقون.", shatRef: "الشاطبية (المنافقون ١٠)", shatVerse: "الرفع وإثبات الواو لأبي عمرو وحده", durrahRef: "الدرة (موافقة الأصول)", durrahVerse: "سكت ابن الجزري فوافق يعقوب الجمهور", key: "انفراد أبي عمرو!" },
        { kind: "idgham", ayah: "المنافقون: ١٠", word: "﴿مِن قَبْلِ﴾", readings: "إدغام النون الساكنة في اللام والراء في <strong>﴿مِن رَّزَقْنَاكُمْ﴾</strong> / نظائر الربع؛ وفي ﴿مِن يَّشَاءُ﴾.", shatRef: S_LR, shatVerse: SV_LR, durrahRef: D_LR, durrahVerse: DV_LR, key: "لا غنة في اللام والراء اتفاقًا." },
        { kind: "imalah", ayah: "المنافقون: ٨", word: "﴿الْعِزَّةُ﴾", readings: R_IM_HA, shatRef: S_IM_HA, shatVerse: SV_IM_HA, durrahRef: D_IM_NO, durrahVerse: DV_IM_NO, key: "هاء التأنيث وقفًا للكسائي!" }
      ]
    },
    {
      id: "j28-taghabun-q01", juz: 28, hizb: 56, quarterNum: 228,
      badge: "الجزء ٢٨ • الحزب ٥٦ • الربع ٣ (سورة التغابن كاملةً)",
      title: "سورة التغابن ﴿يُسَبِّحُ لِلَّهِ مَا فِي السَّمَاوَاتِ﴾",
      surahRange: "التغابن: ١–١٨", status: "ready",
      items: [
        { kind: "farsh", ayah: "التغابن: ٩", word: "﴿يَجْمَعُكُمْ﴾", readings: "<strong>النون (﴿نَجْمَعُكُمْ﴾):</strong> يعقوب وحده!<br><strong>الياء:</strong> التسعة الباقون.", shatRef: "الشاطبية (السكوت = الياء)", shatVerse: "قرأ السبعة بالياء", durrahRef: "الدرة (التغابن ٩)", durrahVerse: "وَيَجْمَعُكُمْ نُونٌ حِمَى", key: "انفراد يعقوب!" },
        { kind: "farsh", ayah: "التغابن: ٩", word: "﴿يُكَفِّرْ﴾", readings: "<strong>النون (﴿نُكَفِّرْ ... وَنُدْخِلْهُ﴾):</strong> نافع، ابن عامر، أبو جعفر.<br><strong>الياء:</strong> السبعة الباقون.", shatRef: "الشاطبية (التغابن ٩)", shatVerse: "النون لنافع وابن عامر", durrahRef: "الدرة (موافقة الأصول)", durrahVerse: "سكت ابن الجزري فوافق أبو جعفر نافعًا", key: "ومثلها في الطلاق ١١!" },
        { kind: "idgham", ayah: "التغابن: ٢", word: "﴿فَمِنكُمْ﴾", readings: "الإدغام بلا غنة في <strong>﴿مِن رَّبِّهِ﴾</strong> / <strong>﴿وَمَن يُؤْمِن﴾ (٩)</strong> بلا غنة لخلف عن حمزة وخلف العاشر!", shatRef: S_GHUNNA, shatVerse: SV_GHUNNA, durrahRef: D_GHUNNA, durrahVerse: DV_GHUNNA, key: "ترك الغنة لخلف مع الياء والواو!" },
        { kind: "imalah", ayah: "التغابن: ١", word: "﴿كُلِّ شَيْءٍ﴾", readings: "مثال هاء التأنيث في الربع: <strong>﴿السَّاعَةُ﴾ / ﴿فِتْنَةٌ﴾ (١٥)</strong> وقفًا للكسائي وحده!", shatRef: S_IM_HA, shatVerse: SV_IM_HA, durrahRef: D_IM_NO, durrahVerse: DV_IM_NO, key: "هاء التأنيث وقفًا للكسائي!" }
      ]
    },
    {
      id: "j28-talaq-q01", juz: 28, hizb: 56, quarterNum: 229,
      badge: "الجزء ٢٨ • الحزب ٥٦ • الربع ٤ (سورة الطلاق كاملةً)",
      title: "سورة الطلاق ﴿يَا أَيُّهَا النَّبِيُّ إِذَا طَلَّقْتُمُ النِّسَاءَ﴾",
      surahRange: "الطلاق: ١–١٢", status: "ready",
      items: [
        { kind: "farsh", ayah: "الطلاق: ٤", word: "﴿وَاللَّائِي يَئِسْنَ﴾", readings: "همز + ياء: الكوفيون، ابن عامر، خلف؛ همز بلا ياء: نافع، أبو جعفر، قنبل؛ ياء ساكنة (مع الإدغام الكبير للسوسي!): البزي، أبو عمرو، يعقوب!", shatRef: "الشاطبية (الأحزاب ٤)", shatVerse: "وَبِالْهَمْزِ كُلُّ اللَّاءِ وَالْيَاءُ بَعْدَهُ * ذَكَا وَبِيَاءٍ سَاكِنٍ حَجَّ هُمَّلَا", durrahRef: "الدرة (موافقة الأصول)", durrahVerse: "أبو جعفر كنافع، ويعقوب كأبي عمرو", key: "٤ أوجه للسوسي في ﴿وَاللَّائِي يَئِسْنَ﴾!" },
        { kind: "farsh", ayah: "الطلاق: ١١", word: "﴿يُدْخِلْهُ﴾", readings: "<strong>النون:</strong> نافع، ابن عامر، أبو جعفر.<br><strong>الياء:</strong> السبعة الباقون.", shatRef: "الشاطبية (الطلاق ١١)", shatVerse: "النون لنافع وابن عامر", durrahRef: "الدرة (موافقة الأصول)", durrahVerse: "سكت ابن الجزري فوافق أبو جعفر نافعًا", key: "مثل التغابن ٩!" },
        { kind: "idgham", ayah: "الطلاق: ٢", word: "﴿مِن يَّتَّقِ﴾", readings: "إدغام النون الساكنة في الياء <strong>بلا غنة</strong> لخلف عن حمزة وخلف العاشر، وبغنة للباقين!", shatRef: S_GHUNNA, shatVerse: SV_GHUNNA, durrahRef: D_GHUNNA, durrahVerse: DV_GHUNNA, key: "ترك الغنة لخلف مع الياء والواو!" },
        { kind: "imalah", ayah: "الطلاق: ١", word: "﴿الْعِدَّةِ﴾", readings: R_IM_HA, shatRef: S_IM_HA, shatVerse: SV_IM_HA, durrahRef: D_IM_NO, durrahVerse: DV_IM_NO, key: "هاء التأنيث وقفًا للكسائي!" }
      ]
    },
    {
      id: "j28-tahrim-q01", juz: 28, hizb: 56, quarterNum: 230,
      badge: "الجزء ٢٨ • الحزب ٥٦ • الربع ٤ (سورة التحريم — ختام الجزء ٢٨!)",
      title: "سورة التحريم ﴿يَا أَيُّهَا النَّبِيُّ لِمَ تُحَرِّمُ﴾",
      surahRange: "التحريم: ١–١٢", status: "ready",
      items: [
        { kind: "farsh", ayah: "التحريم: ٤", word: "﴿جِبْرِيلُ﴾", readings: "٤ قراءات: ﴿جِبْرِيلُ﴾ (الجمهور)، ﴿جَبْرِيلُ﴾ (ابن كثير)، ﴿جَبْرَئِيلُ﴾ (حمزة، الكسائي، خلف)، ﴿جَبْرَئِلُّ﴾ (شعبة)!", shatRef: "الشاطبية (البقرة ٩٧)", shatVerse: "وَجِبْرِيلَ فَافْتَحْ جِيمَهُ وَرَاهَا", durrahRef: "الدرة (موافقة الأصول)", durrahVerse: "سكت ابن الجزري فوافق كلٌّ أصله", key: "٤ قراءات في «جبريل»!" },
        { kind: "idgham", ayah: "التحريم: ١٢", word: "﴿مِن رُّوحِنَا﴾", readings: "إدغام النون الساكنة في الراء بلا غنة لجميع القراء العشرة!", shatRef: S_LR, shatVerse: SV_LR, durrahRef: D_LR, durrahVerse: DV_LR, key: "لا غنة في اللام والراء اتفاقًا!" },
        { kind: "imalah", ayah: "التحريم: ١", word: "﴿مَرْضَاتَ﴾", readings: "مثال هاء التأنيث في الربع: <strong>﴿تَحِلَّةَ﴾ (٢)</strong> وقفًا للكسائي وحده — ختام الجزء ٢٨!", shatRef: S_IM_HA, shatVerse: SV_IM_HA, durrahRef: D_IM_NO, durrahVerse: DV_IM_NO, key: "ختام الجزء ٢٨!" }
      ]
    }
  ];

  ITEMS.forEach(q => window.SD_BUHUR_QUARTERS.push(q));
})();
