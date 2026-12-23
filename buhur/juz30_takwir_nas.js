/* =====================================================================
   البحور الزاخرة — ختام الجزء ٣٠ (التكوير ٨١ ← الناس ١١٤)
   ٣٤ سورة كاملةً (الأرباع ٢٤٥–٢٧٨) — إتمام المصحف الشريف كاملًا ١١٤/١١٤!
   ضوابط التحرير: كل كلمة لوحدها | الفرش والأصول ← المدغم ← الممال
   ===================================================================== */

(function () {
  window.SD_BUHUR_QUARTERS = window.SD_BUHUR_QUARTERS || [];

  const S_G = "الشاطبية ٣١٠ (الغنة مع الياء والواو)";
  const SV_G = "وَكُلٌّ بِيَنْمُو أَدْغَمُوا مَعَ غُنَّةٍ * وَفِي الْوَاوِ وَالْيَا دُونَهَا خَلَفٌ تَلَا";
  const D_G = "الدرة ٤١";
  const DV_G = "وافق خلف العاشر أصله في ترك الغنة مع الياء والواو";
  const S_LR = "الشاطبية ٣١٠";
  const SV_LR = "وَلَا غُنَّةً فِي لَامٍ أَوْ رَاءٍ انْجَلَا";
  const D_LR = "الدرة ٤١";
  const DV_LR = "لا غنة في اللام والراء اتفاقًا";
  const S_IY = "الشاطبية ٣١٣ (ذوات الياء)";
  const SV_IY = "وَحَمْزَةُ مِنْهُمْ وَالْكِسَائِيُّ بَعْدَهُ * أَمَالَا ذَوَاتِ الْيَاءِ حَيْثُ تَأَصَّلَا";
  const D_IY = "الدرة ٤٣";
  const DV_IY = "أبو جعفر ويعقوب بالفتح، وخلف العاشر بالإمالة";
  const S_IH = "الشاطبية ٣٤٦–٣٤٨ (هاء التأنيث وقفًا للكسائي)";
  const SV_IH = "وَفِي هَاءِ تَأْنِيثِ الْوُقُوفِ وَقَبْلَهَا * مُمَالُ الْكِسَائِيِّ غَيْرَ عَشْرٍ لِتَعْدِلَا";
  const D_IN = "الدرة ٤٣–٤٥";
  const DV_IN = "لا إمالة للثلاثة في هاء التأنيث وقفًا";
  const S_TR = "الشاطبية ٢٢٦ (النقل والسكت)";
  const SV_TR = "وَحَرِّكْ لِوَرْشٍ كُلَّ سَاكِنٍ آخِرٍ * صَحِيحٍ بِشَكْلِ الْهَمْزِ";
  const D_TR = "الدرة ٣٧";
  const DV_TR = "وَحَقِّقْ هَمْزَ الْوَقْفِ وَالسَّكْتُ أُهْمِلَا";

  const R_IY = "<strong>إمالة كبرى:</strong> حمزة، الكسائي، خلف العاشر.<br><strong>تقليل بخلف:</strong> ورش.<br><strong>فتح:</strong> الباقون.";
  const R_IH = "<strong>الكسائي وحده (وقفًا):</strong> إمالة هاء التأنيث.<br><strong>التسعة الباقون:</strong> الفتح.";

  const ITEMS = [
    { id: "j30-takwir", juz: 30, hizb: 59, quarterNum: 245, badge: "الجزء ٣٠ • سورة التكوير (١–٢٩)", title: "سورة التكوير ﴿إِذَا الشَّمْسُ كُوِّرَتْ﴾", surahRange: "التكوير: ١–٢٩", status: "ready", items: [
      { kind: "farsh", ayah: "التكوير: ٦", word: "﴿سُجِّرَتْ﴾", readings: "<strong>التخفيف:</strong> ابن كثير، أبو عمرو، يعقوب.<br><strong>التشديد:</strong> السبعة الباقون.", shatRef: "الشاطبية ١١٠٣", shatVerse: "وَخَفَّفَ حَقٌّ سُجِّرَتْ", durrahRef: "الدرة", durrahVerse: "وافق يعقوب أبا عمرو", key: "التخفيف لحق ويعقوب!" },
      { kind: "farsh", ayah: "التكوير: ٢٤", word: "﴿بِضَنِينٍ﴾", readings: "<strong>بالظاء (﴿بِظَنِينٍ﴾):</strong> ابن كثير، أبو عمرو، الكسائي، يعقوب.<br><strong>بالضاد:</strong> الستة الباقون.", shatRef: "الشاطبية ١١٠٤", shatVerse: "وَظَا بِضَنِينٍ حَقُّ رَاوٍ", durrahRef: "الدرة", durrahVerse: "وافق يعقوب أبا عمرو", key: "«حق راو» ويعقوب بالظاء!" },
      { kind: "idgham", ayah: "التكوير: ٢٧", word: "﴿ذِكْرٌ لِّلْعَالَمِينَ﴾", readings: "إدغام بلا غنة لجميع العشرة!", shatRef: S_LR, shatVerse: SV_LR, durrahRef: D_LR, durrahVerse: DV_LR, key: "لا غنة في اللام والراء اتفاقًا." },
      { kind: "imalah", ayah: "التكوير: ٢٣", word: "﴿رَآهُ﴾", readings: R_IY, shatRef: S_IY, shatVerse: SV_IY, durrahRef: D_IY, durrahVerse: DV_IY, key: "إمالة «رآه»!" }
    ]},
    { id: "j30-infitar", juz: 30, hizb: 59, quarterNum: 246, badge: "الجزء ٣٠ • سورة الانفطار (١–١٩)", title: "سورة الانفطار ﴿إِذَا السَّمَاءُ انفَطَرَتْ﴾", surahRange: "الانفطار: ١–١٩", status: "ready", items: [
      { kind: "farsh", ayah: "الانفطار: ٧", word: "﴿فَعَدَلَكَ﴾", readings: "<strong>التخفيف:</strong> الكوفيون وخلف.<br><strong>التشديد:</strong> الستة الباقون.", shatRef: "الشاطبية ١١٠٤", shatVerse: "وَخَفَّ فِي فَعَدَّلَكَ الْكُوفِي", durrahRef: "الدرة", durrahVerse: "وافق خلف حمزة", key: "تخفيف الكوفيين!" },
      { kind: "farsh", ayah: "الانفطار: ١٩", word: "﴿يَوْمَ لَا﴾", readings: "<strong>الرفع (﴿يَوْمُ﴾):</strong> ابن كثير، أبو عمرو، يعقوب.<br><strong>النصب:</strong> السبعة الباقون.", shatRef: "الشاطبية ١١٠٤", shatVerse: "وَحَقُّكَ يَوْمُ لَا", durrahRef: "الدرة", durrahVerse: "وافق يعقوب أبا عمرو", key: "الرفع لحق ويعقوب!" },
      { kind: "idgham", ayah: "الانفطار: ١٩", word: "﴿لِّنَفْسٍ﴾", readings: "إدغام ﴿لَا تَمْلِكُ نَفْسٌ لِّنَفْسٍ﴾ بلا غنة اتفاقًا!", shatRef: S_LR, shatVerse: SV_LR, durrahRef: D_LR, durrahVerse: DV_LR, key: "لا غنة في اللام اتفاقًا." }
    ]},
    { id: "j30-mutaffifin", juz: 30, hizb: 59, quarterNum: 247, badge: "الجزء ٣٠ • سورة المطففين (١–٣٦)", title: "سورة المطففين ﴿وَيْلٌ لِّلْمُطَفِّفِينَ﴾", surahRange: "المطففين: ١–٣٦", status: "ready", items: [
      { kind: "usul", ayah: "المطففين: ١٤", word: "﴿بَلْ ۜ رَانَ﴾", readings: "<strong>حفص:</strong> سكتة واجبة لطيفة!<br><strong>أبو عمرو، شعبة، حمزة، الكسائي، خلف:</strong> إدغام.<br><strong>الباقون:</strong> إظهار.", shatRef: "الشاطبية ٢٢٩", shatVerse: "وَسَكْتَةُ حَفْصٍ... بَلْ رَانَ", durrahRef: "الدرة ٣٧", durrahVerse: "الإدغام لخلف، والإظهار للباقين", key: "إحدى السكتات الأربع الواجبة لحفص!" },
      { kind: "farsh", ayah: "المطففين: ٢٦", word: "﴿خِتَامُهُ﴾", readings: "<strong>﴿خَاتَمُهُ﴾:</strong> الكسائي وحده!<br><strong>﴿خِتَامُهُ﴾:</strong> التسعة الباقون.", shatRef: "الشاطبية", shatVerse: "وَخِتَامُهُ بِفَتْحٍ وَقَدِّمْ مَدَّهُ رَاشِدًا", durrahRef: "الدرة", durrahVerse: "الجمهور بالكسر", key: "انفراد الكسائي!" },
      { kind: "farsh", ayah: "المطففين: ٣١", word: "﴿فَكِهِينَ﴾", readings: "<strong>القصر:</strong> حفص وحده!<br><strong>المد (﴿فَاكِهِينَ﴾):</strong> التسعة الباقون.", shatRef: "الشاطبية", shatVerse: "وَفِي فَاكِهِينَ اقْصُرْ عُلًا", durrahRef: "الدرة", durrahVerse: "الجمهور بالمد", key: "انفراد حفص!" },
      { kind: "idgham", ayah: "المطففين: ١", word: "﴿وَيْلٌ لِّلْمُطَفِّفِينَ﴾", readings: "إدغام التنوين في اللام بلا غنة لجميع العشرة!", shatRef: S_LR, shatVerse: SV_LR, durrahRef: D_LR, durrahVerse: DV_LR, key: "لا غنة في اللام اتفاقًا." }
    ]},
    { id: "j30-inshiqaq", juz: 30, hizb: 59, quarterNum: 248, badge: "الجزء ٣٠ • سورة الانشقاق (١–٢٥)", title: "سورة الانشقاق ﴿إِذَا السَّمَاءُ انشَقَّتْ﴾", surahRange: "الانشقاق: ١–٢٥", status: "ready", items: [
      { kind: "farsh", ayah: "الانشقاق: ١٢", word: "﴿وَيَصْلَىٰ﴾", readings: "<strong>﴿وَيُصَلَّىٰ﴾:</strong> نافع، ابن كثير، ابن عامر، الكسائي، أبو جعفر.<br><strong>﴿وَيَصْلَىٰ﴾:</strong> الخمسة الباقون.", shatRef: "الشاطبية", shatVerse: "يُصَلَّى ثَقِيلًا ضُمَّ عَمَّ رِضًا دَنَا", durrahRef: "الدرة", durrahVerse: "أبو جعفر بالتشديد كنافع", key: "تشديد اللام!" },
      { kind: "farsh", ayah: "الانشقاق: ١٩", word: "﴿لَتَرْكَبُنَّ﴾", readings: "<strong>فتح الباء:</strong> ابن كثير، حمزة، الكسائي، خلف.<br><strong>ضم الباء:</strong> الستة الباقون.", shatRef: "الشاطبية", shatVerse: "وَبَا تَرْكَبَنَّ اضْمُمْ حَيًا عَمَّ نُهَّلَا", durrahRef: "الدرة", durrahVerse: "وافق خلف حمزة", key: "فتح الباء!" },
      { kind: "idgham", ayah: "الانشقاق: ١", word: "﴿إِذَا السَّمَاءُ﴾", readings: "المد المتصل؛ وفي ﴿مِن طَبَقٍ﴾ إخفاء؛ وفي ﴿مِن رَّبِّهِ﴾ إدغام بلا غنة.", shatRef: S_LR, shatVerse: SV_LR, durrahRef: D_LR, durrahVerse: DV_LR, key: "لا غنة في اللام والراء اتفاقًا." }
    ]},
    { id: "j30-buruj", juz: 30, hizb: 59, quarterNum: 249, badge: "الجزء ٣٠ • سورة البروج (١–٢٢)", title: "سورة البروج ﴿وَالسَّمَاءِ ذَاتِ الْبُرُوجِ﴾", surahRange: "البروج: ١–٢٢", status: "ready", items: [
      { kind: "farsh", ayah: "البروج: ١٥", word: "﴿الْمَجِيدُ﴾", readings: "<strong>الخفض:</strong> حمزة، الكسائي، خلف.<br><strong>الرفع:</strong> السبعة الباقون.", shatRef: "الشاطبية", shatVerse: "وَهْوَ فِي الْمَجِيدِ شَفَا", durrahRef: "الدرة", durrahVerse: "وافق خلف حمزة", key: "الخفض لشفا وخلف!" },
      { kind: "farsh", ayah: "البروج: ٢٢", word: "﴿مَّحْفُوظٍ﴾", readings: "<strong>الرفع:</strong> نافع وحده!<br><strong>الخفض:</strong> التسعة الباقون.", shatRef: "الشاطبية", shatVerse: "وَمَحْفُوظٌ اخْفِضْ رَفْعَهُ خُصَّ", durrahRef: "الدرة", durrahVerse: "أبو جعفر بالخفض", key: "انفراد نافع!" },
      { kind: "idgham", ayah: "البروج: ٢٠", word: "﴿مِن وَرَائِهِم﴾", readings: "إدغام بلا غنة لخلف عن حمزة وخلف العاشر!", shatRef: S_G, shatVerse: SV_G, durrahRef: D_G, durrahVerse: DV_G, key: "ترك الغنة لخلف!" }
    ]},
    { id: "j30-tariq", juz: 30, hizb: 59, quarterNum: 250, badge: "الجزء ٣٠ • سورة الطارق (١–١٧)", title: "سورة الطارق ﴿وَالسَّمَاءِ وَالطَّارِقِ﴾", surahRange: "الطارق: ١–١٧", status: "ready", items: [
      { kind: "farsh", ayah: "الطارق: ٤", word: "﴿لَّمَّا عَلَيْهَا﴾", readings: "<strong>التشديد:</strong> ابن عامر، عاصم، حمزة، خلف.<br><strong>التخفيف:</strong> الستة الباقون.", shatRef: "الشاطبية (يس ٣٢)", shatVerse: "موضع التشديد والتخفيف في «لمّا»", durrahRef: "الدرة", durrahVerse: "وافق كلٌّ أصله", key: "تشديد «لما»!" },
      { kind: "idgham", ayah: "الطارق: ٦", word: "﴿مِن مَّاءٍ﴾", readings: "إدغام بغنة حركتين لجميع العشرة!", shatRef: S_G, shatVerse: SV_G, durrahRef: D_G, durrahVerse: DV_G, key: "الغنة في الميم اتفاقًا." }
    ]},
    { id: "j30-ala", juz: 30, hizb: 60, quarterNum: 251, badge: "الجزء ٣٠ • سورة الأعلى (١–١٩)", title: "سورة الأعلى ﴿سَبِّحِ اسْمَ رَبِّكَ الْأَعْلَى﴾", surahRange: "الأعلى: ١–١٩", status: "ready", items: [
      { kind: "farsh", ayah: "الأعلى: ١٦", word: "﴿تُؤْثِرُونَ﴾", readings: "<strong>الياء (﴿يُؤْثِرُونَ﴾):</strong> أبو عمرو وحده!<br><strong>التاء:</strong> التسعة الباقون.", shatRef: "الشاطبية", shatVerse: "الياء لأبي عمرو وحده", durrahRef: "الدرة", durrahVerse: "يعقوب بالتاء", key: "انفراد أبي عمرو!" },
      { kind: "idgham", ayah: "الأعلى: ١٠", word: "﴿مَن يَخْشَىٰ﴾", readings: "إدغام بلا غنة لخلف عن حمزة وخلف العاشر!", shatRef: S_G, shatVerse: SV_G, durrahRef: D_G, durrahVerse: DV_G, key: "ترك الغنة لخلف!" },
      { kind: "imalah", ayah: "الأعلى: ١", word: "﴿الْأَعْلَى﴾", readings: R_IY, shatRef: S_IY, shatVerse: SV_IY, durrahRef: D_IY, durrahVerse: DV_IY, key: "رؤوس آي الأعلى!" }
    ]},
    { id: "j30-ghashiyah", juz: 30, hizb: 60, quarterNum: 252, badge: "الجزء ٣٠ • سورة الغاشية (١–٢٦)", title: "سورة الغاشية ﴿هَلْ أَتَاكَ حَدِيثُ الْغَاشِيَةِ﴾", surahRange: "الغاشية: ١–٢٦", status: "ready", items: [
      { kind: "farsh", ayah: "الغاشية: ٤", word: "﴿تَصْلَىٰ﴾", readings: "<strong>ضم التاء:</strong> ابن كثير، أبو عمرو، شعبة، يعقوب.<br><strong>فتح التاء:</strong> الستة الباقون.", shatRef: "الشاطبية", shatVerse: "ضم التاء لحق وشعبة", durrahRef: "الدرة", durrahVerse: "وافق يعقوب أبا عمرو", key: "ضم التاء!" },
      { kind: "farsh", ayah: "الغاشية: ٢٢", word: "﴿بِمُصَيْطِرٍ﴾", readings: "الصاد الخالصة لحفص وخلف العاشر والجمهور!", shatRef: "الشاطبية", shatVerse: "الصاد الخالصة", durrahRef: "الدرة", durrahVerse: "وَالصَّادُ فِي بِمُصَيْطِرٍ مَعَ الْجَمْعِ فِدْ", key: "الصاد الخالصة لخلف العاشر!" },
      { kind: "imalah", ayah: "الغاشية: ١", word: "﴿الْغَاشِيَةِ﴾", readings: R_IH, shatRef: S_IH, shatVerse: SV_IH, durrahRef: D_IN, durrahVerse: DV_IN, key: "هاء التأنيث وقفًا للكسائي!" }
    ]},
    { id: "j30-fajr", juz: 30, hizb: 60, quarterNum: 253, badge: "الجزء ٣٠ • سورة الفجر (١–٣٠)", title: "سورة الفجر ﴿وَالْفَجْرِ ۝ وَلَيَالٍ عَشْرٍ﴾", surahRange: "الفجر: ١–٣٠", status: "ready", items: [
      { kind: "farsh", ayah: "الفجر: ١٧–٢٠", word: "﴿تُكْرِمُونَ﴾", readings: "<strong>الغيب (بالياء في الأربعة):</strong> أبو عمرو، يعقوب.<br><strong>الخطاب:</strong> الثمانية الباقون.", shatRef: "الشاطبية", shatVerse: "الغيب لأبي عمرو", durrahRef: "الدرة", durrahVerse: "وافق يعقوب أبا عمرو", key: "الأربعة بالياء!" },
      { kind: "farsh", ayah: "الفجر: ٢٥–٢٦", word: "﴿يُعَذِّبُ﴾", readings: "<strong>مجهول (فتح الذال والثاء):</strong> الكسائي، يعقوب.<br><strong>معلوم:</strong> الثمانية الباقون.", shatRef: "الشاطبية", shatVerse: "البناء للمفعول للكسائي", durrahRef: "الدرة", durrahVerse: "وافق يعقوب الكسائي", key: "وكذا ﴿يُوثِقُ﴾ ٢٦!" },
      { kind: "idgham", ayah: "الفجر: ٣٠", word: "﴿فِي عِبَادِي﴾", readings: "إدغام ﴿مَلِكٌ لَّا﴾ / ﴿بَل لَّا﴾ (١٧): إدغام مثلين صغير اتفاقًا!", shatRef: S_LR, shatVerse: SV_LR, durrahRef: D_LR, durrahVerse: DV_LR, key: "إدغام لام «بل» في اللام!" }
    ]},
    { id: "j30-balad", juz: 30, hizb: 60, quarterNum: 254, badge: "الجزء ٣٠ • سورة البلد (١–٢٠)", title: "سورة البلد ﴿لَا أُقْسِمُ بِهَٰذَا الْبَلَدِ﴾", surahRange: "البلد: ١–٢٠", status: "ready", items: [
      { kind: "farsh", ayah: "البلد: ١٣", word: "﴿فَكُّ رَقَبَةٍ﴾", readings: "<strong>فعل ماضٍ:</strong> ابن كثير، أبو عمرو، الكسائي، يعقوب.<br><strong>مصدر:</strong> الستة الباقون.", shatRef: "الشاطبية", shatVerse: "فكّ رقبةً لحق والكسائي", durrahRef: "الدرة", durrahVerse: "وافق يعقوب أبا عمرو", key: "فعل ماضٍ مقابل مصدر!" },
      { kind: "farsh", ayah: "البلد: ٢٠", word: "﴿مُّؤْصَدَةٌ﴾", readings: "<strong>الإبدال (﴿مُوصَدَةٌ﴾):</strong> أبو عمرو، حفص، حمزة، الكسائي، أبو جعفر، ورش.<br><strong>الهمز:</strong> الباقون.", shatRef: "الشاطبية", shatVerse: "وَمُؤْصَدَةٌ", durrahRef: "الدرة", durrahVerse: "أبو جعفر بالإبدال", key: "هنا والهمزة ٨!" },
      { kind: "imalah", ayah: "البلد: ٢٠", word: "﴿مُّؤْصَدَةٌ﴾", readings: R_IH, shatRef: S_IH, shatVerse: SV_IH, durrahRef: D_IN, durrahVerse: DV_IN, key: "هاء التأنيث وقفًا للكسائي!" }
    ]},
    { id: "j30-shams", juz: 30, hizb: 60, quarterNum: 255, badge: "الجزء ٣٠ • سورة الشمس (١–١٥)", title: "سورة الشمس ﴿وَالشَّمْسِ وَضُحَاهَا﴾", surahRange: "الشمس: ١–١٥", status: "ready", items: [
      { kind: "farsh", ayah: "الشمس: ١٥", word: "﴿وَلَا يَخَافُ﴾", readings: "<strong>بالفاء (﴿فَلَا﴾):</strong> نافع، ابن عامر، أبو جعفر.<br><strong>بالواو:</strong> السبعة الباقون.", shatRef: "الشاطبية", shatVerse: "فَلَا يَخَافُ لعمّ", durrahRef: "الدرة", durrahVerse: "وافق أبو جعفر نافعًا", key: "بالفاء لنافع وابن عامر وأبي جعفر!" },
      { kind: "imalah", ayah: "الشمس: ١", word: "﴿وَضُحَاهَا﴾", readings: R_IY, shatRef: S_IY, shatVerse: SV_IY, durrahRef: D_IY, durrahVerse: DV_IY, key: "رؤوس آي الشمس!" }
    ]},
    { id: "j30-layl", juz: 30, hizb: 60, quarterNum: 256, badge: "الجزء ٣٠ • سورة الليل (١–٢١)", title: "سورة الليل ﴿وَاللَّيْلِ إِذَا يَغْشَىٰ﴾", surahRange: "الليل: ١–٢١", status: "ready", items: [
      { kind: "farsh", ayah: "الليل: ١٤", word: "﴿تَلَظَّىٰ﴾", readings: "<strong>البزي (وصلًا):</strong> تشديد التاء (﴿نَارًا تَّلَظَّىٰ﴾).<br><strong>الباقون:</strong> تخفيف.", shatRef: "الشاطبية", shatVerse: "تشديد التاء للبزي وصلًا", durrahRef: "الدرة", durrahVerse: "الجمهور بالتخفيف", key: "وصل البزي!" },
      { kind: "imalah", ayah: "الليل: ١", word: "﴿يَغْشَىٰ﴾", readings: R_IY, shatRef: S_IY, shatVerse: SV_IY, durrahRef: D_IY, durrahVerse: DV_IY, key: "رؤوس آي الليل!" }
    ]},
    { id: "j30-duha", juz: 30, hizb: 60, quarterNum: 257, badge: "الجزء ٣٠ • سورة الضحى (١–١١) — بداية التكبير!", title: "سورة الضحى ﴿وَالضُّحَىٰ ۝ وَاللَّيْلِ إِذَا سَجَىٰ﴾", surahRange: "الضحى: ١–١١", status: "ready", items: [
      { kind: "usul", ayah: "الضحى: ١١", word: "التكبير", readings: "بداية التكبير عند البزي من آخر سورة الضحى!", shatRef: "الشاطبية ١١٢٨", shatVerse: "وَقَالَ بِهِ الْبَزِّيُّ مِنْ آخِرِ الضُّحَى", durrahRef: "الدرة", durrahVerse: "بداية التكبير للمكيين", key: "أول مواضع التكبير في الشاطبية!" },
      { kind: "imalah", ayah: "الضحى: ١", word: "﴿وَالضُّحَىٰ﴾", readings: R_IY, shatRef: S_IY, shatVerse: SV_IY, durrahRef: D_IY, durrahVerse: DV_IY, key: "رؤوس آي الضحى!" }
    ]},
    { id: "j30-sharh", juz: 30, hizb: 60, quarterNum: 258, badge: "الجزء ٣٠ • سورة الشرح (١–٨)", title: "سورة الشرح ﴿أَلَمْ نَشْرَحْ لَكَ صَدْرَكَ﴾", surahRange: "الشرح: ١–٨", status: "ready", items: [
      { kind: "usul", ayah: "الشرح: ٨", word: "التكبير", readings: "يُكبّر المكيون في ختام السورة؛ وتراجع راء ﴿الْعُسْرِ﴾ لورش.", shatRef: "الشاطبية ١١٢٨", shatVerse: "وَقَالَ بِهِ الْبَزِّيُّ مِنْ آخِرِ الضُّحَى", durrahRef: "الدرة", durrahVerse: "أصول التكبير", key: "لا خلاف فرشي في الشرح!" }
    ]},
    { id: "j30-tin", juz: 30, hizb: 60, quarterNum: 259, badge: "الجزء ٣٠ • سورة التين (١–٨)", title: "سورة التين ﴿وَالتِّينِ وَالزَّيْتُونِ﴾", surahRange: "التين: ١–٨", status: "ready", items: [
      { kind: "usul", ayah: "التين: ٣", word: "﴿الْأَمِينِ﴾", readings: "النقل لورش والسكت لخلف عن حمزة!", shatRef: S_TR, shatVerse: SV_TR, durrahRef: D_TR, durrahVerse: DV_TR, key: "لا خلاف فرشي في التين!" }
    ]},
    { id: "j30-alaq", juz: 30, hizb: 60, quarterNum: 260, badge: "الجزء ٣٠ • سورة العلق (١–١٩)", title: "سورة العلق ﴿اقْرَأْ بِاسْمِ رَبِّكَ﴾", surahRange: "العلق: ١–١٩", status: "ready", items: [
      { kind: "idgham", ayah: "العلق: ٧", word: "﴿أَن رَّآهُ﴾", readings: "إدغام النون الساكنة في الراء بلا غنة لجميع القراء العشرة!", shatRef: S_LR, shatVerse: SV_LR, durrahRef: D_LR, durrahVerse: DV_LR, key: "لا غنة في الراء اتفاقًا." },
      { kind: "imalah", ayah: "العلق: ٧", word: "﴿رَّآهُ﴾", readings: R_IY, shatRef: S_IY, shatVerse: SV_IY, durrahRef: D_IY, durrahVerse: DV_IY, key: "إمالة «رآه» الكبرى!" }
    ]},
    { id: "j30-qadr", juz: 30, hizb: 60, quarterNum: 261, badge: "الجزء ٣٠ • سورة القدر (١–٥)", title: "سورة القدر ﴿إِنَّا أَنزَلْنَاهُ فِي لَيْلَةِ الْقَدْرِ﴾", surahRange: "القدر: ١–٥", status: "ready", items: [
      { kind: "usul", ayah: "القدر: ٣", word: "﴿مِنْ أَلْفِ﴾", readings: "النقل لورش والسكت لخلف عن حمزة!", shatRef: S_TR, shatVerse: SV_TR, durrahRef: D_TR, durrahVerse: DV_TR, key: "النقل والسكت في «من ألف»!" }
    ]},
    { id: "j30-bayyinah", juz: 30, hizb: 60, quarterNum: 262, badge: "الجزء ٣٠ • سورة البينة (١–٨)", title: "سورة البينة ﴿لَمْ يَكُنِ الَّذِينَ كَفَرُوا﴾", surahRange: "البينة: ١–٨", status: "ready", items: [
      { kind: "farsh", ayah: "البينة: ٦–٧", word: "﴿الْبَرِيَّةِ﴾", readings: "<strong>الهمز (﴿الْبَرِيئَةِ﴾):</strong> نافع، أبو جعفر، ابن ذكوان (بخلف).<br><strong>بلا همز:</strong> الباقون.", shatRef: "الشاطبية", shatVerse: "همز «البرية» لنافع وابن ذكوان", durrahRef: "الدرة", durrahVerse: "أبو جعفر بالهمز كنافع", key: "قراءة «البريئة»!" }
    ]},
    { id: "j30-zalzalah", juz: 30, hizb: 60, quarterNum: 263, badge: "الجزء ٣٠ • سورة الزلزلة (١–٨)", title: "سورة الزلزلة ﴿إِذَا زُلْزِلَتِ الْأَرْضُ﴾", surahRange: "الزلزلة: ١–٨", status: "ready", items: [
      { kind: "farsh", ayah: "الزلزلة: ٧–٨", word: "﴿يَرَهُ﴾", readings: "<strong>إسكان الهاء:</strong> هشام (وجه).<br><strong>صلة الضم:</strong> التسعة الباقون.", shatRef: "الشاطبية (هاء الكناية)", shatVerse: "إسكان الهاء لهشام", durrahRef: "الدرة", durrahVerse: "الصلة للجمهور", key: "الموضعان في ٧ و٨!" },
      { kind: "idgham", ayah: "الزلزلة: ٧", word: "﴿فَمَن يَعْمَلْ﴾", readings: "إدغام بلا غنة لخلف عن حمزة وخلف العاشر!", shatRef: S_G, shatVerse: SV_G, durrahRef: D_G, durrahVerse: DV_G, key: "ترك الغنة لخلف!" }
    ]},
    { id: "j30-adiyat", juz: 30, hizb: 60, quarterNum: 264, badge: "الجزء ٣٠ • سورة العاديات (١–١١)", title: "سورة العاديات ﴿وَالْعَادِيَاتِ ضَبْحًا﴾", surahRange: "العاديات: ١–١١", status: "ready", items: [
      { kind: "idgham", ayah: "العاديات: ١١", word: "﴿يَوْمَئِذٍ لَّخَبِيرٌ﴾", readings: "إدغام التنوين في اللام بلا غنة لجميع القراء العشرة!", shatRef: S_LR, shatVerse: SV_LR, durrahRef: D_LR, durrahVerse: DV_LR, key: "لا غنة في اللام اتفاقًا." }
    ]},
    { id: "j30-qariah", juz: 30, hizb: 60, quarterNum: 265, badge: "الجزء ٣٠ • سورة القارعة (١–١١)", title: "سورة القارعة ﴿الْقَارِعَةُ ۝ مَا الْقَارِعَةُ﴾", surahRange: "القارعة: ١–١١", status: "ready", items: [
      { kind: "usul", ayah: "القارعة: ١٠", word: "﴿مَاهِيَهْ﴾", readings: "<strong>يعقوب وحفص:</strong> إثبات هاء السكت وصلًا ووقفًا!<br><strong>حمزة والكسائي:</strong> حذفها وصلًا وإثباتها وقفًا.", shatRef: "الشاطبية (المرسوم)", shatVerse: "هاء السكت في «ماهيه»", durrahRef: "الدرة (المرسوم)", durrahVerse: "إثبات يعقوب وصلًا ووقفًا", key: "إحدى هاءات السكت الشهيرة!" },
      { kind: "imalah", ayah: "القارعة: ١", word: "﴿الْقَارِعَةُ﴾", readings: R_IH, shatRef: S_IH, shatVerse: SV_IH, durrahRef: D_IN, durrahVerse: DV_IN, key: "هاء التأنيث وقفًا للكسائي!" }
    ]},
    { id: "j30-takathur", juz: 30, hizb: 60, quarterNum: 266, badge: "الجزء ٣٠ • سورة التكاثر (١–٨)", title: "سورة التكاثر ﴿أَلْهَاكُمُ التَّكَاثُرُ﴾", surahRange: "التكاثر: ١–٨", status: "ready", items: [
      { kind: "usul", ayah: "التكاثر: ٨", word: "﴿يَوْمَئِذٍ عَنِ﴾", readings: "إظهار حلقي عند العين لجميع القراء العشرة اتفاقًا!", shatRef: S_LR, shatVerse: SV_LR, durrahRef: D_LR, durrahVerse: DV_LR, key: "الإظهار الحلقي عند العين." }
    ]},
    { id: "j30-asr", juz: 30, hizb: 60, quarterNum: 267, badge: "الجزء ٣٠ • سورة العصر (١–٣)", title: "سورة العصر ﴿وَالْعَصْرِ ۝ إِنَّ الْإِنسَانَ﴾", surahRange: "العصر: ١–٣", status: "ready", items: [
      { kind: "usul", ayah: "العصر: ٢", word: "﴿الْإِنسَانَ﴾", readings: "النقل لورش والسكت لخلف عن حمزة!", shatRef: S_TR, shatVerse: SV_TR, durrahRef: D_TR, durrahVerse: DV_TR, key: "النقل والسكت في «الإنسان»!" }
    ]},
    { id: "j30-humazah", juz: 30, hizb: 60, quarterNum: 268, badge: "الجزء ٣٠ • سورة الهمزة (١–٩)", title: "سورة الهمزة ﴿وَيْلٌ لِّكُلِّ هُمَزَةٍ لُّمَزَةٍ﴾", surahRange: "الهمزة: ١–٩", status: "ready", items: [
      { kind: "farsh", ayah: "الهمزة: ٨", word: "﴿مُّؤْصَدَةٌ﴾", readings: "الإبدال لأبي عمرو وحفص وحمزة والكسائي وأبي جعفر وورش!", shatRef: "الشاطبية", shatVerse: "وَمُؤْصَدَةٌ", durrahRef: "الدرة", durrahVerse: "أبو جعفر بالإبدال", key: "الموضع الثاني (مع البلد ٢٠)!" },
      { kind: "farsh", ayah: "الهمزة: ٩", word: "﴿عَمَدٍ﴾", readings: "<strong>﴿عُمُدٍ﴾ (ضمتان):</strong> شعبة، حمزة، الكسائي، خلف.<br><strong>﴿عَمَدٍ﴾ (فتحتان):</strong> الستة الباقون.", shatRef: "الشاطبية", shatVerse: "ضم العين والميم لصحبة وخلف", durrahRef: "الدرة", durrahVerse: "وافق خلف حمزة", key: "ضمتان في «عمد»!" },
      { kind: "idgham", ayah: "الهمزة: ١", word: "﴿وَيْلٌ لِّكُلِّ﴾", readings: "إدغام التنوين في اللام بلا غنة لجميع العشرة!", shatRef: S_LR, shatVerse: SV_LR, durrahRef: D_LR, durrahVerse: DV_LR, key: "لا غنة في اللام اتفاقًا." }
    ]},
    { id: "j30-fil", juz: 30, hizb: 60, quarterNum: 269, badge: "الجزء ٣٠ • سورة الفيل (١–٥)", title: "سورة الفيل ﴿أَلَمْ تَرَ كَيْفَ فَعَلَ رَبُّكَ﴾", surahRange: "الفيل: ١–٥", status: "ready", items: [
      { kind: "idgham", ayah: "الفيل: ٤", word: "﴿بِحِجَارَةٍ مِّن﴾", readings: "إدغام التنوين في الميم بغنة حركتين لجميع العشرة!", shatRef: S_G, shatVerse: SV_G, durrahRef: D_G, durrahVerse: DV_G, key: "الغنة في الميم اتفاقًا." }
    ]},
    { id: "j30-quraysh", juz: 30, hizb: 60, quarterNum: 270, badge: "الجزء ٣٠ • سورة قريش (١–٤)", title: "سورة قريش ﴿لِإِيلَافِ قُرَيْشٍ﴾", surahRange: "قريش: ١–٤", status: "ready", items: [
      { kind: "farsh", ayah: "قريش: ١", word: "﴿لِإِيلَافِ﴾", readings: "<strong>حذف الياء (﴿لِإِلَافِ﴾):</strong> أبو جعفر (وابن عامر بخلف)!<br><strong>إثباتها:</strong> الجمهور.", shatRef: "الشاطبية", shatVerse: "حذف الياء لابن عامر بخلف", durrahRef: "الدرة", durrahVerse: "أبو جعفر بحذف الياء", key: "قراءة «لإلاف قريش»!" }
    ]},
    { id: "j30-maun", juz: 30, hizb: 60, quarterNum: 271, badge: "الجزء ٣٠ • سورة الماعون (١–٧)", title: "سورة الماعون ﴿أَرَأَيْتَ الَّذِي يُكَذِّبُ بِالدِّينِ﴾", surahRange: "الماعون: ١–٧", status: "ready", items: [
      { kind: "usul", ayah: "الماعون: ١", word: "﴿أَرَأَيْتَ﴾", readings: "<strong>الكسائي:</strong> حذف الهمزة الثانية (﴿أَرَيْتَ﴾).<br><strong>ورش وأبو جعفر:</strong> التسهيل.<br><strong>الباقون:</strong> التحقيق.", shatRef: "الشاطبية (الهمز)", shatVerse: "حذف همزة «أرأيت» للكسائي", durrahRef: "الدرة", durrahVerse: "أبو جعفر بالتسهيل", key: "حذف الكسائي في الكل!" }
    ]},
    { id: "j30-kawthar", juz: 30, hizb: 60, quarterNum: 272, badge: "الجزء ٣٠ • سورة الكوثر (١–٣)", title: "سورة الكوثر ﴿إِنَّا أَعْطَيْنَاكَ الْكَوْثَرَ﴾", surahRange: "الكوثر: ١–٣", status: "ready", items: [
      { kind: "usul", ayah: "الكوثر: ٣", word: "﴿الْأَبْتَرُ﴾", readings: "النقل لورش والسكت لخلف عن حمزة!", shatRef: S_TR, shatVerse: SV_TR, durrahRef: D_TR, durrahVerse: DV_TR, key: "النقل والسكت في «الأبتر»!" }
    ]},
    { id: "j30-kafirun", juz: 30, hizb: 60, quarterNum: 273, badge: "الجزء ٣٠ • سورة الكافرون (١–٦)", title: "سورة الكافرون ﴿قُلْ يَا أَيُّهَا الْكَافِرُونَ﴾", surahRange: "الكافرون: ١–٦", status: "ready", items: [
      { kind: "farsh", ayah: "الكافرون: ٦", word: "﴿وَلِيَ دِينِ﴾", readings: "<strong>فتح الياء:</strong> نافع، ابن عامر، حفص، أبو جعفر.<br><strong>إسكان الياء:</strong> الستة الباقون.", shatRef: "الشاطبية (ياءات الإضافة)", shatVerse: "فتح ياء «ولي دين»", durrahRef: "الدرة", durrahVerse: "أبو جعفر بالفتح", key: "ياء الإضافة في «ولي دين»!" }
    ]},
    { id: "j30-nasr", juz: 30, hizb: 60, quarterNum: 274, badge: "الجزء ٣٠ • سورة النصر (١–٣)", title: "سورة النصر ﴿إِذَا جَاءَ نَصْرُ اللَّهِ وَالْفَتْحُ﴾", surahRange: "النصر: ١–٣", status: "ready", items: [
      { kind: "imalah", ayah: "النصر: ١", word: "﴿جَاءَ﴾", readings: "<strong>إمالة كبرى:</strong> حمزة، ابن ذكوان، خلف العاشر.<br><strong>فتح:</strong> السبعة الباقون (ولا تقليل لورش في «جاء»!).", shatRef: "الشاطبية ٣٢٠", shatVerse: "وَحَاقَ وَزَاغُوا جَاءَ شَاءَ وَزَادَ فُزْ * وَجَاءَ ابْنُ ذَكْوَانٍ وَفِي شَاءَ مَيَّلَا", durrahRef: "الدرة ٤٣", durrahVerse: "وَبِالْفَتْحِ قَهَّارَ الْبَوَارِ ضِعَافَ مَعْ * عَيْنَ الثُّلَاثِي رَانَ شَا جَاءَ مَيِّلَا", key: "إمالة الألف في «جاء» لثلاثة فقط!" }
    ]},
    { id: "j30-masad", juz: 30, hizb: 60, quarterNum: 275, badge: "الجزء ٣٠ • سورة المسد (١–٥)", title: "سورة المسد ﴿تَبَّتْ يَدَا أَبِي لَهَبٍ وَتَبَّ﴾", surahRange: "المسد: ١–٥", status: "ready", items: [
      { kind: "farsh", ayah: "المسد: ٤", word: "﴿حَمَّالَةَ الْحَطَبِ﴾", readings: "<strong>الرفع (﴿حَمَّالَةُ﴾):</strong> عاصم وحده!<br><strong>النصب:</strong> التسعة الباقون.", shatRef: "الشاطبية", shatVerse: "رفع «حمّالةُ» لعاصم وحده", durrahRef: "الدرة", durrahVerse: "الجمهور بالنصب", key: "انفراد عاصم بالرفع!" },
      { kind: "idgham", ayah: "المسد: ١", word: "﴿لَهَبٍ وَتَبَّ﴾", readings: "إدغام التنوين في الواو بلا غنة لخلف عن حمزة وخلف العاشر!", shatRef: S_G, shatVerse: SV_G, durrahRef: D_G, durrahVerse: DV_G, key: "ترك الغنة لخلف مع الواو!" }
    ]},
    { id: "j30-ikhlas", juz: 30, hizb: 60, quarterNum: 276, badge: "الجزء ٣٠ • سورة الإخلاص (١–٤)", title: "سورة الإخلاص ﴿قُلْ هُوَ اللَّهُ أَحَدٌ﴾", surahRange: "الإخلاص: ١–٤", status: "ready", items: [
      { kind: "farsh", ayah: "الإخلاص: ٤", word: "﴿كُفُوًا﴾", readings: "<strong>حفص:</strong> ﴿كُفُوًا﴾ (ضم + واو).<br><strong>حمزة:</strong> ﴿كُفُؤًا﴾ (ضم + همز).<br><strong>الباقون:</strong> إسكان الفاء.", shatRef: "الشاطبية", shatVerse: "قراءات «كفوًا» الثلاث", durrahRef: "الدرة", durrahVerse: "وافق كلٌّ أصله", key: "انفراد حفص بـ «كُفُوًا»!" }
    ]},
    { id: "j30-falaq", juz: 30, hizb: 60, quarterNum: 277, badge: "الجزء ٣٠ • سورة الفلق (١–٥)", title: "سورة الفلق ﴿قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ﴾", surahRange: "الفلق: ١–٥", status: "ready", items: [
      { kind: "usul", ayah: "الفلق: ٥", word: "التكبير", readings: "يُكبّر المكيون في ختام الفلق قبل سورة الناس!", shatRef: "الشاطبية ١١٢٨", shatVerse: "وَقَالَ بِهِ الْبَزِّيُّ مِنْ آخِرِ الضُّحَى", durrahRef: "الدرة", durrahVerse: "التكبير للمكيين", key: "ما قبل الختم!" }
    ]},
    { id: "j30-nas", juz: 30, hizb: 60, quarterNum: 278, badge: "الجزء ٣٠ • سورة الناس (١–٦) — ختام القرآن الكريم ١١٤/١١٤!!", title: "سورة الناس ﴿قُلْ أَعُوذُ بِرَبِّ النَّاسِ﴾", surahRange: "الناس: ١–٦", status: "ready", items: [
      { kind: "usul", ayah: "الناس: ٦", word: "ختام التكبير", readings: "إذا كبّروا في آخر الناس أردفوا مع الحمد (الفاتحة) وأوائل البقرة حتى ﴿الْمُفْلِحُونَ﴾!", shatRef: "الشاطبية ١١٢٧", shatVerse: "إِذَا كَبَّرُوا فِي آخِرِ النَّاسِ أَرْدَفُوا * مَعَ الْحَمْدِ حَتَّى الْمُفْلِحُونَ تَوَسُّلَا", durrahRef: "الدرة", durrahVerse: "الحمد لله الذي بنعمته تتم الصالحات!", key: "تم بحمد الله إتمام القرآن الكريم كاملًا (١١٤/١١٤ سورة)!" }
    ]}
  ];

  ITEMS.forEach(q => window.SD_BUHUR_QUARTERS.push(q));
})();
