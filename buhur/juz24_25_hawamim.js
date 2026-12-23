/* =====================================================================
   البحور الزاخرة — الحواميم (فصلت + الشورى + الزخرف + الدخان + الجاثية)
   الأجزاء ٢٤–٢٥ • ٩ أرباع (الأرباع ١٩٦–٢٠٤)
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
    // ١: فصلت ١–٢٤ (١٩٦)
    {
      id: "j24-fussilat-q01", juz: 24, hizb: 48, quarterNum: 196,
      badge: "الجزء ٢٤ • الحزب ٤٨ • الربع ٣ (مطلع سورة فصلت)",
      title: "ربع ﴿حم ۝ تَنزِيلٌ مِّنَ الرَّحْمَٰنِ الرَّحِيمِ﴾",
      surahRange: "فصلت: ١–٢٤", status: "ready",
      items: [
        { kind: "farsh", ayah: "فصلت: ١٦", word: "﴿نَحِسَاتٍ﴾", readings: "<strong>إسكان الحاء:</strong> ابن كثير، أبو عمرو.<br><strong>كسر الحاء:</strong> الثمانية (ومنهم يعقوب!).", shatRef: "الشاطبية (فصلت ١٦)", shatVerse: "وَإِسْكَانُ نَحْسَاتٍ بِهِ كَسْرُهُ ذَكَا", durrahRef: "الدرة (فصلت ١٦)", durrahVerse: "وَنَحْسَاتِ كَسْرِ حَا", key: "كسر الحاء ليعقوب خلافًا لأبي عمرو!" },
        { kind: "idgham", ayah: "فصلت: ٢", word: "﴿مِّنَ الرَّحْمَٰنِ﴾", readings: "إدغام النون الساكنة في اللام/الراء في <strong>﴿لِمَن يَّشَاءُ﴾</strong> / <strong>﴿مِن رَّبِّ﴾</strong> (٤٠).", shatRef: S_LR, shatVerse: SV_LR, durrahRef: D_LR, durrahVerse: DV_LR, key: "لا غنة في اللام والراء اتفاقًا." },
        { kind: "imalah", ayah: "فصلت: ١", word: "﴿حم﴾", readings: "<strong>إمالة الحاء:</strong> ابن ذكوان، أبو عمرو، شعبة، حمزة، الكسائي، خلف العاشر.<br><strong>تقليل:</strong> ورش.<br><strong>فتح:</strong> الباقون.", shatRef: "الشاطبية ٧٣٩", shatVerse: "وَحَا مِيمَ صِحْبَةٌ حَلَا", durrahRef: D_IM_YA, durrahVerse: DV_IM_YA, key: "ثاني الحواميم السبع!" }
      ]
    },
    // ٢: فصلت ٢٥–٥٤ (١٩٧ - ختام فصلت والجزء ٢٤!)
    {
      id: "j24-fussilat-q02", juz: 24, hizb: 48, quarterNum: 197,
      badge: "الجزء ٢٤ • الحزب ٤٨ • الربع ٤ (ختام فصلت والجزء ٢٤!)",
      title: "ربع ﴿وَقَيَّضْنَا لَهُمْ قُرَنَاءَ﴾ / ﴿إِلَيْهِ يُرَدُّ عِلْمُ السَّاعَةِ﴾",
      surahRange: "فصلت: ٢٥–٥٤", status: "ready",
      items: [
        { kind: "usul", ayah: "فصلت: ٤٤", word: "﴿أَأَعْجَمِيٌّ﴾", readings: "<strong>حفص:</strong> تسهيل الهمزة الثانية بلا إدخال (الموضع الوحيد الواجب له!).<br><strong>قالون، أبو عمرو، أبو جعفر، هشام:</strong> تسهيل مع الإدخال.<br><strong>شعبة، حمزة، الكسائي، روح، خلف:</strong> تحقيق الهمزتين.", shatRef: "الشاطبية (الهمزتين من كلمة)", shatVerse: "موضع التسهيل الواجب لحفص", durrahRef: "الدرة ٢٣", durrahVerse: "أبو جعفر بالتسهيل والإدخال كقالون", key: "الكلمة الوحيدة بتسهيل واجب لحفص!" },
        { kind: "farsh", ayah: "فصلت: ٤٧", word: "﴿ثَمَرَاتٍ﴾", readings: "<strong>الجمع:</strong> نافع، ابن عامر، عاصم، حمزة، الكسائي، أبو جعفر، خلف.<br><strong>الإفراد (﴿ثَمَرَةٍ﴾):</strong> ابن كثير، أبو عمرو، يعقوب.", shatRef: "الشاطبية (فصلت ٤٧)", shatVerse: "وَالْجَمْعُ عَمَّ عَقَنْقَلَا * لَدَى ثَمَرَاتٍ", durrahRef: "الدرة (موافقة الأصول)", durrahVerse: "سكت ابن الجزري فوافق كلٌّ أصله", key: "ختام سورة فصلت والجزء ٢٤!" },
        { kind: "idgham", ayah: "فصلت: ٣٠", word: "﴿مَن يَقُولُ﴾", readings: "إدغام النون الساكنة في الياء (﴿وَمَنْ أَحْسَنُ﴾ إظهار؛ ﴿مَن رَّبِّهِ﴾ إدغام بلا غنة).", shatRef: S_LR, shatVerse: SV_LR, durrahRef: D_LR, durrahVerse: DV_LR, key: "لا غنة في اللام والراء اتفاقًا." },
        { kind: "imalah", ayah: "فصلت: ٤٤", word: "﴿هُدًى﴾", readings: R_IM_YA, shatRef: S_IM_YA, shatVerse: SV_IM_YA, durrahRef: D_IM_YA, durrahVerse: DV_IM_YA, key: "ذات ياء ثلاثية!" }
      ]
    },
    // ٣: الشورى ١–٢٦ (١٩٨ - مطلع الجزء ٢٥!)
    {
      id: "j25-shura-q01", juz: 25, hizb: 49, quarterNum: 198,
      badge: "الجزء ٢٥ • الحزب ٤٩ • الربع ١ (مطلع سورة الشورى)",
      title: "ربع ﴿حم ۝ عسق﴾",
      surahRange: "الشورى: ١–٢٦", status: "ready",
      items: [
        { kind: "farsh", ayah: "الشورى: ٢٥", word: "﴿يَفْعَلُونَ﴾", readings: "<strong>بالتاء (﴿تَفْعَلُونَ﴾):</strong> غير صحاب.<br><strong>بالياء:</strong> حفص، حمزة، الكسائي، خلف العاشر.", shatRef: "الشاطبية (الشورى ٢٥)", shatVerse: "وَيَفْعَلُونَ غَيْرُ صِحَابٍ", durrahRef: "الدرة (موافقة الأصول)", durrahVerse: "سكت ابن الجزري فوافق خلف حمزة", key: "الياء لصحاب وخلف!" },
        { kind: "idgham", ayah: "الشورى: ٨", word: "﴿مَن يَشَاءُ﴾", readings: "إدغام النون الساكنة في الياء <strong>بلا غنة</strong> لخلف عن حمزة وخلف العاشر، وبغنة للباقين!", shatRef: S_GHUNNA, shatVerse: SV_GHUNNA, durrahRef: D_GHUNNA, durrahVerse: DV_GHUNNA, key: "ترك الغنة لخلف مع الياء والواو!" },
        { kind: "imalah", ayah: "الشورى: ١", word: "﴿حم﴾", readings: "<strong>إمالة الحاء:</strong> ابن ذكوان، أبو عمرو، شعبة، حمزة، الكسائي، خلف العاشر.<br><strong>تقليل:</strong> ورش.", shatRef: "الشاطبية ٧٣٩", shatVerse: "وَحَا مِيمَ صِحْبَةٌ حَلَا", durrahRef: D_IM_YA, durrahVerse: DV_IM_YA, key: "ثالث الحواميم السبع!" }
      ]
    },
    // ٤: الشورى ٢٧–٥٣ (١٩٩ - ختام الشورى!)
    {
      id: "j25-shura-q02", juz: 25, hizb: 49, quarterNum: 199,
      badge: "الجزء ٢٥ • الحزب ٤٩ • الربع ٢ (ختام سورة الشورى)",
      title: "ربع ﴿وَلَوْ بَسَطَ اللَّهُ الرِّزْقَ لِعِبَادِهِ﴾",
      surahRange: "الشورى: ٢٧–٥٣", status: "ready",
      items: [
        { kind: "farsh", ayah: "الشورى: ٣٠", word: "﴿فَبِمَا كَسَبَتْ﴾", readings: "<strong>بلا فاء:</strong> نافع، ابن عامر، أبو جعفر.<br><strong>بالفاء:</strong> السبعة الباقون.", shatRef: "الشاطبية (الشورى ٣٠)", shatVerse: "بِمَا كَسَبَتْ لَا فَاءَ عَمَّ", durrahRef: "الدرة (موافقة الأصول)", durrahVerse: "سكت ابن الجزري فوافق أبو جعفر نافعًا", key: "بلا فاء لنافع وابن عامر وأبي جعفر!" },
        { kind: "farsh", ayah: "الشورى: ٣٧", word: "﴿كَبَائِرَ﴾", readings: "<strong>الإفراد (﴿كَبِيرَ﴾):</strong> حمزة، الكسائي، خلف العاشر.<br><strong>الجمع:</strong> السبعة الباقون.", shatRef: "الشاطبية (الشورى ٣٧)", shatVerse: "كَبِيرَ فِي * كَبَائِرَ فِيهَا ثُمَّ فِي النَّجْمِ شَمْلَلَا", durrahRef: "الدرة (موافقة الأصول)", durrahVerse: "سكت ابن الجزري فوافق خلف حمزة", key: "هنا وفي النجم ٣٢!" },
        { kind: "farsh", ayah: "الشورى: ٥١", word: "﴿أَوْ يُرْسِلَ ... فَيُوحِيَ﴾", readings: "<strong>رفع + إسكان:</strong> نافع وحده!<br><strong>نصب الاثنين:</strong> التسعة (ومنهم أبو جعفر خالف أصله!).", shatRef: "الشاطبية (الشورى ٥١)", shatVerse: "وَيُرْسِلَ فَارْفَعْ مَعْ فَيُوحِي مُسَكِّنًا", durrahRef: "الدرة (الشورى ٥١)", durrahVerse: "وَيُرْسِلُ يُوحِي انْصِبْ أَلَا", key: "مخالفة أبي جعفر لنافع!" },
        { kind: "idgham", ayah: "الشورى: ٤٤", word: "﴿مِن وَالٍ﴾", readings: "إدغام النون الساكنة في الواو (﴿مِن وَلِيٍّ﴾) <strong>بلا غنة</strong> لخلف عن حمزة وخلف العاشر، وبغنة للباقين!", shatRef: S_GHUNNA, shatVerse: SV_GHUNNA, durrahRef: D_GHUNNA, durrahVerse: DV_GHUNNA, key: "ترك الغنة لخلف مع الواو والياء!" },
        { kind: "imalah", ayah: "الشورى: ٥١", word: "﴿وَحْيًا﴾", readings: "مثال هاء التأنيث في الربع: <strong>﴿السَّاعَةُ﴾ (١٨) / ﴿كَلِمَةٌ﴾</strong> — ختام سورة الشورى!", shatRef: S_IM_HA, shatVerse: SV_IM_HA, durrahRef: D_IM_NO, durrahVerse: DV_IM_NO, key: "هاء التأنيث وقفًا للكسائي." }
      ]
    },
    // ٥: الزخرف ١–٤٥ (٢٠٠ - مطلع الزخرف!)
    {
      id: "j25-zukhruf-q01", juz: 25, hizb: 49, quarterNum: 200,
      badge: "الجزء ٢٥ • الحزب ٤٩ • الربع ٣ (مطلع سورة الزخرف)",
      title: "ربع ﴿حم ۝ وَالْكِتَابِ الْمُبِينِ﴾",
      surahRange: "الزخرف: ١–٤٥", status: "ready",
      items: [
        { kind: "farsh", ayah: "الزخرف: ٣٣", word: "﴿سُقُفًا﴾", readings: "<strong>﴿سُقْفًا﴾ (ضم السين وسكون القاف):</strong> ابن كثير، أبو عمرو، يعقوب.<br><strong>﴿سُقُفًا﴾ (ضمتان):</strong> السبعة الباقون.", shatRef: "الشاطبية (الزخرف ٣٣)", shatVerse: "وَسَقْفًا بِضَمِّهِ * وَتَحْرِيكِهِ بِالضَّمِّ ذَكَّرَ أَنْبَلَا", durrahRef: "الدرة (الزخرف ٣٣)", durrahVerse: "سَقْفًا كَبَصْرٍ إِذًا وَحُزْ", key: "إسكان القاف لحق ويعقوب!" },
        { kind: "farsh", ayah: "الزخرف: ٣٦", word: "﴿نُقَيِّضْ﴾", readings: "<strong>بالياء (﴿يُقَيِّضْ﴾):</strong> يعقوب وحده!<br><strong>بالنون:</strong> التسعة الباقون.", shatRef: "الشاطبية (السكوت = النون)", shatVerse: "قرأ السبعة بالنون", durrahRef: "الدرة (الزخرف ٣٦)", durrahVerse: "كَحَفْصٍ نُقَيِّضْ يَا", key: "انفراد يعقوب!" },
        { kind: "idgham", ayah: "الزخرف: ٣١", word: "﴿مِنَ الْقَرْيَتَيْنِ﴾", readings: "الإدغام بلا غنة في <strong>﴿مِن رَّبِّهِمْ﴾</strong> (في نظائر الربع).", shatRef: S_LR, shatVerse: SV_LR, durrahRef: D_LR, durrahVerse: DV_LR, key: "لا غنة في اللام والراء اتفاقًا." },
        { kind: "imalah", ayah: "الزخرف: ١", word: "﴿حم﴾", readings: "<strong>إمالة الحاء:</strong> ابن ذكوان، أبو عمرو، شعبة، حمزة، الكسائي، خلف.<br><strong>تقليل:</strong> ورش.", shatRef: "الشاطبية ٧٣٩", shatVerse: "وَحَا مِيمَ صِحْبَةٌ حَلَا", durrahRef: D_IM_YA, durrahVerse: DV_IM_YA, key: "رابع الحواميم السبع!" }
      ]
    },
    // ٦: الزخرف ٤٦–٨٩ (٢٠١ - ختام الزخرف!)
    {
      id: "j25-zukhruf-q02", juz: 25, hizb: 49, quarterNum: 201,
      badge: "الجزء ٢٥ • الحزب ٤٩ • الربع ٤ (ختام سورة الزخرف)",
      title: "ربع ﴿وَلَقَدْ أَرْسَلْنَا مُوسَىٰ بِآيَاتِنَا﴾",
      surahRange: "الزخرف: ٤٦–٨٩", status: "ready",
      items: [
        { kind: "farsh", ayah: "الزخرف: ٥٧", word: "﴿يَصِدُّونَ﴾", readings: "<strong>كسر الصاد:</strong> ابن كثير، أبو عمرو، عاصم، حمزة، يعقوب.<br><strong>ضم الصاد:</strong> نافع، ابن عامر، الكسائي، أبو جعفر، خلف العاشر (خالف حمزة!).", shatRef: "الشاطبية (الزخرف ٥٧)", shatVerse: "يَصُدُّونَ كَسْرُ الضَّمِّ فِي حَقِّ نَهْشَلَا", durrahRef: "الدرة (الزخرف ٥٧)", durrahVerse: "ضُمَّ يَصُدُّ فِقْ", key: "مخالفة خلف العاشر لحمزة!" },
        { kind: "idgham", ayah: "الزخرف: ٨١", word: "﴿وَلَدٌ﴾", readings: "الإدغام بلا غنة في <strong>﴿وَلَدٌ﴾</strong> (لا إدغام)؛ أما ﴿مِن رَّحْمَتِهِ﴾ (في نظائر الربع) فبلا غنة اتفاقًا!", shatRef: S_LR, shatVerse: SV_LR, durrahRef: D_LR, durrahVerse: DV_LR, key: "لا غنة في اللام والراء اتفاقًا." },
        { kind: "imalah", ayah: "الزخرف: ٤٦", word: "﴿مُوسَىٰ﴾", readings: R_IM_YA, shatRef: S_IM_YA, shatVerse: SV_IM_YA, durrahRef: D_IM_YA, durrahVerse: DV_IM_YA, key: "ذات ياء — ختام الزخرف!" }
      ]
    },
    // ٧: الدخان ١–٣٧ (٢٠٢ - مطلع الدخان!)
    {
      id: "j25-dukhan-q01", juz: 25, hizb: 50, quarterNum: 202,
      badge: "الجزء ٢٥ • الحزب ٥٠ • الربع ١ (مطلع سورة الدخان)",
      title: "ربع ﴿حم ۝ وَالْكِتَابِ الْمُبِينِ﴾ (الدخان)",
      surahRange: "الدخان: ١–٣٧", status: "ready",
      items: [
        { kind: "idgham", ayah: "الدخان: ٦", word: "﴿رَحْمَةً مِّن رَّبِّكَ﴾", readings: "إدغام التنوين في الميم بغنة، وإدغام النون الساكنة في الراء بلا غنة لجميع القراء العشرة!", shatRef: S_LR, shatVerse: SV_LR, durrahRef: D_LR, durrahVerse: DV_LR, key: "آية نموذجية لأحكام الإدغام!" },
        { kind: "imalah", ayah: "الدخان: ١", word: "﴿حم﴾", readings: "<strong>إمالة الحاء:</strong> ابن ذكوان، أبو عمرو، شعبة، حمزة، الكسائي، خلف.<br><strong>تقليل:</strong> ورش.", shatRef: "الشاطبية ٧٣٩", shatVerse: "وَحَا مِيمَ صِحْبَةٌ حَلَا", durrahRef: D_IM_YA, durrahVerse: DV_IM_YA, key: "خامس الحواميم السبع!" }
      ]
    },
    // ٨: الدخان ٣٨–٥٩ (٢٠٣ - ختام الدخان!)
    {
      id: "j25-dukhan-q02", juz: 25, hizb: 50, quarterNum: 203,
      badge: "الجزء ٢٥ • الحزب ٥٠ • الربع ٢ (ختام سورة الدخان)",
      title: "ربع ﴿وَمَا خَلَقْنَا السَّمَاوَاتِ وَالْأَرْضَ﴾",
      surahRange: "الدخان: ٣٨–٥٩", status: "ready",
      items: [
        { kind: "farsh", ayah: "الدخان: ٤٥", word: "﴿تَغْلِي﴾", readings: "<strong>بالياء (﴿يَغْلِي﴾):</strong> ابن كثير، حفص، رويس.<br><strong>بالتاء:</strong> السبعة الباقون.", shatRef: "الشاطبية (الدخان ٤٥)", shatVerse: "وَيَغْلِي دَنَا عَلَا", durrahRef: "الدرة (الدخان ٤٥)", durrahVerse: "وَتَغْلِي فَذَكِّرْ طُلْ", key: "تذكير رويس!" },
        { kind: "farsh", ayah: "الدخان: ٤٧", word: "﴿فَاعْتِلُوهُ﴾", readings: "<strong>ضم التاء:</strong> ابن كثير، أبو عمرو، ابن عامر، عاصم، يعقوب.<br><strong>كسر التاء:</strong> الخمسة الباقون.", shatRef: "الشاطبية (الدخان ٤٧)", shatVerse: "ضم التاء لابن كثير وأبي عمرو وابن عامر وعاصم", durrahRef: "الدرة (الدخان ٤٧)", durrahVerse: "وَضُمَّ اعْتَلَوْا حَلَا", key: "ضم التاء ليعقوب!" },
        { kind: "idgham", ayah: "الدخان: ٥٧", word: "﴿مِن رَّبِّكَ﴾", readings: "إدغام النون الساكنة في الراء بلا غنة لجميع القراء العشرة!", shatRef: S_LR, shatVerse: SV_LR, durrahRef: D_LR, durrahVerse: DV_LR, key: "لا غنة في اللام والراء اتفاقًا." },
        { kind: "imalah", ayah: "الدخان: ٥٦", word: "﴿الْمَوْتَةَ﴾", readings: R_IM_HA, shatRef: S_IM_HA, shatVerse: SV_IM_HA, durrahRef: D_IM_NO, durrahVerse: DV_IM_NO, key: "هاء التأنيث المربوطة وقفًا للكسائي!" }
      ]
    },
    // ٩: الجاثية ١–٣٧ (٢٠٤ - الجاثية كاملةً وختام الجزء ٢٥!)
    {
      id: "j25-jathiyah-q01", juz: 25, hizb: 50, quarterNum: 204,
      badge: "الجزء ٢٥ • الحزب ٥٠ • الربع ٣ (سورة الجاثية كاملةً — ختام الجزء ٢٥!)",
      title: "ربع ﴿حم ۝ تَنزِيلُ الْكِتَابِ﴾ (الجاثية)",
      surahRange: "الجاثية: ١–٣٧", status: "ready",
      items: [
        { kind: "farsh", ayah: "الجاثية: ٤–٥", word: "﴿آيَاتٌ﴾", readings: "<strong>بالكسر (﴿آيَاتٍ﴾):</strong> حمزة، الكسائي، يعقوب، خلف.<br><strong>بالرفع:</strong> الستة الباقون.", shatRef: "الشاطبية (الجاثية ٤–٥)", shatVerse: "مَعًا رَفْعُ آيَاتٍ عَلَى كَسْرِهِ شَفَا", durrahRef: "الدرة (الجاثية ٤)", durrahVerse: "آيَاتِ اكْسِرْ مَعًا حُمَى", key: "الكسر في الموضعين!" },
        { kind: "farsh", ayah: "الجاثية: ٣٢", word: "﴿وَالسَّاعَةُ﴾", readings: "<strong>النصب (﴿وَالسَّاعَةَ﴾):</strong> حمزة وحده!<br><strong>الرفع:</strong> التسعة (ومنهم خلف العاشر خالف أصله!).", shatRef: "الشاطبية (الجاثية ٣٢)", shatVerse: "النصب لحمزة", durrahRef: "الدرة (الجاثية ٣٢)", durrahVerse: "وَالسَّاعَةُ الرَّفْعُ فُصِّلَا", key: "مخالفة خلف العاشر لحمزة!" },
        { kind: "idgham", ayah: "الجاثية: ٢٠", word: "﴿هُدًى وَرَحْمَةٌ﴾", readings: "إدغام التنوين في الواو <strong>بلا غنة</strong> لخلف عن حمزة وخلف العاشر، وبغنة للباقين!", shatRef: S_GHUNNA, shatVerse: SV_GHUNNA, durrahRef: D_GHUNNA, durrahVerse: DV_GHUNNA, key: "ترك الغنة لخلف مع الواو والياء!" },
        { kind: "imalah", ayah: "الجاثية: ١", word: "﴿حم﴾", readings: "<strong>إمالة الحاء:</strong> ابن ذكوان، أبو عمرو، شعبة، حمزة، الكسائي، خلف.<br><strong>تقليل:</strong> ورش.", shatRef: "الشاطبية ٧٣٩", shatVerse: "وَحَا مِيمَ صِحْبَةٌ حَلَا", durrahRef: D_IM_YA, durrahVerse: DV_IM_YA, key: "سادس الحواميم — ختام الجزء ٢٥!" }
      ]
    }
  ];

  ITEMS.forEach(q => window.SD_BUHUR_QUARTERS.push(q));
})();
