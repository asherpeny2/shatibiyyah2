/* =====================================================================
   قسم «أصول كل قارئ (بابًا بباب)» — العشرة القراء كاملين!
   - يمرّ على ١٩ بابًا من الأصول لكل إمام وراويَيه بالترتيب مع الدليل الحرفي
     من الشاطبية والدرة (موثّق من متنَي المذكرة نفسها بدون أي تأليف)
   - وضعا عرض كاملان:
       ١) 📋 عرض عام كامل بالشاهد (قابل للطباعة PDF ككتيّب خاص بأي قارئ!)
       ٢) ⚡ فلاش كاردز تفاعلية لكل قارئ (Space للقلب • ١–٤ • Undo • ملاحظتي)
   ===================================================================== */

(function () {
  const PROGRESS_KEY = "sd_reader_usul_v1";

  const CHAPTERS = [
    { key: "isti", num: "٠٤", title: "الاستعاذة", shat: "الشاطبية ٩٥: «إِذَا مَا أَرَدْتَ الدَّهْرَ تَقْرَأُ فَاسْتَعِذْ * جِهَارًا مِنَ الشَّيْطَانِ بِاللهِ مُسْجَلَا».", dur: "موافقة لأصول الثلاثة (لا مخالفة في الدرة)." },
    { key: "basm", num: "٠٥", title: "البسملة بين السورتين", shat: "الشاطبية ١٠٠–١٠١: «وَبَسْمَلَ بَيْنَ السُّورَتَيْنِ بِسُنَّةٍ * رِجَالٌ نَمَوْهَا دِرْيَةً وَتَحَمُّلَا * وَوَصْلُكَ بَيْنَ السُّورَتَيْنِ فَصَاحَةٌ * وَصِلْ وَاسْكُتَنْ كُلٌّ جَلَايَاهُ حَصَّلَا».", dur: "الدرة ١٠: «وَبَسْمَلَ بَيْنَ السُّورَتَيْنِ أَئِمَّةٌ ...»." },
    { key: "fatiha", num: "٠٦أ", title: "أم القرآن (مالك والصراط)", shat: "الشاطبية ١٠٨–١٠٩: «وَمَالِكِ يَوْمِ الدِّينِ رَاوِيهِ نَاصِرٌ ... وَعِنْدَ صِرَاطٍ وَالصِّرَاطَ لِقُنْبُلَا * بِحَيْثُ أَتَى وَالصَّادَ زَايًا أَشِمَّهَا * لَدَى خَلَفٍ وَاشْمِمْ لِخَلَّادِ الْأَوَّلَا».", dur: "الدرة ١٠–١١: «... وَمَالِكِ حُزْ فُزْ وَالصِّرَاطَ فِيهِ اسْجَلَا * وَبِالسِّينِ طِبْ ...»." },
    { key: "meem", num: "٠٦ب", title: "ميم الجمع وهاء الضمير", shat: "الشاطبية ١١٠–١١١: «عَلَيْهِمْ إِلَيْهِمْ حَمْزَةٌ وَلَدَيْهِمُو * جَمِيعًا بِضَمِّ الْهَاءِ وَقْفًا وَمَوْصِلَا * وَصِلْ ضَمَّ مِيمِ الْجَمْعِ قَبْلَ مُحَرَّكٍ * دِرَاكًا وَقَالُونُ بِتَخْيِيرِهِ جَلَا».", dur: "الدرة ١١ و١٣: «... وَاكْسِرْ عَلَيْهِمْ إِلَيْهِمُو لَدَيْهِمْ فَتًى وَالضَّمُّ فِي الْهَاءِ حُلِّلَا ... وَصِلْ ضَمَّ مِيمِ الْجَمْعِ أَصْلٌ»." },
    { key: "idgham_k", num: "٠٧–٠٨", title: "الإدغام الكبير (المثلان والمتقاربان)", shat: "الشاطبية ١١٦–١١٧: «وَدُونَكَ الْإِدْغَامَ الْكَبِيرَ وَقُطْبُهُ أَبُو عَمْرٍو الْبَصْرِيُّ فِيهِ تَحَفَّلَا * فَفِي كِلْمَةٍ عَنْهُ مَنَاسِكَكُمْ وَمَا سَلَكَكُمْ وَبَاقِي الْبَابِ لَيْسَ مُعَوَّلَا».", dur: "الدرة ١٤ و١٦: «وَبَا الصَّاحِبِ ادْغِمْ حُطْ وَأَنْسَابَ طِبْ نُسَبْ * بِحَكْ نَذْكُرَكْ إِنَّكْ جَعَلْ خُلْفُ ذَا وَلَا ... وَأُدْ مَحْضَ تَأْمَنَّا تَمَارَى حُلًا تَفَكْـ*ـكَرُوا طِبْ تُمِدُّونَنْ حَوَى أَظْهِرَنْ فُلَا»." },
    { key: "ha", num: "٠٩", title: "هاء الكناية", shat: "الشاطبية ١٥٨–١٦٠: «وَلَمْ يَصِلُوا هَا مُضْمَرٍ قَبْلَ سَاكِنٍ وَمَا قَبْلَهُ التَّحْرِيكُ لِلْكُلِّ وُصِّلَا * وَمَا قَبْلَهُ التَّسْكِينُ لِابْنِ كَثِيرِهِمْ وَفِيهِ مُهَانًا مَعْهُ حَفْصٌ أَخُو وِلَا * وَسَكِّنْ يُؤَدِّهْ مَعْ نُوَلِّهْ وَنُصْلِهِ وَنُؤْتِهْ مِنْهَا فَاعْتَبِرْ صَافِيًا حَلَا».", dur: "الدرة ١٨–٢١ (باب هاء الكناية ومخالفات الثلاثة)." },
    { key: "madd", num: "١٠", title: "المد والقصر والبدل واللين المهموز", shat: "الشاطبية ١٦٩ و١٧١: «فَإِنْ يَنْفَصِلْ فَالْقَصْرَ بَادِرْهُ طَالِبًا * بِخُلْفِهِمَا يُرْوِيكَ دَرًّا وَمُخْضِلَا ... وَمَا بَعْدَ هَمْزٍ ثَابِتٍ أَوْ مُغَيَّرٍ * فَقَصْرٌ وَقَدْ يُرْوَى لِوَرْشٍ مُطَوَّلَا».", dur: "الدرة ٢٢: «وَمَدَّهُمُ وَسِّطْ وَمَا انْفَصَلَ اقْصُرَنْ * أَلَا حُزْ وَبَعْدَ الْهَمْزِ وَاللِّينِ أُصِّلَا»." },
    { key: "hmz1", num: "١١", title: "الهمزتان من كلمة", shat: "الشاطبية ١٨٣–١٨٤: «وَتَسْهِيلُ أُخْرَى هَمْزَتَيْنِ بِكِلْمَةٍ سَمَا وَبِذَاتِ الْفَتْحِ خُلْفٌ لِتَجْمُلَا * وَقُلْ أَلِفًا عَنْ أَهْلِ مِصْرَ تَبَدَّلَتْ لِوَرْشٍ وَفِي بَغْدَادَ يُرْوَى مُسَهَّلَا».", dur: "الدرة ٢٣–٢٦ (تفصيل التسهيل والإدخال والتحقيق للثلاثة)." },
    { key: "hmz2", num: "١٢", title: "الهمزتان من كلمتين", shat: "الشاطبية ٢٠٢: «وَأَسْقَطَ الْأُولَى فِي اتِّفَاقِهِمَا مَعًا * إِذَا كَانَتَا مِنْ كِلْمَتَيْنِ فَتَى الْعُلَا».", dur: "الدرة ٢٧: «وَحَالَ اتِّفَاقٍ سَهِّلِ الثَّانِ إِذْ طَرَا * وَحَقِّقْهُمَا كَالِاخْتِلَافِ يَعِي وِلَا»." },
    { key: "hmzs", num: "١٣", title: "الهمز المفرد", shat: "الشاطبية ٢٢٠–٢٢١: «إِذَا سَكَنَتْ فَاءً مِنَ الْفِعْلِ هَمْزَةٌ فَوَرْشٌ يُرِيهَا حَرْفَ مَدٍّ مُبَدِّلَا * سِوَى جُمْلَةِ الْإِيوَاءِ وَالْوَاوُ عَنْهُ إِنْ تَفَتَّحَ إِثْرَ الضَّمِّ نَحْوُ مُؤَجَّلَا».", dur: "الدرة ٢٨: «وَسَاكِنَهُ حَقِّقْ حِمَاهُ وَأَبْدِلَنْ * إِذَنْ غَيْرَ أَنْبِئْهُمْ وَنَبِّئْهُمْ فَلَا»." },
    { key: "naql", num: "١٤", title: "النقل والسكت قبل الهمز", shat: "الشاطبية ٢٢٦: «وَحَرِّكْ لِوَرْشٍ كُلَّ سَاكِنٍ آخِرٍ * صَحِيحٍ بِشَكْلِ الْهَمْزِ وَاحْذِفْهُ مُسْهِلَا».", dur: "الدرة ٣٦–٣٧: «وَلَا نَقْلَ إِلَّا الْآنَ مَعْ يُونُسَ بَدَا وَرِدْءًا وَأَبْدِلْ أَمْ مِلْءٌ بِهِ انْقُلَا ... وَحَقِّقْ هَمْزَ الْوَقْفِ وَالسَّكْتُ أُهْمِلَا»." },
    { key: "waqf_h", num: "١٥", title: "وقف حمزة وهشام على الهمز", shat: "الشاطبية ٢٣٩–٢٧١ (تغيير الهمز المتطرف والمتوسط لحمزة، والمتطرف لهشام).", dur: "الدرة ٣٧: «وَحَقِّقْ هَمْزَ الْوَقْفِ وَالسَّكْتُ أُهْمِلَا»." },
    { key: "idh", num: "١٦", title: "إذ، قد، تاء التأنيث، هل وبل", shat: "الشاطبية ٢٧٢–٢٩٥ (أبواب الإظهار والإدغام الصغير الأربعة).", dur: "الدرة ٣٨: «وَأَظْهَرَ إِذْ مَعْ قَدْ وَتَاءِ مُؤَنَّثٍ * أَلَا حُزْ وَعِنْدَ الثَّاءِ لِلتَّاءِ فُصِّلَا»." },
    { key: "noon", num: "١٧", title: "حروف قربت والنون الساكنة والفواتح", shat: "الشاطبية ٢٩٦–٣١٢ (حروف قربت مخارجها وأحكام النون الساكنة والتنوين).", dur: "الدرة ٤١–٤٢ (السكت على الفواتح وإخفاء الغين والخاء لأبي جعفر)." },
    { key: "imalah", num: "١٨", title: "الفتح والإمالة وهاء التأنيث", shat: "الشاطبية ٣١٣ و٣٢٣: «وَحَمْزَةُ مِنْهُمْ وَالْكِسَائِيُّ بَعْدَهُ أَمَالَا ذَوَاتِ الْيَاءِ حَيْثُ تَأَصَّلَا ... وَمَعْ كَافِرِينَ الْكَافِرِينَ بِيَائِهِ * وَهَارٍ رَوَى مُرْوٍ بِخُلْفٍ صَدٍ حَلَا».", dur: "الدرة ٤٤–٤٥: «وَلَا تُمِلْ حُزْ سِوَى أَعْمَى بِسُبْحَانَ أَوَّلَا | وَطُلْ كَافِرِينَ الْكُلَّ وَالنَّمْلَ حُطْ»." },
    { key: "ra_lam", num: "١٩", title: "الراءات واللامات", shat: "الشاطبية ٣٥٥–٣٧٤ (انفراد ورش بترقيق الراء وتغليظ اللام بشروطهما).", dur: "الدرة ٤٦ (صدره): «كَقَالُونَ رَاءَاتٍ وَلَامَاتٍ اتْلُهَا»." },
    { key: "waqf_m", num: "٢٠", title: "الوقف على أواخر الكلم ومرسوم الخط", shat: "الشاطبية ٣٧٥–٣٩٨ (الروم والإشمام، التاء المبسوطة، أيه، يا أبت).", dur: "الدرة ٤٦ (عجزه): «وَقِفْ يَا أَبَهْ بِالْهَا أَلَا حُمْ وَلَمْ حُلَا»." },
    { key: "yaat", num: "٢١", title: "ياءات الإضافة وياءات الزوائد", shat: "الشاطبية ٣٩٩–٤٤٤: «وَلَيْسَتْ بِلَامِ الْفِعْلِ يَاءُ إِضَافَةٍ وَمَا هِيَ مِنْ نَفْسِ الْأُصُولِ فَتُشْكِلَا * وَلَكِنَّهَا كَالْهَاءِ وَالْكَافِ كُلُّ مَا تَلِيهِ يُرَى لِلْهَاءِ وَالْكَافِ مَدْخَلَا».", dur: "الدرة ٥١–٥٨ (ياءات الإضافة والزوائد للقراء الثلاثة)." },
    { key: "takbir", num: "٢٢", title: "التكبير عند الختم", shat: "الشاطبية ١١٢٦ و١١٢٨ و١١٣٢: «وَفِيهِ عَنِ الْمَكِّيِّينَ تَكْبِيرُهُمْ مَعَ الْخَوَاتِمِ قُرْبَ الْخَتْمِ يُرْوَى مُسَلْسَلَا ... وَقَالَ بِهِ الْبَزِّيُّ مِنْ آخِرِ الضُّحَى ... وَقُلْ لَفْظُهُ اللهُ أَكْبَرُ وَقَبْلَهُ لِأَحْمَدَ زَادَ ابْنُ الْحُبَابِ فَهَلَّلَا».", dur: "الدرة ٢٣٠–٢٤٠ (خاتمة الدرة)." }
  ];

  // القراء العشرة الكاملون (مع توضيح كل راويَين عند الاختلاف)
  const READERS = [
    {
      id: "nafi", name: "نافع المدني", rawis: "قالون (ب) • ورش (ج)", sym: "أ", origin: "الشاطبية — المدينة المنورة", source: "shat",
      rules: {
        isti: "يستحب الجهر عند الافتتاح والجمع، والإسرار في الصلاة والانفراد والدور كالجمهور.",
        basm: "<strong>قالون:</strong> البسملة فقط بين السورتين (٣ أوجه).<br><strong>ورش:</strong> البسملة والسكت والوصل (٥ أوجه؛ والسكت والوصل في الأربع الزهر على خلاف).",
        fatiha: "﴿مَلِكِ يَوْمِ الدِّينِ﴾ بحذف الألف، و﴿الصِّرَاطَ﴾ بالصاد الخالصة لكليهما.",
        meem: "<strong>قالون:</strong> الإسكان أو الصلة قبل متحرك (وبالإسكان/الصلة قبل همز قطع مع القصر/التوسط).<br><strong>ورش:</strong> الإسكان إلا قبل همز قطع فـ <strong>صلة مشبعة (٦ حركات)</strong>.",
        idgham_k: "الإظهار في الإدغام الكبير (المثلان والمتقاربان).",
        ha: "الصلة بين متحركين والقصر بعد ساكن؛ وفي ﴿يؤده، نؤته، نوله، نصله﴾: قالون قصر، ورش صلة؛ وفي ﴿فألقه﴾ قالون قصر وورش صلة؛ وفي ﴿يرضه﴾ إسكان بخلف لقالون أو ضمّ وقصر.",
        madd: "<strong>قالون:</strong> توسط المتصل (٤)، وقصر أو توسط المنفصل (٢ / ٤)، وقصر البدل.<br><strong>ورش:</strong> إشباع المتصل والمنفصل (٦)، و<strong>تثليث البدل (٢، ٤، ٦)</strong>، وتوسط وطول اللين المهموز (٤، ٦).",
        hmz1: "<strong>قالون:</strong> تسهيل الثانية مع <strong>الإدخال</strong> (بخلف في المختلف/الفتح).<br><strong>ورش:</strong> تسهيل الثانية أو إبدالها حرف مدّ (إلف مشبع قبل ساكن، أو حركتين قبل متحرك).",
        hmz2: "<strong>قالون:</strong> إسقاط الأولى في المفتوحتين، وتسهيل الأولى في المكسورتين والمضمومتين.<br><strong>ورش:</strong> تسهيل الثانية أو إبدالها في المتفقتين. وفي المختلفتين (٥ أنواع): كلاهما على قاعدة «سما».",
        hmzs: "<strong>قالون:</strong> التحقيق في الأصل (إلا كلمات مخصوصة كـ ﴿أرأيت﴾ ونحوها).<br><strong>ورش:</strong> إبدال كل همزة ساكنة فاءً للفعل (سوى الإيواء)، وإبدال المفتوحة بعد ضم فاءً للفعل واوًا (﴿مؤجّلًا﴾).",
        naql: "<strong>قالون:</strong> التحقيق بلا نقل (إلا مواضع كـ ﴿عادًا الأولى﴾، ﴿ردءًا﴾).<br><strong>ورش:</strong> <strong>النقل</strong> لكل ساكن صحيح آخر الكلمة (غير ميم الجمع) قبل همز قطع (﴿قد أفلح، الأرض﴾).",
        waqf_h: "التحقيق عند الوقف على الهمز كالجمهور.",
        idh: "<strong>قالون:</strong> الإظهار في الأبواب الأربعة.<br><strong>ورش:</strong> الإظهار إلا في <strong>٣ حروف فقط</strong>: دال «قد» قبل (الضاد، الظاء)، وتاء التأنيث قبل (الظاء).",
        noon: "إدغام بغنة في (ينمو)، وبلا غنة في (ل، ر) • إظهار حلقي للستة • وفي ﴿يس والقرآن / ن والقلم﴾: ورش إدغام بخلف/إظهار حسب الموضع.",
        imalah: "<strong>قالون:</strong> الفتح في الأصل (إلا ﴿التوراة﴾ بخلف).<br><strong>ورش:</strong> <strong>تقليل ذوات الياء بخلف</strong> (مرتبط بتحرير البدل!)، وتقليل <strong>ذوات الراء</strong> ورؤوس الآي الـ ١١ قولًا واحدًا.",
        ra_lam: "<strong>قالون:</strong> تفخيم الراء وترقيق اللام (كحفص).<br><strong>ورش:</strong> <strong>ترقيق الراء</strong> (بعد ياء ساكنة/كسر لازم مع موانعها) و<strong>تغليظ اللام المفتوحة</strong> بعد (ص، ط، ظ مفتوحة/ساكنة).",
        waqf_m: "الوقف بالتاء على التاء المبسوطة و﴿يا أبتِ﴾، وبلا ألف على ﴿أيّهُ﴾، وبالروم والإشمام وفق القيود.",
        yaat: "فتح كثير من ياءات الإضافة قبل الهمزات وأل التعريف • وإثبات غالب ياءات الزوائد <strong>وصلًا فقط</strong>.",
        takbir: "لا تكبير عن نافع من طريق الشاطبية."
      }
    },
    {
      id: "ibnkathir", name: "ابن كثير المكي", rawis: "البزّي (هـ) • قنبل (ز)", sym: "د", origin: "الشاطبية — مكة المكرمة", source: "shat",
      rules: {
        isti: "كالجمهور: الجهر في الافتتاح والجمع، والإسرار في الصلاة والانفراد والدور.",
        basm: "<strong>البسملة فقط</strong> بين السورتين (٣ أوجه: قطع الجميع، قطع الأول ووصل الثاني بالثالث، وصل الجميع).",
        fatiha: "﴿مَلِكِ يَوْمِ الدِّينِ﴾ بحذف الألف • ﴿الصِّرَاطَ﴾: <strong>البزي</strong> بالصاد، و<strong>قنبل</strong> بالسين مطلقًا!",
        meem: "<strong>صلة ميم الجمع</strong> بضمة مطلقًا قبل متحرك (وبالإسكان وقفًا)، وكسر الهاء في ﴿عليهم، إليهم، لديهم﴾.",
        idgham_k: "الإظهار في الإدغام الكبير (إلا مواضع خاصة للبزي كإدغام التاء في التاء نحو ﴿تَفرَّقوا﴾ وصلًا بشروط).",
        ha: "<strong>أشهر أصل له:</strong> صلة هاء الكناية حتى <strong>بعد الساكن</strong> نحو ﴿فيه هدى، منه، إليه، فيه مهانًا﴾ (مع القصر في كلمات منصوص عليها كـ ﴿أرجه، فألقه﴾ على تفصيل الباب).",
        madd: "توسط المتصل (٤)، و<strong>قصر المنفصل (٢)</strong>، وقصر البدل.",
        hmz1: "تسهيل الهمزة الثانية <strong>بلا إدخال</strong> (في المفتوحتين والمكسورتين والمضمومتين).",
        hmz2: "<strong>البزي:</strong> إسقاط الأولى في المفتوحتين وتسهيل الأولى في الأخريين.<br><strong>قنبل:</strong> تسهيل الثانية أو إبدالها كورش. والمختلفتان على قاعدة «سما».",
        hmzs: "التحقيق في الأصل (إلا كلمات مخصوصة نحو ﴿ضئزى﴾ أو ﴿مؤصدة﴾ ونحوها في الفرش).",
        naql: "التحقيق بلا نقل ولا سكت قبل الهمز.",
        waqf_h: "التحقيق عند الوقف على الهمز.",
        idh: "<strong>الإظهار الدائم</strong> في الأبواب الأربعة (إذ، قد، تاء التأنيث، هل وبل).",
        noon: "أحكام النون الساكنة القياسية (غنة في ينمو، بلا غنة في ل/ر، إظهار حلقي للستة).",
        imalah: "<strong>الفتح</strong> مطلقًا (لا إمالة ولا تقليل).",
        ra_lam: "تفخيم الراء وترقيق اللام (عدا لفظ الجلالة بعد فتح/ضم).",
        waqf_m: "الوقف <strong>بالهاء</strong> على التاء المبسوطة (﴿رحمت، نعمت﴾) وعلى <strong>﴿يا أبتِ﴾</strong> («يا أبهْ»).",
        yaat: "فتح طائفة من ياءات الإضافة (من أهل سما) • و<strong>إثبات ياءات الزوائد وصلًا ووقفًا</strong> في مواضعه!",
        takbir: "<strong>أصل باب التكبير!</strong> مرويّ عن المكيين (البزي، وبعضهم عن قنبل) من آخر الضحى (أو الليل): «الله أكبر» (وزاد ابن الحباب التهليل للبزي: «لا إله إلا الله والله أكبر»)."
      }
    },
    {
      id: "abuamr", name: "أبو عمرو البصري", rawis: "الدوري (ط) • السوسي (ي)", sym: "ح", origin: "الشاطبية — البصرة", source: "shat",
      rules: {
        isti: "كالجمهور: الجهر في الافتتاح والجمع، والإسرار في الصلاة والانفراد والدور.",
        basm: "البسملة والسكت والوصل بين السورتين (٥ أوجه).",
        fatiha: "﴿مَلِكِ يَوْمِ الدِّينِ﴾ بحذف الألف، و﴿الصِّرَاطَ﴾ بالصاد الخالصة لكليهما.",
        meem: "إسكان ميم الجمع وصلًا ووقفًا، وكسر الهاء في ﴿عليهم، إليهم، لديهم﴾.",
        idgham_k: "<strong>السوسي:</strong> <strong>قطب الإدغام الكبير المطّرد!</strong> يدغم المثلين (كلمة: ﴿مناسككم، سلككم﴾؛ وكلمتين بشروط) والمتقاربين (١٦ حرفًا).<br><strong>الدوري:</strong> الإظهار في المطّرد.",
        ha: "<strong>أبو عمرو:</strong> إسكان ﴿يؤده، نؤته، نوله، نصله﴾ (مع شعبة وحمزة وخلف)؛ وفي ﴿يتقه﴾: الإسكان/القصر على تفصيل الباب.",
        madd: "توسط المتصل (٤) • <strong>السوسي:</strong> قصر المنفصل (٢) • <strong>الدوري:</strong> قصر أو توسط المنفصل (٢ / ٤ — وقصره من زيادات الشاطبية على التيسير!).",
        hmz1: "تسهيل الهمزة الثانية <strong>مع الإدخال</strong> (بخلف في المختلف على تفصيل الباب).",
        hmz2: "<strong>إسقاط الهمزة الأولى</strong> في المتفقتين الثلاث (مفتوحتان، مكسورتان، مضمومتان) مع قصر/توسط المد قبلها • والمختلفتان على قاعدة «سما».",
        hmzs: "<strong>السوسي:</strong> إبدال <strong>كل همز ساكن مطلقًا</strong> (فاءً وعينًا ولامًا، نحو ﴿يومنون، بير، ذيب﴾ سوى ما استُثني).<br><strong>الدوري:</strong> التحقيق في الأصل.",
        naql: "التحقيق بلا نقل ولا سكت (إلا نحو ﴿عادًا الأولى﴾، ﴿الآن﴾).",
        waqf_h: "التحقيق عند الوقف على الهمز.",
        idh: "يدغم كثيرًا في حروف «إذ» و«قد» وتاء التأنيث، ويدغم «هل» في التاء في ﴿هَلْ تَرَىٰ﴾ فقط!",
        noon: "الأحكام القياسية للنون الساكنة (بلا غنة في ل/ر، وغنة في ينمو).",
        imalah: "<strong>إمالة كبرى</strong> لذوات الراء وما قبل الراء المتطرفة المكسورة (﴿النارِ، الأبرارِ، كافرين﴾)، و<strong>تقليل</strong> رؤوس آي الـ ١١ (ودوري الكسائي يوافق أبا عمرو في بعض الراءات).",
        ra_lam: "تفخيم الراء وترقيق اللام (كقالون).",
        waqf_m: "الوقف <strong>بالهاء</strong> على التاء المبسوطة (﴿رحمت، نعمت﴾)، و<strong>بالألف</strong> على ﴿أَيُّهَ﴾ في المواضع الثلاثة.",
        yaat: "فتح كثير من ياءات الإضافة • وإثبات غالب ياءات الزوائد <strong>وصلًا فقط</strong>.",
        takbir: "لا تكبير عن أبي عمرو من طريق الشاطبية."
      }
    },
    {
      id: "ibnamir", name: "ابن عامر الشامي", rawis: "هشام (ل) • ابن ذكوان (م)", sym: "ك", origin: "الشاطبية — دمشق", source: "shat",
      rules: {
        isti: "كالجمهور.",
        basm: "البسملة والسكت والوصل بين السورتين (٥ أوجه).",
        fatiha: "﴿مَلِكِ يَوْمِ الدِّينِ﴾ بحذف الألف، و﴿الصِّرَاطَ﴾ بالصاد الخالصة.",
        meem: "إسكان ميم الجمع وصلًا ووقفًا، وكسر الهاء في ﴿عليهم، إليهم، لديهم﴾.",
        idgham_k: "الإظهار في الإدغام الكبير.",
        ha: "الأصل (الصلة بين متحركين والقصر بعد ساكن)، مع تفصيل ﴿أرجه، يؤده، نؤته، يتقه﴾.",
        madd: "<strong>توسط المتصل والمنفصل (٤)</strong>، وقصر البدل.",
        hmz1: "<strong>ابن ذكوان:</strong> التحقيق في الأصل.<br><strong>هشام:</strong> تسهيل أو تحقيق مع الإدخال بخلف في بعض الصور.",
        hmz2: "<strong>تحقيق الهمزتين</strong> مطلقًا (اتفاقًا واختلافًا).",
        hmzs: "التحقيق في الأصل.",
        naql: "التحقيق بلا نقل ولا سكت.",
        waqf_h: "<strong>هشام:</strong> يوافق حمزة في تغيير الهمز <strong>المتطرف فقط</strong> وقفًا!<br><strong>ابن ذكوان:</strong> التحقيق وقفًا ووصلًا.",
        idh: "<strong>ابن عامر:</strong> يدغم مواضع من «قد» وتاء التأنيث و«إذ» و«هل/بل» (وهشام أكثر إدغامًا من ابن ذكوان، مع استثناءات كـ ﴿هدمت صوامع﴾).",
        noon: "الأحكام القياسية للنون الساكنة (غنة في ينمو، بلا غنة في ل/ر).",
        imalah: "<strong>الفتح</strong> في الأصل (مع إمالات مخصوصة لابن ذكوان نحو ﴿جاء، شاء، زاد﴾ ونحوها في الفرش).",
        ra_lam: "تفخيم الراء وترقيق اللام (كقالون).",
        waqf_m: "الوقف بالتاء على التاء المبسوطة و﴿يا أبتِ﴾، وبلا ألف على ﴿أَيُّهَ﴾ (مع الوجهين لابن عامر في «أيّه» على خلاف).",
        yaat: "مذهب وسط في ياءات الإضافة (منصوص في الباب) • وحذف أكثر ياءات الزوائد.",
        takbir: "لا تكبير عن ابن عامر من طريق الشاطبية."
      }
    },
    {
      id: "asim", name: "عاصم الكوفي", rawis: "شعبة (ص) • حفص (ع)", sym: "ن", origin: "الشاطبية — الكوفة", source: "shat",
      rules: {
        isti: "كالجمهور.",
        basm: "<strong>البسملة فقط</strong> بين السورتين (٣ أوجه).",
        fatiha: "<strong>﴿مَالِكِ يَوْمِ الدِّينِ﴾ بإثبات الألف</strong>، و﴿الصِّرَاطَ﴾ بالصاد الخالصة.",
        meem: "إسكان ميم الجمع وصلًا ووقفًا، وكسر الهاء في ﴿عليهم، إليهم، لديهم﴾.",
        idgham_k: "الإظهار في الإدغام الكبير.",
        ha: "<strong>حفص:</strong> صلة <strong>﴿فِيهِ مُهَانًا﴾</strong> (مع ابن كثير)، وإسكان ﴿فألقه﴾، وقصر ﴿يتّقِه﴾ بسكون القاف!<br><strong>شعبة:</strong> إسكان ﴿يؤده، نؤته، نوله، نصله، فألقه﴾.",
        madd: "<strong>توسط المتصل والمنفصل (٤)</strong>، وقصر البدل.",
        hmz1: "<strong>تحقيق الهمزتين</strong> مطلقًا.",
        hmz2: "<strong>تحقيق الهمزتين</strong> مطلقًا (اتفاقًا واختلافًا).",
        hmzs: "التحقيق في الأصل (إلا كلمات فرشية كـ ﴿زكريا، كفؤًا، هزؤًا﴾ بالهمز أو بدونه بين حفص وشعبة).",
        naql: "التحقيق بلا نقل؛ و<strong>حفص</strong> ينفرد بسكتاته الأربع الواجبة: ﴿عِوَجَا ۜ قَيِّمًا﴾، ﴿مَرْقَدِنَا ۜ هَٰذَا﴾، ﴿مَنْ ۜ رَاقٍ﴾، ﴿بَلْ ۜ رَانَ﴾!",
        waqf_h: "التحقيق عند الوقف على الهمز.",
        idh: "<strong>الإظهار الدائم</strong> في الأبواب الأربعة (وسكت حفص على ﴿بل ران﴾!).",
        noon: "الأحكام القياسية (غنة في ينمو، بلا غنة في ل/ر، إظهار حلقي للستة).",
        imalah: "<strong>حفص:</strong> الفتح مطلقًا إلا <strong>إمالة واحدة: ﴿مَجْر۪ىٰهَا﴾</strong> (هود ٤١).<br><strong>شعبة:</strong> يُميل كلمات مخصوصة منها ﴿رمى، أعمى، رأى، سدى﴾.",
        ra_lam: "تفخيم الراء وترقيق اللام (عدا لفظ الجلالة).",
        waqf_m: "الوقف بالتاء على التاء المبسوطة و﴿يا أبتِ﴾، وبلا ألف على ﴿أيّهُ﴾.",
        yaat: "يسكن أكثر ياءات الإضافة (إلا ما نُصّ على فتحه كـ ﴿أجري إلا، معي﴾) • ويحذف غالب ياءات الزوائد.",
        takbir: "لا تكبير عن عاصم من طريق الشاطبية."
      }
    },
    {
      id: "hamzah", name: "حمزة الكوفي", rawis: "خلف (ض) • خلّاد (ق)", sym: "ف", origin: "الشاطبية — الكوفة", source: "shat",
      rules: {
        isti: "كالجمهور (وقيل في البيت ٩٩ إن الفاء لحمزة بالإخفاء، والراجح عدمه في مقام الإعلان).",
        basm: "<strong>الوصل بلا بسملة</strong> بين السورتين (وجه واحد: «ووصلك بين السورتين فصاحةٌ»).",
        fatiha: "﴿مَلِكِ﴾ بحذف الألف • ﴿الصِّرَاطَ﴾: <strong>خلف</strong> إشمام الصاد زايًا مطلقًا • <strong>خلّاد</strong> إشمام الموضع الأول في الفاتحة فقط!",
        meem: "<strong>ضم الهاء في ﴿عَلَيْهُم، إِلَيْهُم، لَدَيْهُم﴾</strong> وصلًا ووقفًا! وإسكان ميم الجمع وصلًا ووقفًا.",
        idgham_k: "الإظهار في الإدغام الكبير.",
        ha: "إسكان ﴿يؤده، نؤته، نوله، نصله، فألقه﴾ (مع شعبة وأبي عمرو)، وضم هاء ﴿أرجه﴾/قصره وفق التفصيل.",
        madd: "<strong>إشباع المتصل والمنفصل (٦ حركات)</strong>، وقصر البدل.",
        hmz1: "<strong>تحقيق الهمزتين</strong> مطلقًا.",
        hmz2: "<strong>تحقيق الهمزتين</strong> مطلقًا (اتفاقًا واختلافًا).",
        hmzs: "التحقيق وصلًا (وله التغيير وقفًا في بابه!).",
        naql: "<strong>السكت قبل الهمز!</strong> <strong>خلف:</strong> سكت في (أل، شيء، الساكن المفصول).<br><strong>خلّاد:</strong> سكت أو تركه في (أل، شيء)، وترك السكت في المفصول.",
        waqf_h: "<strong>أشهر أصوله!</strong> تغيير الهمز <strong>المتطرف والمتوسط</strong> وقفًا (إبدال، تسهيل، نقل، حذف) على أصوله الأربعة!",
        idh: "يدغم في الدال والتاء في «إذ»، والثمانية في «قد»، والستة في تاء التأنيث، والثاء والتاء والسين في «هل/بل».",
        noon: "<strong>خلف عن حمزة:</strong> إدغام النون والتنوين في <strong>الواو والياء بلا غنّة</strong>!<br><strong>خلّاد:</strong> إدغام بغنة.",
        imalah: "<strong>إمالة كبرى مطّردة</strong> لذوات الياء ورؤوس الآي الـ ١١ وذوات الراء (مع استثناءات يسيرة).",
        ra_lam: "تفخيم الراء وترقيق اللام (كقالون).",
        waqf_m: "الوقف بالتاء على التاء المبسوطة و﴿يا أبتِ﴾، وبلا ألف على ﴿أيّهُ﴾.",
        yaat: "يسكن أكثر ياءات الإضافة • ويحذف أكثر ياءات الزوائد.",
        takbir: "لا تكبير عن حمزة من طريق الشاطبية."
      }
    },
    {
      id: "kisai", name: "الكسائي الكوفي", rawis: "أبو الحارث (س) • الدوري (ت)", sym: "ر", origin: "الشاطبية — الكوفة", source: "shat",
      rules: {
        isti: "كالجمهور.",
        basm: "<strong>البسملة فقط</strong> بين السورتين (٣ أوجه).",
        fatiha: "<strong>﴿مَالِكِ يَوْمِ الدِّينِ﴾ بإثبات الألف</strong>، و﴿الصِّرَاطَ﴾ بالصاد الخالصة.",
        meem: "إسكان ميم الجمع وصلًا ووقفًا، وكسر الهاء في ﴿عليهم، إليهم، لديهم﴾.",
        idgham_k: "الإظهار في الإدغام الكبير.",
        ha: "الأصل مع تفصيل الكلمات السبع في الباب ٠٩.",
        madd: "<strong>توسط المتصل والمنفصل (٤)</strong>، وقصر البدل.",
        hmz1: "<strong>تحقيق الهمزتين</strong> مطلقًا.",
        hmz2: "<strong>تحقيق الهمزتين</strong> مطلقًا (اتفاقًا واختلافًا).",
        hmzs: "التحقيق في الأصل (إلا كلمات فرشية كـ ﴿الذئب، بئس، مؤصدة﴾ وفق الموضع).",
        naql: "التحقيق بلا نقل ولا سكت.",
        waqf_h: "التحقيق عند الوقف على الهمز.",
        idh: "<strong>الأكثر إدغامًا في السبعة!</strong> يدغم في جميع حروف «إذ» و«قد» وتاء التأنيث و«هل وبل» الثمانية.",
        noon: "الأحكام القياسية للنون الساكنة (غنة في ينمو، بلا غنة في ل/ر).",
        imalah: "<strong>إمالة كبرى</strong> لذوات الياء ورؤوس الآي + <strong>ينفرد بإمالة هاء التأنيث وقفًا</strong> (﴿رحمة، جنة، الصلاة﴾) بشروطها!",
        ra_lam: "تفخيم الراء وترقيق اللام (كقالون).",
        waqf_m: "الوقف <strong>بالهاء</strong> على التاء المبسوطة (﴿رحمت، نعمت﴾)، و<strong>بالألف</strong> على ﴿أَيُّهَ﴾ في المواضع الثلاثة.",
        yaat: "يسكن أكثر ياءات الإضافة • ويثبت ياءات زوائد مخصوصة (كـ ﴿تمدونن، دعاء﴾ وفق الباب).",
        takbir: "لا تكبير عن الكسائي من طريق الشاطبية."
      }
    },
    {
      id: "abujafar", name: "أبو جعفر المدني", rawis: "ابن وردان (ب) • ابن جمّاز (ج)", sym: "أ (د)", origin: "الدرة — أصله: نافع", source: "durrah",
      rules: {
        isti: "كأصله نافع (الجهر في الافتتاح والجمع، والإسرار في الصلاة والانفراد والدور).",
        basm: "<strong>البسملة فقط</strong> بين السورتين (كقالون: ٣ أوجه).",
        fatiha: "﴿مَلِكِ﴾ بحذف الألف، و﴿الصِّرَاطَ﴾ بالصاد الخالصة.",
        meem: "<strong>صلة ميم الجمع مطلقًا</strong> بضمة قبل كل متحرك (حتى قبل همز قطع مع القصر فقط!).",
        idgham_k: "الإظهار في الإدغام الكبير • وينفرد بـ <strong>إدغام ﴿تَأْمَنَّا﴾ محضًا بلا إشارة</strong> (الدرة ١٦)!",
        ha: "<strong>إسكان</strong> ﴿يؤده، نؤته، نوله، نصله، فألقه﴾ (مخالفًا لنافع!).",
        madd: "توسط المتصل (٤)، و<strong>قصر المنفصل (٢)</strong> («ألا حُزْ»)، وقصر البدل.",
        hmz1: "تسهيل الهمزة الثانية <strong>مع الإدخال</strong> في المواضع القياسية (مخالفًا في كلمات منصوصة بالدرة ٢٣–٢٦).",
        hmz2: "<strong>تسهيل الثانية</strong> حال الاتفاق • وعلى قاعدة «سما» حال الاختلاف.",
        hmzs: "<strong>أشهر أصوله!</strong> <strong>إبدال كل همز ساكن مطلقًا</strong> (حتى جملة الإيواء!) <strong>إلا ﴿أنبئهم، نبّئهم﴾</strong> + حذف الهمز في ﴿مستهزئون، خاطئين، صابئون﴾ + إبدال ﴿رِئْيًا ← رِيًّا﴾.",
        naql: "لا نقل إلا في <strong>﴿آلْآنَ﴾</strong> بيونس و<strong>﴿رِدْءًا﴾</strong> و<strong>﴿مِلْءُ﴾</strong> (وعادًا الأولى).",
        waqf_h: "التحقيق وقفًا ووصلًا («وحقّق همز الوقف والسكت أُهملا»).",
        idh: "<strong>الإظهار الدائم</strong> في الأبواب الأربعة (إذ، قد، تاء التأنيث، هل وبل).",
        noon: "<strong>انفرادان شهيران!</strong> (١) <strong>السكت على حروف فواتح السور جميعًا</strong>. (٢) <strong>إخفاء النون والتنوين عند الغين والخاء</strong> إلا ﴿المنخنقة، فسينغضون، إن يكن غنيًّا﴾!",
        imalah: "<strong>الفتح</strong> في الأصل (لا إمالة ولا تقليل).",
        ra_lam: "<strong>كقالون:</strong> تفخيم الراء وترقيق اللام (الدرة ٤٦).",
        waqf_m: "الوقف <strong>بالهاء على ﴿يَا أَبَتِ﴾</strong> («وقف يا أبه بالها ألا حُمْ»)، وبالتاء على التاء المبسوطة.",
        yaat: "فتح أكثر ياءات الإضافة (كنافع) • وإثبات غالب ياءات الزوائد وصلًا.",
        takbir: "لا تكبير خاص عن أبي جعفر في الدرة."
      }
    },
    {
      id: "yaqub", name: "يعقوب الحضرمي", rawis: "رويس (ط) • روح (ي)", sym: "ح (د)", origin: "الدرة — أصله: أبو عمرو", source: "durrah",
      rules: {
        isti: "كأصله أبي عمرو.",
        basm: "كأصله أبي عمرو (البسملة والسكت والوصل: ٥ أوجه).",
        fatiha: "<strong>﴿مَالِكِ يَوْمِ الدِّينِ﴾ بإثبات الألف</strong> («حُزْ») • ﴿الصِّرَاطَ﴾: <strong>رويس بالسين</strong> («طِبْ»)، <strong>روح بالصاد</strong>!",
        meem: "<strong>ضم الهاء في ﴿عَلَيْهُم، إِلَيْهُم، لَدَيْهُم﴾</strong> (كحمزة!) • وإسكان ميم الجمع وصلًا ووقفًا.",
        idgham_k: "<strong>يعقوب براوييه:</strong> إدغام ﴿والصاحب بالجنب﴾ و﴿تتمارى﴾ و﴿أتمدونن﴾.<br><strong>رويس وحده:</strong> إدغام ٤ مواضع بلا خلاف (﴿أنساب بينهم، نسبحك، نذكرك، إنك﴾) + ١٦ موضعًا بخلف + ﴿تتفكروا﴾!",
        ha: "قصر الهاء في المواضع المخالِفة لأصله (يراجع جدول الدرة ١٨–٢١).",
        madd: "توسط المتصل (٤)، و<strong>قصر المنفصل (٢)</strong> («ألا حُزْ»)، وقصر البدل.",
        hmz1: "<strong>رويس:</strong> تسهيل الثانية <strong>بلا إدخال</strong>.<br><strong>روح:</strong> <strong>تحقيق الهمزتين!</strong>",
        hmz2: "<strong>رويس:</strong> تسهيل الثانية اتفاقًا، وعلى قاعدة «سما» اختلافًا.<br><strong>روح:</strong> <strong>تحقيق الهمزتين</strong> مطلقًا («يعي»).",
        hmzs: "<strong>التحقيق</strong> في الهمز الساكن («وساكنه حقّق حماه» — مخالفًا للسوسي!).",
        naql: "التحقيق بلا نقل ولا سكت («والسكت أُهملا»).",
        waqf_h: "التحقيق وقفًا ووصلًا.",
        idh: "<strong>الإظهار الدائم</strong> في الأبواب الأربعة (مخالفًا لأصله أبي عمرو!).",
        noon: "الأحكام القياسية للنون الساكنة (غنة في ينمو، بلا غنة في ل/ر).",
        imalah: "<strong>الفتح في الأصل</strong> (لا يُميل إلا ﴿أعمى﴾ الأولى بالإسراء ٧٢) • و<strong>رويس</strong> يُميل <strong>﴿كافرين / الكافرين﴾</strong> في كل القرآن • بينما <strong>رَوح</strong> يفتحها إلا النمل ٤٣!",
        ra_lam: "<strong>كقالون:</strong> تفخيم الراء وترقيق اللام (الدرة ٤٦).",
        waqf_m: "الوقف <strong>بالهاء</strong> على التاء المبسوطة و﴿يا أبتِ﴾ • و<strong>بالألف</strong> على ﴿أيُّهَ﴾ • و<strong>انفراد هاء السكت وقفًا</strong> (﴿فيمه، عمه، لمه، هوه، هيه، العالمينه﴾)!",
        yaat: "<strong>إثبات ياءات الزوائد وصلًا ووقفًا!</strong> (أشهر أصول يعقوب مع ابن كثير).",
        takbir: "لا تكبير خاص عن يعقوب في الدرة."
      }
    },
    {
      id: "khalaf10", name: "خلف العاشر", rawis: "إسحاق (ض) • إدريس (ق)", sym: "ف (د)", origin: "الدرة — أصله: حمزة", source: "durrah",
      rules: {
        isti: "كأصله حمزة.",
        basm: "<strong>الوصل بلا بسملة</strong> بين السورتين (كحمزة).",
        fatiha: "<strong>﴿مَالِكِ يَوْمِ الدِّينِ﴾ بإثبات الألف</strong> («فُزْ») • و﴿الصِّرَاطَ﴾ بالصاد الخالصة (مخالفًا لخلف عن حمزة!).",
        meem: "<strong>كسر الهاء</strong> في ﴿عليهم، إليهم، لديهم﴾ (مخالفًا لحمزة!) • وإسكان ميم الجمع.",
        idgham_k: "الإظهار في الإدغام الكبير (مع إظهار التاءات في «صفًا، زجرًا، تلوه، ذروًا، صبحًا» — الدرة ١٧).",
        ha: "الأصل مع مخالفة حمزة في مواضع منصوصة بالدرة ١٨–٢١.",
        madd: "<strong>توسط المتصل والمنفصل (٤)</strong> (مخالفًا لحمزة المشبع!)، وقصر البدل.",
        hmz1: "<strong>تحقيق الهمزتين</strong> مطلقًا (كحمزة).",
        hmz2: "<strong>تحقيق الهمزتين</strong> مطلقًا اتفاقًا واختلافًا (كحمزة).",
        hmzs: "التحقيق في الأصل.",
        naql: "<strong>لا سكت ولا نقل!</strong> (مخالفًا لخلف عن حمزة: «وحقّق همز الوقف والسكت أُهملا»).",
        waqf_h: "<strong>التحقيق عند الوقف على الهمز</strong> (مخالفًا لحمزة!).",
        idh: "يوافق حمزة أو يخالفه في مواضع منصوص عليها بالدرة ٣٨–٤٠.",
        noon: "<strong>إدغام النون والتنوين في الواو والياء بلا غنّة</strong> (موافقةً لروايته عن حمزة!).",
        imalah: "يميل ذوات الياء غالبًا كأصله مع فتح كلمات مخصوصة في الدرة ٤٣–٤٥.",
        ra_lam: "<strong>كقالون:</strong> تفخيم الراء وترقيق اللام (الدرة ٤٦).",
        waqf_m: "الوقف بالتاء على التاء المبسوطة و﴿يا أبتِ﴾، وبلا ألف على ﴿أيّهُ﴾.",
        yaat: "يسكن أكثر ياءات الإضافة ويحذف أكثر الزوائد (كأصله حمزة).",
        takbir: "لا تكبير خاص عن خلف العاشر في الدرة."
      }
    }
  ];

  const UI = {
    container: null,
    active: false,
    readerId: "nafi", // nafi | ibnkathir | abuamr | ibnamir | asim | hamzah | kisai | abujafar | yaqub | khalaf10
    mode: "sheet", // sheet | cards
    showProofs: true,
    // حالة الفلاش كاردز
    queue: [],
    done: 0,
    flipped: false,
    lastUndo: null,
    shuffled: false
  };

  function toArNum(n) {
    return window.SD_UTILS ? window.SD_UTILS.toArNum(n) : String(n).replace(/\d/g, d => "٠١٢٣٤٥٦٧٨٩"[d]);
  }
  function escapeHtml(s) {
    return window.SD_UTILS ? window.SD_UTILS.escapeHtml(s) : String(s || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  function shuffle(arr) {
    return window.SD_UTILS ? window.SD_UTILS.shuffle(arr) : arr.slice().sort(() => Math.random() - 0.5);
  }
  function loadProgress() {
    try { return JSON.parse(localStorage.getItem(PROGRESS_KEY) || "{}"); } catch { return {}; }
  }
  function saveProgress(obj) {
    try { localStorage.setItem(PROGRESS_KEY, JSON.stringify(obj)); } catch {}
  }

  function getReader(id) {
    return READERS.find(r => r.id === id) || READERS[0];
  }
  function buildCardsForReader(r) {
    return CHAPTERS.map(ch => ({
      id: `ur:${r.id}:${ch.key}`,
      readerId: r.id,
      readerName: r.name,
      chNum: ch.num,
      chTitle: ch.title,
      answer: r.rules[ch.key] || "—",
      shat: ch.shat || "",
      dur: ch.dur || ""
    }));
  }
  function resetCardQueue() {
    const r = getReader(UI.readerId);
    const list = buildCardsForReader(r);
    UI.queue = UI.shuffled ? shuffle(list) : list;
    UI.done = 0;
    UI.flipped = false;
    UI.lastUndo = null;
  }

  function renderSheet(r, prog) {
    const masteredCount = CHAPTERS.filter(ch => prog[`ur:${r.id}:${ch.key}`] === "ok").length;
    return `
      <section class="section-card ur-reader-hero ${r.source === "durrah" ? "is-durrah" : "is-shat"}">
        <div class="mem-sec-head">
          <div>
            <div class="chapter-kicker">${escapeHtml(r.origin)} • الرمز: <strong>${escapeHtml(r.sym)}</strong></div>
            <h2 style="border:none;padding:0;margin:0.1rem 0">${escapeHtml(r.name)} <small style="font-size:0.84rem;color:var(--muted);font-weight:600">(${escapeHtml(r.rawis)})</small></h2>
          </div>
          <span class="tracker-today-pill">متقَن: ${toArNum(masteredCount)} / ${toArNum(CHAPTERS.length)} بابًا</span>
        </div>
        <div class="ex-cheat-toggles no-print" style="margin-top:0.55rem">
          <label class="fc-check">
            <input type="checkbox" id="urShowProofsChk" ${UI.showProofs ? "checked" : ""}>
            <span>📘📙 إظهار الشاهد الحرفي من الشاطبية والدرة</span>
          </label>
          <button type="button" class="btn btn-outline mem-xs-btn" id="urPrintBtn">🖨️ طباعة أصول «${escapeHtml(r.name)}» PDF</button>
        </div>
      </section>

      <div class="ur-sheet-list">
        ${CHAPTERS.map(ch => {
          const cid = `ur:${r.id}:${ch.key}`;
          const isOk = prog[cid] === "ok";
          return `
            <article class="section-card ur-row ${isOk ? "is-mastered" : ""}">
              <div class="ur-row-head">
                <span class="bh-ayah-tag">الباب ${ch.num}</span>
                <strong>${escapeHtml(ch.title)}</strong>
                <button type="button" class="tracker-chip no-print ${isOk ? "is-done" : ""}" data-ur-mark="${cid}">${isOk ? "✓ متقَن" : "علّم كمُتقَن"}</button>
              </div>
              <div class="ur-row-body">${r.rules[ch.key] || "—"}</div>
              ${UI.showProofs ? `
                <div class="ex-farsh-verses" style="margin-top:0.45rem">
                  ${ch.shat ? `<div class="ex-fv shat"><strong>📘 الشاطبية:</strong> ${escapeHtml(ch.shat)}</div>` : ""}
                  ${ch.dur ? `<div class="ex-fv durrah"><strong>📙 الدرة:</strong> ${escapeHtml(ch.dur)}</div>` : ""}
                </div>
              ` : ""}
            </article>
          `;
        }).join("")}
      </div>
    `;
  }

  function renderCards(r) {
    if (!UI.queue.length && UI.done === 0) resetCardQueue();

    if (!UI.queue.length) {
      return `
        <section class="section-card" style="text-align:center;padding:2.2rem 1.2rem">
          <div style="font-size:2.6rem">🎉</div>
          <h2 style="border:none;margin-bottom:0.25rem">بارك الله فيك! أتممتَ أصول «${escapeHtml(r.name)}» كاملةً</h2>
          <p style="color:var(--muted)">راجعتَ <strong>${toArNum(UI.done)}</strong> بابًا بالدليل من الشاطبية والدرة!</p>
          <div class="fc-start-row" style="justify-content:center">
            ${UI.lastUndo ? `<button type="button" class="btn btn-outline fc-undo-btn" id="urUndoBtn">↶ تراجع (Z)</button>` : ""}
            <button type="button" class="btn btn-primary" id="urRestartCardsBtn">🔄 إعادة مراجعة البطاقات</button>
            <button type="button" class="btn btn-outline" id="urSwitchSheetBtn">📋 عرض الصفحة الكاملة</button>
          </div>
        </section>
      `;
    }

    const card = UI.queue[0];
    const total = UI.done + UI.queue.length;
    const pct = total ? Math.round((UI.done / total) * 100) : 0;
    const noteVal = (window.SD_UTILS && window.SD_UTILS.getCardNote) ? window.SD_UTILS.getCardNote(card.id) : "";

    return `
      <div class="fc-session-bar no-print">
        <div style="display:flex;gap:0.35rem;align-items:center">
          <button type="button" class="btn btn-outline mem-sm-btn" id="urShuffleBtn">${UI.shuffled ? "🔢 بالترتيب" : "🔀 خلط"}</button>
          ${UI.lastUndo ? `<button type="button" class="btn btn-outline mem-sm-btn fc-undo-btn" id="urUndoBtn">↶ تراجع</button>` : ""}
        </div>
        <div class="fc-session-prog">
          <span>${toArNum(UI.done)} / ${toArNum(total)}</span>
          <div class="progress-bar" style="width:140px"><div class="progress-fill" style="width:${pct}%"></div></div>
        </div>
        <span class="bh-ayah-tag">الباب ${card.chNum}</span>
      </div>

      <section class="mem-stage-card ${r.source === "durrah" ? "is-durrah" : "is-shat"}">
        <div class="bh-quiz-q">
          <div class="bh-ayah-tag" style="display:inline-block;margin-bottom:0.4rem">${escapeHtml(r.name)} (${escapeHtml(r.rawis)})</div>
          <h2 class="bh-word" style="font-size:1.4rem">ما أصل «${escapeHtml(r.name)}» في باب: ${escapeHtml(card.chTitle)}؟</h2>
          <p style="color:var(--muted);margin:0.3rem 0 0">اذكر الحكم للراويَين إن اختلفا، مع <strong>الدليل من الشاطبية والدرة</strong>.</p>
        </div>

        <div class="${UI.flipped ? "" : "hidden"}">
          <div class="bh-quiz-a">
            <div class="bh-readings">${card.answer}</div>
            <div class="bh-evidence-grid" style="margin-top:0.55rem">
              ${card.shat ? `<div class="bh-ev shat"><div class="bh-ev-head">📘 الشاطبية</div><div class="bh-ev-verse">${escapeHtml(card.shat)}</div></div>` : ""}
              ${card.dur ? `<div class="bh-ev durrah"><div class="bh-ev-head">📙 الدرة</div><div class="bh-ev-verse">${escapeHtml(card.dur)}</div></div>` : ""}
            </div>
            <div class="fc-note-box">
              <label for="urNoteIn">📝 ملاحظتي الخاصة:</label>
              <div class="fc-note-row">
                <input type="text" id="urNoteIn" value="${escapeHtml(noteVal)}" placeholder="اكتب تنبيه الشيخ أو رابط حفظ...">
                <button type="button" class="btn btn-outline mem-xs-btn" id="urSaveNoteBtn">حفظ</button>
              </div>
            </div>
          </div>
          <div class="fc-swipe-hint no-print">على الموبايل: اسحب يمينًا = <strong>متقَن ✓</strong> • يسارًا = <strong>إعادة ↺</strong></div>
          <div class="fc-rating-bar" style="margin-top:0.7rem">
            <button type="button" class="rate-btn r-again" data-ur-rate="1"><strong>١ • إعادة</strong><small>بعد ٣ بطاقات</small></button>
            <button type="button" class="rate-btn r-good" data-ur-rate="3"><strong>٣ • متقَن ✓</strong><small>التالي</small></button>
          </div>
        </div>

        <div class="${UI.flipped ? "hidden" : ""} mem-start-actions" style="margin-top:1.1rem">
          <button type="button" class="btn btn-primary mem-btn-lg" id="urFlipBtn">إظهار الحكم والدليل (Space)</button>
        </div>
      </section>
    `;
  }

  function rateCurrent(rating) {
    if (UI.mode !== "cards" || !UI.queue.length) return;
    const card = UI.queue.shift();
    const prog = loadProgress();
    const prevVal = prog[card.id] || "";
    const doneBefore = UI.done;
    let reinsertedPos = null;
    if (rating === 1) {
      prog[card.id] = "again";
      reinsertedPos = Math.min(3, UI.queue.length);
      UI.queue.splice(reinsertedPos, 0, card);
    } else {
      prog[card.id] = "ok";
      UI.done += 1;
    }
    saveProgress(prog);
    UI.lastUndo = { card, prevVal, doneBefore, reinsertedPos };
    UI.flipped = false;
    render();
  }

  function undoLast() {
    const u = UI.lastUndo;
    if (!u) return;
    const prog = loadProgress();
    if (u.prevVal) prog[u.card.id] = u.prevVal;
    else delete prog[u.card.id];
    saveProgress(prog);
    if (u.reinsertedPos !== null && u.reinsertedPos < UI.queue.length && UI.queue[u.reinsertedPos] === u.card) {
      UI.queue.splice(u.reinsertedPos, 1);
    }
    UI.queue.unshift(u.card);
    UI.done = u.doneBefore;
    UI.flipped = true;
    UI.lastUndo = null;
    render();
  }

  function render(container) {
    if (container) UI.container = container;
    if (!UI.container) return;
    UI.active = true;
    const r = getReader(UI.readerId);
    const prog = loadProgress();

    UI.container.innerHTML = `
      <header class="chapter-header no-print">
        <div class="chapter-kicker">أصول القراء العشرة • بابًا بباب • مع الشاهد الحرفي</div>
        <h1>👤 أصول كل قارئ (عام بالشاهد + فلاش كاردز)</h1>
        <p style="margin:0.25rem 0 0;color:var(--muted)">اختر أي إمام من العشرة ليمرّ لك على كل أبواب الأصول (٠٤–٢٢) بأسلوبَين: صفحة كاملة قابلة للطباعة أو فلاش كاردز تفاعلية!</p>
      </header>

      <section class="section-card no-print" style="padding:0.85rem 1rem">
        <div class="ur-readers-grid">
          ${READERS.map(item => `
            <button type="button" class="ur-reader-chip ${item.id === r.id ? "active" : ""} ${item.source === "durrah" ? "is-durrah" : ""}" data-ur-reader="${item.id}">
              <strong>${escapeHtml(item.name)}</strong>
              <small>${escapeHtml(item.rawis)}</small>
            </button>
          `).join("")}
        </div>
        <div class="sub-tabs" style="margin-top:0.8rem">
          <button type="button" class="sub-tab ${UI.mode === "sheet" ? "active" : ""}" data-ur-mode="sheet">📋 عرض عام كامل بالشاهد</button>
          <button type="button" class="sub-tab ${UI.mode === "cards" ? "active" : ""}" data-ur-mode="cards">⚡ فلاش كاردز القارئ (${toArNum(CHAPTERS.length)})</button>
        </div>
      </section>

      ${UI.mode === "sheet" ? renderSheet(r, prog) : renderCards(r)}
    `;

    bindEvents();
  }

  function bindEvents() {
    const c = UI.container;
    if (!c) return;

    c.querySelectorAll("[data-ur-reader]").forEach(btn => btn.addEventListener("click", () => {
      UI.readerId = btn.dataset.urReader;
      resetCardQueue();
      render();
    }));
    c.querySelectorAll("[data-ur-mode]").forEach(btn => btn.addEventListener("click", () => {
      UI.mode = btn.dataset.urMode;
      if (UI.mode === "cards") resetCardQueue();
      render();
    }));
    const sp = c.querySelector("#urShowProofsChk");
    if (sp) sp.addEventListener("change", () => { UI.showProofs = sp.checked; render(); });
    const pb = c.querySelector("#urPrintBtn");
    if (pb) pb.addEventListener("click", () => {
      document.body.classList.remove("print-study-only", "print-all-mode");
      setTimeout(() => window.print(), 100);
    });
    c.querySelectorAll("[data-ur-mark]").forEach(btn => btn.addEventListener("click", () => {
      const cid = btn.dataset.urMark;
      const prog = loadProgress();
      prog[cid] = prog[cid] === "ok" ? "" : "ok";
      if (!prog[cid]) delete prog[cid];
      saveProgress(prog);
      render();
    }));

    const fb = c.querySelector("#urFlipBtn");
    if (fb) fb.addEventListener("click", () => { UI.flipped = true; render(); });
    c.querySelectorAll("[data-ur-rate]").forEach(btn => btn.addEventListener("click", () => rateCurrent(parseInt(btn.dataset.urRate, 10))));
    const ub = c.querySelector("#urUndoBtn");
    if (ub) ub.addEventListener("click", undoLast);
    const sh = c.querySelector("#urShuffleBtn");
    if (sh) sh.addEventListener("click", () => { UI.shuffled = !UI.shuffled; resetCardQueue(); render(); });
    const rs = c.querySelector("#urRestartCardsBtn");
    if (rs) rs.addEventListener("click", () => { resetCardQueue(); render(); });
    const sws = c.querySelector("#urSwitchSheetBtn");
    if (sws) sws.addEventListener("click", () => { UI.mode = "sheet"; render(); });

    const ns = c.querySelector("#urSaveNoteBtn");
    const ni = c.querySelector("#urNoteIn");
    if (ns && ni && UI.queue.length) {
      const cid = UI.queue[0].id;
      const saveN = () => {
        if (window.SD_UTILS && window.SD_UTILS.setCardNote) {
          window.SD_UTILS.setCardNote(cid, ni.value);
          if (window.SD_UTILS.toast) window.SD_UTILS.toast("📝 تم حفظ ملاحظتك!", "ok", 1800);
        }
      };
      ns.addEventListener("click", saveN);
      ni.addEventListener("keydown", e => { if (e.key === "Enter") { e.preventDefault(); saveN(); } });
    }
    const stage = c.querySelector(".mem-stage-card");
    if (stage && UI.mode === "cards" && UI.flipped) {
      let sx = 0, sy = 0, act = false;
      stage.addEventListener("touchstart", e => {
        if (!e.touches || !e.touches[0]) return;
        if (e.target && e.target.closest && e.target.closest(".fc-note-box, button, input")) return;
        sx = e.touches[0].clientX; sy = e.touches[0].clientY; act = true;
      }, { passive: true });
      stage.addEventListener("touchend", e => {
        if (!act || !e.changedTouches || !e.changedTouches[0]) return;
        act = false;
        const dx = e.changedTouches[0].clientX - sx;
        const dy = e.changedTouches[0].clientY - sy;
        if (Math.abs(dx) < 80 || Math.abs(dy) > Math.abs(dx)) return;
        rateCurrent(dx > 0 ? 3 : 1);
      }, { passive: true });
    }
  }

  document.addEventListener("keydown", e => {
    if (!UI.active || UI.mode !== "cards" || !UI.container || !document.body.contains(UI.container)) return;
    if (["INPUT", "TEXTAREA", "SELECT"].includes((e.target || {}).tagName)) return;
    if (e.code === "Space" && !UI.flipped) { e.preventDefault(); UI.flipped = true; render(); }
    else if (UI.flipped && (e.key === "1" || e.key === "3")) rateCurrent(parseInt(e.key, 10));
    else if ((e.key === "z" || e.key === "Z" || e.key === "ئ") && UI.lastUndo) { e.preventDefault(); undoLast(); }
  });

  window.SD_USUL_READERS = {
    render(container) {
      UI.active = true;
      render(container);
    },
    deactivate() { UI.active = false; }
  };
})();
