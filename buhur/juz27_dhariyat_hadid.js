/* =====================================================================
   البحور الزاخرة — الجزء ٢٧ كاملًا (الذاريات ٣١–٦٠ + الطور + النجم + القمر + الرحمن + الواقعة + الحديد)
   ٩ أرباع وفق مصحف المدينة (الأرباع ٢١٣–٢٢١)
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
    // ١: الذاريات ٣١–٦٠ (٢١٣ - مطلع الجزء ٢٧!)
    {
      id: "j27-dhariyat-q02", juz: 27, hizb: 53, quarterNum: 213,
      badge: "الجزء ٢٧ • الحزب ٥٣ • الربع ١ (مطلع الجزء ٢٧)",
      title: "ربع ﴿قَالَ فَمَا خَطْبُكُمْ أَيُّهَا الْمُرْسَلُونَ﴾",
      surahRange: "الذاريات: ٣١–٦٠", status: "ready",
      items: [
        { kind: "idgham", ayah: "الذاريات: ٥١", word: "﴿لَكُم مِّنْهُ﴾", readings: "إدغام الميم الساكنة في الميم بغنة حركتين لجميع القراء العشرة!", shatRef: S_GHUNNA, shatVerse: SV_GHUNNA, durrahRef: D_GHUNNA, durrahVerse: DV_GHUNNA, key: "إدغام مثلين شفوي!" },
        { kind: "imalah", ayah: "الذاريات: ٤٨", word: "﴿الْأَرْضَ فَرَشْنَاهَا﴾", readings: "مثال ذات الياء في الربع: <strong>﴿مُوسَىٰ﴾ (٣٨)</strong>!", shatRef: S_IM_YA, shatVerse: SV_IM_YA, durrahRef: D_IM_YA, durrahVerse: DV_IM_YA, key: "ختام سورة الذاريات!" }
      ]
    },
    // ٢: الطور ١–٤٩ (٢١٤ - الطور كاملةً!)
    {
      id: "j27-tur-q01", juz: 27, hizb: 53, quarterNum: 214,
      badge: "الجزء ٢٧ • الحزب ٥٣ • الربع ٢ (سورة الطور كاملةً)",
      title: "ربع ﴿وَالطُّورِ ۝ وَكِتَابٍ مَّسْطُورٍ﴾",
      surahRange: "الطور: ١–٤٩", status: "ready",
      items: [
        { kind: "farsh", ayah: "الطور: ٣٧", word: "﴿الْمُصَيْطِرُونَ﴾", readings: "<strong>الصاد الخالصة:</strong> خلف العاشر والجمهور.<br><strong>السين وجه ثانٍ:</strong> حفص (في الطور ٣٧).", shatRef: "الشاطبية (الطور ٣٧)", shatVerse: "وجه السين لحفص", durrahRef: "الدرة (الطور ٣٧)", durrahVerse: "وَالصَّادُ فِي بِمُصَيْطِرٍ * مَعَ الْجَمْعِ فِدْ", key: "الصاد الخالصة لخلف العاشر!" },
        { kind: "farsh", ayah: "الطور: ٤٥", word: "﴿يُصْعَقُونَ﴾", readings: "<strong>فتح الياء:</strong> عاصم، ابن عامر.<br><strong>ضم الياء:</strong> الثمانية الباقون.", shatRef: "الشاطبية (الطور ٤٥)", shatVerse: "الفتح لعاصم وابن عامر", durrahRef: "الدرة (موافقة الأصول)", durrahVerse: "سكت ابن الجزري فوافق الثلاثة الضم", key: "فتح الياء لعاصم وابن عامر!" },
        { kind: "idgham", ayah: "الطور: ٢٨", word: "﴿مِن قَبْلُ﴾", readings: "الإدغام بلا غنة في <strong>﴿مِن رَّبِّهِمْ﴾</strong> (في نظائر الربع).", shatRef: S_LR, shatVerse: SV_LR, durrahRef: D_LR, durrahVerse: DV_LR, key: "لا غنة في اللام والراء اتفاقًا." },
        { kind: "imalah", ayah: "الطور: ٣", word: "﴿مَّنشُورٍ﴾", readings: "مثال هاء التأنيث في الربع: <strong>﴿فَاكِهَةٍ﴾ (٢٢)</strong> وقفًا للكسائي وحده!", shatRef: S_IM_HA, shatVerse: SV_IM_HA, durrahRef: D_IM_NO, durrahVerse: DV_IM_NO, key: "ختام سورة الطور!" }
      ]
    },
    // ٣: النجم ١–٦٢ (٢١٥ - النجم كاملةً!)
    {
      id: "j27-najm-q01", juz: 27, hizb: 53, quarterNum: 215,
      badge: "الجزء ٢٧ • الحزب ٥٣ • الربع ٣ (سورة النجم كاملةً)",
      title: "ربع ﴿وَالنَّجْمِ إِذَا هَوَىٰ﴾",
      surahRange: "النجم: ١–٦٢", status: "ready",
      items: [
        { kind: "farsh", ayah: "النجم: ١١", word: "﴿مَا كَذَبَ﴾", readings: "<strong>التشديد:</strong> هشام، أبو جعفر.<br><strong>التخفيف:</strong> الثمانية الباقون.", shatRef: "الشاطبية (النجم ١١)", shatVerse: "التشديد لهشام", durrahRef: "الدرة (النجم ١١)", durrahVerse: "وَالْحَبْرُ كَذَّبَ ثَقَّلَا", key: "«الحبر» = أبو جعفر!" },
        { kind: "farsh", ayah: "النجم: ١٢", word: "﴿أَفَتُمَارُونَهُ﴾", readings: "<strong>﴿أَفَتَمْرُونَهُ﴾:</strong> حمزة، الكسائي، يعقوب، خلف العاشر.<br><strong>﴿أَفَتُمَارُونَهُ﴾:</strong> الستة الباقون.", shatRef: "الشاطبية (النجم ١٢)", shatVerse: "قصر وفتح لحمزة والكسائي", durrahRef: "الدرة (النجم ١٢)", durrahVerse: "تَمْرُونَهُ حُمْ", key: "مخالفة يعقوب لأبي عمرو!" },
        { kind: "idgham", ayah: "النجم: ٣", word: "﴿عَنِ الْهَوَىٰ﴾", readings: "الإدغام بلا غنة في <strong>﴿مِن رَّبِّهِمْ﴾</strong> (٢٣) لجميع القراء العشرة!", shatRef: S_LR, shatVerse: SV_LR, durrahRef: D_LR, durrahVerse: DV_LR, key: "لا غنة في اللام والراء اتفاقًا." },
        { kind: "imalah", ayah: "النجم: ١", word: "﴿هَوَىٰ﴾", readings: R_IM_FALA, shatRef: S_IM_FALA, shatVerse: SV_IM_FALA, durrahRef: D_IM_YA, durrahVerse: DV_IM_YA, key: "رؤوس آي النجم — تقليل قولًا واحدًا لأبي عمرو وورش!" }
      ]
    },
    // ٤: القمر ١–٥٥ (٢١٦ - القمر كاملةً!)
    {
      id: "j27-qamar-q01", juz: 27, hizb: 53, quarterNum: 216,
      badge: "الجزء ٢٧ • الحزب ٥٣ • الربع ٤ (سورة القمر كاملةً)",
      title: "ربع ﴿اقْتَرَبَتِ السَّاعَةُ وَانشَقَّ الْقَمَرُ﴾",
      surahRange: "القمر: ١–٥٥", status: "ready",
      items: [
        { kind: "farsh", ayah: "القمر: ٢٦", word: "﴿سَيَعْلَمُونَ﴾", readings: "<strong>بالتاء:</strong> حمزة، ابن عامر.<br><strong>بالياء:</strong> الباقون (ومنهم خلف العاشر خالف حمزة!).", shatRef: "الشاطبية (القمر ٢٦)", shatVerse: "التاء لابن عامر وحمزة", durrahRef: "الدرة (القمر ٢٦)", durrahVerse: "سَتَعْلَمُو الْغَيْبُ فُصِّلَا", key: "مخالفة خلف العاشر لحمزة!" },
        { kind: "farsh", ayah: "القمر: ٣٨", word: "﴿مُسْتَقِرٌّ﴾", readings: "<strong>بالخفض (﴿مُسْتَقِرٍّ﴾):</strong> أبو جعفر وحده!<br><strong>بالرفع:</strong> التسعة الباقون.", shatRef: "الشاطبية (السكوت = الرفع)", shatVerse: "قرأ السبعة بالرفع", durrahRef: "الدرة (القمر ٣٨)", durrahVerse: "وَمُسْتَقِرٌّ اخْفِضْ إِذًا", key: "انفراد أبي جعفر!" },
        { kind: "idgham", ayah: "القمر: ١٧", word: "﴿مِن مُدَّكِرٍ﴾", readings: "إدغام النون الساكنة في الميم بغنة حركتين لجميع القراء العشرة!", shatRef: S_GHUNNA, shatVerse: SV_GHUNNA, durrahRef: D_GHUNNA, durrahVerse: DV_GHUNNA, key: "الغنة في النون والميم اتفاقًا!" },
        { kind: "imalah", ayah: "القمر: ١٩", word: "﴿مُسْتَمِرٍّ﴾", readings: "مثال هاء التأنيث في الربع: <strong>﴿السَّاعَةُ﴾ (١)</strong> وقفًا للكسائي وحده!", shatRef: S_IM_HA, shatVerse: SV_IM_HA, durrahRef: D_IM_NO, durrahVerse: DV_IM_NO, key: "ختام سورة القمر!" }
      ]
    },
    // ٥: الرحمن ١–٤٥ (٢١٧)
    {
      id: "j27-rahman-q01", juz: 27, hizb: 54, quarterNum: 217,
      badge: "الجزء ٢٧ • الحزب ٥٤ • الربع ١ (مطلع سورة الرحمن)",
      title: "ربع ﴿الرَّحْمَٰنُ ۝ عَلَّمَ الْقُرْآنَ﴾",
      surahRange: "الرحمن: ١–٤٥", status: "ready",
      items: [
        { kind: "farsh", ayah: "الرحمن: ١٢", word: "﴿وَالْحَبُّ ذُو ... وَالرَّيْحَانُ﴾", readings: "<strong>رفع الثلاثة:</strong> الجمهور.<br><strong>نصب الثلاثة:</strong> ابن عامر وحده!<br><strong>خفض «الريحانِ»:</strong> حمزة، الكسائي، خلف العاشر.", shatRef: "الشاطبية (الرحمن ١٢)", shatVerse: "وَالْحَبُّ ذُو الرَّيْحَانُ رَفْعُ ثَلَاثِهَا * بِنَصْبٍ كَفَى وَالنُّونُ بِالْخَفْضِ شُكِّلَا", durrahRef: "الدرة (موافقة الأصول)", durrahVerse: "سكت ابن الجزري فوافق كلٌّ أصله", key: "ثلاث قراءات في آية واحدة!" },
        { kind: "farsh", ayah: "الرحمن: ٣١", word: "﴿سَنَفْرُغُ﴾", readings: "<strong>الياء (﴿سَيَفْرُغُ﴾):</strong> حمزة، الكسائي، خلف.<br><strong>النون:</strong> السبعة الباقون.", shatRef: "الشاطبية (الرحمن ٣١)", shatVerse: "نَفْرُغُ الْيَاءُ شَائِعٌ", durrahRef: "الدرة (موافقة الأصول)", durrahVerse: "سكت ابن الجزري فوافق خلف حمزة", key: "«شائع» = حمزة + الكسائي!" },
        { kind: "farsh", ayah: "الرحمن: ٣٥", word: "﴿شُوَاظٌ﴾", readings: "<strong>كسر الشين:</strong> ابن كثير وحده!<br><strong>ضم الشين:</strong> التسعة الباقون.", shatRef: "الشاطبية (الرحمن ٣٥)", shatVerse: "شُوَاظٌ بِكَسْرِ الضَّمِّ مَكِّيُّهُمْ جَلَا", durrahRef: "الدرة (موافقة الأصول)", durrahVerse: "سكت ابن الجزري فوافق الثلاثة الضم", key: "انفراد ابن كثير!" },
        { kind: "farsh", ayah: "الرحمن: ٣٥", word: "﴿وَنُحَاسٌ﴾", readings: "<strong>الخفض:</strong> ابن كثير، أبو عمرو، يعقوب.<br><strong>الرفع:</strong> السبعة الباقون.", shatRef: "الشاطبية (الرحمن ٣٥)", shatVerse: "وَرَفْعَ نُحَاسٌ جَرَّ حَقٌّ", durrahRef: "الدرة (موافقة الأصول)", durrahVerse: "سكت ابن الجزري فوافق يعقوب أبا عمرو", key: "«حق» = ابن كثير + أبو عمرو!" },
        { kind: "idgham", ayah: "الرحمن: ١٥", word: "﴿مِن نَّارٍ﴾", readings: "إدغام النون الساكنة في النون بغنة حركتين لجميع القراء العشرة!", shatRef: S_GHUNNA, shatVerse: SV_GHUNNA, durrahRef: D_GHUNNA, durrahVerse: DV_GHUNNA, key: "الغنة في النون والميم اتفاقًا!" },
        { kind: "imalah", ayah: "الرحمن: ٣٣", word: "﴿يَخْرُجُ﴾", readings: "مثال هاء التأنيث في الربع: <strong>﴿وَفَاكِهَةٌ﴾ (١١)</strong> وقفًا للكسائي وحده!", shatRef: S_IM_HA, shatVerse: SV_IM_HA, durrahRef: D_IM_NO, durrahVerse: DV_IM_NO, key: "هاء التأنيث وقفًا للكسائي." }
      ]
    },
    // ٦: الرحمن ٤٦–٧٨ (٢١٨ - ختام الرحمن!)
    {
      id: "j27-rahman-q02", juz: 27, hizb: 54, quarterNum: 218,
      badge: "الجزء ٢٧ • الحزب ٥٤ • الربع ٢ (ختام سورة الرحمن)",
      title: "ربع ﴿وَلِمَنْ خَافَ مَقَامَ رَبِّهِ جَنَّتَانِ﴾",
      surahRange: "الرحمن: ٤٦–٧٨", status: "ready",
      items: [
        { kind: "farsh", ayah: "الرحمن: ٥٦", word: "﴿يَطْمِثْهُنَّ﴾", readings: "<strong>ضم الميم:</strong> الكسائي (في الأولى/وجه).<br><strong>كسر الميم:</strong> الجمهور.", shatRef: "الشاطبية (الرحمن ٥٦)", shatVerse: "وَكَسْرَ مِيمِ يَطْمِثْ فِي الْأُولَى ضُمَّ تُهْدَى", durrahRef: "الدرة (موافقة الأصول)", durrahVerse: "سكت ابن الجزري فوافق الثلاثة الكسر", key: "ضم الميم للكسائي!" },
        { kind: "idgham", ayah: "الرحمن: ٧٨", word: "﴿رَبِّكَ ذِي﴾", readings: "الإدغام بلا غنة في <strong>﴿مِن رَّبِّهِ﴾</strong> / <strong>﴿لِمَن خَافَ﴾</strong> (إظهار).", shatRef: S_LR, shatVerse: SV_LR, durrahRef: D_LR, durrahVerse: DV_LR, key: "لا غنة في اللام والراء اتفاقًا." },
        { kind: "imalah", ayah: "الرحمن: ٦٤", word: "﴿مُدْهَامَّتَانِ﴾", readings: "مثال هاء التأنيث في الربع: <strong>﴿خَامِيَةٌ / فَاكِهَةٌ﴾ (٦٨)</strong> وقفًا للكسائي وحده!", shatRef: S_IM_HA, shatVerse: SV_IM_HA, durrahRef: D_IM_NO, durrahVerse: DV_IM_NO, key: "ختام سورة الرحمن!" }
      ]
    },
    // ٧: الواقعة ١–٧٤ (٢١٩)
    {
      id: "j27-waqiah-q01", juz: 27, hizb: 54, quarterNum: 219,
      badge: "الجزء ٢٧ • الحزب ٥٤ • الربع ٣ (مطلع سورة الواقعة)",
      title: "ربع ﴿إِذَا وَقَعَتِ الْوَاقِعَةُ﴾",
      surahRange: "الواقعة: ١–٧٤", status: "ready",
      items: [
        { kind: "farsh", ayah: "الواقعة: ٢٢", word: "﴿وَحُورٌ عِينٌ﴾", readings: "<strong>الخفض (﴿وَحُورٍ عِينٍ﴾):</strong> حمزة، الكسائي، خلف العاشر.<br><strong>الرفع:</strong> السبعة الباقون.", shatRef: "الشاطبية (الواقعة ٢٢)", shatVerse: "وَحُورٌ وَعِينٌ خَفْضُ رَفْعِهِمَا شَفَا", durrahRef: "الدرة (موافقة الأصول)", durrahVerse: "سكت ابن الجزري فوافق خلف حمزة", key: "«شفا» = حمزة + الكسائي!" },
        { kind: "farsh", ayah: "الواقعة: ٣٧", word: "﴿عُرُبًا﴾", readings: "<strong>سكون الراء:</strong> شعبة، حمزة، خلف العاشر.<br><strong>ضم الراء:</strong> السبعة الباقون.", shatRef: "الشاطبية (الواقعة ٣٧)", shatVerse: "وَعُرْبًا سُكُونُ الضَّمِّ صُحِّحَ فَاعْتَلَى", durrahRef: "الدرة (موافقة الأصول)", durrahVerse: "سكت ابن الجزري فوافق خلف حمزة", key: "إسكان الراء في «عُربًا»!" },
        { kind: "farsh", ayah: "الواقعة: ٦٠", word: "﴿قَدَّرْنَا﴾", readings: "<strong>التخفيف (﴿قَدَرْنَا﴾):</strong> ابن كثير وحده!<br><strong>التشديد:</strong> التسعة الباقون.", shatRef: "الشاطبية (الواقعة ٦٠)", shatVerse: "وَخِفُّ قَدَرْنَا دَارَ", durrahRef: "الدرة (موافقة الأصول)", durrahVerse: "سكت ابن الجزري فوافق الثلاثة التشديد", key: "انفراد ابن كثير!" },
        { kind: "idgham", ayah: "الواقعة: ١٨", word: "﴿مِّن مَّعِينٍ﴾", readings: "إدغام النون الساكنة في الميم بغنة حركتين لجميع القراء العشرة!", shatRef: S_GHUNNA, shatVerse: SV_GHUNNA, durrahRef: D_GHUNNA, durrahVerse: DV_GHUNNA, key: "الغنة في النون والميم اتفاقًا!" },
        { kind: "imalah", ayah: "الواقعة: ١", word: "﴿الْوَاقِعَةُ﴾", readings: R_IM_HA, shatRef: S_IM_HA, shatVerse: SV_IM_HA, durrahRef: D_IM_NO, durrahVerse: DV_IM_NO, key: "هاء التأنيث وقفًا للكسائي." }
      ]
    },
    // ٨: الواقعة ٧٥–٩٦ (٢٢٠ - ختام الواقعة!)
    {
      id: "j27-waqiah-q02", juz: 27, hizb: 54, quarterNum: 220,
      badge: "الجزء ٢٧ • الحزب ٥٤ • الربع ٤ (ختام سورة الواقعة)",
      title: "ربع ﴿فَلَا أُقْسِمُ بِمَوَاقِعِ النُّجُومِ﴾",
      surahRange: "الواقعة: ٧٥–٩٦", status: "ready",
      items: [
        { kind: "farsh", ayah: "الواقعة: ٧٥", word: "﴿بِمَوَاقِعِ﴾", readings: "<strong>الإفراد (﴿بِمَوْقِعِ﴾):</strong> حمزة، الكسائي، خلف العاشر.<br><strong>الجمع:</strong> السبعة الباقون.", shatRef: "الشاطبية (الواقعة ٧٥)", shatVerse: "بِمَوْقِعِ بِالْإِسْكَانِ وَالْقَصْرِ شَائِعٌ", durrahRef: "الدرة (موافقة الأصول)", durrahVerse: "سكت ابن الجزري فوافق خلف حمزة", key: "الإفراد لشائع وخلف!" },
        { kind: "idgham", ayah: "الواقعة: ٨٠", word: "﴿مِّن رَّبِّ الْعَالَمِينَ﴾", readings: "إدغام النون الساكنة في الراء بلا غنة لجميع القراء العشرة!", shatRef: S_LR, shatVerse: SV_LR, durrahRef: D_LR, durrahVerse: DV_LR, key: "لا غنة في اللام والراء اتفاقًا!" },
        { kind: "imalah", ayah: "الواقعة: ٨٩", word: "﴿وَرَيْحَانٌ﴾", readings: "مثال هاء التأنيث في الربع: <strong>﴿وَجَنَّتُ / تَصْلِيَةُ﴾ (٩٤)</strong> وقفًا للكسائي وحده!", shatRef: S_IM_HA, shatVerse: SV_IM_HA, durrahRef: D_IM_NO, durrahVerse: DV_IM_NO, key: "ختام سورة الواقعة!" }
      ]
    },
    // ٩: الحديد ١–٢٩ (٢٢١ - الحديد كاملةً وختام الجزء ٢٧!)
    {
      id: "j27-hadid-q01", juz: 27, hizb: 54, quarterNum: 221,
      badge: "الجزء ٢٧ • الحزب ٥٤ • الربع ٤ (سورة الحديد كاملةً — ختام الجزء ٢٧!)",
      title: "ربع ﴿سَبَّحَ لِلَّهِ مَا فِي السَّمَاوَاتِ وَالْأَرْضِ﴾",
      surahRange: "الحديد: ١–٢٩", status: "ready",
      items: [
        { kind: "farsh", ayah: "الحديد: ٨", word: "﴿أَخَذَ مِيثَاقَكُمْ﴾", readings: "<strong>﴿أُخِذَ مِيثَاقُكُمْ﴾:</strong> أبو عمرو، يعقوب.<br><strong>﴿أَخَذَ مِيثَاقَكُمْ﴾:</strong> الثمانية الباقون.", shatRef: "الشاطبية (الحديد ٨)", shatVerse: "وَقَدْ أَخَذَ اضْمُمْ وَاكْسِرِ الْخَاءَ حُوَّلَا", durrahRef: "الدرة (موافقة الأصول)", durrahVerse: "سكت ابن الجزري فوافق يعقوب أبا عمرو", key: "موافقة يعقوب لأبي عمرو!" },
        { kind: "farsh", ayah: "الحديد: ١٠", word: "﴿وَكُلًّا﴾", readings: "<strong>الرفع (﴿وَكُلٌّ﴾):</strong> ابن عامر وحده!<br><strong>النصب:</strong> التسعة الباقون.", shatRef: "الشاطبية (الحديد ١٠)", shatVerse: "وَكُلٌّ كَفَى", durrahRef: "الدرة (موافقة الأصول)", durrahVerse: "سكت ابن الجزري فوافق الثلاثة النصب", key: "انفراد ابن عامر!" },
        { kind: "farsh", ayah: "الحديد: ١٣", word: "﴿انظُرُونَا﴾", readings: "<strong>﴿أَنظِرُونَا﴾:</strong> حمزة وحده!<br><strong>﴿انظُرُونَا﴾:</strong> التسعة الباقون.", shatRef: "الشاطبية (الحديد ١٣)", shatVerse: "وَأَنْظِرُونَا بِقَطْعٍ وَاكْسِرِ الضَّمَّ فَيْصَلَا", durrahRef: "الدرة (موافقة الأصول)", durrahVerse: "خلف العاشر كالجمهور", key: "انفراد حمزة!" },
        { kind: "farsh", ayah: "الحديد: ١٥", word: "﴿يُؤْخَذُ﴾", readings: "<strong>بالتاء (﴿تُؤْخَذُ﴾):</strong> ابن عامر وحده!<br><strong>بالياء:</strong> التسعة الباقون.", shatRef: "الشاطبية (الحديد ١٥)", shatVerse: "وَيُؤْخَذُ غَيْرُ الشَّامِ", durrahRef: "الدرة (موافقة الأصول)", durrahVerse: "سكت ابن الجزري فوافق الثلاثة الياء", key: "انفراد ابن عامر!" },
        { kind: "farsh", ayah: "الحديد: ٢٣", word: "﴿آتَاكُمْ﴾", readings: "<strong>القصر (﴿أَتَاكُمْ﴾):</strong> أبو عمرو وحده!<br><strong>المد:</strong> التسعة الباقون.", shatRef: "الشاطبية (الحديد ٢٣)", shatVerse: "وَآتَاكُمُ فَاقْصُرْ حَفِيظًا", durrahRef: "الدرة (موافقة الأصول)", durrahVerse: "يعقوب بالمد خلافًا لأبي عمرو", key: "انفراد أبي عمرو!" },
        { kind: "farsh", ayah: "الحديد: ٢٤", word: "﴿هُوَ الْغَنِيُّ﴾", readings: "<strong>حذف «هو»:</strong> نافع، ابن عامر، أبو جعفر.<br><strong>إثبات «هو»:</strong> السبعة الباقون.", shatRef: "الشاطبية (الحديد ٢٤)", shatVerse: "هُوَ احْذِفْ عَمَّ وَصْلًا مُوَصَّلَا", durrahRef: "الدرة (موافقة الأصول)", durrahVerse: "سكت ابن الجزري فوافق أبو جعفر نافعًا", key: "حذف «هو» لعمّ وأبي جعفر!" },
        { kind: "idgham", ayah: "الحديد: ٢١", word: "﴿مِن رَّبِّكُمْ﴾", readings: "إدغام النون الساكنة في الراء بلا غنة لجميع القراء العشرة!", shatRef: S_LR, shatVerse: SV_LR, durrahRef: D_LR, durrahVerse: DV_LR, key: "لا غنة في اللام والراء اتفاقًا!" },
        { kind: "imalah", ayah: "الحديد: ٢٠", word: "﴿الدُّنْيَا﴾", readings: R_IM_FALA, shatRef: S_IM_FALA, shatVerse: SV_IM_FALA, durrahRef: D_IM_YA, durrahVerse: DV_IM_YA, key: "«الدنيا» على وزن «فُعْلَى» — ختام الجزء ٢٧!" }
      ]
    }
  ];

  ITEMS.forEach(q => window.SD_BUHUR_QUARTERS.push(q));
})();
