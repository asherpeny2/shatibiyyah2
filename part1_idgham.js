/* =====================================================================
   الجزء الأول — الأبواب ٧، ٨، ٩:
   ٠٧ الإدغام الكبير والمثلان وإدغام يعقوب (الشاطبية ١١٦–١٣١ | الدرة ١٤–١٦)
   ٠٨ إدغام المتقاربين والقواعد الخاتمة (الشاطبية ١٣٢–١٥٧ | الدرة ١٧)
   ٠٩ هاء الكناية عند القراء العشرة (الشاطبية ١٥٨–١٦٧ | الدرة ١٨–٢١)
   ===================================================================== */

(function () {
  function attach(id, data) {
    const ch = (window.SD_CHAPTERS || []).find(c => c.id === id);
    if (ch) Object.assign(ch, data);
  }

  // ============================================================
  // الباب ٠٧: الإدغام الكبير والمثلان
  // ============================================================
  attach("ch07", {
    sections: [
      {
        title: "المثلان في كلمة وكلمتين والسبب والشرط والمانع (الأبيات ١١٦–١٢٥)",
        html: `
          <div class="def-box">
            <strong>الإدغام:</strong> إدخال حرف في آخر بحيث يُنطق بهما حرفًا واحدًا مشدّدًا كالثاني. <strong>الكبير:</strong> ما تحرّك فيه الأول في الأصل (فيُسكّن ثم يُدغم، ولذلك سُمّي كبيرًا لكثرة العمل فيه). <strong>الصغير:</strong> ما سكن فيه الأول أصالةً.
          </div>
          <div class="verse-block shatibiyyah">
            <div class="verse-label"><span>متن الشاطبية — المثلان في الإدغام الكبير</span><span>الأبيات ١١٦ إلى ١٣١</span></div>
            <div class="verse-list">
              <div class="verse-row"><span class="verse-num">١١٦</span><span class="hemistich">وَدُونَكَ الْإِدْغَامَ الْكَبِيرَ وَقُطْبُهُ</span><span class="hemistich">أَبُو عَمْرٍو الْبَصْرِيُّ فِيهِ تَحَفَّلَا</span></div>
              <div class="verse-row"><span class="verse-num">١١٧</span><span class="hemistich">فَفِي كِلْمَةٍ عَنْهُ مَنَاسِكَكُمْ وَمَا</span><span class="hemistich">سَلَكَكُمْ وَبَاقِي الْبَابِ لَيْسَ مُعَوَّلَا</span></div>
              <div class="verse-row"><span class="verse-num">١١٨</span><span class="hemistich">وَمَا كَانَ مِنْ مِثْلَيْنِ فِي كِلْمَتَيْهِمَا</span><span class="hemistich">فَلَا بُدَّ مِنْ إِدْغَامِ مَا كَانَ أَوَّلَا</span></div>
              <div class="verse-row"><span class="verse-num">١١٩</span><span class="hemistich">كَـ: يَعْلَمُ مَا، فِيهِ هُدًى، وَطُبِعْ عَلَى</span><span class="hemistich">قُلُوبِهِمُ، وَالْعَفْوَ وَأْمُرْ تَمَثَّلَا</span></div>
              <div class="verse-row"><span class="verse-num">١٢٠</span><span class="hemistich">إِذَا لَمْ يَكُنْ تَا مُخْبِرٍ أَوْ مُخَاطَبٍ</span><span class="hemistich">أَوِ الْمُكْتَسِي تَنْوِينَهُ أَوْ مُثَقَّلَا</span></div>
              <div class="verse-row"><span class="verse-num">١٢١</span><span class="hemistich">كَـ: كُنْتُ تُرَابًا، أَنْتَ تُكْرِهُ، وَاسِعٌ</span><span class="hemistich">عَلِيمٌ وَأَيْضًا تَمَّ مِيقَاتُ مُثِّلَا</span></div>
              <div class="verse-row"><span class="verse-num">١٢٢</span><span class="hemistich">وَقَدْ أَظْهَرُوا فِي الْكَافِ يَحْزُنْكَ كُفْرُهُ</span><span class="hemistich">إِذِ النُّونُ تُخْفَى قَبْلَهَا لِتُجَمَّلَا</span></div>
              <div class="verse-row"><span class="verse-num">١٢٣</span><span class="hemistich">وَعِنْدَهُمُ الْوَجْهَانِ فِي كُلِّ مَوْضِعٍ</span><span class="hemistich">تَسَمَّى لِأَجْلِ الْحَذْفِ فِيهِ مُعَلَّلَا</span></div>
              <div class="verse-row"><span class="verse-num">١٢٤</span><span class="hemistich">كَـ: يَبْتَغِ مَجْزُومًا، وَإِنْ يَكُ كَاذِبًا</span><span class="hemistich">وَيَخْلُ لَكُمْ عَنْ عَالِمٍ طَيِّبِ الْخَلَا</span></div>
              <div class="verse-row"><span class="verse-num">١٢٥</span><span class="hemistich">وَيَقَوْمِ مَا لِي ثُمَّ يَقَوْمِ مَنْ بِلَا</span><span class="hemistich">خِلَافٍ عَلَى الْإِدْغَامِ لَا شَكَّ أُرْسِلَا</span></div>
              <div class="verse-row"><span class="verse-num">١٢٦</span><span class="hemistich">وَإِظْهَارُ قَوْمٍ آلَ لُوطٍ لِكَوْنِهِ</span><span class="hemistich">قَلِيلَ حُرُوفٍ رَدَّهُ مَنْ تَنَبَّلَا</span></div>
              <div class="verse-row"><span class="verse-num">١٢٧</span><span class="hemistich">بِإِدْغَامِ لَكَ كَيْدًا وَلَوْ حَجَّ مُظْهِرٌ</span><span class="hemistich">بِإِعْلَالِ ثَانِيهِ إِذَا صَحَّ لَاعْتَلَى</span></div>
              <div class="verse-row"><span class="verse-num">١٢٨</span><span class="hemistich">فَإِبْدَالُهُ مِنْ هَمْزَةٍ هَاءٌ أَصْلُهَا</span><span class="hemistich">وَقَدْ قَالَ بَعْضُ النَّاسِ مِنْ وَاوٍ أُبْدِلَا</span></div>
              <div class="verse-row"><span class="verse-num">١٢٩</span><span class="hemistich">وَوَاوُ هُوَ الْمَضْمُومُ هَاءً كَـ: هُوَ وَمَنْ</span><span class="hemistich">فَأَدْغِمْ وَمَنْ يُظْهِرْ فَبِالْمَدِّ عَلَّلَا</span></div>
              <div class="verse-row"><span class="verse-num">١٣٠</span><span class="hemistich">وَيَأْتِيَ يَوْمٌ أَدْغَمُوهُ وَنَحْوُهُ</span><span class="hemistich">وَلَا فَرْقَ يُنْجِي مَنْ عَلَى الْمَدِّ عَوَّلَا</span></div>
              <div class="verse-row"><span class="verse-num">١٣١</span><span class="hemistich">وَقَبْلَ يَئِسْنَ الْيَاءُ فِي اللَّائِ عَارِضٌ</span><span class="hemistich">سُكُونًا أَوَ اصْلًا فَهْوَ يُظْهِرُ مُسْهِلَا</span></div>
            </div>
          </div>
          <div class="warn-box"><strong>الراوي المأخوذ له بالإدغام الكبير المطّرد من طريق الشاطبية هو السوسي عن أبي عمرو.</strong> (أما الدوري فله الإظهار في المطّرد وتُدرس المواضع المنصوصة لغيره على حدة).</div>
          <div class="map-box">
            <div class="map-title">أركان الإدغام في المثلين من كلمتين</div>
            <div class="map-grid">
              <div class="map-col"><div class="map-col-head">↓ السبب</div><div class="map-col-body">تماثل الحرفين في المخرج والصفة والاسم.</div></div>
              <div class="map-col"><div class="map-col-head">↓ الشرط</div><div class="map-col-body">التقاؤهما <strong>خطًّا</strong> وحركتهما معًا (لذلك لا يُدغم <span class="quran">﴿أَنَا نَذِيرٌ﴾</span> لوجود الألف خطًّا).</div></div>
              <div class="map-col"><div class="map-col-head">↓ انتفاء الموانع الأربعة</div><div class="map-col-body">تاء المتكلم (<span class="quran">كنتُ ترابًا</span>)، تاء المخاطب (<span class="quran">أنتَ تكره</span>)، التنوين (<span class="quran">واسعٌ عليم</span>)، التشديد (<span class="quran">تمّ ميقات</span>).</div></div>
            </div>
          </div>
          <div class="table-wrap">
            <table>
              <thead><tr><th>الموضع / القاعدة</th><th>الحكم للسوسي</th><th>التعليل المبسّط</th></tr></thead>
              <tbody>
                <tr><td class="td-key">في كلمة واحدة</td><td>كلمتان فقط: <span class="quran">﴿مَنَاسِكَكُمْ﴾</span> البقرة ٢٠٠، <span class="quran">﴿سَلَكَكُمْ﴾</span> المدثر ٤٢</td><td>محصور بالنص، فلا تُقاس عليهما «جباههم».</td></tr>
                <tr><td class="td-key"><span class="quran">﴿يَحْزُنكَ كُفْرُهُ﴾</span></td><td><strong>الإظهار</strong></td><td>لأن النون قبل الكاف الأولى مخفاة، فلو أدغمت الكاف لتوالى إخفاء وإدغام.</td></tr>
                <tr><td class="td-key">مواضع الحذف للجزم الثلاثة: <span class="quran">﴿يَبْتَغِ غَيْرَ﴾</span>، <span class="quran">﴿يَكُ كَاذِبًا﴾</span>، <span class="quran">﴿يَخْلُ لَكُمْ﴾</span></td><td><strong>الوجهان</strong> (الإظهار والإدغام)</td><td>من نظر للأصل قبل الحذف أظهر، ومن نظر للفظ بعده أدغم.</td></tr>
                <tr><td class="td-key"><span class="quran">﴿يَا قَوْمِ مَا لِي﴾</span> و<span class="quran">﴿يَا قَوْمِ مَنْ﴾</span></td><td><strong>الإدغام بلا خلاف</strong></td><td>حُذفت ياء الإضافة لا حرف من بنية الفعل، فلا تُقاس على المجزوم.</td></tr>
                <tr><td class="td-key"><span class="quran">﴿آلَ لُوطٍ﴾</span> و<span class="quran">﴿هُوَ وَمَنْ﴾</span></td><td>المأخوذ للسوسي: <strong>الإدغام</strong></td><td>رُدّت حجة قلة الحروف بـ«لكَ كيدًا»، وحجة المد بـ«يأتيَ يومٌ».</td></tr>
              </tbody>
            </table>
          </div>
          <h3>أوجه السوسي الأربعة في <span class="quran">﴿وَاللَّائِي يَئِسْنَ﴾</span> (الطلاق ٤)</h3>
          <div class="table-wrap">
            <table>
              <thead><tr><th>#</th><th>عمل الهمزة (بعد حذف الياء)</th><th>مقدار الألف وما يترتب عند الوصل</th></tr></thead>
              <tbody>
                <tr><td>١</td><td>تسهيل بين بين</td><td><strong>التوسط</strong> في الألف قبل الهمزة المسهّلة</td></tr>
                <tr><td>٢</td><td>تسهيل بين بين</td><td><strong>القصر</strong> في الألف قبل الهمزة المسهّلة</td></tr>
                <tr><td>٣</td><td>إبدالها ياءً ساكنة</td><td><strong>الإشباع</strong> + <strong>الإظهار</strong> مع سكتة لطيفة بين الياءين</td></tr>
                <tr><td>٤</td><td>إبدالها ياءً ساكنة</td><td><strong>الإشباع</strong> + <strong>الإدغام</strong> في ياء «يئسن»</td></tr>
              </tbody>
            </table>
          </div>
        `
      },
      {
        title: "إدغام يعقوب ورويس والألفاظ الخاصة في الدرة (الدرة ١٤–١٦)",
        html: `
          <div class="verse-block durrah">
            <div class="verse-label"><span>متن الدرة — باب الإدغام الكبير</span><span>الأبيات ١٤ إلى ١٦</span></div>
            <div class="verse-list">
              <div class="verse-row"><span class="verse-num">١٤</span><span class="hemistich">وَبَا الصَّاحِبِ ادْغِمْ حُطْ وَأَنْسَابَ طِبْ نُسَبْ</span><span class="hemistich">بِحَكْ نَذْكُرَكْ إِنَّكْ جَعَلْ خُلْفُ ذَا وَلَا</span></div>
              <div class="verse-row"><span class="verse-num">١٥</span><span class="hemistich">بِنَحْلٍ قِبَلْ مَعْ أَنَّهُ النَّجْمُ مَعْ ذَهَبْ</span><span class="hemistich">كِتَابَ بِأَيْدِيهِمْ وَبِالْحَقِّ أَوَّلَا</span></div>
              <div class="verse-row"><span class="verse-num">١٦</span><span class="hemistich">وَأُدْ مَحْضَ تَأْمَنَّا تَمَارَى حُلًا تَفَكْـ</span><span class="hemistich">ـكَرُوا طِبْ تُمِدُّونَنْ حَوَى أَظْهِرَنْ فُلَا</span></div>
            </div>
          </div>
          <div class="map-box">
            <div class="map-title">خريطة فك البيت ١٤ من الدرة (من تقريب الدرة)</div>
            <div class="map-grid">
              <div class="map-col"><div class="map-col-head">١) حُطْ (يعقوب براوييه)</div><div class="map-col-body"><span class="quran">﴿وَالصَّاحِبِ بِالْجَنبِ﴾</span> النساء ٣٦ — إدغام بلا خلاف.</div></div>
              <div class="map-col"><div class="map-col-head">٢) طِبْ (رويس منفردًا — ٤ مواضع بلا خلاف)</div><div class="map-col-body"><span class="quran">أنسابَ بينهم</span> (المؤمنون ١٠١)، <span class="quran">نسبِّحَك كثيرًا</span>، <span class="quran">نذكرَك كثيرًا</span>، <span class="quran">إنك كنتَ</span> (طه ٣٣–٣٥).</div></div>
              <div class="map-col"><div class="map-col-head">٣) خُلْفُ ذا (رويس بخلف — ١٦ موضعًا)</div><div class="map-col-body">«جعل لكم» (٨ بالنحل)، «لا قبل لهم» (النمل ٣٧)، «وأنه هو» (٤ بالنجم)، «ذهب بسمعهم، الكتاب بأيديهم، الكتاب بالحق الأول» (البقرة ٢٠، ٧٩، ١٧٦).</div></div>
            </div>
          </div>
          <div class="table-wrap">
            <table>
              <thead><tr><th>اللفظ الخاص (البيت ١٦)</th><th>أداء القراء الثلاثة (أبو جعفر، يعقوب، خلف العاشر)</th></tr></thead>
              <tbody>
                <tr><td class="td-key"><span class="quran">﴿لَا تَأْمَنَّا﴾</span> يوسف ١١</td><td><strong>أبو جعفر:</strong> إدغام محض بلا إشارة (لا روم ولا إشمام). <strong>يعقوب وخلف:</strong> كأصليهما (الإشمام أو الروم).</td></tr>
                <tr><td class="td-key"><span class="quran">﴿تَتَمَارَى﴾</span> النجم ٥٥ / <span class="quran">﴿تَتَفَكَّرُوا﴾</span> سبأ ٤٦</td><td>إدغام التاءين وصلًا: ليعقوب في النجم، ولرويس في سبأ. وعند الابتداء بالكلمة الثانية يزول الإدغام (ولا همزة وصل لأن الفعل مضارع).</td></tr>
                <tr><td class="td-key"><span class="quran">﴿أَتُمِدُّونَنِ﴾</span> النمل ٣٦</td><td>يدغم <strong>يعقوب</strong> النونين، ويُظهر أبو جعفر وخلف.</td></tr>
              </tbody>
            </table>
          </div>
        `
      }
    ],
    basicQA: [
      { q: "قارن بين الإدغام الكبير والصغير، وعيّن راوي الإدغام المطّرد في الشاطبية.", a: "في الكبير الأول متحرك أصلًا فيُسكَّن ثم يُدغم؛ وفي الصغير الأول ساكن أصالةً. والراوي المأخوذ له بالمطّرد من الشاطبية هو السوسي عن أبي عمرو.", ref: "البيت ١١٦" },
      { q: "هل تُقاس «جباههم» على «مناسككم»؟ وما الشاهد؟", a: "لا؛ لأن السوسي اقتصر في المثلين من كلمة على «مناسككم» و«سلككم»، والشاهد: «وباقي الباب ليس معوَّلا» (البيت ١١٧).", ref: "البيت ١١٧" },
      { q: "اذكر موانع الإدغام الأربعة في المثلين مع مثال لكل مانع.", a: "تاء المتكلم (كنتُ ترابًا)، تاء المخاطب (أنت تكره)، التنوين (واسعٌ عليم)، تشديد الأول (تمّ ميقات).", ref: "البيتان ١٢٠–١٢١" },
      { q: "علّل الوجهين في «يبتغِ غيرَ»، وقارنه بـ«يا قومِ ما لي» و«يحزنكَ كفرُه».", a: "في «يبتغِ غير»: حُذفت الياء للجزم؛ فمن اعتبر الأصل أظهر ومن اعتبر اللفظ أدغم. في «يا قوم ما لي»: الإدغام بلا خلاف (ياء إضافة لا بنية فعل). في «يحزنك كفره»: الإظهار لإخفاء النون قبل الكاف.", ref: "الأبيات ١٢٢–١٢٥" },
      { q: "رتّب أوجه السوسي الأربعة في <span class='quran'>﴿وَاللَّائِي يَئِسْنَ﴾</span> عند الوصل.", a: "(١) تسهيل مع توسط الألف، (٢) تسهيل مع قصر الألف، (٣) إبدال ياء ساكنة مع إشباع الألف وإظهار بسكتة لطيفة، (٤) إبدال ياء ساكنة مع إشباع الألف وإدغام.", ref: "البيت ١٣١" },
      { q: "ميّز بين: «والصاحب بالجنب»، و«فلا أنساب بينهم»، و«جعل لكم» بالنحل عند يعقوب.", a: "«والصاحب بالجنب»: يدغمها يعقوب براوييه. «فلا أنساب بينهم»: ينفرد رويس بإدغامها بلا خلاف. «جعل لكم» بالنحل (٨ مواضع): لرويس فيها الإظهار والإدغام، ولروح الإظهار.", ref: "الدرة ١٤–١٥" },
      { q: "ما الذي يميّز قراءة أبي جعفر في <span class='quran'>﴿لَا تَأْمَنَّا﴾</span> بيوسف؟", a: "يدغم أبو جعفر النون في النون إدغامًا محضًا بلا إشارة (لا إشمام ولا روم)، بخلاف يعقوب وخلف اللذين وافقا أصليهما.", ref: "الدرة ١٦" }
    ],
    bank: {
      mcq: [
        { q: "سبب عدم إدغام <span class='quran'>﴿أَنَا نَذِيرٌ﴾</span> للسوسي:", opts: ["التنوين", "تاء المخاطب", "فصل الألف خطًّا بين النونين", "تشديد النون"], ans: 2, exp: "يشترط التقاء الحرفين خطًّا، ولو حُذفت الألف لفظًا." },
        { q: "مجموع المواضع التي لرويس فيها الخلف (إظهار وإدغام) من الدرة ١٤–١٥:", opts: ["٤ مواضع", "٨ مواضع", "١٦ موضعًا", "١٥ موضعًا"], ans: 2, exp: "جعل لكم (٨) + لا قبل لهم (١) + وأنه هو (٤) + ذهب/الكتاب بأيديهم/الكتاب بالحق أولًا (٣) = ١٦." },
        { q: "حكم رويس عند الابتداء بكلمة <span class='quran'>﴿تَتَفَكَّرُوا﴾</span> في سبأ ٤٦:", opts: ["الإدغام", "الإتيان بهمزة وصل", "نطق تاءين متحركتين بلا إدغام", "السكت"], ans: 2, exp: "يزول الإدغام عند الابتداء ولا تُزاد همزة وصل لأن الفعل مضارع." },
        { q: "في <span class='quran'>﴿وَاللَّائِي يَئِسْنَ﴾</span> للسوسي يقع الخلاف بين الإظهار والإدغام على وجه:", opts: ["التسهيل فقط", "الإبدال ياءً ساكنة فقط", "القصر فقط", "التوسط فقط"], ans: 1, exp: "على التسهيل لا يجتمع مثلان، أما على الإبدال فتلتقي ياءان." }
      ],
      applied: [
        { type: "تطبيق", q: "اذكر عدد المواضع التي في «الدرة» لرويس منفردًا بالإدغام بلا خلاف مع ذكرها.", a: "٤ مواضع: <span class='quran'>أنسابَ بينهم</span> (المؤمنون ١٠١)، <span class='quran'>نسبِّحك كثيرًا</span>، <span class='quran'>نذكرك كثيرًا</span>، <span class='quran'>إنك كنت</span> (طه ٣٣–٣٥).", ref: "الدرة ١٤" },
        { type: "سؤال مقالي", q: "كيف ناقش الشاطبي من أظهر في «آل لوط» ومن أظهر في «هُوَ ومَن»؟", a: "ردّ حجة قلة الحروف في «آل لوط» بالإدغام في «لك كيدًا». وردّ حجة المد العارض عند إسكان الواو في «هو ومن» بأن «يأتيَ يومٌ» يدغمونه مع أن الياء عند إسكانها تصير حرف مد كذلك.", ref: "الأبيات ١٢٦–١٣٠" }
      ]
    }
  });

  // ============================================================
  // الباب ٠٨: إدغام الحرفين المتقاربين
  // ============================================================
  attach("ch08", {
    sections: [
      {
        title: "القاف والكاف، والحروف الستة عشر وموانع الإدغام (الأبيات ١٣٢–١٤٣)",
        html: `
          <div class="verse-block shatibiyyah">
            <div class="verse-label"><span>متن الشاطبية — القاف والكاف والـ ١٦ حرفًا</span><span>الأبيات ١٣٢ إلى ١٤٣</span></div>
            <div class="verse-list">
              <div class="verse-row"><span class="verse-num">١٣٢</span><span class="hemistich">وَإِنْ كِلْمَةٌ حَرْفَانِ فِيهَا تَقَارَبَا</span><span class="hemistich">فَإِدْغَامُهُ لِلْقَافِ فِي الْكَافِ مُجْتَلَى</span></div>
              <div class="verse-row"><span class="verse-num">١٣٣</span><span class="hemistich">وَهَذَا إِذَا مَا قَبْلَهُ مُتَحَرِّكٌ</span><span class="hemistich">مُبِينٌ وَبَعْدَ الْكَافِ مِيمٌ تَخَلَّلَا</span></div>
              <div class="verse-row"><span class="verse-num">١٣٤</span><span class="hemistich">كَـ: يَرْزُقُكُمْ، وَاثَقَكُمْ، وَخَلَقَكُمْ</span><span class="hemistich">وَمِيثَاقَكُمْ أَظْهِرْ وَنَرْزُقُكَ انْجَلَى</span></div>
              <div class="verse-row"><span class="verse-num">١٣٥</span><span class="hemistich">وَإِدْغَامُ ذِي التَّحْرِيمِ طَلَّقَكُنَّ قُلْ</span><span class="hemistich">أَحَقُّ وَبِالتَّأْنِيثِ وَالْجَمْعِ أُثْقِلَا</span></div>
              <div class="verse-row"><span class="verse-num">١٣٦</span><span class="hemistich">وَمَهْمَا يَكُونَا كِلْمَتَيْنِ فَمُدْغِمٌ</span><span class="hemistich">أَوَائِلَ كِلْمِ الْبَيْتِ بَعْدُ عَلَى الْوِلَا</span></div>
              <div class="verse-row"><span class="verse-num">١٣٧</span><span class="hemistich">شِفَا لَمْ تَضِقْ نَفْسًا بِهَا رُمْ دَوَا ضَنٍ</span><span class="hemistich">ثَوَى كَانَ ذَا حُسْنٍ سَأَى مِنْهُ قَدْ جَلَا</span></div>
              <div class="verse-row"><span class="verse-num">١٣٨</span><span class="hemistich">إِذَا لَمْ يُنَوَّنْ أَوْ يَكُنْ تَا مُخَاطَبٍ</span><span class="hemistich">وَمَا لَيْسَ مَجْزُومًا وَلَا مُتَثَقِّلَا</span></div>
              <div class="verse-row"><span class="verse-num">١٣٩</span><span class="hemistich">فَـ: زُحْزِحَ عَنِ النَّارِ الَّذِي حَاؤُهُ مُدْغَمٌ</span><span class="hemistich">وَفِي الْكَافِ قَافٌ وَهْوَ فِي الْقَافِ أُدْخِلَا</span></div>
              <div class="verse-row"><span class="verse-num">١٤٠</span><span class="hemistich">خَلَقَ كُلَّ شَيْءٍ، لَكَ قُصُورًا وَأَظْهِرَا</span><span class="hemistich">إِذَا سَكَنَ الْحَرْفُ الَّذِي قَبْلُ أُقْبِلَا</span></div>
              <div class="verse-row"><span class="verse-num">١٤١</span><span class="hemistich">وَفِي ذِي الْمَعَارِجِ تَعْرُجُ الْجِيمُ مُدْغَمٌ</span><span class="hemistich">وَمِنْ قَبْلُ أَخْرَجَ شَطْأَهُ وَقَدْ تَثَقَّلَا</span></div>
              <div class="verse-row"><span class="verse-num">١٤٢</span><span class="hemistich">وَعِنْدَ سَبِيلًا شِينُ ذِي الْعَرْشِ مُدْغَمٌ</span><span class="hemistich">وَضَادَ لِبَعْضِ شَأْنِهِمْ مُدْغَمًا تَلَا</span></div>
              <div class="verse-row"><span class="verse-num">١٤٣</span><span class="hemistich">وَفِي زُوِّجَتْ سِينُ النُّفُوسِ وَمُدْغَمٌ</span><span class="hemistich">لَهُ الرَّأْسُ شَيْبًا بِاخْتِلَافٍ تَوَصَّلَا</span></div>
            </div>
          </div>
          <div class="map-box">
            <div class="map-title">شرطا إدغام القاف في الكاف في كلمة واحدة (للسوسي)</div>
            <div class="map-grid">
              <div class="map-col"><div class="map-col-head">١) قبل القاف متحرّك</div><div class="map-col-body">يدغم <span class="quran">﴿يَرْزُقُكُمْ﴾</span>، ويُظهر <span class="quran">﴿مِيثَاقَكُمْ﴾</span> لسكون الألف قبلها.</div></div>
              <div class="map-col"><div class="map-col-head">٢) بعد الكاف ميم جمع</div><div class="map-col-body">يُظهر <span class="quran">﴿نَرْزُقُكَ﴾</span> لعدم الميم.</div></div>
              <div class="map-col"><div class="map-col-head">٣) موضع <span class="quran">﴿طَلَّقَكُنَّ﴾</span> التحريم ٥</div><div class="map-col-body">الوجهان، <strong>والإدغام مقدّم</strong> لثقل التأنيث والجمع والتشديد.</div></div>
            </div>
          </div>
          <p><strong>الحروف الـ ١٦ في كلمتين (أوائل البيت ١٣٧):</strong> ش، ل، ت، ن، ب، ر، د، ض، ث، ك، ذ، ح، س، م، ق، ج. وموانعها أربعة (البيت ١٣٨): التنوين (<span class="quran">رجلٌ رشيد</span>)، تاء الخطاب (<span class="quran">كنتَ ثاويًا</span>)، الجزم (<span class="quran">ولم يُؤتَ سعةً</span> — <strong>يمتنع الإدغام هنا بخلاف المثلين!</strong>)، والتشديد (<span class="quran">أشدَّ ذكرًا</span>).</p>
          <div class="warn-box">في <strong>كلمتين</strong> تُدغم القاف في الكاف وعكسه بشرط تحرّك ما قبل الأولى بلا شرط ميم جمع: <span class="quran">﴿خَلَقَ كُلَّ﴾</span>، <span class="quran">﴿لَكَ قُصُورًا﴾</span>، وتُظهران بعد الساكن نحو <span class="quran">﴿وَفَوْقَ كُلِّ﴾</span> و<span class="quran">﴿إِلَيْكَ قَالَ﴾</span>.</div>
        `
      },
      {
        title: "الدال والتاء والثاء والذال، واللام والراء والنون والميم والباء (١٤٤–١٥٣ | الدرة ١٧)",
        html: `
          <div class="verse-block shatibiyyah">
            <div class="verse-label"><span>متن الشاطبية — تفصيل الحروف المتقاربة</span><span>الأبيات ١٤٤ إلى ١٥٣</span></div>
            <div class="verse-list">
              <div class="verse-row"><span class="verse-num">١٤٤</span><span class="hemistich">وَلِلدَّالِ كِلْمٌ: تُرْبُ سَهْلٍ ذَكَا شَذًا</span><span class="hemistich">ضَفَا ثُمَّ زُهْدٌ صِدْقُهُ ظَاهِرٌ جَلَا</span></div>
              <div class="verse-row"><span class="verse-num">١٤٥</span><span class="hemistich">وَلَمْ تُدْغَمْ مَفْتُوحَةً بَعْدَ سَاكِنٍ</span><span class="hemistich">بِحَرْفٍ بِغَيْرِ التَّاءِ فَاعْلَمْهُ وَاعْمَلَا</span></div>
              <div class="verse-row"><span class="verse-num">١٤٦</span><span class="hemistich">وَفِي عَشْرِهَا وَالطَّاءُ تُدْغَمُ تَاؤُهَا</span><span class="hemistich">وَفِي أَحْرُفٍ وَجْهَانِ عَنْهُ تَهَلَّلَا</span></div>
              <div class="verse-row"><span class="verse-num">١٤٧</span><span class="hemistich">فَمَعْ حُمِّلُوا التَّوْرَاةَ ثُمَّ الزَّكَاةَ قُلْ</span><span class="hemistich">وَقُلْ آتِ ذَا الَّ، وَلْتَأْتِ طَائِفَةٌ عَلَا</span></div>
              <div class="verse-row"><span class="verse-num">١٤٨</span><span class="hemistich">وَفِي جِئْتِ شَيْئًا أَظْهَرُوا لِخِطَابِهِ</span><span class="hemistich">وَنُقْصَانِهِ وَالْكَسْرُ الْإِدْغَامَ سَهَّلَا</span></div>
              <div class="verse-row"><span class="verse-num">١٤٩</span><span class="hemistich">وَفِي خَمْسَةٍ — وَهْيَ الْأَوَائِلُ — ثَاؤُهَا</span><span class="hemistich">وَفِي الصَّادِ ثُمَّ السِّينِ ذَالٌ تَدَخَّلَا</span></div>
              <div class="verse-row"><span class="verse-num">١٥٠</span><span class="hemistich">وَفِي اللَّامِ رَاءٌ وَهْيَ فِي الرَّا وَأُظْهِرَا</span><span class="hemistich">إِذَا انْفَتَحَا بَعْدَ الْمُسَكَّنِ مُنْزَلَا</span></div>
              <div class="verse-row"><span class="verse-num">١٥١</span><span class="hemistich">سِوَى قَالَ، ثُمَّ النُّونُ تُدْغَمُ فِيهِمَا</span><span class="hemistich">عَلَى إِثْرِ تَحْرِيكٍ سِوَى نَحْنُ مُسْجَلَا</span></div>
              <div class="verse-row"><span class="verse-num">١٥٢</span><span class="hemistich">وَتُسْكَنُ عَنْهُ الْمِيمُ مِنْ قَبْلِ بَائِهَا</span><span class="hemistich">عَلَى إِثْرِ تَحْرِيكٍ فَتُخْفَى تَنَزُّلَا</span></div>
              <div class="verse-row"><span class="verse-num">١٥٣</span><span class="hemistich">وَفِي مَنْ يَشَاءُ بَا يُعَذِّبُ حَيْثُمَا</span><span class="hemistich">أَتَى مُدْغَمٌ فَادْرِ الْأُصُولَ لِتَأْصُلَا</span></div>
            </div>
          </div>
          <div class="verse-block durrah">
            <div class="verse-label"><span>متن الدرة — ختام الإدغام (إظهار تاءات خلف العاشر)</span><span>الدرة ١٧</span></div>
            <div class="verse-list">
              <div class="verse-row"><span class="verse-num">١٧</span><span class="hemistich">كَذَا التَّاءُ فِي صَفًّا وَزَجْرًا وَتِلْوِهِ</span><span class="hemistich">وَذَرْوًا وَصُبْحًا عَنْهُ بَيَّتَ فِي حُلَى</span></div>
            </div>
          </div>
          <div class="table-wrap">
            <table>
              <thead><tr><th>الحرف الأول</th><th>يُدغم في</th><th>أهم القيود والاستثناءات</th></tr></thead>
              <tbody>
                <tr><td class="td-key">الدال</td><td>١٠ حروف (أوائل بيت ١٤٤): ت، س، ذ، ش، ض، ث، ز، ص، ظ، ج</td><td>تمتنع مفتوحةً بعد ساكن إلا قبل التاء (<span class="quran">كاد تزيغ</span>، <span class="quran">بعد توكيدها</span>).</td></tr>
                <tr><td class="td-key">التاء</td><td>الـ ١٠ + الطاء (تاء في تاء مثلان)</td><td><strong>٦ مواضع بالوجهين:</strong> التوراة ثم، الزكاة ثم، وآت ذا، فآت ذا، ولتأت طائفة، جئتِ شيئًا (مريم ٢٧ — بخلاف الكهف ٧١ و٧٤ فالإظهار).</td></tr>
                <tr><td class="td-key">اللام والراء</td><td>كل منهما في الآخر</td><td>يُظهران إذا انفتح الأول بعد ساكن (<span class="quran">رسولَ ربهم</span>، <span class="quran">الخيرَ لعلكم</span>)، وتُستثنى <strong>«قال»</strong> فتُدغم لكثرة الدوران.</td></tr>
                <tr><td class="td-key">النون</td><td>في اللام والراء</td><td>بشرط تحرّك ما قبل النون، وتُستثنى <strong>«نحن»</strong> فتُدغم ولو سكن ما قبلها (<span class="quran">نحنُ لك</span>).</td></tr>
                <tr><td class="td-key">الميم قبل الباء</td><td>تُسكن وتُخفى (لا تُدغم)</td><td>بشرط تحرّك ما قبلها (<span class="quran">أعلمُ بالشاكرين</span>).</td></tr>
                <tr><td class="td-key">الباء في الميم</td><td>تختص بـ <span class="quran">﴿يُعَذِّبُ مَن يَشَاءُ﴾</span></td><td>في ٥ مواضع من الكبير (آل عمران ١٢٩، المائدة ١٨ و٤٠، العنكبوت ٢١، الفتح ١٤). <em>تنبيه: البقرة ٢٨٤ من الصغير لأبي عمرو لأنها مجزومة.</em></td></tr>
              </tbody>
            </table>
          </div>
          <div class="warn-box"><strong>الدرة ١٧:</strong> القراء الثلاثة على الإظهار في <span class="quran">﴿بَيَّتَ طَائِفَةٌ﴾</span> النساء ٨١. ويُظهر <strong>خلف العاشر</strong> أيضًا (مخالفًا لحمزة): تاء <strong>الصافات، الزاجرات، التاليات، الذاريات، المغيرات</strong> فيما بعدها.</div>
        `
      },
      {
        title: "ثلاث قواعد تختم الإدغام الكبير (الأبيات ١٥٤–١٥٧)",
        html: `
          <div class="verse-block shatibiyyah">
            <div class="verse-label"><span>متن الشاطبية — خاتمة الإدغام الكبير</span><span>الأبيات ١٥٤ إلى ١٥٧</span></div>
            <div class="verse-list">
              <div class="verse-row"><span class="verse-num">١٥٤</span><span class="hemistich">وَلَا يَمْنَعُ الْإِدْغَامُ — إِذْ هُوَ عَارِضٌ —</span><span class="hemistich">إِمَالَةَ كَـ: الْأَبْرَارِ وَالنَّارِ أُثْقِلَا</span></div>
              <div class="verse-row"><span class="verse-num">١٥٥</span><span class="hemistich">وَأَشْمِمْ وَرُمْ فِي غَيْرِ بَاءٍ وَمِيمِهَا</span><span class="hemistich">مَعَ الْبَاءِ أَوْ مِيمٍ وَكُنْ مُتَأَمِّلَا</span></div>
              <div class="verse-row"><span class="verse-num">١٥٦</span><span class="hemistich">وَإِدْغَامُ حَرْفٍ قَبْلَهُ صَحَّ سَاكِنٌ</span><span class="hemistich">عَسِيرٌ وَبِالْإِخْفَاءِ طَبَّقَ مَفْصِلَا</span></div>
              <div class="verse-row"><span class="verse-num">١٥٧</span><span class="hemistich">خُذِ الْعَفْوَ وَأْمُرْ ثُمَّ مِنْ بَعْدِ ظُلْمِهِ</span><span class="hemistich">وَفِي الْمَهْدِ ثُمَّ الْخُلْدِ وَالْعِلْمِ فَاشْمُلَا</span></div>
            </div>
          </div>
          <div class="map-box">
            <div class="map-title">القواعد الثلاث الخاتمة</div>
            <div class="map-grid">
              <div class="map-col"><div class="map-col-head">١) لا يمنع الإمالة (١٥٤)</div><div class="map-col-body">سكون الإدغام عارض، فتبقى الإمالة الثابتة في <span class="quran">الأبرارِ ر</span> و<span class="quran">النارِ ر</span>.</div></div>
              <div class="map-col"><div class="map-col-head">٢) الإشمام والروم (١٥٥)</div><div class="map-col-body">يُشار بالضم إشمامًا أو رومًا، وبالكسر رومًا (ولا إشارة للفتحة). استثنى الناظم ٤ صور لانطباق الشفتين: ب×ب، ب×م، م×م، م قبل ب.</div></div>
              <div class="map-col"><div class="map-col-head">٣) الساكن الصحيح قبله (١٥٦–١٥٧)</div><div class="map-col-body">نحو <span class="quran">العفوَ وأمر</span>، <span class="quran">بعدِ ظلمه</span>، <span class="quran">المهدِ صبيًا</span>، <span class="quran">الخلدِ جزاءً</span>، <span class="quran">العلمِ ما</span>: يُعسِر المحض، واختار الشاطبي <strong>الإخفاء (اختلاس الحركة)</strong>.</div></div>
            </div>
          </div>
          <div class="warn-box">انتبه: قيد <strong>«صَحَّ»</strong> يُخرج حرف المد واللين، فلا عُسر في مثل <span class="quran">﴿فِيهِ هُدًى﴾</span> ولا <span class="quran">﴿قَوْمِ مُوسَى﴾</span>!</div>
        `
      }
    ],
    basicQA: [
      { q: "طبّق شرطَي إدغام القاف في الكاف على: «يرزقكم» و«ميثاقكم» و«نرزقك».", a: "«يرزقكم»: يُدغم السوسي لتحرّك ما قبل القاف ووجود ميم الجمع. «ميثاقكم»: يُظهر لسكون الألف قبل القاف. «نرزقك»: يُظهر لانتفاء ميم الجمع.", ref: "الأبيات ١٣٢–١٣٤" },
      { q: "ما حكم «طلّقكنّ» للسوسي؟ ولماذا قُدّم الإدغام؟", a: "له الوجهان، والإدغام أرجح لأن نون جمع المؤنث تؤدي معنى الجمع مع ثقل التشديد والتأنيث، فناسب التخفيف بالإدغام.", ref: "البيت ١٣٥" },
      { q: "من أين تُعرف الحروف الـ ١٦؟ وما موانع إدغامها؟", a: "من أوائل كلمات البيت ١٣٧ («شفا لم تضق…»). الموانع: التنوين، تاء الخطاب، الجزم (يمتنع هنا)، والتشديد.", ref: "الأبيات ١٣٦–١٣٨" },
      { q: "وازن بين: «رسولَ ربِّهم»، و«قالَ ربِّ»، و«نحنُ لك».", a: "«رسولَ ربّهم»: إظهار لانفتاح اللام بعد ساكن. «قالَ ربّ»: إدغام لاستثناء «قال». «نحنُ لك»: إدغام لاستثناء «نحن» من شرط حركة السابق.", ref: "الأبيات ١٥٠–١٥١" },
      { q: "لماذا لا يُعدّ موضع البقرة ٢٨٤ من مواضع «يعذّب من» الخمسة؟", a: "لأن أبا عمرو يقرأ «يعذّبْ» بالبقرة بجزم الباء، فتكون ساكنة أصالةً (إدغام صغير)، بخلاف الخمسة فهي متحركة (كبير).", ref: "البيت ١٥٣" },
      { q: "ما الصور الأربع المستثناة من الروم والإشمام عند الشاطبي؟", a: "الباء في الباء، الباء في الميم، الميم في الميم، والميم المخفاة قبل الباء (لانطباق الشفتين).", ref: "البيت ١٥٥" },
      { q: "ما سبب العسر في «العفو وأمر»؟ وما معنى «الإخفاء» هناك؟", a: "سبق الواو المدغمة فاء ساكنة صحيحة، فيلتقي ساكنان. والإخفاء هنا يعني <strong>اختلاس حركة المدغم</strong> (وهو غير إخفاء الميم قبل الباء).", ref: "البيتان ١٥٦–١٥٧" }
    ],
    bank: {
      mcq: [
        { q: "حكم <span class='quran'>﴿جِئْتِ شَيْئًا﴾</span> بمريم ٢٧ للسوسي:", opts: ["إظهار فقط", "إدغام فقط", "الوجهان", "السكت"], ans: 2, exp: "مريم ٢٧ من المواضع الستة ذات الوجهين، بخلاف الكهف ٧١ و٧٤ فالإظهار." },
        { q: "يُظهر خلف العاشر (مخالفًا لأصله حمزة) في:", opts: ["بيّت طائفة", "الصافات والزاجرات والتاليات والذاريات والمغيرات", "والصاحب بالجنب", "أتمدونن"], ans: 1, exp: "الدرة ١٧: «كذا التاء في صفًّا وزجرًا وتلوه وذروًا وصبحًا…»." },
        { q: "الحكم المختار عند الشاطبي في <span class='quran'>﴿مِن بَعْدِ ظُلْمِهِ﴾</span> للسوسي:", opts: ["الإظهار فقط", "الإدغام المحض فقط", "الإخفاء (اختلاس الحركة)", "القلب"], ans: 2, exp: "«وبالإخفاء طبّق مفصلًا» (البيت ١٥٦)." },
        { q: "إذا كان الحرف الأول المدغم مفتوحًا يجوز فيه:", opts: ["الإشمام فقط", "الروم فقط", "الإشمام والروم", "لا روم ولا إشمام"], ans: 3, exp: "الإشمام للضم فقط، والروم للضم والكسر فقط." }
      ],
      applied: [
        { type: "تطبيق", q: "اذكر موضعَين فقط تُدغم فيهما الدال المفتوحة بعد ساكن للسوسي مع السبب.", a: "<span class='quran'>﴿كَادَ تَزِيغُ﴾</span> (التوبة ١١٧) و<span class='quran'>﴿بَعْدَ تَوْكِيدِهَا﴾</span> (النحل ٩١)؛ لاستثناء التاء من شرط منع إدغام الدال المفتوحة بعد ساكن.", ref: "البيت ١٤٥" },
        { type: "تحرير", q: "لماذا لا يدخل <span class='quran'>﴿بِأَعْلَمَ بِالشَّاكِرِينَ﴾</span> في قاعدة <span class='quran'>﴿يُعَذِّبُ مَن يَشَاءُ﴾</span>؟", a: "في الأولى ميم قبل باء سبقها متحرك فتُسكن وتُخفى، أما في الثانية فباء قبل ميم فتُدغم، والحكم الثاني مخصوص بلفظ «يعذّب من».", ref: "البيتان ١٥٢–١٥٣" }
      ]
    }
  });

  // ============================================================
  // الباب ٠٩: هاء الكناية
  // ============================================================
  attach("ch09", {
    sections: [
      {
        title: "تعريف هاء الكناية وصورها الأربع (الأبيات ١٥٨–١٥٩)",
        html: `
          <div class="def-box">
            <strong>هاء الكناية (هاء الضمير):</strong> هاء زائدة تدل على <strong>المفرد المذكر الغائب</strong> (تتصل باسم «كتابه» أو فعل «يؤدّه» أو حرف «له»). خرجت الهاء الأصلية («نفقه»)، والجمع («عليهم»)، والمؤنث («عليها»).
          </div>
          <div class="verse-block shatibiyyah">
            <div class="verse-label"><span>متن الشاطبية — باب هاء الكناية</span><span>الأبيات ١٥٨ إلى ١٦٧</span></div>
            <div class="verse-list">
              <div class="verse-row"><span class="verse-num">١٥٨</span><span class="hemistich">وَلَمْ يَصِلُوا هَا مُضْمَرٍ قَبْلَ سَاكِنٍ</span><span class="hemistich">وَمَا قَبْلَهُ التَّحْرِيكُ لِلْكُلِّ وُصِّلَا</span></div>
              <div class="verse-row"><span class="verse-num">١٥٩</span><span class="hemistich">وَمَا قَبْلَهُ التَّسْكِينُ لِابْنِ كَثِيرِهِمْ</span><span class="hemistich">وَفِيهِ مُهَانًا مَعْهُ حَفْصٌ أَخُو وِلَا</span></div>
              <div class="verse-row"><span class="verse-num">١٦٠</span><span class="hemistich">وَسَكِّنْ يُؤَدِّهْ مَعْ نُوَلِّهْ وَنُصْلِهِ</span><span class="hemistich">وَنُؤْتِهْ مِنْهَا فَاعْتَبِرْ صَافِيًا حَلَا</span></div>
              <div class="verse-row"><span class="verse-num">١٦١</span><span class="hemistich">وَعَنْهُمْ وَعَنْ حَفْصٍ فَأَلْقِهْ، وَيَتَّقِهْ</span><span class="hemistich">حَمَى صَفْوَهُ قَوْمٌ بِخُلْفٍ وَأَنْهَلَا</span></div>
              <div class="verse-row"><span class="verse-num">١٦٢</span><span class="hemistich">وَقُلْ بِسُكُونِ الْقَافِ وَالْقَصْرِ حَفْصُهُمْ</span><span class="hemistich">وَيَأْتِهْ لَدَى طَاهَا بِالْإِسْكَانِ يُجْتَلَى</span></div>
              <div class="verse-row"><span class="verse-num">١٦٣</span><span class="hemistich">وَفِي الْكُلِّ قَصْرُ الْهَاءِ بَانَ لِسَانُهُ</span><span class="hemistich">بِخُلْفٍ وَفِي طَاهَا بِوَجْهَيْنِ بُجِّلَا</span></div>
              <div class="verse-row"><span class="verse-num">١٦٤</span><span class="hemistich">وَإِسْكَانُ يَرْضَهْ يُمْنُهُ لُبْسُ طَيِّبٍ</span><span class="hemistich">بِخُلْفِهِمَا وَالْقَصْرُ فَاذْكُرْهُ نَوْفَلَا</span></div>
              <div class="verse-row"><span class="verse-num">١٦٥</span><span class="hemistich">لَهُ الرُّحْبُ، وَالزِّلْزَالُ خَيْرًا يَرَهْ بِهَا</span><span class="hemistich">وَشَرًّا يَرَهْ حَرْفَيْهِ سَكِّنْ لِيَسْهُلَا</span></div>
              <div class="verse-row"><span class="verse-num">١٦٦</span><span class="hemistich">وَعَى نَفَرٌ أَرْجِئْهُ بِالْهَمْزِ سَاكِنًا</span><span class="hemistich">وَفِي الْهَاءِ ضَمٌّ لَفَّ دَعْوَاهُ حَرْمَلَا</span></div>
              <div class="verse-row"><span class="verse-num">١٦٧</span><span class="hemistich">وَأَسْكِنْ نَصِيرًا فَازَ وَاكْسِرْ لِغَيْرِهِمْ</span><span class="hemistich">وَصِلْهَا جَوَادًا دُونَ رَيْبٍ لِتُوصَلَا</span></div>
            </div>
          </div>
          <div class="verse-block durrah">
            <div class="verse-label"><span>متن الدرة — باب هاء الكناية</span><span>الأبيات ١٨ إلى ٢١</span></div>
            <div class="verse-list">
              <div class="verse-row"><span class="verse-num">١٨</span><span class="hemistich">وَسَكِّنْ يُؤَدِّهْ مَعْ نُوَلِّهْ وَنُصْلِهِ</span><span class="hemistich">وَنُؤْتِهْ وَأَلْقِهْ آلَ وَالْقَصْرُ حُمِّلَا</span></div>
              <div class="verse-row"><span class="verse-num">١٩</span><span class="hemistich">كَيَتَّقْهِ وَامْدُدْ جُدْ وَسَكِّنْ بِهِ وَيَرْ</span><span class="hemistich">ضَهُ جَا وَقَصْرٌ حُمْ وَالْإِشْبَاعُ بُجِّلَا</span></div>
              <div class="verse-row"><span class="verse-num">٢٠</span><span class="hemistich">وَيَأْتِهْ أَتَى يُسْرٌ وَبِالْقَصْرِ طُفْ وَأَرْ</span><span class="hemistich">جِهِ بِنْ وَأَشْبِعْ جُدْ وَفِي الْكُلِّ فَانْقُلَا</span></div>
              <div class="verse-row"><span class="verse-num">٢١</span><span class="hemistich">وَفِي يَدِهِ اقْصُرْ طُلْ وَبِنْ تُرْزَقَانِهِ</span><span class="hemistich">وَهَا أَهْلِهِ قَبْلَ امْكُثُوا الْكَسْرُ فُصِّلَا</span></div>
            </div>
          </div>
          <div class="table-wrap">
            <table>
              <thead><tr><th>ما قبل الهاء</th><th>ما بعدها</th><th>مثال</th><th>الحكم العام وصلًا</th></tr></thead>
              <tbody>
                <tr><td>متحرك</td><td>ساكن</td><td><span class="quran">﴿لَهُ الْمُلْكُ﴾</span></td><td>لا صلة للجميع.</td></tr>
                <tr><td>ساكن</td><td>ساكن</td><td><span class="quran">﴿فِيهِ الْقُرْآنُ﴾</span></td><td>لا صلة للجميع.</td></tr>
                <tr><td>متحرك</td><td>متحرك</td><td><span class="quran">﴿إِنَّهُ كَانَ﴾</span></td><td>الصلة للجميع إلا المواضع الخاصة.</td></tr>
                <tr><td>ساكن</td><td>متحرك</td><td><span class="quran">﴿فِيهِ هُدًى﴾</span></td><td><strong>يصل ابن كثير وحده</strong>، ويوافقه <strong>حفص</strong> في <span class="quran">﴿فِيهِ مُهَانًا﴾</span> الفرقان ٦٩.</td></tr>
              </tbody>
            </table>
          </div>
          <div class="warn-box"><strong>تحرير مصطلح «القصر»:</strong> في هاء الكناية = <strong>ترك الصلة مع بقاء الحركة</strong>. وفي المد = إبقاء المد الطبيعي (حركتان). وفي الهمزتين = ترك ألف الفصل.</div>
        `
      },
      {
        title: "جدول الأداء الجامع للقراء العشرة في المواضع الخاصة",
        html: `
          <div class="table-wrap">
            <table>
              <thead><tr><th>اللفظ</th><th>الإسكان</th><th>القصر (حركة بلا صلة)</th><th>الصلة (واو أو ياء)</th></tr></thead>
              <tbody>
                <tr><td class="td-key">يؤدّه، نولّه، نصله، نؤته منها</td><td>حمزة، شعبة، أبو عمرو، <strong>أبو جعفر</strong></td><td>قالون، هشام (بخلف)، <strong>يعقوب</strong></td><td>الباقون، وهشام (وجه ثانٍ)، <strong>خلف العاشر</strong></td></tr>
                <tr><td class="td-key">فألقه</td><td>السابقون + <strong>حفص</strong> + <strong>أبو جعفر</strong></td><td>قالون، هشام (بخلف)، <strong>يعقوب</strong></td><td>الباقون، وهشام (وجه ثانٍ)، <strong>خلف العاشر</strong></td></tr>
                <tr><td class="td-key">يتّقه (النور ٥٢)</td><td>أبو عمرو، شعبة، خلّاد (بخلف)، <strong>ابن وردان</strong></td><td>قالون، حفص (<em>بسكون القاف</em>)، هشام (بخلف)، <strong>يعقوب</strong></td><td>الباقون، خلّاد وهشام (وجه ثانٍ)، <strong>ابن جمّاز</strong>، <strong>خلف العاشر</strong></td></tr>
                <tr><td class="td-key">يأته (طه ٧٥)</td><td>السوسي</td><td>قالون (بخلف)، <strong>رويس</strong></td><td>الباقون، قالون (وجه ثانٍ)، <strong>أبو جعفر</strong>، <strong>روح</strong>، <strong>خلف</strong></td></tr>
                <tr><td class="td-key">يرضه لكم (الزمر ٧)</td><td>السوسي، هشام ودوري أبي عمرو (بخلف)، <strong>ابن جمّاز</strong></td><td>نافع، عاصم، حمزة، هشام، <strong>يعقوب</strong></td><td>ابن كثير، ابن ذكوان، الكسائي، دوري أبي عمرو، <strong>ابن وردان</strong>، <strong>خلف</strong></td></tr>
                <tr><td class="td-key">يره (الزلزلة ٧–٨)</td><td>هشام (وصلًا)</td><td>—</td><td>الباقون جميعًا (ومنهم الثلاثة)</td></tr>
              </tbody>
            </table>
          </div>
          <h3>القراءات الست في <span class="quran">﴿أَرْجِهْ﴾</span> (الأعراف ١١١ والشعراء ٣٦)</h3>
          <div class="table-wrap">
            <table>
              <thead><tr><th>حركة الهاء</th><th>مع همزة ساكنة بعد الجيم</th><th>بلا همز</th></tr></thead>
              <tbody>
                <tr><td class="td-key">ضم الهاء</td><td>• صلة: <strong>ابن كثير، هشام</strong><br>• قصر: <strong>أبو عمرو، يعقوب</strong></td><td>لا وجه هنا</td></tr>
                <tr><td class="td-key">كسر الهاء</td><td>• قصر: <strong>ابن ذكوان</strong></td><td>• قصر: <strong>قالون، ابن وردان</strong><br>• صلة: <strong>ورش، الكسائي، ابن جمّاز، خلف العاشر</strong></td></tr>
                <tr><td class="td-key">إسكان الهاء</td><td>لا وجه هنا</td><td>• <strong>عاصم، حمزة</strong></td></tr>
              </tbody>
            </table>
          </div>
          <div class="warn-box"><strong>زيادات الدرة (البيت ٢١):</strong><br>
          • <strong>«بيده»</strong> بقصر الهاء لـ <strong>رويس</strong> في ٤ مواضع (البقرة ٢٣٧ و٢٤٩، المؤمنون ٨٨، يس ٨٣).<br>
          • <strong>«ترزقانه»</strong> بقصر الهاء لـ <strong>ابن وردان</strong> (يوسف ٣٧).<br>
          • <strong>«لأهله امكثوا»</strong> (طه ١٠، القصص ٢٩): القراء <strong>الثلاثة</strong> بكسر الهاء (خلافًا لحمزة بضمّها في «لأهله»).</div>
        `
      }
    ],
    basicQA: [
      { q: "ما الفرق بين إسكان الهاء وقصرها وصلتها؟", a: "الإسكان ترك الحركة. القصر إبقاء الحركة بلا حرف صلة. الصلة إلحاق واو لفظية بالمضمومة أو ياء بالمكسورة وصلًا.", ref: "أصل الباب" },
      { q: "مَن يصل الهاء في «فيه هدى» وفي «فيه مهانًا»؟", a: "«فيه هدى»: ابن كثير وحده. «فيه مهانًا» (الفرقان ٦٩): ابن كثير ويوافقه حفص.", ref: "البيت ١٥٩" },
      { q: "قارن أبا جعفر ويعقوب وخلف العاشر في «فألقه».", a: "أبو جعفر: يسكن الهاء. يعقوب: يكسرها بلا صلة (قصر). خلف العاشر: يكسرها ويصلها بياء.", ref: "الدرة ١٨" },
      { q: "كيف يقرأ حفص «ويتّقه»؟ وما حكم راويَي أبي جعفر؟", a: "حفص: يسكن القاف ويكسر الهاء بلا صلة. راويا أبي جعفر: يكسران القاف، ثم يسكن ابن وردان الهاء، ويصلها ابن جمّاز بياء.", ref: "الشاطبية ١٦١–١٦٢، الدرة ١٩" },
      { q: "ما الوجهان لهشام ولدوري أبي عمرو في «يرضه»؟ وما وجه السوسي؟", a: "يشتركان في الإسكان؛ والوجه الآخر لهشام ضم مع القصر، ولدوري أبي عمرو ضم مع الصلة. وللسوسي الإسكان وحده.", ref: "البيت ١٦٤" },
      { q: "صف قراءة «أرجه» لـ يعقوب وابن وردان وابن جمّاز.", a: "يعقوب: همزة ساكنة وضم الهاء بلا صلة. ابن وردان: بلا همز وكسر الهاء مع القصر. ابن جمّاز: بلا همز وكسر الهاء مع الصلة.", ref: "الشاطبية ١٦٦–١٦٧، الدرة ٢٠" },
      { q: "اذكر مواضع «بيده» الأربعة لرويس وموضع «ترزقانه» لابن وردان.", a: "«بيده» (قصر لرويس): البقرة ٢٣٧ و٢٤٩، المؤمنون ٨٨، يس ٨٣. «ترزقانه» (قصر لابن وردان): يوسف ٣٧.", ref: "الدرة ٢١" }
    ],
    bank: {
      mcq: [
        { q: "الراوي الذي ينفرد بإسكان «يأته» في طه ٧٥ من العشرة:", opts: ["قالون", "السوسي", "رويس", "ابن وردان"], ans: 1, exp: "«ويأته لدى طاها بالإسكان يُجتلى» — الياء للسوسي." },
        { q: "في «يرضه لكم» بالزمر ٧، حكم «ابن جمّاز»:", opts: ["القصر", "الصلة", "الإسكان", "الإشمام"], ans: 2, exp: "الدرة ١٩: «ويرضه جا» الجيم لابن جمّاز بالإسكان." },
        { q: "في «أرجه»، يُقرأ بالهمز وكسر الهاء مع القصر لـ:", opts: ["هشام", "ابن ذكوان", "ابن كثير", "يعقوب"], ans: 1, exp: "ابن ذكوان يهمز كزميله هشام ويخالفه في حركة الهاء وترك الصلة." },
        { q: "يقرأ «ترزقانه» في يوسف ٣٧ بقصر الهاء:", opts: ["رويس", "روح", "ابن وردان", "ابن جمّاز"], ans: 2, exp: "الدرة ٢١: «وبِنْ ترزقانه» — الباء لابن وردان." }
      ],
      applied: [
        { type: "تطبيق", q: "اذكر لماذا ذُكر راويا أبي جعفر مستقلّين في «أرجه» في الدرة، وماذا نأخذ من ذلك؟", a: "لأن نافعًا (أصل أبي جعفر) فيه وجهان: القصر لقالون والصلة لورش؛ فموافقة أبي جعفر في المجموع لا تكفي لتوزيع الوجهين، فعيّن ابن الجزري القصر لابن وردان والصلة لابن جمّاز.", ref: "الإيضاح — البيت ٢٠" },
        { type: "تحرير", q: "فرّق بين القراءة عند الوقف وعند الوصل في <span class='quran'>﴿مَالَهُ أَخْلَدَهُ﴾</span> بالهمزة لحفص.", a: "<strong>وصلًا:</strong> واو صلة يليها همز قطع فتُمدّ حكم المنفصل (٤ حركات من الشاطبية). <strong>وقفًا:</strong> تنقطع الصلة تمامًا لوقف السكون على الهاء.", ref: "صور الهاء الأربع" }
      ]
    }
  });
})();
