/* =====================================================================
   البحور الزاخرة — الجزء ٢٩ كاملًا (جزء تبارك: الملك ← المرسلات)
   ١١ ربعًا (الأرباع ٢٣١–٢٤١ — ربع لكل سورة كاملة!)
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
      id: "j29-mulk", juz: 29, hizb: 57, quarterNum: 231,
      badge: "الجزء ٢٩ • الحزب ٥٧ • سورة الملك كاملةً",
      title: "سورة الملك ﴿تَبَارَكَ الَّذِي بِيَدِهِ الْمُلْكُ﴾",
      surahRange: "الملك: ١–٣٠", status: "ready",
      items: [
        { kind: "farsh", ayah: "الملك: ٣", word: "﴿تَفَاوُتٍ﴾", readings: "<strong>﴿تَفَوُّتٍ﴾:</strong> حمزة، الكسائي، خلف العاشر.<br><strong>﴿تَفَاوُتٍ﴾:</strong> السبعة الباقون.", shatRef: "الشاطبية (الملك ٣)", shatVerse: "تَفَوُّتٍ لحمزة والكسائي", durrahRef: "الدرة (الملك ٣)", durrahVerse: "تَفَاوُتٍ فِدْ", key: "تشديد الواو بلا ألف!" },
        { kind: "farsh", ayah: "الملك: ١١", word: "﴿فَسُحْقًا﴾", readings: "<strong>ضم الحاء (﴿فَسُحُقًا﴾):</strong> الكسائي وحده!<br><strong>سكون الحاء:</strong> التسعة الباقون.", shatRef: "الشاطبية (الملك ١١)", shatVerse: "فَسُحْقًا سُكُونًا ضُمَّ مَعْ غَيْبِ يَعْلَمُونَ مَنْ رُضْ", durrahRef: "الدرة (موافقة الأصول)", durrahVerse: "سكت ابن الجزري فوافق الثلاثة الإسكان", key: "انفراد الكسائي!" },
        { kind: "usul", ayah: "الملك: ١٦", word: "﴿أَأَمِنتُم﴾", readings: "إبدال الهمزة الأولى واوًا وصلًا لقنبل مع أصول الهمزتين من كلمة!", shatRef: "الشاطبية (الملك ١٦)", shatVerse: "وَفِي الْوَصْلِ الْأُولَى قُنْبُلٌ وَاوًا ابْدَلَا", durrahRef: "الدرة ٢٣", durrahVerse: "أبو جعفر بالتسهيل والإدخال", key: "تحرير قنبل وصلًا!" },
        { kind: "idgham", ayah: "الملك: ١٩", word: "﴿مِن دُونِ﴾", readings: "الإدغام بلا غنة في <strong>﴿مِن رَّبِّهِم﴾</strong> (٦) لجميع القراء العشرة!", shatRef: S_LR, shatVerse: SV_LR, durrahRef: D_LR, durrahVerse: DV_LR, key: "لا غنة في اللام والراء اتفاقًا." },
        { kind: "imalah", ayah: "الملك: ٢٢", word: "﴿أَهْدَىٰ﴾", readings: R_IM_YA, shatRef: S_IM_YA, shatVerse: SV_IM_YA, durrahRef: D_IM_YA, durrahVerse: DV_IM_YA, key: "ذات ياء!" }
      ]
    },
    {
      id: "j29-qalam", juz: 29, hizb: 57, quarterNum: 232,
      badge: "الجزء ٢٩ • الحزب ٥٧ • سورة القلم كاملةً",
      title: "سورة القلم ﴿ن ۚ وَالْقَلَمِ وَمَا يَسْطُرُونَ﴾",
      surahRange: "القلم: ١–٥٢", status: "ready",
      items: [
        { kind: "idgham", ayah: "القلم: ١", word: "﴿ن ۚ وَالْقَلَمِ﴾", readings: "الإظهار: ابن كثير، ابن عامر، عاصم، أبو جعفر، يعقوب؛ الإدغام بغنة: نافع، أبو عمرو، الكسائي، خلاد؛ بلا غنة: خلف عن حمزة وخلف العاشر!", shatRef: "الشاطبية ٣٠٩", shatVerse: "وَيَسْ وَنُونٍ إِظْهَارُ حَفْصٍ وَمَعْهُمُو", durrahRef: "الدرة ٤١", durrahVerse: "الإظهار لأبي جعفر ويعقوب، والإدغام بلا غنة لخلف", key: "أهم مسألة في سورة القلم!" },
        { kind: "imalah", ayah: "القلم: ١٧", word: "﴿الْجَنَّةِ﴾", readings: R_IM_HA, shatRef: S_IM_HA, shatVerse: SV_IM_HA, durrahRef: D_IM_NO, durrahVerse: DV_IM_NO, key: "هاء التأنيث وقفًا للكسائي!" }
      ]
    },
    {
      id: "j29-haqqah", juz: 29, hizb: 57, quarterNum: 233,
      badge: "الجزء ٢٩ • الحزب ٥٧ • سورة الحاقة كاملةً",
      title: "سورة الحاقة ﴿الْحَاقَّةُ ۝ مَا الْحَاقَّةُ﴾",
      surahRange: "الحاقة: ١–٥٢", status: "ready",
      items: [
        { kind: "usul", ayah: "الحاقة: ٢٨–٢٩", word: "﴿مَالِيَهْ ۝ هَلَكَ﴾", readings: "<strong>حفص (وصلًا):</strong> وجهان — السكت اللطيف مع الإظهار (مقدّم)، والإدغام الكامل!<br><strong>يعقوب:</strong> إثبات هاءات السكت وصلًا ووقفًا.", shatRef: "الشاطبية (الوقف على المرسوم)", shatVerse: "وجه السكت والإدغام في «ماليه هلك»", durrahRef: "الدرة (باب الوقف على المرسوم)", durrahVerse: "إثبات يعقوب هاء السكت وصلًا ووقفًا", key: "من أشهر سكتات حفص الاختيارية!" },
        { kind: "idgham", ayah: "الحاقة: ٤٣", word: "﴿مِّن رَّبِّ الْعَالَمِينَ﴾", readings: "إدغام النون الساكنة في الراء بلا غنة لجميع القراء العشرة!", shatRef: S_LR, shatVerse: SV_LR, durrahRef: D_LR, durrahVerse: DV_LR, key: "لا غنة في اللام والراء اتفاقًا!" },
        { kind: "imalah", ayah: "الحاقة: ١", word: "﴿الْحَاقَّةُ﴾", readings: R_IM_HA, shatRef: S_IM_HA, shatVerse: SV_IM_HA, durrahRef: D_IM_NO, durrahVerse: DV_IM_NO, key: "هاء التأنيث وقفًا للكسائي!" }
      ]
    },
    {
      id: "j29-maarij", juz: 29, hizb: 57, quarterNum: 234,
      badge: "الجزء ٢٩ • الحزب ٥٧ • سورة المعارج كاملةً",
      title: "سورة المعارج ﴿سَأَلَ سَائِلٌ بِعَذَابٍ وَاقِعٍ﴾",
      surahRange: "المعارج: ١–٤٤", status: "ready",
      items: [
        { kind: "farsh", ayah: "المعارج: ١٦", word: "﴿نَزَّاعَةً﴾", readings: "<strong>النصب:</strong> حفص وحده!<br><strong>الرفع:</strong> التسعة الباقون.", shatRef: "الشاطبية (المعارج ١٦)", shatVerse: "وَنَزَّاعَةً فَارْفَعْ سِوَى حَفْصِهِمْ", durrahRef: "الدرة (موافقة الأصول)", durrahVerse: "سكت ابن الجزري فوافق الثلاثة الرفع", key: "انفراد حفص بالنصب!" },
        { kind: "farsh", ayah: "المعارج: ٣٣", word: "﴿بِشَهَادَاتِهِمْ﴾", readings: "<strong>الجمع:</strong> حفص وحده!<br><strong>الإفراد:</strong> التسعة الباقون.", shatRef: "الشاطبية (المعارج ٣٣)", shatVerse: "شَهَادَاتِهِمْ بِالْجَمْعِ حَفْصٌ تَقَبَّلَا", durrahRef: "الدرة (موافقة الأصول)", durrahVerse: "سكت ابن الجزري فوافق الثلاثة الإفراد", key: "انفراد حفص بالجمع!" },
        { kind: "farsh", ayah: "المعارج: ٤٣", word: "﴿نُصُبٍ﴾", readings: "<strong>ضمتان:</strong> حفص، ابن عامر.<br><strong>فتح فسكون (﴿نَصْبٍ﴾):</strong> الثمانية الباقون.", shatRef: "الشاطبية (المعارج ٤٣)", shatVerse: "إِلَى نُصُبٍ فَاضْمُمْ وَحَرِّكْ بِهِ عُلَا كِرَامٍ", durrahRef: "الدرة (موافقة الأصول)", durrahVerse: "سكت ابن الجزري فوافق الثلاثة الإسكان", key: "«علا كرام» = حفص + ابن عامر!" },
        { kind: "idgham", ayah: "المعارج: ٣٠", word: "﴿غَيْرُ مَلُومِينَ﴾", readings: "الإدغام بلا غنة في <strong>﴿مِن رَّبِّهِمْ﴾</strong> (٢٧) لجميع القراء العشرة!", shatRef: S_LR, shatVerse: SV_LR, durrahRef: D_LR, durrahVerse: DV_LR, key: "لا غنة في اللام والراء اتفاقًا!" },
        { kind: "imalah", ayah: "المعارج: ١٦", word: "﴿نَزَّاعَةً﴾", readings: R_IM_HA, shatRef: S_IM_HA, shatVerse: SV_IM_HA, durrahRef: D_IM_NO, durrahVerse: DV_IM_NO, key: "هاء التأنيث وقفًا للكسائي!" }
      ]
    },
    {
      id: "j29-nuh", juz: 29, hizb: 58, quarterNum: 235,
      badge: "الجزء ٢٩ • الحزب ٥٨ • سورة نوح كاملةً",
      title: "سورة نوح ﴿إِنَّا أَرْسَلْنَا نُوحًا إِلَىٰ قَوْمِهِ﴾",
      surahRange: "نوح: ١–٢٨", status: "ready",
      items: [
        { kind: "farsh", ayah: "نوح: ٢٣", word: "﴿وَدًّا﴾", readings: "<strong>ضم الواو (﴿وُدًّا﴾):</strong> نافع وحده!<br><strong>فتح الواو:</strong> التسعة الباقون.", shatRef: "الشاطبية (نوح ٢٣)", shatVerse: "وَقُلْ وُدًّا بِهِ الضَّمُّ أُعْمِلَا", durrahRef: "الدرة (موافقة الأصول)", durrahVerse: "سكت ابن الجزري فوافق أبو جعفر الفتح", key: "انفراد نافع!" },
        { kind: "idgham", ayah: "نوح: ٢٦", word: "﴿لَا تَذَرْ﴾", readings: "الإدغام بلا غنة في <strong>﴿مِن دِيَارِ﴾</strong> (إخفاء) و<strong>﴿مِن رَّبِّكَ﴾</strong> / <strong>﴿مَّغْفِرَةً وَيُؤَخِّرْكُمْ﴾</strong> (بلا غنة لخلف!).", shatRef: S_GHUNNA, shatVerse: SV_GHUNNA, durrahRef: D_GHUNNA, durrahVerse: DV_GHUNNA, key: "ترك الغنة لخلف مع الواو والياء!" },
        { kind: "imalah", ayah: "نوح: ٦", word: "﴿دُعَائِي﴾", readings: "مثال هاء التأنيث في الربع: <strong>﴿خَطِيئَاتِهِمْ / دَعْوَةً﴾</strong> وقفًا للكسائي وحده!", shatRef: S_IM_HA, shatVerse: SV_IM_HA, durrahRef: D_IM_NO, durrahVerse: DV_IM_NO, key: "هاء التأنيث وقفًا للكسائي!" }
      ]
    },
    {
      id: "j29-jinn", juz: 29, hizb: 58, quarterNum: 236,
      badge: "الجزء ٢٩ • الحزب ٥٨ • سورة الجن كاملةً",
      title: "سورة الجن ﴿قُلْ أُوحِيَ إِلَيَّ﴾",
      surahRange: "الجن: ١–٢٨", status: "ready",
      items: [
        { kind: "farsh", ayah: "الجن: ١٧", word: "﴿نَسْلُكْهُ﴾", readings: "<strong>الياء (﴿يَسْلُكْهُ﴾):</strong> الكوفيون وخلف العاشر.<br><strong>النون:</strong> الستة الباقون.", shatRef: "الشاطبية (الجن ١٧)", shatVerse: "وَنَسْلُكْهُ يَا كُوفٍ", durrahRef: "الدرة (موافقة الأصول)", durrahVerse: "سكت ابن الجزري فوافق خلف حمزة", key: "الياء للكوفيين وخلف!" },
        { kind: "farsh", ayah: "الجن: ١٨", word: "﴿وَأَنَّ الْمَسَاجِدَ﴾", readings: "الفتح لجميع القراء العشرة اتفاقًا!", shatRef: "الشاطبية (الجن ١٨)", shatVerse: "وَعَنْ كُلِّهِمْ أَنَّ الْمَسَاجِدَ فَتْحُهُ", durrahRef: "الدرة (موافقة الأصول)", durrahVerse: "الفتح اتفاقًا", key: "استثناء من خلافات ﴿وَأَنَّهُ﴾!" },
        { kind: "farsh", ayah: "الجن: ٢٠", word: "﴿قُلْ إِنَّمَا﴾", readings: "<strong>﴿قُلْ﴾:</strong> عاصم، حمزة، خلف.<br><strong>﴿قَالَ﴾:</strong> السبعة الباقون.", shatRef: "الشاطبية (الجن ٢٠)", shatVerse: "وَفِي قَالَ إِنَّمَا هُنَا قُلْ فَشَا نَصًّا", durrahRef: "الدرة (موافقة الأصول)", durrahVerse: "سكت ابن الجزري فوافق خلف حمزة", key: "«فشا نصًا» = حمزة + عاصم!" },
        { kind: "idgham", ayah: "الجن: ١٢", word: "﴿لَن نُّعْجِزَ﴾", readings: "إدغام النون الساكنة في النون بغنة حركتين لجميع القراء العشرة!", shatRef: S_GHUNNA, shatVerse: SV_GHUNNA, durrahRef: D_GHUNNA, durrahVerse: DV_GHUNNA, key: "الغنة في النون والميم اتفاقًا!" },
        { kind: "imalah", ayah: "الجن: ١٥", word: "﴿الْقَاسِطُونَ﴾", readings: "مثال ذات الياء في الربع: <strong>﴿الْهُدَىٰ﴾ (١٣)</strong>!", shatRef: S_IM_YA, shatVerse: SV_IM_YA, durrahRef: D_IM_YA, durrahVerse: DV_IM_YA, key: "ذات ياء!" }
      ]
    },
    {
      id: "j29-muzzammil", juz: 29, hizb: 58, quarterNum: 237,
      badge: "الجزء ٢٩ • الحزب ٥٨ • سورة المزمل كاملةً",
      title: "سورة المزمل ﴿يَا أَيُّهَا الْمُزَّمِّلُ﴾",
      surahRange: "المزمل: ١–٢٠", status: "ready",
      items: [
        { kind: "farsh", ayah: "المزمل: ٦", word: "﴿وَطْئًا﴾", readings: "<strong>﴿وِطَاءً﴾:</strong> ابن عامر، أبو عمرو، يعقوب.<br><strong>﴿وَطْئًا﴾:</strong> السبعة الباقون.", shatRef: "الشاطبية (المزمل ٦)", shatVerse: "وَوَطْئًا وِطَاءً فَاكْسِرُوهُ كَمَا حَكَوْا", durrahRef: "الدرة (موافقة الأصول)", durrahVerse: "سكت ابن الجزري فوافق يعقوب أبا عمرو", key: "قراءة «وِطَاءً»!" },
        { kind: "farsh", ayah: "المزمل: ٩", word: "﴿رَبُّ الْمَشْرِقِ﴾", readings: "<strong>الخفض:</strong> شعبة، حمزة، الكسائي، خلف العاشر.<br><strong>الرفع:</strong> الستة الباقون.", shatRef: "الشاطبية (المزمل ٩)", shatVerse: "وَرَبُّ بِخَفْضِ الرَّفْعِ صُحْبَتُهُ كَلَا", durrahRef: "الدرة (موافقة الأصول)", durrahVerse: "سكت ابن الجزري فوافق خلف حمزة", key: "الخفض لصحبة وخلف!" },
        { kind: "idgham", ayah: "المزمل: ١٩", word: "﴿فَمَن شَاءَ﴾", readings: "إدغام النون الساكنة في اللام والراء في <strong>﴿مِن رَّحْمَةِ / لَن تَحْصُوهُ﴾</strong>؛ وفي <strong>﴿قَلِيلًا وَقَوِّلْ﴾</strong>.", shatRef: S_LR, shatVerse: SV_LR, durrahRef: D_LR, durrahVerse: DV_LR, key: "لا غنة في اللام والراء اتفاقًا." },
        { kind: "imalah", ayah: "المزمل: ٢٠", word: "﴿الْمَرْضَىٰ﴾", readings: R_IM_FALA, shatRef: S_IM_FALA, shatVerse: SV_IM_FALA, durrahRef: D_IM_YA, durrahVerse: DV_IM_YA, key: "«المرضى» على وزن «فَعْلَى» — تقليل قولًا واحدًا لأبي عمرو!" }
      ]
    },
    {
      id: "j29-muddaththir", juz: 29, hizb: 58, quarterNum: 238,
      badge: "الجزء ٢٩ • الحزب ٥٨ • سورة المدثر كاملةً",
      title: "سورة المدثر ﴿يَا أَيُّهَا الْمُدَّثِّرُ﴾",
      surahRange: "المدثر: ١–٥٦", status: "ready",
      items: [
        { kind: "farsh", ayah: "المدثر: ٥", word: "﴿وَالرُّجْزَ﴾", readings: "<strong>ضم الراء:</strong> حفص وحده!<br><strong>كسر الراء:</strong> التسعة الباقون.", shatRef: "الشاطبية (المدثر ٥)", shatVerse: "وَوَالرِّجْزَ ضَمَّ الْكَسْرَ حَفْصٌ", durrahRef: "الدرة (موافقة الأصول)", durrahVerse: "سكت ابن الجزري فوافق الثلاثة الكسر", key: "انفراد حفص بضم الراء!" },
        { kind: "farsh", ayah: "المدثر: ٥٠", word: "﴿مُسْتَنفِرَةٌ﴾", readings: "<strong>فتح الفاء:</strong> نافع، ابن عامر، أبو جعفر.<br><strong>كسر الفاء:</strong> السبعة الباقون.", shatRef: "الشاطبية (المدثر ٥٠)", shatVerse: "وَفَا مُسْتَنْفِرَهْ عَمَّ فَتْحُهُ", durrahRef: "الدرة (موافقة الأصول)", durrahVerse: "سكت ابن الجزري فوافق أبو جعفر نافعًا", key: "الفتح لعمّ وأبي جعفر!" },
        { kind: "idgham", ayah: "المدثر: ٣٨", word: "﴿رَهِينَةٌ﴾", readings: "الإدغام بلا غنة في <strong>﴿مِن رَّبِّهِ﴾</strong> (في نظائر الربع).", shatRef: S_LR, shatVerse: SV_LR, durrahRef: D_LR, durrahVerse: DV_LR, key: "لا غنة في اللام والراء اتفاقًا." },
        { kind: "imalah", ayah: "المدثر: ٥٠", word: "﴿مُسْتَنفِرَةٌ﴾", readings: R_IM_HA, shatRef: S_IM_HA, shatVerse: SV_IM_HA, durrahRef: D_IM_NO, durrahVerse: DV_IM_NO, key: "هاء التأنيث وقفًا للكسائي!" }
      ]
    },
    {
      id: "j29-qiyamah", juz: 29, hizb: 58, quarterNum: 239,
      badge: "الجزء ٢٩ • الحزب ٥٨ • سورة القيامة كاملةً",
      title: "سورة القيامة ﴿لَا أُقْسِمُ بِيَوْمِ الْقِيَامَةِ﴾",
      surahRange: "القيامة: ١–٤٠", status: "ready",
      items: [
        { kind: "farsh", ayah: "القيامة: ٧", word: "﴿بَرِقَ﴾", readings: "<strong>فتح الراء (﴿بَرَقَ﴾):</strong> نافع، أبو جعفر.<br><strong>كسر الراء:</strong> الثمانية الباقون.", shatRef: "الشاطبية (القيامة ٧)", shatVerse: "وَرَا بَرْقَ افْتَحْ آمِنًا", durrahRef: "الدرة (موافقة الأصول)", durrahVerse: "سكت ابن الجزري فوافق أبو جعفر نافعًا", key: "الفتح لنافع وأبي جعفر!" },
        { kind: "farsh", ayah: "القيامة: ٢٠–٢١", word: "﴿تُحِبُّونَ﴾", readings: "<strong>الغيب (بالياء):</strong> ابن كثير، أبو عمرو، ابن عامر، يعقوب.<br><strong>الخطاب (بالتاء):</strong> الستة الباقون.", shatRef: "الشاطبية (القيامة ٢٠)", shatVerse: "يَذْرُونَ مَعْ يُحَبُّونَ حَقٌّ كَفٌّ", durrahRef: "الدرة (موافقة الأصول)", durrahVerse: "سكت ابن الجزري فوافق يعقوب أبا عمرو", key: "ومثلها ﴿تَذَرُونَ﴾ في الآية ٢١!" },
        { kind: "idgham", ayah: "القيامة: ٢٧", word: "﴿وَقِيلَ مَنْ ۜ رَاقٍ﴾", readings: "<strong>حفص وحده:</strong> سكتة لطيفة على نون «من» بلا إدغام!<br><strong>التسعة الباقون:</strong> إدغام النون في الراء بلا غنة!", shatRef: "الشاطبية ٢٢٩", shatVerse: "وَمِنْ رَاقٍ... سَكْتَةُ حَفْصٍ دُونَ قَطْعٍ لَطِيفَةٌ", durrahRef: "الدرة ٣٧", durrahVerse: "الإدغام بلا غنة للثلاثة", key: "إحدى السكتات الأربع الواجبة لحفص!" },
        { kind: "imalah", ayah: "القيامة: ٣", word: "﴿بَلَىٰ﴾", readings: R_IM_YA, shatRef: S_IM_YA, shatVerse: SV_IM_YA, durrahRef: D_IM_YA, durrahVerse: DV_IM_YA, key: "«بلى» ذات ياء!" }
      ]
    },
    {
      id: "j29-insan", juz: 29, hizb: 58, quarterNum: 240,
      badge: "الجزء ٢٩ • الحزب ٥٨ • سورة الإنسان كاملةً",
      title: "سورة الإنسان ﴿هَلْ أَتَىٰ عَلَى الْإِنسَانِ﴾",
      surahRange: "الإنسان: ١–٣١", status: "ready",
      items: [
        { kind: "farsh", ayah: "الإنسان: ٤", word: "﴿سَلَاسِلَا﴾", readings: "<strong>التنوين وصلًا:</strong> نافع، الكسائي، شعبة، أبو جعفر.<br><strong>حفص:</strong> بلا تنوين وصلًا، ووقفًا الحذف (مقدم) أو الإثبات!", shatRef: "الشاطبية (الإنسان ٤)", shatVerse: "سَلَاسِلَ نَوِّنْ إِذْ رَوَوْا صَرْفَهُ لَنَا * وَبِالْقَصْرِ قِفْ", durrahRef: "الدرة (موافقة الأصول)", durrahVerse: "أبو جعفر بالتنوين كنافع", key: "من أشهر الألفات السبع!" },
        { kind: "farsh", ayah: "الإنسان: ١٥–١٦", word: "﴿قَوَارِيرَا﴾", readings: "<strong>التنوين في الموضعين:</strong> نافع، الكسائي، شعبة، أبو جعفر.<br><strong>حفص:</strong> بلا تنوين، إثبات ألف الأولى وقفًا وحذف الثانية في الحالين!", shatRef: "الشاطبية (الإنسان ١٥)", shatVerse: "وَقَوَارِيرَا فَنَوِّنْهُ إِذْ دَنَا رِضًا", durrahRef: "الدرة (موافقة الأصول)", durrahVerse: "أبو جعفر بالتنوين كنافع", key: "الفرق بين الأولى والثانية لحفص!" },
        { kind: "farsh", ayah: "الإنسان: ٢١", word: "﴿عَالِيَهُمْ﴾", readings: "<strong>﴿عَالِيهِمْ﴾:</strong> نافع، حمزة، أبو جعفر.<br><strong>﴿عَالِيَهُمْ﴾:</strong> السبعة الباقون.", shatRef: "الشاطبية (الإنسان ٢١)", shatVerse: "وَعَالِيَهُمْ أَسْكِنْ وَاكْسِرِ الضَّمَّ إِذْ فَشَا", durrahRef: "الدرة (موافقة الأصول)", durrahVerse: "سكت ابن الجزري فوافق أبو جعفر نافعًا", key: "إسكان الياء وكسر الهاء!" },
        { kind: "idgham", ayah: "الإنسان: ٢٥", word: "﴿بُكْرَةً وَأَصِيلًا﴾", readings: "إدغام التنوين في الواو <strong>بلا غنة</strong> لخلف عن حمزة وخلف العاشر، وبغنة للباقين!", shatRef: S_GHUNNA, shatVerse: SV_GHUNNA, durrahRef: D_GHUNNA, durrahVerse: DV_GHUNNA, key: "ترك الغنة لخلف مع الواو والياء!" },
        { kind: "imalah", ayah: "الإنسان: ١", word: "﴿أَتَىٰ﴾", readings: R_IM_YA, shatRef: S_IM_YA, shatVerse: SV_IM_YA, durrahRef: D_IM_YA, durrahVerse: DV_IM_YA, key: "ذات ياء ثلاثية!" }
      ]
    },
    {
      id: "j29-mursalat", juz: 29, hizb: 58, quarterNum: 241,
      badge: "الجزء ٢٩ • الحزب ٥٨ • سورة المرسلات كاملةً (ختام جزء تبارك!)",
      title: "سورة المرسلات ﴿وَالْمُرْسَلَاتِ عُرْفًا﴾",
      surahRange: "المرسلات: ١–٥٠", status: "ready",
      items: [
        { kind: "farsh", ayah: "المرسلات: ١١", word: "﴿أُقِّتَتْ﴾", readings: "<strong>بالواو (﴿وُقِّتَتْ﴾):</strong> أبو عمرو وحده!<br><strong>بالهمز:</strong> التسعة الباقون.", shatRef: "الشاطبية (المرسلات ١١)", shatVerse: "وُقِّتَتْ وَاوُهُ حَلَا * وَبِالْهَمْزِ بَاقِيهِمْ", durrahRef: "الدرة (موافقة الأصول)", durrahVerse: "سكت ابن الجزري فوافق يعقوب الجمهور", key: "انفراد أبي عمرو!" },
        { kind: "farsh", ayah: "المرسلات: ٢٣", word: "﴿فَقَدَرْنَا﴾", readings: "<strong>التشديد:</strong> نافع، الكسائي، أبو جعفر.<br><strong>التخفيف:</strong> السبعة الباقون.", shatRef: "الشاطبية (المرسلات ٢٣)", shatVerse: "قَدَرْنَا ثَقِيلًا إِذْ رَسَا", durrahRef: "الدرة (موافقة الأصول)", durrahVerse: "سكت ابن الجزري فوافق أبو جعفر نافعًا", key: "التشديد لنافع والكسائي وأبي جعفر!" },
        { kind: "farsh", ayah: "المرسلات: ٣٣", word: "﴿جِمَالَتٌ﴾", readings: "<strong>الإفراد:</strong> حفص، حمزة، الكسائي، خلف العاشر.<br><strong>الجمع (﴿جِمَالَاتٌ﴾):</strong> الستة الباقون.", shatRef: "الشاطبية (المرسلات ٣٣)", shatVerse: "وَجَمَالَاتٌ فَوَحِّدْ شَذَا عَلَا", durrahRef: "الدرة (موافقة الأصول)", durrahVerse: "سكت ابن الجزري فوافق خلف حمزة", key: "ختام جزء تبارك كاملًا!" },
        { kind: "idgham", ayah: "المرسلات: ٢٠", word: "﴿أَلَمْ نَخْلُقكُّم﴾", readings: "<strong>إدغام كامل</strong> (قاف في كاف بلا إبقاء صفة الاستعلاء — المقدم أداءً)، ووجه الإدغام الناقص!", shatRef: "الشاطبية ٣٠٨", shatVerse: "وَبَعْدَ نَخْلُقْكُمْ إدغام كامل أو ناقص", durrahRef: "الدرة ٤١", durrahVerse: "اتفاق العشرة على الإدغام", key: "من أشهر مسائل الإدغام المتقارب!" },
        { kind: "imalah", ayah: "المرسلات: ٣٣", word: "﴿جِمَالَتٌ﴾", readings: R_IM_HA, shatRef: S_IM_HA, shatVerse: SV_IM_HA, durrahRef: D_IM_NO, durrahVerse: DV_IM_NO, key: "هاء التأنيث وقفًا للكسائي (على قراءة الإفراد «جِمَالَةٌ»!) — ختام الجزء ٢٩!" }
      ]
    }
  ];

  ITEMS.forEach(q => window.SD_BUHUR_QUARTERS.push(q));
})();
