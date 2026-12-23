/* =====================================================================
   الجزء الأول — الأبواب ١، ٢، ٣:
   ٠١ المدخل ومبادئ علم القراءات
   ٠٢ مقدمة الشاطبية كاملةً (١ إلى ٩٤ بدون اختصار)
   ٠٣ مقدمة الدرة وأصول القراء الثلاثة (١ إلى ٩ كاملةً)
   ===================================================================== */

(function () {
  function attach(id, data) {
    const ch = (window.SD_CHAPTERS || []).find(c => c.id === id);
    if (ch) Object.assign(ch, data);
  }

  // ============================================================
  // الباب ٠١: المدخل إلى علم القراءات ومبادئه العشرة
  // ============================================================
  attach("ch01", {
    sections: [
      {
        title: "من يقرأ؟ وكيف نُسند القراءة؟",
        html: `
          <div class="def-box">
            <strong>تعريف القراءات:</strong> لغةً جمع «قراءة» ومن معاني مادتها الجمع والضم. واصطلاحًا (عند ابن الجزري): <strong>«علمٌ بكيفية أداء كلمات القرآن واختلافها بعزوِ الناقلة»</strong>.
          </div>
          <p>لفهم التعريف ببساطة — كما يقرّر أهل التخصص في <strong>تقريب الشاطبية</strong> و<strong>الوافي</strong> — فكّكْه إلى ٣ أجزاء:</p>
          <div class="table-wrap">
            <table>
              <thead><tr><th>قيد التعريف</th><th>معناه المبسّط</th><th>مثال من سورة الفاتحة</th></tr></thead>
              <tbody>
                <tr><td class="td-key">كيفية الأداء</td><td>هيئة نطق الحرف والكلمة: كتحقيق الهمزة، أو تسهيلها، أو إبدالها، أو إشمام الصاد.</td><td>تسهيل الثانية من <span class="quran">﴿أَأَنذَرْتَهُمْ﴾</span></td></tr>
                <tr><td class="td-key">واختلافها</td><td>تعدّد الأوجه المنقولة عن الأئمة لا التضاد المذموم.</td><td>إثبات ألف <span class="quran">﴿مَٰلِكِ﴾</span> وحذفها</td></tr>
                <tr><td class="td-key">بعزو الناقلة</td><td>نسبة كل وجه إلى <strong>قارئه</strong> (عزو روائي) أو إلى <strong>الكتاب الذي أثبته</strong> (عزو كتابي).</td><td>عاصم والكسائي بالألف (روائي) / الشاطبية بيت ١٠٨ (كتابي)</td></tr>
              </tbody>
            </table>
          </div>
          <div class="map-box">
            <div class="map-title">مراتب النسبة الأربع في علم القراءات (مَن أين نُقل الخلاف؟)</div>
            <div class="map-grid">
              <div class="map-col"><div class="map-col-head">↓ القراءة</div><div class="map-col-body">تُنسب إلى <strong>الإمام</strong> نفسه، كقراءة نافع أو أبي عمرو أو عاصم.</div></div>
              <div class="map-col"><div class="map-col-head">↓ الرواية</div><div class="map-col-body">تُنسب إلى <strong>الراوي</strong> عن الإمام (ولو بواسطة)، كرواية ورش عن نافع أو حفص عن عاصم.</div></div>
              <div class="map-col"><div class="map-col-head">↓ الطريق</div><div class="map-col-body">ما نزل عن الراوي وإن سفل، كطريق الأزرق عن ورش أو عبيد عن حفص.</div></div>
            </div>
          </div>
          <div class="def-box">
            <strong>الوجه الاختياري (التخيير):</strong> كيفية أداء يتخيّر القارئ بينها وبين غيرها مما صحّ له عن شيخه، كالقصر والتوسط والإشباع في المد العارض للسكون عند الوقف بالسكون المحض.
          </div>
          <div class="warn-box">
            <strong>فرق مهم جدًّا:</strong> خلافُ <strong>القراءة والرواية والطريق</strong> يرجع إلى <strong>النقل والتلقي</strong>، ويلزم الإتيان به عند استيعاب الروايات (ويسمى خلافًا واجبًا). أمّا <strong>أوجه التخيير</strong> فيجزئ منها وجه واحد صحيح مع التزام طريقه (خلاف جائز).
          </div>
          <p><strong>تطبيق سريع:</strong> في عبارة «من طريق الأزرق عن ورش عن نافع» اقرأها من آخرها: <strong>نافع</strong> إمام ← <strong>ورش</strong> راوٍ ← <strong>الأزرق</strong> صاحب طريق.</p>
        `
      },
      {
        title: "الأصول والفرش، ومراتب أهل الأداء",
        html: `
          <div class="def-box">
            <strong>الأصول:</strong> قواعد مطّردة تشمل كل نظائرها حيث تحقّقت شروطها (كالمد، وميم الجمع، وهاء الكناية).<br>
            <strong>الفرش:</strong> حروف وكلمات متفرّقة تُدرس غالبًا بترتيب السور وتُعرف كل قراءة منها بالنقل (كـ <span class="quran">﴿مَٰلِكِ﴾</span> و<span class="quran">﴿الصِّرَٰطَ﴾</span>).
          </div>
          <div class="table-wrap">
            <table>
              <thead><tr><th>وجه المقارنة</th><th>الأصول</th><th>الفرش</th></tr></thead>
              <tbody>
                <tr><td class="td-key">كيف أبحث؟</td><td>عن وصفٍ يتكرّر في كلمات كثيرة (مثل: ميم جمع قبل متحرك).</td><td>عن كلمة بعينها وموضعها في سورة معيّنة.</td></tr>
                <tr><td class="td-key">مثال من الفاتحة</td><td>صلة ميم الجمع قبل المتحرك لابن كثير وأبي جعفر.</td><td>إثبات ألف <span class="quran">﴿مَٰلِكِ﴾</span> أو حذفها.</td></tr>
                <tr><td class="td-key">ملاحظة</td><td>قد يُستثنى من القاعدة المطّردة موضع أو أكثر.</td><td>قد يتكرّر حرف الفرش في أكثر من سورة.</td></tr>
              </tbody>
            </table>
          </div>
          <div class="warn-box">تجمع سورة الفاتحة (أم القرآن) بين النوعين: فحكم «مالك» <strong>فرش</strong>، وقاعدة «ميم الجمع» <strong>أصل</strong> يجري في الفاتحة وفي القرآن كله.</div>
          <h3>مراتب أهل القراءات وأهمية المشافهة</h3>
          <div class="table-wrap">
            <table>
              <thead><tr><th>المرتبة</th><th>تعريفها المعتمد</th></tr></thead>
              <tbody>
                <tr><td class="td-key">القارئ المبتدئ</td><td>من شرع في إفراد القراءات إلى أن يُفرد ثلاث قراءات.</td></tr>
                <tr><td class="td-key">القارئ المتوسط</td><td>من بلغ في الإفراد أربع قراءات أو خمسًا.</td></tr>
                <tr><td class="td-key">القارئ المنتهي</td><td>من عرف من القراءات أكثرها وأشهرها.</td></tr>
                <tr><td class="td-key">المُقرئ</td><td>عالمٌ بالقراءات رواها <strong>مشافهةً</strong> عن الشيوخ؛ ولا يستقلّ حفظ الكتب عن العرض والتلقي.</td></tr>
              </tbody>
            </table>
          </div>
          <div class="warn-box"><strong>لماذا لا تكفي المذاكرة من الكتب وحدها؟</strong> لأن الكتاب يُخبرك أنّ الهمزة الثانية تُسهّل أو الصاد تُشَمّ صوت الزاي، لكن <strong>ضبط الصوت ومقدار التسهيل والإشمام والروم</strong> لا يُؤخذ إلا بالمشافهة والعرض على شيخ متقن.</div>
        `
      },
      {
        title: "المبادئ العشرة لعلم القراءات",
        html: `
          <div class="table-wrap">
            <table>
              <thead><tr><th>#</th><th>المبدأ</th><th>معناه في علم القراءات</th></tr></thead>
              <tbody>
                <tr><td>١</td><td class="td-key">الحدّ (التعريف)</td><td>علم بكيفية أداء كلمات القرآن واختلافها بعزو الناقلة.</td></tr>
                <tr><td>٢</td><td class="td-key">الموضوع</td><td>كلمات القرآن وألفاظه من جهة النطق والأداء (النقل، المد، الإدغام، الإمالة…).</td></tr>
                <tr><td>٣</td><td class="td-key">الثمرة</td><td>صيانة الأداء عن التحريف، ومعرفة ما قرأ به الأئمة، وفهم تنوّع المعاني.</td></tr>
                <tr><td>٤</td><td class="td-key">الفضل</td><td>من أشرف العلوم لتعلّقه بكلام الله تعالى.</td></tr>
                <tr><td>٥</td><td class="td-key">النسبة</td><td>علم مستقل من علوم القرآن، وله صلة وثيقة بالعربية والتجويد والرسم والتفسير.</td></tr>
                <tr><td>٦</td><td class="td-key">الواضع</td><td>الأداء <strong>توقيفي</strong> بالتلقي عن النبي ﷺ. أمّا التصنيف والتقعيد فتولّاه أئمة القراءات (وأول من دوّن أبو عبيد القاسم بن سلّام على المشهور، وقيل أبو عمر الدوري، أو غيرهما من أئمة القرن الثالث).</td></tr>
                <tr><td>٧</td><td class="td-key">الاسم</td><td>علم القراءات (وجمع القراءة يشير لتعدّد الأوجه المنقولة).</td></tr>
                <tr><td>٨</td><td class="td-key">الاستمداد</td><td>ما نُقل متواترًا عن النبي ﷺ وصحابته وتلقّاه الأئمة بالسند المتصل.</td></tr>
                <tr><td>٩</td><td class="td-key">الحكم</td><td><strong>فرض كفاية</strong> تعلّمًا وتعليمًا؛ إذا قام به من يكفي سقط الإثم عن الباقين.</td></tr>
                <tr><td>١٠</td><td class="td-key">المسائل</td><td>القواعد الكلية (الأصول)، والانفرادات، ومواضع الخلاف (الفرش).</td></tr>
              </tbody>
            </table>
          </div>
          <div class="map-box">
            <div class="map-title">العلوم التي يحتاجها المقرئ (ملخّصة في ٣ مجالات)</div>
            <div class="map-grid">
              <div class="map-col"><div class="map-col-head">↓ علوم اللفظ</div><div class="map-col-body"><strong>العربية</strong> (لتوجيه القراءات) و<strong>التجويد</strong> (لضبط المخارج والصفات).</div></div>
              <div class="map-col"><div class="map-col-head">↓ علوم المصحف</div><div class="map-col-body"><strong>الرسم العثماني</strong>، و<strong>الوقف والابتداء</strong>، و<strong>الفواصل</strong> (عدّ الآي).</div></div>
              <div class="map-col"><div class="map-col-head">↓ علوم النقل والختم</div><div class="map-col-body"><strong>الأسانيد</strong> ومعرفة الرجال والطرق، وعلم <strong>الابتداء والختم</strong> والتكبير.</div></div>
            </div>
          </div>
        `
      }
    ],
    basicQA: [
      { q: "عرّف علم القراءات اصطلاحًا، وبيّن فائدة قيد «بعزو الناقلة».", a: "هو علم بكيفية أداء كلمات القرآن واختلافها بعزو الناقلة. ويفيد القيد ردّ كل وجه إلى قارئه (روائي) أو الكتاب الذي أثبته (كتابي)، فيتميّز المنقول المتواتر عن مجرد الاحتمال اللغوي.", ref: "المدخل — تعريف ابن الجزري" },
      { q: "حلّل عبارة: «من طريق الأزرق عن ورش عن نافع».", a: "نافع إمام فتُنسب إليه القراءة، وورش راوٍ عن نافع فتُنسب إليه الرواية، والأزرق ناقل عن ورش فتُنسب إليه الطريق.", ref: "مراتب النسبة" },
      { q: "ما الفرق الجوهري بين خلاف الرواية والوجه الاختياري؟", a: "خلاف القراءة/الرواية/الطريق واجب يُنقل على جهة التعيين فلا يُسقط عند استيعاب الروايات؛ أمّا الوجه الاختياري (كأوجه العارض للسكون) فيُجزئ فيه وجه واحد صحيح مع التزام طريقه.", ref: "المدخل — الفرق النحاسي" },
      { q: "استخرج من سورة الفاتحة مثالًا للأصول ومثالًا للفرش مع التعليل.", a: "ميم الجمع في ﴿عليهم غير﴾ أصل لأن حكمها يطّرد في كل القرآن؛ أما إثبات ألف ﴿مالك﴾ أو حذفها ففرش لأنها كلمة بعينها.", ref: "الأصول والفرش" },
      { q: "هل يكفي حفظ الشاطبية أو الدرة لإقراء الناس؟ علّل إجابتك.", a: "لا يكفي؛ لأن المُقرئ لا بدّ أن يروي القراءات مشافهةً عن الشيوخ المتقنين، إذ إن كيفيات الأداء كالتسهيل وإشمام الصاد والروم لا تُضبط بالقراءة في الكتب فقط.", ref: "مراتب أهل الأداء" },
      { q: "اذكر موضوع علم القراءات، وثمرته، وحكم تعلّمه، ومنشأه.", a: "موضوعه: كلمات القرآن من جهة الأداء. ثمرته: صيانة اللفظ ومعرفة المنقول. حكمه: فرض كفاية. منشأه: الأداء توقيفي بالتلقي، والتقعيد والتدوين من عمل أئمة القراءات.", ref: "المبادئ العشرة" },
      { q: "فرّق بين القارئ المبتدئ والمتوسط والمنتهي والمقرئ.", a: "المبتدئ: إلى ٣ قراءات. المتوسط: ٤ أو ٥ قراءات. المنتهي: من عرف أكثر القراءات وأشهرها. المقرئ: عالم بالقراءات رواها مشافهة وأجاز بها.", ref: "مراتب أهل الأداء" },
      { q: "ما معنى العزو الكتابي والعزو الروائي؟ مثّل لكل واحد.", a: "الكتابي نسبة الوجه إلى الكتاب المثبت له (كالشاطبية بيت ١٠٨ في «مالك»). والروائي نسبته إلى القارئ أو الراوي (كقراءة عاصم والكسائي بالألف).", ref: "قيود التعريف" }
    ],
    bank: {
      mcq: [
        { q: "نسبة الوجه إلى «الأزرق» تُعدّ:", opts: ["قراءة", "رواية", "طريقًا", "وجهًا اختياريًّا"], ans: 2, exp: "الأزرق روى عن ورش، وكل ما نزل عن الراوي فهو طريق." },
        { q: "القصر والتوسط والإشباع في العارض للسكون عند الوقف بالسكون المحض من باب:", opts: ["خلاف القراءة", "خلاف الرواية", "الأوجه الاختيارية", "الفرش"], ans: 2, exp: "هي أوجه تخيير صحيحة يُجزئ الإتيان بواحد منها." },
        { q: "حكم تعلّم علم القراءات وتعليمه في الشرع:", opts: ["فرض عين", "فرض كفاية", "مكروه", "مباح لا أجر فيه"], ans: 1, exp: "فرض كفاية إذا قام به من يكفي سقط الإثم عن الباقين." },
        { q: "قارئ أفرد أربع قراءات يُسمّى:", opts: ["مبتدئًا", "متوسطًا", "منتهيًا", "حافظًا فقط"], ans: 1, exp: "المتوسط من بلغ في الإفراد أربعًا أو خمسًا." },
        { q: "تُعدّ مسألة «إثبات ألف مالك أو حذفها» في الفاتحة من:", opts: ["الأصول", "الفرش", "الوقف والابتداء", "عدّ الآي"], ans: 1, exp: "لأنها كلمة مخصوصة تُعرف بالنقل، وليست قاعدة مطّردة." }
      ],
      applied: [
        { type: "سؤال مقالي", q: "عند السؤال عن «واضع علم القراءات» لماذا ينبغي التفريق بين جهتين؟", a: "نفرّق بين <strong>جهة الأداء</strong> (فالأداء توقيفي بالتلقي عن النبي ﷺ وجبريل عليه السلام)، و<strong>جهة التصنيف والتقعيد</strong> (فأئمة القراءات هم من دوّنوا العلم وقعدوه، كأبي عبيد القاسم بن سلّام على المشهور في أول من دوّن).", ref: "المبادئ العشرة" },
        { type: "تطبيق", q: "اذكر ثلاثة علوم يحتاجها المقرئ مع بيان كيف يخدم كل علمٍ القراءةَ.", a: "<strong>التجويد:</strong> يضبط المخارج والصفات. <strong>الرسم العثماني:</strong> يُعرف به ما وافق الخط وما يوقف عليه. <strong>العربية:</strong> تُوجَّه بها القراءات ويُفهم معناها وإعرابها.", ref: "سبعة علوم يحتاجها المقرئ" }
      ]
    }
  });

  // ============================================================
  // الباب ٠٢: مقدمة الشاطبية كاملةً (الأبيات ١ إلى ٩٤ بدون اختصار!)
  // ============================================================
  attach("ch02", {
    sections: [
      {
        title: "التعريف الإجمالي بالشاطبية وخطبة المنظومة (الأبيات ١–٤)",
        html: `
          <div class="def-box">
            <strong>الناظم والمنظومة:</strong> هي <strong>«حِرْزُ الأَمَانِي وَوَجْهُ التَّهَانِي»</strong> في القراءات السبع، للإمام <strong>أبي القاسم القاسم بن فيرّه بن خلف بن أحمد الشاطبي الرُّعَيني الأندلسي</strong> (٥٣٨–٥٩٠ هـ). عدد أبياتها <strong>١١٧٣ بيتًا</strong> من <strong>بحر الطويل</strong>، ورويُّها اللام المفتوحة المشبعة بالألف (لذلك تُسمّى <strong>اللاميّة</strong>). وأول من شرحها تلميذه <strong>عَلَم الدين السخاوي</strong>.
          </div>
          <div class="verse-block shatibiyyah">
            <div class="verse-label"><span>متن الشاطبية — الخطبة والافتتاح</span><span>الأبيات ١ إلى ٤</span></div>
            <div class="verse-list">
              <div class="verse-row"><span class="verse-num">١</span><span class="hemistich">بَدَأْتُ بِبِسْمِ اللهِ فِي النَّظْمِ أَوَّلَا</span><span class="hemistich">تَبَارَكَ رَحْمَانًا رَحِيمًا وَمَوْئِلَا</span></div>
              <div class="verse-row"><span class="verse-num">٢</span><span class="hemistich">وَثَنَّيْتُ صَلَّى اللهُ رَبِّي عَلَى الرِّضَا</span><span class="hemistich">مُحَمَّدٍ الْمَهْدَى إِلَى النَّاسِ مُرْسَلَا</span></div>
              <div class="verse-row"><span class="verse-num">٣</span><span class="hemistich">وَعِتْرَتِهِ ثُمَّ الصَّحَابَةِ ثُمَّ مَنْ</span><span class="hemistich">تَلَاهُمْ عَلَى الْإِحْسَانِ بِالْخَيْرِ وُبَّلَا</span></div>
              <div class="verse-row"><span class="verse-num">٤</span><span class="hemistich">وَثَلَّثْتُ أَنَّ الْحَمْدَ لِلَّهِ دَائِمًا</span><span class="hemistich">وَمَا لَيْسَ مَبْدُوءًا بِهِ أَجْذَمُ الْعَلَا</span></div>
            </div>
          </div>
          <p><strong>الشرح المبسّط:</strong> افتتح الإمام الشاطبي نظمه بـ <strong>البسملة</strong> (و«مَوْئِلًا» أي ملجأً وملاذًا)، ثم <strong>ثنّى بالصلاة على النبي ﷺ</strong> وآله («عِتْرته») والصحابة والتابعين بإحسان («وُبَّلًا» أي كثيري الخير كالمطر الغزير)، ثم <strong>ثلّث بالحمدلة</strong> مقتبسًا معنى حديث: كل أمرٍ ذي بالٍ لا يُبدأ فيه بالحمد لله فهو «أجذم» (مقطوع البركة).</p>
        `
      },
      {
        title: "فضل القرآن وآداب حامله وقارئه (الأبيات ٥–٢٠)",
        html: `
          <div class="verse-block shatibiyyah">
            <div class="verse-label"><span>متن الشاطبية — فضل القرآن وصفات قارئه</span><span>الأبيات ٥ إلى ٢٠</span></div>
            <div class="verse-list">
              <div class="verse-row"><span class="verse-num">٥</span><span class="hemistich">وَبَعْدُ فَحَبْلُ اللهِ فِينَا كِتَابُهُ</span><span class="hemistich">فَجَاهِدْ بِهِ حَبْلَ الْعِدَا مُتَحَبِّلَا</span></div>
              <div class="verse-row"><span class="verse-num">٦</span><span class="hemistich">وَأَخْلِقْ بِهِ إِذْ لَيْسَ يَخْلُقُ جِدَّةً</span><span class="hemistich">جَدِيدًا مُوَالِيهِ عَلَى الْجِدِّ مُقْبِلَا</span></div>
              <div class="verse-row"><span class="verse-num">٧</span><span class="hemistich">وَقَارِئُهُ الْمَرْضِيُّ قَرَّ مِثَالُهُ</span><span class="hemistich">كَالْأُتْرُجِّ حَالَيْهِ مَرِيحًا وَمُوكِلَا</span></div>
              <div class="verse-row"><span class="verse-num">٨</span><span class="hemistich">هُوَ الْمُرْتَضَى أَمًّا إِذَا كَانَ أُمَّةً</span><span class="hemistich">وَيَمَّمَهُ ظِلُّ الرَّزَانَةِ قَنْقَلَا</span></div>
              <div class="verse-row"><span class="verse-num">٩</span><span class="hemistich">هُوَ الْحُرُّ إِنْ كَانَ الْحَرِيَّ حَوَارِيًا</span><span class="hemistich">لَهُ بِتَحَرِّيهِ إِلَى أَنْ تَنَبَّلَا</span></div>
              <div class="verse-row"><span class="verse-num">١٠</span><span class="hemistich">وَإِنَّ كِتَابَ اللهِ أَوْثَقُ شَافِعٍ</span><span class="hemistich">وَأَغْنَى غَنَاءً وَاهِبًا مُتَفَضِّلَا</span></div>
              <div class="verse-row"><span class="verse-num">١١</span><span class="hemistich">وَخَيْرُ جَلِيسٍ لَا يُمَلُّ حَدِيثُهُ</span><span class="hemistich">وَتَرْدَادُهُ يَزْدَادُ فِيهِ تَجَمُّلَا</span></div>
              <div class="verse-row"><span class="verse-num">١٢</span><span class="hemistich">وَحَيْثُ الْفَتَى يَرْتَاعُ فِي ظُلُمَاتِهِ</span><span class="hemistich">مِنَ الْقَبْرِ يَلْقَاهُ سَنًا مُتَهَلِّلَا</span></div>
              <div class="verse-row"><span class="verse-num">١٣</span><span class="hemistich">هُنَالِكَ يَهْنِيهِ مَقِيلًا وَرَوْضَةً</span><span class="hemistich">وَمِنْ أَجْلِهِ فِي ذِرْوَةِ الْعِزِّ يُجْتَلَى</span></div>
              <div class="verse-row"><span class="verse-num">١٤</span><span class="hemistich">يُنَاشِدُ فِي إِرْضَائِهِ لِحَبِيبِهِ</span><span class="hemistich">وَأَجْدِرْ بِهِ سُؤْلًا إِلَيْهِ مُوَصَّلَا</span></div>
              <div class="verse-row"><span class="verse-num">١٥</span><span class="hemistich">فَيَا أَيُّهَا الْقَارِي بِهِ مُتَمَسِّكًا</span><span class="hemistich">مُجِلًّا لَهُ فِي كُلِّ حَالٍ مُبَجِّلَا</span></div>
              <div class="verse-row"><span class="verse-num">١٦</span><span class="hemistich">هَنِيئًا مَرِيئًا وَالِدَاكَ عَلَيْهِمَا</span><span class="hemistich">مَلَابِسُ أَنْوَارٍ مِنَ التَّاجِ وَالْحُلَا</span></div>
              <div class="verse-row"><span class="verse-num">١٧</span><span class="hemistich">فَمَا ظَنُّكُمْ بِالنَّجْلِ عِنْدَ جَزَائِهِ</span><span class="hemistich">أُولَئِكَ أَهْلُ اللهِ وَالصَّفْوَةُ الْمَلَا</span></div>
              <div class="verse-row"><span class="verse-num">١٨</span><span class="hemistich">أُولُو الْبِرِّ وَالْإِحْسَانِ وَالصَّبْرِ وَالتُّقَى</span><span class="hemistich">حُلَاهُمْ بِهَا جَاءَ الْقُرْآنُ مُفَصَّلَا</span></div>
              <div class="verse-row"><span class="verse-num">١٩</span><span class="hemistich">عَلَيْكَ بِهَا مَا عِشْتَ فِيهَا مُنَافِسًا</span><span class="hemistich">وَبِعْ نَفْسَكَ الدُّنْيَا بِأَنْفَاسِهَا الْعُلَا</span></div>
              <div class="verse-row"><span class="verse-num">٢٠</span><span class="hemistich">جَزَى اللهُ بِالْخَيْرَاتِ عَنَّا أَئِمَّةً</span><span class="hemistich">لَنَا نَقَلُوا الْقُرْآنَ عَذْبًا وَسَلْسَلَا</span></div>
            </div>
          </div>
          <div class="map-box">
            <div class="map-title">ملخّص هذه الأبيات (١٦ بيتًا في ٣ محاور)</div>
            <div class="map-grid">
              <div class="map-col"><div class="map-col-head">القرآن نفسه (٥–٦، ١٠–١١)</div><div class="map-col-body">حبل الله المتين، لا يَبلى مع التكرار («أَخْلِق به» أي ما أجدره)، أوثق شافع، وخير جليس لا يُمَلّ.</div></div>
              <div class="map-col"><div class="map-col-head">ثواب القارئ (١٢–١٧)</div><div class="map-col-body">نور في القبر، وشفيع مقبول، وتاج وحُلل لوالدَيه — فكيف بجزائه هو! «أهل الله وخاصته».</div></div>
              <div class="map-col"><div class="map-col-head">صفات القارئ (٧–٩، ١٨–٢٠)</div><div class="map-col-body">كالأُتْرُجّة ريحها وطعمها طيب، رزين وقور («قَنْقَلا»)، متحلٍّ بالبر والإحسان والصبر والتقى، شاكر للأئمة الناقلين.</div></div>
            </div>
          </div>
        `
      },
      {
        title: "القراء السبعة ورواتهم الأربعة عشر (الأبيات ٢١–٤٠)",
        html: `
          <div class="verse-block shatibiyyah">
            <div class="verse-label"><span>متن الشاطبية — التقديم للأئمة السبعة</span><span>الأبيات ٢١ إلى ٢٤</span></div>
            <div class="verse-list">
              <div class="verse-row"><span class="verse-num">٢١</span><span class="hemistich">فَمِنْهُمْ بُدُورٌ سَبْعَةٌ قَدْ تَوَسَّطَتْ</span><span class="hemistich">سَمَاءَ الْعُلَا وَالْعَدْلِ زُهْرًا وَكُمَّلَا</span></div>
              <div class="verse-row"><span class="verse-num">٢٢</span><span class="hemistich">لَهَا شُهُبٌ عَنْهَا اسْتَنَارَتْ فَنَوَّرَتْ</span><span class="hemistich">سَوَادَ الدُّجَى حَتَّى تَفَرَّقَ وَانْجَلَى</span></div>
              <div class="verse-row"><span class="verse-num">٢٣</span><span class="hemistich">وَسَوْفَ تَرَاهُمْ وَاحِدًا بَعْدَ وَاحِدٍ</span><span class="hemistich">مَعَ اثْنَيْنِ مِنْ أَصْحَابِهِ مُتَمَثِّلَا</span></div>
              <div class="verse-row"><span class="verse-num">٢٤</span><span class="hemistich">تَخَيَّرَهُمْ نُقَّادُهُمْ كُلَّ بَارِعٍ</span><span class="hemistich">وَلَيْسَ عَلَى قُرْآنِهِ مُتَأَكِّلَا</span></div>
            </div>
          </div>
          <p><strong>فائدة البيت ٢٤ (الذي أضفناه كاملًا):</strong> يُبيّن أنّ اختيار هؤلاء السبعة (على يد ابن مجاهد وأئمة النقد) كان لبراعتهم وإتقانهم، وتنزّههم عن التكسب المذموم بالقرآن («ليس على قرآنه متأكّلا»).</p>
          <div class="verse-block shatibiyyah">
            <div class="verse-label"><span>متن الشاطبية — أسماء الأئمة السبعة ورواتهم</span><span>الأبيات ٢٥ إلى ٤٠</span></div>
            <div class="verse-list">
              <div class="verse-row"><span class="verse-num">٢٥</span><span class="hemistich">فَأَمَّا الْكَرِيمُ السِّرِّ فِي الطِّيبِ نَافِعٌ</span><span class="hemistich">فَذَاكَ الَّذِي اخْتَارَ الْمَدِينَةَ مَنْزِلَا</span></div>
              <div class="verse-row"><span class="verse-num">٢٦</span><span class="hemistich">وَقَالُونُ عِيسَى ثُمَّ عُثْمَانُ وَرْشُهُمْ</span><span class="hemistich">بِصُحْبَتِهِ الْمَجْدَ الرَّفِيعَ تَأَثَّلَا</span></div>
              <div class="verse-row"><span class="verse-num">٢٧</span><span class="hemistich">وَمَكَّةُ عَبْدُ اللهِ فِيهَا مُقَامُهُ</span><span class="hemistich">هُوَ ابْنُ كَثِيرٍ كَاثِرُ الْقَوْمِ مُعْتَلَا</span></div>
              <div class="verse-row"><span class="verse-num">٢٨</span><span class="hemistich">رَوَى أَحْمَدُ الْبَزِّي لَهُ وَمُحَمَّدٌ</span><span class="hemistich">عَلَى سَنَدٍ وَهْوَ الْمُلَقَّبُ قُنْبُلَا</span></div>
              <div class="verse-row"><span class="verse-num">٢٩</span><span class="hemistich">وَأَمَّا الْإِمَامُ الْمَازِنِيُّ صَرِيحُهُمْ</span><span class="hemistich">أَبُو عَمْرٍو الْبَصْرِيُّ فَوَالِدُهُ الْعَلَا</span></div>
              <div class="verse-row"><span class="verse-num">٣٠</span><span class="hemistich">أَفَاضَ عَلَى يَحْيَى الْيَزِيدِيِّ سَيْبَهُ</span><span class="hemistich">فَأَصْبَحَ بِالْعَذْبِ الْفُرَاتِ مُعَلَّلَا</span></div>
              <div class="verse-row"><span class="verse-num">٣١</span><span class="hemistich">أَبُو عُمَرَ الدُّورِي وَصَالِحُهُمْ أَبُو</span><span class="hemistich">شُعَيْبٍ هُوَ السُّوسِيُّ عَنْهُ تَقَبَّلَا</span></div>
              <div class="verse-row"><span class="verse-num">٣٢</span><span class="hemistich">وَأَمَّا دِمَشْقُ الشَّامِ دَارُ ابْنِ عَامِرٍ</span><span class="hemistich">فَتِلْكَ بِعَبْدِ اللهِ طَابَتْ مُحَلَّلَا</span></div>
              <div class="verse-row"><span class="verse-num">٣٣</span><span class="hemistich">هِشَامٌ وَعَبْدُ اللهِ وَهْوَ انْتِسَابُهُ</span><span class="hemistich">لِذَكْوَانَ بِالْإِسْنَادِ عَنْهُ تَنَقَّلَا</span></div>
              <div class="verse-row"><span class="verse-num">٣٤</span><span class="hemistich">وَبِالْكُوفَةِ الْغَرَّاءِ مِنْهُمْ ثَلَاثَةٌ</span><span class="hemistich">أَذَاعُوا فَقَدْ ضَاعَتْ شَذًا وَقَرَنْفُلَا</span></div>
              <div class="verse-row"><span class="verse-num">٣٥</span><span class="hemistich">فَأَمَّا أَبُو بَكْرٍ وَعَاصِمُ اسْمُهُ</span><span class="hemistich">فَشُعْبَةُ رَاوِيهِ الْمُبَرِّزُ أَفْضَلَا</span></div>
              <div class="verse-row"><span class="verse-num">٣٦</span><span class="hemistich">وَذَاكَ ابْنُ عَيَّاشٍ أَبُو بَكْرٍ الرِّضَا</span><span class="hemistich">وَحَفْصٌ وَبِالْإِتْقَانِ كَانَ مُفَضَّلَا</span></div>
              <div class="verse-row"><span class="verse-num">٣٧</span><span class="hemistich">وَحَمْزَةُ مَا أَزْكَاهُ مِنْ مُتَوَرِّعٍ</span><span class="hemistich">إِمَامًا صَبُورًا لِلْقُرْآنِ مُرَتِّلَا</span></div>
              <div class="verse-row"><span class="verse-num">٣٨</span><span class="hemistich">رَوَى خَلَفٌ عَنْهُ وَخَلَّادُ الَّذِي</span><span class="hemistich">رَوَاهُ سُلَيْمٌ مُتْقِنًا وَمُحَصِّلَا</span></div>
              <div class="verse-row"><span class="verse-num">٣٩</span><span class="hemistich">وَأَمَّا عَلِيٌّ فَالْكِسَائِيُّ نَعْتُهُ</span><span class="hemistich">لِمَا كَانَ فِي الْإِحْرَامِ فِيهِ تَسَرْبَلَا</span></div>
              <div class="verse-row"><span class="verse-num">٤٠</span><span class="hemistich">رَوَى لَيْثُهُمْ عَنْهُ أَبُو الْحَارِثِ الرِّضَا</span><span class="hemistich">وَحَفْصٌ هُوَ الدُّورِي وَفِي الذِّكْرِ قَدْ خَلَا</span></div>
            </div>
          </div>
          <div class="table-wrap">
            <table>
              <thead><tr><th>الإمام (البلد / الوفاة)</th><th>الراوي الأول (الوفاة)</th><th>الراوي الثاني (الوفاة)</th><th>واسطة السند؟</th></tr></thead>
              <tbody>
                <tr><td class="td-key">نافع بن عبد الرحمن (المدينة، ١٦٩ هـ)</td><td>قالون: عيسى بن مينا (٢٢٠ هـ)</td><td>ورش: عثمان بن سعيد المصري (١٩٧ هـ)</td><td>مباشرة</td></tr>
                <tr><td class="td-key">عبد الله بن كثير (مكة، ١٢٠ هـ)</td><td>البزّي: أحمد بن محمد (٢٥٠ هـ)</td><td>قنبل: محمد بن عبد الرحمن (٢٩١ هـ)</td><td>بواسطة («على سند»)</td></tr>
                <tr><td class="td-key">أبو عمرو البصري: زبّان بن العلاء (١٥٤ هـ)</td><td>الدوري: حفص بن عمر (٢٤٦ هـ)</td><td>السوسي: صالح بن زياد (٢٦١ هـ)</td><td>يحيى اليزيدي</td></tr>
                <tr><td class="td-key">عبد الله بن عامر اليحصبي (دمشق، ١١٨ هـ)</td><td>هشام بن عمّار (٢٤٥ هـ)</td><td>ابن ذكوان: عبد الله بن أحمد (٢٤٢ هـ)</td><td>بواسطة («بالإسناد عنه»)</td></tr>
                <tr><td class="td-key">عاصم بن أبي النجود (الكوفة، ١٢٧ هـ)</td><td>شعبة بن عياش — أبو بكر (١٩٣ هـ)</td><td>حفص بن سليمان (١٨٠ هـ)</td><td>مباشرة</td></tr>
                <tr><td class="td-key">حمزة بن حبيب الزيات (الكوفة، ١٥٦ هـ)</td><td>خلف بن هشام البزار (٢٢٩ هـ)</td><td>خلّاد بن خالد (٢٢٠ هـ)</td><td>سُلَيم بن عيسى</td></tr>
                <tr><td class="td-key">علي بن حمزة الكسائي (الكوفة، ١٨٩ هـ)</td><td>أبو الحارث: الليث بن خالد (٢٤٠ هـ)</td><td>الدوري: حفص بن عمر (٢٤٦ هـ)</td><td>مباشرة</td></tr>
              </tbody>
            </table>
          </div>
          <div class="warn-box">انتبه للتشابهات الثلاثة: (١) <strong>حفص بن سليمان</strong> راوي عاصم غير <strong>حفص بن عمر الدوري</strong> راوي أبي عمرو والكسائي. (٢) <strong>حمزة الزيات</strong> إمام مستقل، و<strong>علي بن حمزة</strong> هو الكسائي. (٣) «الكوفيون» في الشاطبية = عاصم وحمزة والكسائي.</div>
        `
      },
      {
        title: "نسب الأئمة ومنهج الرموز والقيود والأضداد (الأبيات ٤١–٦٧)",
        html: `
          <div class="verse-block shatibiyyah">
            <div class="verse-label"><span>متن الشاطبية — النسب والطرق والرموز والواو الفاصلة</span><span>الأبيات ٤١ إلى ٤٨</span></div>
            <div class="verse-list">
              <div class="verse-row"><span class="verse-num">٤١</span><span class="hemistich">أَبُو عَمْرِهِمْ وَالْيَحْصَبِيُّ ابْنُ عَامِرٍ</span><span class="hemistich">صَرِيحٌ وَبَاقِيهِمْ أَحَاطَ بِهِ الْوَلَا</span></div>
              <div class="verse-row"><span class="verse-num">٤٢</span><span class="hemistich">لَهُمْ طُرُقٌ يُهْدَى بِهَا كُلُّ طَارِقٍ</span><span class="hemistich">وَلَا طَارِقٌ يُخْشَى بِهَا مُتَمَحِّلَا</span></div>
              <div class="verse-row"><span class="verse-num">٤٣</span><span class="hemistich">وَهُنَّ اللَّوَاتِي لِلْمُوَاتِي نَصَبْتُهَا</span><span class="hemistich">مَنَاصِبَ فَانْصَبْ فِي نِصَابِكَ مُفْضِلَا</span></div>
              <div class="verse-row"><span class="verse-num">٤٤</span><span class="hemistich">وَهَا أَنَا ذَا أَسْعَى لَعَلَّ حُرُوفَهُمْ</span><span class="hemistich">يَطُوعُ بِهَا نَظْمُ الْقَوَافِي مُسَهِّلَا</span></div>
              <div class="verse-row"><span class="verse-num">٤٥</span><span class="hemistich">جَعَلْتُ أَبَا جَادٍ عَلَى كُلِّ قَارِئٍ</span><span class="hemistich">دَلِيلًا عَلَى الْمَنْظُومِ أَوَّلَ أَوَّلَا</span></div>
              <div class="verse-row"><span class="verse-num">٤٦</span><span class="hemistich">وَمِنْ بَعْدِ ذِكْرِي الْحَرْفَ أُسَمِّي رِجَالَهُ</span><span class="hemistich">مَتَى تَنْقَضِي آتِيكَ بِالْوَاوِ فَيْصَلَا</span></div>
              <div class="verse-row"><span class="verse-num">٤٧</span><span class="hemistich">سِوَى أَحْرُفٍ لَا رِيبَةٌ فِي اتِّصَالِهَا</span><span class="hemistich">وَبِاللَّفْظِ أَسْتَغْنِي عَنِ الْقَيْدِ إِنْ جَلَا</span></div>
              <div class="verse-row"><span class="verse-num">٤٨</span><span class="hemistich">وَرُبَّ مَكَانٍ كَرَّرَ الْحَرْفَ قَبْلَهَا</span><span class="hemistich">لِمَا عَارَضَ وَالْأَمْرُ لَيْسَ مَهُولَا</span></div>
            </div>
          </div>
          <p><strong>خلاصة الأبيات ٤١–٤٨ (مبسّطة):</strong> (٤١) العربيّان الصريحان هما <strong>أبو عمرو وابن عامر</strong>، وباقي السبعة من الموالي. (٤٥) رموز الأفراد هي حروف <strong>أبج دهز حطي كلم نصع فضق رست</strong> بالترتيب. (٤٦) يذكر الكلمة القرآنية أولًا، ثم رموز قرائها، ثم <strong>الواو الفاصلة</strong> عند انتهاء المسألة. (٤٧) قد يترك الواو الفاصلة إذا لم يقع لبس، وقد يكتفي بلفظ الكلمة القرآنية نفسه عن القيد (مثل نطقه «وَمَٰلِكِ» بالألف). (٤٨) وقد يكرّر الكلمة أحيانًا لضرورة النظم.</p>

          <div class="verse-block shatibiyyah">
            <div class="verse-label"><span>متن الشاطبية — رموز الاجتماع (الحرفية والكلمية)</span><span>الأبيات ٤٩ إلى ٥٦</span></div>
            <div class="verse-list">
              <div class="verse-row"><span class="verse-num">٤٩</span><span class="hemistich">وَمِنْهُنَّ لِلْكُوفِيِّ ثَاءٌ مُثَلَّثٌ</span><span class="hemistich">وَسِتَّتُهُمْ بِالْخَاءِ لَيْسَ بِأَغْفَلَا</span></div>
              <div class="verse-row"><span class="verse-num">٥٠</span><span class="hemistich">عَنَيْتُ الْأُلَى أَثْبَتُّهُمْ بَعْدَ نَافِعٍ</span><span class="hemistich">وَكُوفٍ وَشَامٍ ذَالُهُمْ لَيْسَ مُغْفَلَا</span></div>
              <div class="verse-row"><span class="verse-num">٥١</span><span class="hemistich">وَكُوفٍ مَعَ الْمَكِّيِّ بِالظَّاءِ مُعْجَمًا</span><span class="hemistich">وَكُوفٍ وَبَصْرٍ غَيْنُهُمْ لَيْسَ مُهْمَلَا</span></div>
              <div class="verse-row"><span class="verse-num">٥٢</span><span class="hemistich">وَذُو النَّقْطِ شِينٌ لِلْكِسَائِي وَحَمْزَةٍ</span><span class="hemistich">وَقُلْ فِيهِمَا مَعْ شُعْبَةٍ صُحْبَةٌ تَلَا</span></div>
              <div class="verse-row"><span class="verse-num">٥٣</span><span class="hemistich">صِحَابٌ هُمَا مَعْ حَفْصِهِمْ عَمَّ نَافِعٌ</span><span class="hemistich">وَشَامٍ سَمَا فِي نَافِعٍ وَفَتَى الْعَلَا</span></div>
              <div class="verse-row"><span class="verse-num">٥٤</span><span class="hemistich">وَمَكٍّ وَحَقٌّ فِيهِ وَابْنِ الْعَلَاءِ قُلْ</span><span class="hemistich">وَقُلْ فِيهِمَا وَالْيَحْصَبِيِّ نَفَرٌ حَلَا</span></div>
              <div class="verse-row"><span class="verse-num">٥٥</span><span class="hemistich">وَحِرْمِيٌّ الْمَكِّيُّ فِيهِ وَنَافِعٌ</span><span class="hemistich">وَحِصْنٌ عَنِ الْكُوفِي وَنَافِعِهِمْ عَلَا</span></div>
              <div class="verse-row"><span class="verse-num">٥٦</span><span class="hemistich">وَمَهْمَا أَتَتْ مِنْ قَبْلُ أَوْ بَعْدُ كِلْمَةٌ</span><span class="hemistich">فَكُنْ عِنْدَ شَرْطِي وَاقْضِ بِالْوَاوِ فَيْصَلَا</span></div>
            </div>
          </div>

          <div class="verse-block shatibiyyah">
            <div class="verse-label"><span>متن الشاطبية — الأضداد والقيود والتصريح بالاسم</span><span>الأبيات ٥٧ إلى ٦٧</span></div>
            <div class="verse-list">
              <div class="verse-row"><span class="verse-num">٥٧</span><span class="hemistich">وَمَا كَانَ ذَا ضِدٍّ فَإِنِّي بِضِدِّهِ</span><span class="hemistich">غَنِيٌّ فَزَاحِمْ بِالذَّكَاءِ لِتَفْضُلَا</span></div>
              <div class="verse-row"><span class="verse-num">٥٨</span><span class="hemistich">كَمَدٍّ وَإِثْبَاتٍ وَفَتْحٍ وَمُدْغَمٍ</span><span class="hemistich">وَهَمْزٍ وَنَقْلٍ وَاخْتِلَاسٍ تَحَصَّلَا</span></div>
              <div class="verse-row"><span class="verse-num">٥٩</span><span class="hemistich">وَجَزْمٍ وَتَذْكِيرٍ وَغَيْبٍ وَخِفَّةٍ</span><span class="hemistich">وَجَمْعٍ وَتَنْوِينٍ وَتَحْرِيكٍ أُعْمِلَا</span></div>
              <div class="verse-row"><span class="verse-num">٦٠</span><span class="hemistich">وَحَيْثُ جَرَى التَّحْرِيكُ غَيْرَ مُقَيَّدٍ</span><span class="hemistich">هُوَ الْفَتْحُ وَالْإِسْكَانُ آخَاهُ مَنْزِلَا</span></div>
              <div class="verse-row"><span class="verse-num">٦١</span><span class="hemistich">وَآخَيْتُ بَيْنَ النُّونِ وَالْيَا وَفَتْحِهِمْ</span><span class="hemistich">وَكَسْرٍ وَبَيْنَ النَّصْبِ وَالْخَفْضِ مُنْزِلَا</span></div>
              <div class="verse-row"><span class="verse-num">٦٢</span><span class="hemistich">وَحَيْثُ أَقُولُ الضَّمُّ وَالرَّفْعُ سَاكِتًا</span><span class="hemistich">فَغَيْرُهُمُ بِالْفَتْحِ وَالنَّصْبِ أَقْبَلَا</span></div>
              <div class="verse-row"><span class="verse-num">٦٣</span><span class="hemistich">وَفِي الرَّفْعِ وَالتَّذْكِيرِ وَالْغَيْبِ جُمْلَةٌ</span><span class="hemistich">عَلَى لَفْظِهَا أَطْلَقْتُ مَنْ قَيَّدَ الْعُلَا</span></div>
              <div class="verse-row"><span class="verse-num">٦٤</span><span class="hemistich">وَقَبْلَ وَبَعْدَ الْحَرْفِ آتِي بِكُلِّ مَا</span><span class="hemistich">رَمَزْتُ بِهِ فِي الْجَمْعِ إِذْ لَيْسَ مُشْكِلَا</span></div>
              <div class="verse-row"><span class="verse-num">٦٥</span><span class="hemistich">وَسَوْفَ أُسَمِّي حَيْثُ يَسْمَحُ نَظْمُهُ</span><span class="hemistich">بِهِ مُوضِحًا جِيدًا مُعَمًّا وَمُخْوَلَا</span></div>
              <div class="verse-row"><span class="verse-num">٦٦</span><span class="hemistich">وَمَنْ كَانَ ذَا بَابٍ لَهُ فِيهِ مَذْهَبٌ</span><span class="hemistich">فَلَا بُدَّ أَنْ يُسَمَّى فَيُدْرَى وَيُعْقَلَا</span></div>
              <div class="verse-row"><span class="verse-num">٦٧</span><span class="hemistich">أَهَلَّتْ فَلَبَّتْهَا الْمَعَانِي لُبَابُهَا</span><span class="hemistich">وَصُغْتُ بِهَا مَا سَاغَ عَذْبًا مُسَلْسَلَا</span></div>
            </div>
          </div>

          <div class="table-wrap">
            <table>
              <thead><tr><th>نوع الضد</th><th>أمثلة الأضداد</th><th>هل يعمل في الاتجاهين؟</th></tr></thead>
              <tbody>
                <tr><td class="td-key">عقلي منعكس</td><td>المد↔القصر، الإثبات↔الحذف، الفتح↔الإمالة، الإدغام↔الإظهار، الهمز↔تركه، النقل↔إبقاء الحركة، الاختلاس↔الإتمام، التذكير↔التأنيث، الغيبة↔الخطاب، التخفيف↔التشديد، الجمع↔الإفراد، التنوين↔تركه، التحريك↔الإسكان.</td><td>نعم — إذا ذُكر أحدهما فالمسكوت عنه بالآخر.</td></tr>
                <tr><td class="td-key">اصطلاحي منعكس</td><td>النون↔الياء، الفتح↔الكسر، النصب↔الخفض.</td><td>نعم — بتآخي الناظم بينهما (بيت ٦١).</td></tr>
                <tr><td class="td-warn">اصطلاحي غير منعكس</td><td>الجزم ← الرفع، الإسكان المطلق ← الفتح، الرفع ← النصب، الضم ← الفتح.</td><td>لا! اتجاه واحد فقط كما حدّده الناظم (بيتا ٦٠، ٦٢).</td></tr>
              </tbody>
            </table>
          </div>
          <div class="warn-box"><strong>متى يتقدّم الرمز على الكلمة القرآنية؟</strong> الرمز <strong>الحرفي المنفرد</strong> يتأخر دائمًا بعد الكلمة (بيت ٤٦). أمّا <strong>الرمز الكلمي</strong> (مثل سما/صحبة) و<strong>الاسم الصريح</strong> (مثل وحمزة) فيجوز تقدّمهما وتأخّرهما (بيتا ٦٤–٦٥). وإذا اجتمع حرفي بكلمي تبعه الحرفي في موضعه (بيت ٥٦).</div>
          <div class="warn-box"><strong>معنى البيت ٦٦:</strong> إذا كان للقارئ باب كامل له فيه مذهب مطّرد (كورش في النقل والمد، وحمزة في الوقف على الهمز، وأبي عمرو في الإدغام الكبير) فلا يكتفي الناظم بالرمز، بل يُصرّح باسمه توضيحًا.</div>
        `
      },
      {
        title: "أصل الشاطبية واسمها والوصايا الخاتمة للمقدمة (الأبيات ٦٨–٩٤)",
        html: `
          <div class="verse-block shatibiyyah">
            <div class="verse-label"><span>متن الشاطبية — صلتها بالتيسير وتسميتها</span><span>الأبيات ٦٨ إلى ٧٠</span></div>
            <div class="verse-list">
              <div class="verse-row"><span class="verse-num">٦٨</span><span class="hemistich">وَفِي يُسْرِهَا التَّيْسِيرُ رُمْتُ اخْتِصَارَهُ</span><span class="hemistich">فَأَجْنَتْ بِعَوْنِ اللهِ مِنْهُ مُؤَمَّلَا</span></div>
              <div class="verse-row"><span class="verse-num">٦٩</span><span class="hemistich">وَأَلْفَافُهَا زَادَتْ بِنَشْرِ فَوَائِدٍ</span><span class="hemistich">فَلَفَّتْ حَيَاءً وَجْهَهَا أَنْ تُفَضَّلَا</span></div>
              <div class="verse-row"><span class="verse-num">٧٠</span><span class="hemistich">وَسَمَّيْتُهَا «حِرْزَ الْأَمَانِي» تَيَمُّنًا</span><span class="hemistich">وَوَجْهَ التَّهَانِي فَاهْنِهِ مُتَقَبِّلَا</span></div>
            </div>
          </div>
          <p><strong>الدلالات الثلاث:</strong> نظم الشاطبي كتاب <strong>«التيسير في القراءات السبع»</strong> لأبي عمرو الداني (ت ٤٤٤ هـ). ففي البيت ٦٨ إشارة إلى <strong>الاختصار</strong>، وفي ٦٩ إلى <strong>الزيادة</strong> (وهي المسماة «زيادات القصيد» التي سننبّه عليها في الأبواب)، وفي ٧٠ إلى <strong>اسم المنظومة</strong>.</p>

          <div class="verse-block shatibiyyah">
            <div class="verse-label"><span>متن الشاطبية — الدعاء وأدب الأخوّة وطالب العلم (غير مختصرة)</span><span>الأبيات ٧١ إلى ٩٤</span></div>
            <div class="verse-list">
              <div class="verse-row"><span class="verse-num">٧١</span><span class="hemistich">وَنَادَيْتُ اللَّهُمَّ يَا خَيْرَ سَامِعٍ</span><span class="hemistich">أَعِذْنِي مِنَ التَّسْمِيعِ قَوْلًا وَمِفْعَلَا</span></div>
              <div class="verse-row"><span class="verse-num">٧٢</span><span class="hemistich">إِلَيْكَ يَدِي مِنْكَ الْأَيَادِي تَمُدُّهَا</span><span class="hemistich">أَجِرْنِي فَلَا أَجْرِي بِجَوْرٍ فَأَخْطَلَا</span></div>
              <div class="verse-row"><span class="verse-num">٧٣</span><span class="hemistich">أَمِينَ وَأَمْنًا لِلْأَمِينِ بِسِرِّهَا</span><span class="hemistich">وَإِنْ عَثَرَتْ فَهْوَ الْأَمُونُ تَحَمُّلَا</span></div>
              <div class="verse-row"><span class="verse-num">٧٤</span><span class="hemistich">أَقُولُ لِحُرٍّ وَالْمُرُوءةُ مَرْؤُهَا</span><span class="hemistich">لِإِخْوَتِهِ الْمِرْآةُ ذُو النُّورِ مِكْحَلَا</span></div>
              <div class="verse-row"><span class="verse-num">٧٥</span><span class="hemistich">أَخِي أَيُّهَا الْمُجْتَازُ نَظْمِي بِبَابِهِ</span><span class="hemistich">يُنَادَى عَلَيْهِ كَاسِدُ السُّوقِ أَجْمَلَا</span></div>
              <div class="verse-row"><span class="verse-num">٧٦</span><span class="hemistich">وَظُنَّ بِهِ خَيْرًا وَسَامِحْ نَسِيجَهُ</span><span class="hemistich">بِالْإِغْضَاءِ وَالْحُسْنَى وَإِنْ كَانَ هَلْهَلَا</span></div>
              <div class="verse-row"><span class="verse-num">٧٧</span><span class="hemistich">وَسَلِّمْ لِإِحْدَى الْحُسْنَيَيْنِ إِصَابَةً</span><span class="hemistich">وَالْأُخْرَى اجْتِهَادٌ رَامَ صَوْبًا فَأَمْحَلَا</span></div>
              <div class="verse-row"><span class="verse-num">٧٨</span><span class="hemistich">وَإِنْ كَانَ خَرْقٌ فَادْرِكْهُ بِفَضْلِهِ</span><span class="hemistich">مِنَ الْحِلْمِ وَلْيُصْلِحْهُ مَنْ جَادَ مَقُولَا</span></div>
              <div class="verse-row"><span class="verse-num">٧٩</span><span class="hemistich">وَقُلْ صَادِقًا لَوْلَا الْوِئَامُ وَرُوحُهُ</span><span class="hemistich">لَطَاحَ الْأَنَامُ الْكُلُّ فِي الْخُلْفِ وَالْقَلَا</span></div>
              <div class="verse-row"><span class="verse-num">٨٠</span><span class="hemistich">وَعِشْ سَالِمًا صَدْرًا وَعَنْ غَيْبَةٍ فَغَبْ</span><span class="hemistich">تَحْضُرْ حِظَارَ الْقُدْسِ أَنْقَى مُغَسَّلَا</span></div>
              <div class="verse-row"><span class="verse-num">٨١</span><span class="hemistich">وَهَذَا زَمَانُ الصَّبْرِ مَنْ لَكَ بِالَّتِي</span><span class="hemistich">كَقَبْضٍ عَلَى جَمْرٍ فَتَنْجُوَ مِنَ الْبَلَا</span></div>
              <div class="verse-row"><span class="verse-num">٨٢</span><span class="hemistich">وَلَوْ أَنَّ عَيْنًا سَاعَدَتْ لَتَوَكَّفَتْ</span><span class="hemistich">سَحَائِبُهَا بِالدَّمْعِ دِيمًا وَهَطَّلَا</span></div>
              <div class="verse-row"><span class="verse-num">٨٣</span><span class="hemistich">وَلَكِنَّهَا عَنْ قَسْوَةِ الْقَلْبِ قَحْطُهَا</span><span class="hemistich">فَيَا ضَيْعَةَ الْأَعْمَارِ تَمْشِي سَبَهْلَلَا</span></div>
              <div class="verse-row"><span class="verse-num">٨٤</span><span class="hemistich">بِنَفْسِي مَنِ اسْتَهْدَى إِلَى اللهِ وَحْدَهُ</span><span class="hemistich">وَكَانَ لَهُ الْقُرْآنُ شِرْبًا وَمَغْسَلَا</span></div>
              <div class="verse-row"><span class="verse-num">٨٥</span><span class="hemistich">وَطَابَتْ عَلَيْهِ أَرْضُهُ فَتَفَتَّقَتْ</span><span class="hemistich">بِكُلِّ عَبِيرٍ حِينَ أَصْبَحَ مَخْضَلَا</span></div>
              <div class="verse-row"><span class="verse-num">٨٦</span><span class="hemistich">فَطُوبَى لَهُ وَالشَّوْقُ يَبْعَثُ هَمَّهُ</span><span class="hemistich">وَزِنْدُ الْأَسَى يَهْتَاجُ فِي الْقَلْبِ مِشْعَلَا</span></div>
              <div class="verse-row"><span class="verse-num">٨٧</span><span class="hemistich">هُوَ الْمُجْتَبَى يَغْدُو عَلَى النَّاسِ كُلِّهِمْ</span><span class="hemistich">قَرِيبًا غَرِيبًا مُسْتَمَالًا مُؤَمَّلَا</span></div>
              <div class="verse-row"><span class="verse-num">٨٨</span><span class="hemistich">يَعُدُّ جَمِيعَ النَّاسِ مَوْلًى لِأَنَّهُمْ</span><span class="hemistich">عَلَى مَا قَضَاهُ اللهُ يَجْرُونَ أَفْعَلَا</span></div>
              <div class="verse-row"><span class="verse-num">٨٩</span><span class="hemistich">يَرَى نَفْسَهُ بِالذَّمِّ أَوْلَى لِأَنَّهَا</span><span class="hemistich">عَلَى الْمَجْدِ لَمْ تَلْعَقْ مِنَ الصَّبْرِ وَالْأَلَا</span></div>
              <div class="verse-row"><span class="verse-num">٩٠</span><span class="hemistich">وَقَدْ قِيلَ كُنْ كَالْكَلْبِ يَقْصِيهِ أَهْلُهُ</span><span class="hemistich">وَمَا يَأْتَلِي فِي نُصْحِهِمْ مُتَبَذِّلَا</span></div>
              <div class="verse-row"><span class="verse-num">٩١</span><span class="hemistich">لَعَلَّ إِلَهَ الْعَرْشِ يَا إِخْوَتِي يَقِي</span><span class="hemistich">جَمَاعَتَنَا كُلَّ الْمَكَارِهِ هُوَّلَا</span></div>
              <div class="verse-row"><span class="verse-num">٩٢</span><span class="hemistich">وَيَجْعَلُنَا مِمَّنْ يَكُونُ كِتَابُهُ</span><span class="hemistich">شَفِيعًا لَهُمْ إِذْ مَا نَسُوهُ فَيَمْحَلَا</span></div>
              <div class="verse-row"><span class="verse-num">٩٣</span><span class="hemistich">وَبِاللهِ حَوْلِي وَاعْتِصَامِي وَقُوَّتِي</span><span class="hemistich">وَمَالِيَ إِلَّا سِتْرُهُ مُتَجَلِّلَا</span></div>
              <div class="verse-row"><span class="verse-num">٩٤</span><span class="hemistich">فَيَا رَبِّ أَنْتَ اللهُ حَسْبِي وَعُدَّتِي</span><span class="hemistich">عَلَيْكَ اعْتِمَادِي ضَارِعًا مُتَوَكِّلَا</span></div>
            </div>
          </div>
          <p><strong>خلاصة الوصايا (٧١–٩٤):</strong> استعاذ الناظم من الرياء والتسميع، وتواضع في عرض نظمه ودعا إلى التسامح وإصلاح الخلل بحلمٍ ووئام، وحذّر من الغيبة وقسوة القلب وضياع العمر، ومدح من اتخذ القرآن «شِربًا ومَغسَلا» أي مصدر حياته وطهارة قلبه، وختم بالاستعانة بالله والتوكّل عليه قبل الشروع في باب الاستعاذة.</p>
        `
      }
    ],
    basicQA: [
      { q: "من ناظم الشاطبية؟ وما بحرها ورويّها وعدد أبياتها وأول شارح لها؟", a: "أبو القاسم بن فيرّه الشاطبي (٥٣٨–٥٩٠ هـ). بحرها الطويل، ورويّها اللام (اللامية)، وعدد أبياتها ١١٧٣ بيتًا، وأول شارح لها تلميذه عَلَم الدين السخاوي.", ref: "التعريف بالشاطبية" },
      { q: "ما أصل الشاطبية؟ وما دلالة الأبيات ٦٨ و٦٩ و٧٠؟", a: "أصلها «التيسير» لأبي عمرو الداني (ت ٤٤٤ هـ). دلّ ٦٨ على الاختصار، و٦٩ على زيادة فوائد، و٧٠ على تسميتها «حرز الأماني ووجه التهاني».", ref: "الأبيات ٦٨–٧٠" },
      { q: "من هما القارئان الصريحان في نسبهما العربي من السبعة؟ وما الشاهد؟", a: "أبو عمرو البصري وابن عامر الشامي؛ والشاهد البيت ٤١: «أبو عمرهم واليحصبيُّ ابن عامرٍ صريحٌ وباقيهم أحاط به الولا».", ref: "البيت ٤١" },
      { q: "لماذا للدوري رمزان في الشاطبية؟ وكيف تميّزه عن حفص عن عاصم؟", a: "الدوري (حفص بن عمر) يروي عن إمامين: عن أبي عمرو فرَمزه <strong>الطاء</strong> من حطي، وعن الكسائي فرمزه <strong>التاء</strong> من رست. أما حفص بن سليمان راوي عاصم فرمزه <strong>العين</strong> من نصع.", ref: "البيت ٤٥ وجدول الرموز" },
      { q: "ميّز بين «صُحبة» و«صِحاب» و«حِصن».", a: "صُحبة = حمزة والكسائي وشعبة. صِحاب = حمزة والكسائي وحفص. حِصن = نافع والكوفيون الثلاثة. الفرق بين صُحبة وصِحاب هو راوي عاصم.", ref: "الأبيات ٥٢–٥٥" },
      { q: "متى يتقدّم الرمز على الكلمة القرآنية في الشاطبية؟", a: "الرمز الحرفي المنفرد يتأخر دائمًا عن الكلمة. أمّا الرمز الكلمي والاسم الصريح فيجوز تقدّمهما وتأخّرهما. وإذا اجتمع حرفي بكلمي تبعه.", ref: "الأبيات ٤٦، ٥٦، ٦٤، ٦٥" },
      { q: "هل يلزم من ذكر «الفتح» أن يكون المسكوت عنه بالضم؟ علّل.", a: "لا؛ لأن الضم ضد غير منعكس يقابله الفتح من جهة واحدة فقط، أما الفتح فيقابل الكسر (عند التقابل بين الحركتين) أو الإمالة (في بابها). المرجع هو السياق.", ref: "الأبيات ٦٠–٦٢" },
      { q: "ما معنى البيت ٦٦: «ومن كان ذا بابٍ له فيه مذهبٌ فلا بدّ أن يُسمّى…»؟", a: "أي من كان له باب مطّرد كأبي عمرو في الإدغام الكبير أو ورش في النقل، فإن الشاطبي يصرّح باسمه ولا يكتفي بالرمز.", ref: "البيت ٦٦" },
      { q: "اذكر ثلاثة آداب لطالب القرآن استخلصتها من أبيات الشاطبية ٧–٢٠ و٧١–٩٤.", a: "الإخلاص والبعد عن التسميع (٧١)، التمسّك بالوئام والبعد عن الغيبة (٧٩–٨٠)، التحلّي بالبر والإحسان والصبر والتقى (١٨)، والتواضع وتقبّل النصيحة.", ref: "الأبيات ٧١–٩٤" }
    ],
    bank: {
      mcq: [
        { q: "رمز الإمام أبي عمرو وراوييه في الشاطبية:", opts: ["أبج", "حطي", "دهز", "رست"], ans: 1, exp: "ح = أبو عمرو، ط = الدوري عنه، ي = السوسي." },
        { q: "الرمز الحرفي «غ» في (ثخذ ظغش) يدل على:", opts: ["الكوفيين وابن كثير", "الكوفيين وابن عامر", "الكوفيين وأبي عمرو", "حمزة والكسائي"], ans: 2, exp: "«وكوفٍ وبصرٍ غينُهم ليس مهملا» (البيت ٥١)." },
        { q: "الكلمة الرمزية «نَفَر» تدل على:", opts: ["نافع وابن كثير وأبي عمرو", "ابن كثير وأبي عمرو وابن عامر", "نافع وابن كثير", "نافع وابن عامر"], ans: 1, exp: "ابن كثير + أبو عمرو + ابن عامر (البيت ٥٤)." },
        { q: "الواسطة بين حمزة وراوييه خلف وخلّاد هو:", opts: ["يحيى اليزيدي", "سُلَيم بن عيسى", "قالون", "أبو الحارث"], ans: 1, exp: "«رواه سُليمٌ متقنًا ومحصّلا» (البيت ٣٨)." },
        { q: "أي الأضداد الآتية «غير منعكس»؟", opts: ["المد والقصر", "الإثبات والحذف", "النون والياء", "الضم والفتح"], ans: 3, exp: "ذكر الضم يفيد الفتح لغيرهم، ولا يلزم من ذكر الفتح الضم." },
        { q: "البيت ٥٢ تنتهي فيه الرموز الحرفية بحرف:", opts: ["الغين", "الشين", "الظاء", "الخاء"], ans: 1, exp: "يبدأ الصدر بـ«وذو النقط شين»، ويبدأ العجز بـ«صُحبة»." }
      ],
      applied: [
        { type: "فك رموز", q: "فكّ رموز العبارات الآتية من الشاطبية: «حَقّ نَصِير» — «وَمَٰلِكِ يَوْمِ الدِّينِ رَاوِيهِ نَاصِرٌ» — «وَتَسْهِيلُ أُخْرَى هَمْزَتَيْنِ بِكِلْمَةٍ سَمَا».", a: "<strong>حَقّ نصير:</strong> «حقّ» ابن كثير وأبو عمرو، والنون في «نصير» لعاصم.<br><strong>راويه ناصر:</strong> الراء للكسائي والنون لعاصم في إثبات ألف «مالك».<br><strong>سما:</strong> نافع وابن كثير وأبو عمرو.", ref: "الأبيات ٤٩–٥٦، ٦٤" },
        { type: "سؤال مقالي", q: "ما دلالة عبارة «على سندٍ» في البيت ٢٨ وعبارة «بالإسناد عنه» في البيت ٣٣؟", a: "كلتاهما تدل على وجود <strong>واسطة في السند</strong> بين الإمام وراوييه: فالبزّي وقنبل أخذا قراءة ابن كثير بواسطة، وهشام وابن ذكوان أخذا قراءة ابن عامر بواسطة.", ref: "الأبيات ٢٨، ٣٣" }
      ]
    }
  });

  // ============================================================
  // الباب ٠٣: مقدمة الدرة وأصول القراء الثلاثة (١ إلى ٩ كاملةً)
  // ============================================================
  attach("ch03", {
    sections: [
      {
        title: "أئمة الدرة وأصولهم في الشاطبية (الأبيات ١–٩)",
        html: `
          <div class="def-box">
            <strong>الدرة المضية:</strong> نظمها الإمام <strong>شمس الدين محمد بن محمد بن محمد ابن الجزري</strong> (ت ٨٣٣ هـ) في القراءات الثلاث المتممة للعشر (أبو جعفر، يعقوب، خلف العاشر)، اعتمادًا على كتابه <strong>«تحبير التيسير»</strong>، على نفس بحر الشاطبية ورويّها (الطويل — اللامية)، في <strong>٢٤٠ بيتًا</strong> (أو ٢٤١ باختلاف العدّ في الخاتمة).
          </div>
          <div class="verse-block durrah">
            <div class="verse-label"><span>متن الدرة المضية — المقدمة كاملةً</span><span>الأبيات ١ إلى ٩</span></div>
            <div class="verse-list">
              <div class="verse-row"><span class="verse-num">١</span><span class="hemistich">قُلِ الْحَمْدُ لِلَّهِ الَّذِي وَحْدَهُ عَلَا</span><span class="hemistich">وَمَجِّدْهُ وَاسْأَلْ عَوْنَهُ وَتَوَسَّلَا</span></div>
              <div class="verse-row"><span class="verse-num">٢</span><span class="hemistich">وَصَلِّ عَلَى خَيْرِ الْأَنَامِ مُحَمَّدٍ</span><span class="hemistich">وَسَلِّمْ وَآلٍ وَالصِّحَابِ وَمَنْ تَلَا</span></div>
              <div class="verse-row"><span class="verse-num">٣</span><span class="hemistich">وَبَعْدُ فَخُذْ نَظْمِي حُرُوفَ ثَلَاثَةٍ</span><span class="hemistich">تَتِمُّ بِهَا الْعَشْرُ الْقِرَاءَاتُ وَانْقُلَا</span></div>
              <div class="verse-row"><span class="verse-num">٤</span><span class="hemistich">كَمَا هُوَ فِي تَحْبِيرِ تَيْسِيرِ سَبْعِهَا</span><span class="hemistich">فَأَسْأَلُ رَبِّي أَنْ يَمُنَّ فَتَكْمُلَا</span></div>
              <div class="verse-row"><span class="verse-num">٥</span><span class="hemistich">أَبُو جَعْفَرٍ عَنْهُ ابْنُ وَرْدَانَ نَاقِلٌ</span><span class="hemistich">كَذَاكَ ابْنُ جَمَّازٍ سُلَيْمَانُ ذُو الْعُلَا</span></div>
              <div class="verse-row"><span class="verse-num">٦</span><span class="hemistich">وَيَعْقُوبُ قُلْ عَنْهُ رُوَيْسٌ وَرَوْحُهُمْ</span><span class="hemistich">وَإِسْحَاقُ مَعْ إِدْرِيسَ عَنْ خَلَفٍ تَلَا</span></div>
              <div class="verse-row"><span class="verse-num">٧</span><span class="hemistich">لِثَانٍ أَبُو عَمْرٍو وَالْأَوَّلُ نَافِعٌ</span><span class="hemistich">وَثَالِثُهُمْ مَعْ حَمْزَةَ قَدْ تَأَصَّلَا</span></div>
              <div class="verse-row"><span class="verse-num">٨</span><span class="hemistich">وَرَمْزُهُمُ ثُمَّ الرُّوَاةُ كَأَصْلِهِمْ</span><span class="hemistich">فَإِنْ خَالَفُوا أَذْكُرْ وَإِلَّا فَأُهْمِلَا</span></div>
              <div class="verse-row"><span class="verse-num">٩</span><span class="hemistich">وَإِنْ كِلْمَةٌ أُطْلِقْتُ فَالشُّهْرَةَ اعْتَمِدْ</span><span class="hemistich">كَذَلِكَ تَعْرِيفًا وَتَنْكِيرًا اسْجِلَا</span></div>
            </div>
          </div>
          <div class="table-wrap">
            <table>
              <thead><tr><th>الإمام في الدرة</th><th>رمزه</th><th>الراوي الأول</th><th>الراوي الثاني</th><th>أصله في الشاطبية</th></tr></thead>
              <tbody>
                <tr><td class="td-key">أبو جعفر يزيد بن القعقاع المدني</td><td><span class="sym sym-d">أ</span></td><td>ابن وردان <span class="sym sym-d">ب</span></td><td>ابن جمّاز <span class="sym sym-d">ج</span></td><td>نافع (قالون وورش)</td></tr>
                <tr><td class="td-key">يعقوب بن إسحاق الحضرمي البصري</td><td><span class="sym sym-d">ح</span></td><td>رويس <span class="sym sym-d">ط</span></td><td>روح <span class="sym sym-d">ي</span></td><td>أبو عمرو (الدوري والسوسي)</td></tr>
                <tr><td class="td-key">خلف بن هشام البزار (العاشر)</td><td><span class="sym sym-d">ف</span></td><td>إسحاق <span class="sym sym-d">ض</span></td><td>إدريس <span class="sym sym-d">ق</span></td><td>حمزة (خلف وخلّاد)</td></tr>
              </tbody>
            </table>
          </div>
          <div class="warn-box"><strong>تنبيه حاسم في خلف العاشر:</strong> تُقارن قراءة <strong>خلف إمامًا</strong> (في الدرة) بـ <strong>روايته هو عن حمزة</strong> (في الشاطبية)، لا بخلّاد! مثاله: <span class="quran">﴿عَلَيْهِمْ﴾</span> قبل متحرك — يضمّ الهاء <strong>راويًا</strong> عن حمزة، ويكسرها <strong>إمامًا</strong>، فاحتاج ابن الجزري إلى رمز الفاء في «فَتًى».</div>
        `
      },
      {
        title: "كيف تفهم السكوت وصور المخالفة الثلاث في الدرة؟",
        html: `
          <div class="def-box">
            <strong>معنى «الأصل» في الدرة:</strong> هو الإمام الشاطبيُّ الذي تُعرف بالمقارنة معه قراءة الإمام المتمّم للعشرة. <strong>ومعنى السكوت:</strong> أن يُهمل ابن الجزري ذكر قارئٍ أو راوٍ فيُفهم أنه <strong>موافق لأصله</strong> موافقةً تامة بعد جمع قيود المسألة.
          </div>
          <div class="map-box">
            <div class="map-title">صور المخالفة الثلاث في «الإيضاح» و«تقريب الدرة»</div>
            <div class="map-grid">
              <div class="map-col"><div class="map-col-head">١) الإمام براوييه يخالف أصله براوييه</div><div class="map-col-body">مثال: <strong>«مالك»</strong> عند يعقوب؛ يثبتها يعقوب براوييه ويحذفها أبو عمرو براوييه، فذُكر يعقوب بالحاء في «حُزْ».</div></div>
              <div class="map-col"><div class="map-col-head">٢) الإمام يوافق أحد راويَي الأصل ويخالف الآخر</div><div class="map-col-body">مثال: <strong>البسملة بين السورتين</strong> لأبي جعفر؛ يقتصر عليها كقالون ويخالف ورشًا الذي له السكت والوصل أيضًا، فجاءت الهمزة في «أئمة».</div></div>
              <div class="map-col"><div class="map-col-head">٣) ينفرد أحد الراويين بالمخالفة</div><div class="map-col-body">مثال: <strong>«الصراط»</strong> عند رويس بالسين فذُكر بـ«طِبْ»، وسكت عن روح فوافق أبا عمرو في الصاد.</div></div>
            </div>
          </div>
          <div class="warn-box"><strong>فائدة البيت ٩ (الاعتماد على الشهرة والتعريف والتنكير):</strong> إذا أطلق ابن الجزري لفظًا بلا تعيين موضع، فالمراد أشهر المواضع خلافًا (مثل «أئنك لأنت» فيُراد بها موضع يوسف ٩٠ لا هود ٨٧)، وإذا أطلق حكمًا في معرّف شمل المنكّر والعكس (كـ«الصراط» و«صراط» لرويس).</div>
          <p><strong>تطبيق سريع:</strong> لماذا لم يبدأ ابن الجزري الدرة بباب الاستعاذة؟ لأن الثلاثة وافقوا أصولهم في حكمها وصيغتها والجهر والإسرار بها، فاستغنى بالسكوت عما سبق في الشاطبية.</p>
        `
      }
    ],
    basicQA: [
      { q: "من ناظم الدرة؟ وما أصلها النثري وعدد أبياتها وبحرها؟", a: "الإمام ابن الجزري (ت ٨٣٣ هـ). أصلها كتابه «تحبير التيسير». عدد أبياتها ٢٤٠ بيتًا (أو ٢٤١ باختلاف العد)، على بحر الطويل وروي اللام مثل الشاطبية.", ref: "الأبيات ١–٤" },
      { q: "اذكر أئمة الدرة الثلاثة وراويَي كل إمام ورموزهم وأصل كل إمام.", a: "أبو جعفر (أ): ابن وردان (ب) وابن جمّاز (ج) — أصله نافع. يعقوب (ح): رويس (ط) وروح (ي) — أصله أبو عمرو. خلف العاشر (ف): إسحاق (ض) وإدريس (ق) — أصله حمزة (رواية خلف).", ref: "الأبيات ٥–٨" },
      { q: "ماذا يعني سكوت ابن الجزري عن قارئ أو راوٍ في الدرة؟", a: "يعني موافقته لأصله في الشاطبية موافقة تامة بعد جمع قيود المسألة.", ref: "البيت ٨" },
      { q: "اذكر صور المخالفة الثلاث عند الشيخ القاضي مع مثال لكل صورة.", a: "(١) الإمام براوييه يخالف أصله براوييه («مالك» ليعقوب). (٢) الإمام يوافق أحد راويي الأصل ويخالف الآخر (البسملة لأبي جعفر). (٣) ينفرد راوٍ بالمخالفة («الصراط» لرويس بالسين).", ref: "الإيضاح — مقدمة الدرة" },
      { q: "ما قاعدة البيت التاسع في الدرة؟ مثّل لها.", a: "الاعتماد على شهرة موضع الخالف عند الإطلاق («أئنك لأنت» = موضع يوسف ٩٠)، وشمول الحكم للمعرّف والمنكّر («الصراط» و«صراط» لرويس).", ref: "البيت ٩" },
      { q: "لماذا لم يُفرد ابن الجزري بابًا مستقلًّا للاستعاذة في الدرة؟", a: "لأن القراء الثلاثة وافقوا أصولهم في حكم الاستعاذة وصيغتها والجهر والإسرار بها، فأحال على الشاطبية.", ref: "منهج الدرة" }
    ],
    bank: {
      mcq: [
        { q: "الرمز «ط» في متن الدرة يدل على:", opts: ["الدوري عن أبي عمرو", "رويس عن يعقوب", "روح عن يعقوب", "ابن وردان"], ans: 1, exp: "الطاء في الشاطبية للدوري، وفي الدرة لرويس." },
        { q: "أصل الإمام يعقوب الحضرمي في الشاطبية هو:", opts: ["نافع", "ابن كثير", "أبو عمرو", "حمزة"], ans: 2, exp: "«لثانٍ أبو عمرو والأول نافعٌ» (البيت ٧)." },
        { q: "تُقارَن قراءة «خلف العاشر» إمامًا في الدرة بـ:", opts: ["خلّاد عن حمزة", "روايته هو عن حمزة", "الكسائي", "شعبة"], ans: 1, exp: "إن وافق روايته عن حمزة سكت ابن الجزري، وإن خالفها رمز له." },
        { q: "أطلق ابن الجزري «أئنك لأنت» اعتمادًا على الشهرة، فالمراد موضع:", opts: ["هود ٨٧", "يوسف ٩٠", "النمل ٦٧", "الصافات ١٦"], ans: 1, exp: "لأن الخلاف مشهور في يوسف ٩٠، أما هود ٨٧ فاتفقوا فيها على الخبر." }
      ],
      applied: [
        { type: "تحرير رموز", q: "فرّق بين دلالة الحروف (ح – ط – ي – ف) في الشاطبية ودلالتها في الدرة.", a: "في <strong>الشاطبية</strong>: ح = أبو عمرو، ط = الدوري عن أبي عمرو، ي = السوسي، ف = حمزة.<br>في <strong>الدرة</strong>: ح = يعقوب، ط = رويس، ي = روح، ف = خلف العاشر.", ref: "مقارنة المتنين" },
        { type: "سؤال مقالي", q: "كيف تتأكد قبل فك أي رمز أنك لم تنسب القراءة إلى غير صاحبها؟", a: "بخطوتين: (١) تحديد <strong>هل البيت من الشاطبية أم من الدرة؟</strong> (٢) في الدرة: التحقّق مما سُكت عنه ومقارنته بأصله بعد جمع قيود المسألة كاملة.", ref: "تقريب الدرة" }
      ]
    }
  });
})();
