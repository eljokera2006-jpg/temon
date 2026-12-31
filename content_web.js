/* ===== كورس تطوير الويب — كامل ===== */
const TRACK_WEB = {
  t: 'Web Development', ic: '🌐', d: 'من HTML لحد تطبيق حقيقي منشور: هيكل، تصميم، تفاعل، بيانات، ونشر.',
  mods: [
  { t: '١. HTML — الهيكل', ic: '📄', lessons: [
    { t: 'بنية الصفحة والعناصر',
      b: 'أي صفحة ويب بتبدأ بـ <!DOCTYPE html> وبعدها html اللي جواها head (معلومات مش ظاهرة: العنوان، الترميز، ملفات CSS) و body (اللي بيتشاف).\n\nالعناصر نوعين: عناصر بلوك (div, p, h1) بتاخد سطر لوحدها، وعناصر سطرية (span, a, strong) بتفضل جوه النص. فهم الفرق ده بيوفر عليك ساعات تصميم.',
      pts: ['head للمعلومات، body للمحتوى.', 'بلوك vs سطري.', 'العناصر الدلالية: header, nav, main, section, footer.', 'كل صورة محتاجة alt.'],
      c: '<!DOCTYPE html>\n<html lang="ar" dir="rtl">\n<head>\n  <meta charset="UTF-8">\n  <meta name="viewport" content="width=device-width, initial-scale=1">\n  <title>صفحتي</title>\n</head>\n<body>\n  <h1>أهلاً</h1>\n</body>\n</html>',
      ex: 'اعمل صفحة فيها header و main و footer، وحط جوه main عنوان وفقرتين وصورة.',
      q: ['ليه نستخدم header/main/footer بدل div؟', 'لأنها بتوصف معنى المحتوى، فبتفيد محركات البحث وقارئات الشاشة للمكفوفين. div ملهاش معنى — مجرد صندوق.'] },

    { t: 'النماذج والمدخلات',
      b: 'الفورم هو البوابة اللي المستخدم يدخل منها بيانات: input للنص والإيميل والباسورد، textarea للنص الطويل، select للاختيار من قائمة، checkbox و radio، وزر submit.\n\nكل input لازم يكون مرتبط بـ label عشان الضغط على النص يفعّل الخانة، وعشان قارئ الشاشة يعرف الخانة دي بتسأل عن إيه. وحدد type صح: email و number و date بيوفروا تحقق تلقائي.',
      pts: ['label مرتبط بـ for=id.', 'type بيحدد لوحة المفاتيح والتحقق.', 'required و minlength للتحقق.', 'name مهم عشان البيانات تتبعت.'],
      c: '<form>\n  <label for="mail">إيميلك</label>\n  <input id="mail" name="mail" type="email" required>\n  <label for="msg">رسالتك</label>\n  <textarea id="msg" name="msg" rows="4"></textarea>\n  <button type="submit">إرسال</button>\n</form>',
      ex: 'اعمل فورم تسجيل: اسم، إيميل، باسورد، وقائمة اختيار المستوى، وزرار إرسال.',
      q: ['ليه label مهم مش مجرد كلام فوق الخانة؟', 'لأنه بيربط النص بالخانة برمجياً — الضغط عليه يفعّلها، وقارئ الشاشة بيقرا اسم الخانة صح. من غيره النموذج صعب على ذوي الاحتياجات.'] }
  ]},

  { t: '٢. CSS — التصميم', ic: '🎨', lessons: [
    { t: 'المحددات والـ box model',
      b: 'CSS بتختار عناصر وتديهم شكل. المحددات: .class، #id، element، و combinations زي .card h4. الـ specificity بتحدد مين يكسب لما يكون فيه تعارض — id أقوى من class.\n\nكل عنصر في CSS عبارة عن صندوق: content، padding (حشو داخلي)، border، margin (مسافة خارجية). لو فهمت الأربعة دول، مش هتتعب في التخطيط تاني.',
      pts: ['padding جوه، margin بره.', 'box-sizing: border-box بيخلي العرض شامل.', 'المحدد الأقرب بيكسب.', 'متستخدمش !important إلا للضرورة.'],
      c: '* { box-sizing: border-box; }\n\n.card {\n  padding: 16px;\n  border: 1px solid #ddd;\n  border-radius: 12px;\n  margin-bottom: 12px;\n}',
      ex: 'اعمل صندوقين جنب بعض، وحط لكل واحد padding وmargin بأرقام مختلفة وشوف الفرق بعينك.',
      q: ['إيه الفرق بين padding و margin؟', 'padding مسافة جوه الصندوق بين الحدود والمحتوى، فبتكبر الصندوق نفسه. margin مسافة بره الصندوق بينه وبين اللي جنبه.'] },

    { t: 'Flexbox — تخطيط حديث',
      b: 'Flexbox بيوزّع العناصر على محور واحد (صف أو عمود). تحط display: flex على الأب، وبعدها justify-content بيوزع أفقي و align-items بيوزع رأسي. gap بتحط مسافة بين العناصر.\n\nده الحل الحديث لكل حاجة كانت بتتعمل بـ float وحيل قديمة. لو عايز شبكة في اتجاهين، استخدم Grid.',
      pts: ['display:flex على الأب.', 'justify-content للمحور الأساسي.', 'align-items للمحور المتعامد.', 'gap للمسافات.'],
      c: '.row {\n  display: flex;\n  gap: 12px;\n  justify-content: space-between;\n  align-items: center;\n  flex-wrap: wrap;\n}',
      ex: 'اعمل شريط علوي فيه لوجو على اليمين و٣ لينكات على الشمال باستخدام flexbox بس.',
      q: ['إمتى أستخدم Grid بدل Flex؟', 'Flex لاتجاه واحد — شريط، قائمة أزرار، صف كروت. Grid لما تحتاج صفوف وأعمدة مع بعض زي لوحة تحكم أو معرض صور بتخطيط معقد.'] },

    { t: 'التصميم المتجاوب والموبايل',
      b: 'الموبايل مش نسخة مصغرة من الديسكتوب — هو الأساس. القاعدة: ابدأ بالموبايل واكبر بعده. استخدم media queries عشان تغيّر التخطيط عند عروض معينة.\n\nحط دايماً <meta name="viewport"> وإلا الموبايل هيعرض الصفحة مصغرة. واستخدم وحدات نسبية (rem, %, vh) بدل بكسلات ثابتة.',
      pts: ['viewport meta إجبارية.', 'mobile-first.', '@media (min-width: 768px).', 'rem أفضل من px للخطوط.'],
      c: '.grid { display: grid; grid-template-columns: 1fr; gap: 12px; }\n\n@media (min-width: 768px) {\n  .grid { grid-template-columns: repeat(3, 1fr); }\n}',
      ex: 'اعمل ٣ كروت تحت بعض على الموبايل وجنب بعض على الشاشة الكبيرة، وجرب تصغّر المتصفح.',
      q: ['ليه نبدأ بالموبايل؟', 'لأن أغلب الزوار على الموبايل، والتخطيط البسيط بيبقى الأساس. لو بدأت بالديسكتوب هتحتاج تلغي حاجات كتير في الموبايل — والنتيجة تبقى أثقل وأصعب في الصيانة.'] }
  ]},

  { t: '٣. JavaScript — التفاعل', ic: '⚡', lessons: [
    { t: 'الأساسيات والـ DOM',
      b: 'JavaScript هي اللي بتخلي الصفحة تتفاعل. الـ DOM هو تمثيل الصفحة في شكل شجرة عناصر — تقدر تعدّل أي حاجة فيه بـ querySelector.\n\nالأحداث (events) هي اللي بتشغل الكود: click، input، submit، load. و addEventListener هو الطريقة الصح لربط حدث بعنصر.',
      pts: ['querySelector زي CSS selector.', 'addEventListener مش onclick.', 'textContent للكتابة الآمنة.', 'classList للتحكم في الشكل.'],
      c: "const btn = document.querySelector('#save');\nbtn.addEventListener('click', () => {\n  const name = document.querySelector('#name').value.trim();\n  document.querySelector('#out').textContent = 'أهلاً ' + name;\n});",
      ex: 'اعمل خانة إدخال وزر، ولما تدوس الزر يظهر النص اللي كتبته في صفحة.',
      q: ['إيه الفرق بين textContent و innerHTML؟', 'textContent بيحط النص كنص عادي — آمن. innerHTML بيفسّر النص كـ HTML، فلو المستخدم كتب <script> هيتنفذ — دي ثغرة XSS. استخدم textContent إلا لو انت متحكم في المحتوى ١٠٠٪.'] },

    { t: 'التعامل مع البيانات و fetch',
      b: 'fetch بتجيب بيانات من سيرفر أو API. بترجع Promise، فبتستخدم await جواها. أشهر صيغة بيانات هي JSON.\n\nمهم جداً: تحقق من res.ok قبل ما تقرا البيانات، واستخدم try/catch عشان لو النت قطع أو السيرفر رجّع خطأ البرنامج ما يقعش.',
      pts: ['fetch بترجع Promise.', 'await res.json() بعد التحقق.', 'try/catch ضروري.', 'fetch مش بترمي خطأ على 404.'],
      c: "async function getWeather() {\n  try {\n    const res = await fetch('https://api.example.com/data');\n    if (!res.ok) throw new Error('HTTP ' + res.status);\n    const data = await res.json();\n    console.log(data);\n  } catch (e) {\n    console.error('فشل الطلب:', e.message);\n  }\n}",
      ex: 'اجلب بيانات من أي API مجاني واطبع جزء منها في الصفحة، وحط حالة تحميل وحالة خطأ.',
      q: ['ليه لازم أتحقق من res.ok؟', 'لأن fetch بتنجح حتى لو السيرفر رجّع 404 أو 500 — مش بترمي خطأ. لو ما تحققتش، هتحاول تقرا JSON من صفحة خطأ وتاخد رسالة غريبة.'] },

    { t: 'التخزين المحلي localStorage',
      b: 'localStorage بيحفظ بيانات في المتصفح وتفضل موجودة بعد ما تقفل الصفحة. بيخزن نصوص بس، فبتحول القوائم والقواميس بـ JSON.stringify وتقراها بـ JSON.parse.\n\nمناسب للإعدادات والتقدم والمهام. مش مناسب لبيانات حساسة — أي حد يفتح أدوات المطور يشوفه.',
      pts: ['setItem / getItem / removeItem.', 'قيم نصية بس.', 'JSON للتحويل.', 'متحطش فيه أسرار.'],
      c: "localStorage.setItem('tasks', JSON.stringify([{t:'مذاكرة', done:false}]));\nconst tasks = JSON.parse(localStorage.getItem('tasks') || '[]');\nconsole.log(tasks.length);",
      ex: 'اعمل عداد بيزيد مع كل ضغطة زر، وخلي الرقم يفضل موجود بعد ما تقفل الصفحة وتفتحها تاني.',
      q: ['إيه الفرق بين localStorage و sessionStorage؟', 'localStorage بيفضل بعد قفل المتصفح. sessionStorage بيتمسح لما تقفل التاب. لو عايز التقدم يفضل — localStorage.'] }
  ]},

  { t: '٤. النشر والاحتراف', ic: '🚢', lessons: [
    { t: 'Git و GitHub',
      b: 'Git بيسجل تاريخ مشروعك: كل تعديل بيتحفظ كـ commit، وتقدر ترجع لأي نسخة قديمة. GitHub بيخزن المشروع أونلاين ويقدر يستضيفه مجاناً.',
      pts: ['git init ثم add ثم commit.', 'git push للنشر.', 'الفرع (branch) للتجارب.', 'README بيفرق كتير.'],
      c: 'git init\ngit add .\ngit commit -m "first version"\ngit branch -M main\ngit remote add origin https://github.com/USER/REPO.git\ngit push -u origin main',
      ex: 'اعمل مستودع جديد على GitHub وارفع عليه صفحتك، وفعّل GitHub Pages من الإعدادات.',
      q: ['إيه فايدة Git لو انا لوحدي؟', 'إنك تقدر ترجع لأي نسخة، وتشوف إيه اللي اتغير وإمتى، وتجرب في فرع من غير ما تخرب الشغال. بيسجل رحلة المشروع مش بس آخر نسخة.'] },

    { t: 'الأداء والأمان الأساسي',
      b: 'سرعة الصفحة بتأثر على الزوار وعلى محركات البحث. أهم حاجات: ضغط الصور، تأجيل تحميل السكربتات، وتقليل الطلبات. والأمان الأساسي: HTTPS دايماً، متحطش مفاتيح API في الكود المرفوع، وامنع عرض مدخلات المستخدم كـ HTML.',
      pts: ['ضغط الصور أهم تحسين.', 'defer على السكربتات.', 'المفاتيح في السيرفر مش الواجهة.', 'HTTPS إجباري.'],
      ex: 'شغّل Lighthouse من أدوات المتصفح على صفحتك، وشوف أهم ٣ مشاكل أداء وصلحهم.',
      q: ['ليه ممنوع أحط مفتاح API في جافاسكريبت؟', 'لأن أي حد بيفتح الموقع يقدر يشوف الكود وياخد المفتاح ويستخدمه على حسابك. المفتاح يبقى في السيرفر، والواجهة تكلم السيرفر مش الخدمة مباشرة.'] }
  ]},
{ t: '٥. CSS متقدم', ic: '🎛', lessons: [
    { t: 'position و z-index',
      b: 'position بيحدد إزاي العنصر بيتحط في الصفحة: static (الافتراضي)، relative (بيتحرك من مكانه الأصلي)، absolute (بيتحرك بالنسبة لأقرب أب عنده position)، fixed (بيثبت في الشاشة)، sticky (بيثبت لما توصل له).\n\nو z-index بيحدد مين فوق مين — لكنه بيشتغل بس مع عناصر ليها position. لو الأرقام كبيرة ومش شغالة، السبب إن العنصر static.',
      pts: ['absolute محتاج أب relative.', 'fixed ثابت في الشاشة.', 'sticky ذكي في السكرول.', 'z-index مع position بس.'],
      c: '.card { position: relative; }\n.badge {\n  position: absolute;\n  top: 8px; left: 8px;\n  z-index: 2;\n}\n.header { position: sticky; top: 0; z-index: 10; }',
      ex: 'اعمل كارت وحط عليه شارة صغيرة في الركن العلوي باستخدام absolute، وخلي الشارة فوق أي محتوى.',
      q: ['ليه z-index مش شغال عندي؟', 'لأنه بيشتغل بس على عناصر ليها position غير static. لو العنصر static، z-index بيتجاهل تماماً مهما كان رقمه كبير.'] },

    { t: 'الانتقالات والحركات',
      b: 'transition بيخلي التغيير يحصل بنعومة بدل ما يكون فجائي: لون، حجم، مكان. بتحط عليه الخاصية والمدة ونوع الحركة.\\n\\nو animation مع @keyframes بتعمل حركة كاملة متعددة الخطوات. القاعدة: الحركة تخدم الفهم مش تتفرج عليها — ٢٠٠ لـ ٣٠٠ مللي ثانية كافية لأغلب التفاعلات.',
      pts: ['transition للتغيير البسيط.', '@keyframes للحركة المركبة.', '٢٠٠-٣٠٠ms كافية.', 'احترم prefers-reduced-motion.'],
      c: '.btn { transition: transform .2s ease, background .2s ease; }\n.btn:hover { transform: translateY(-2px); }\n\n@keyframes fadeUp {\n  from { opacity: 0; transform: translateY(10px); }\n  to { opacity: 1; transform: none; }\n}',
      ex: 'ضيف hover لزر يغيّر لونه ويرتفع ٢ بكسل بنعومة، وجرب تحس بالفرق.',
      q: ['ليه الحركة الطويلة وحشة؟', 'لأنها بتخلي الواجهة تحس إنها بطيئة، والمستخدم بيستنى. الحركة الجيدة بتحس بيها مش بتستناها.'] },

    { t: 'المتغيرات في CSS',
      b: 'CSS custom properties (المتغيرات) بتخليك تعرّف قيم مرة واحدة وتستخدمها في كل مكان: --main: #9565ff. وبتتقرا بـ var(--main).\\n\\nالفايدة الحقيقية إنك تغيّر الثيم كله بسطر واحد، وتعمل الوضع الليلي بسهولة.',
      pts: ['تعريف في :root.', 'استخدام بـ var().', 'قيمة بديلة: var(--x, #fff).', 'بتورث تلقائياً.'],
      c: ':root {\n  --bg: #0b0a14;\n  --text: #e9e2ff;\n  --accent: #9565ff;\n}\nbody { background: var(--bg); color: var(--text); }\n.btn { background: var(--accent); }',
      ex: 'حوّل ٣ ألوان في مشروعك لمتغيرات، وبعدها غيّرهم من مكان واحد.',
      q: ['إيه فايدة المتغيرات أصلاً؟', 'إنك تغيّر قرار تصميمي من نقطة واحدة بدل ما تدور على نفس اللون في ٥٠ مكان. ده بيمنع التناقض وبيوفر وقت كبير.'] }
  ]},

  { t: '٦. JavaScript متقدم', ic: '🧠', lessons: [
    { t: 'دوال المصفوفات',
      b: 'map بتعدّل كل عنصر وترجع مصفوفة جديدة. filter بتختار عناصر حسب شرط. reduce بتجمع كل حاجة في قيمة واحدة. find بترجع أول عنصر مطابق.\\n\\nدول أساس أي شغل بيانات في الواجهة: عرض قائمة، بحث، فلترة، مجموع.',
      pts: ['map للتحويل.', 'filter للاختيار.', 'reduce للتجميع.', 'find لأول مطابقة.'],
      c: "const nums = [1,2,3,4];\nconsole.log(nums.map(n => n * 2));\nconsole.log(nums.filter(n => n % 2 === 0));\nconsole.log(nums.reduce((a, b) => a + b, 0));",
      ex: 'اعمل مصفوفة منتجات، اطبع الأسماء بس بـ map، والمنتجات اللي فوق ١٠٠ بـ filter، والمجموع الكلي بـ reduce.',
      q: ['إيه الفرق بين map و forEach؟', 'map بترجع مصفوفة جديدة فتقدر تكمل عليها. forEach بتنفذ كود وخلاص وبترجع undefined. لو محتاج النتيجة، استخدم map.'] },

    { t: 'Promises و async/await',
      b: 'الـ Promise بيمثل عملية هتحصل بعدين (طلب شبكة مثلاً). async/await بيخليك تكتبها كأنها كود عادي متسلسل — أسهل بكتير في القراءة.\\n\\nالمهم: await بيوقف الدالة دي بس، مش الصفحة كلها. ولو نسيت try/catch، أي خطأ هيبقى unhandled rejection.',
      pts: ['async بترجع Promise دايماً.', 'await جوه async بس.', 'try/catch للأخطاء.', 'Promise.all للتوازي.'],
      c: "async function load() {\n  try {\n    const [a, b] = await Promise.all([fetch(url1), fetch(url2)]);\n    console.log(a.status, b.status);\n  } catch (e) {\n    console.error(e);\n  }\n}",
      ex: 'اعمل دالتين بتجيبوا بيانات، وشغلهم بـ Promise.all وقارن الوقت مع تشغيلهم واحد ورا التاني.',
      q: ['إمتى أستخدم Promise.all؟', 'لما الطلبات مستقلة ومش محتاج نتيجة واحد في التاني. بيشتغلوا مع بعض فبتاخد وقت أطول واحد بس بدل مجموع الأوقات.'] },

    { t: 'الوحدات والتنظيم',
      b: 'لما المشروع يكبر، تحط كل حاجة في ملف لوحدها: utilities، api، ui. وتستخدم import/export (ES modules) أو require (CommonJS).\\n\\nالتنظيم الصح بيخليك تلاقي الباج أسرع، وتقدر تختبر جزء لوحده، وتشتغل مع حد تاني من غير تعارض.',
      pts: ['export للتصدير.', 'import للاستيراد.', 'ملف لكل مسؤولية.', 'متخلطش المنطق بالواجهة.'],
      c: "// api.js\nexport async function getTasks() {\n  const res = await fetch('/api/tasks');\n  return res.json();\n}\n\n// app.js\nimport { getTasks } from './api.js';",
      ex: 'قسّم مشروعك: ملف للطلبات، ملف للواجهة، وملف رئيسي بيربطهم.',
      q: ['إيه أول علامة إن المشروع محتاج تقسيم؟', 'لما الملف يعدي ٣٠٠-٤٠٠ سطر أو تبدأ تدور على دالة انت كاتبها بنفسك. ساعتها الوقت اللي هتضيعه في البحث أكبر من وقت التقسيم.'] }
  ]},

  { t: '٧. مشروع كامل', ic: '🚀', lessons: [
    { t: 'تطبيق مهام من الصفر',
      b: 'هنبني تطبيق مهام كامل: إضافة، عرض، إكمال، حذف، وحفظ في localStorage. ده مشروع بيجمع HTML و CSS و JS في حاجة واحدة تشتغل فعلاً.\\n\\nالترتيب الصح: هيكل HTML، بعدها تنسيق، بعدها منطق، وأخيراً التخزين. متبدأش بالكود قبل ما تعرف الشكل.',
      pts: ['هيكل ثم تنسيق ثم منطق.', 'دالة render واحدة.', 'الحالة في مكان واحد.', 'حفظ بعد كل تغيير.'],
      c: "let tasks = JSON.parse(localStorage.getItem('tasks') || '[]');\n\nfunction render() {\n  document.querySelector('#list').innerHTML = '';\n  tasks.forEach((t, i) => {\n    const li = document.createElement('li');\n    li.textContent = t.title;\n    li.onclick = () => { tasks[i].done = !t.done; save(); render(); };\n    document.querySelector('#list').appendChild(li);\n  });\n}\nfunction save() { localStorage.setItem('tasks', JSON.stringify(tasks)); }",
      ex: 'كمّل المشروع: ضيف خانة إدخال وزر إضافة، وزر مسح لكل مهمة، وعدّاد للمهام المتبقية.',
      q: ['ليه بنعيد رسم القائمة كلها بدل تعديل عنصر واحد؟', 'لأن ده أبسط وأقل أخطاء في المشاريع الصغيرة، ومفيش فرق ملحوظ في الأداء. التحسين الجزئي بيبقى مهم لما القائمة تبقى آلاف العناصر.'] }
  ]},

  { t: '٨. الإتاحة (Accessibility)', ic: '♿', lessons: [
    { t: 'إتاحة الموقع للكل',
      b: 'الإتاحة مش رفاهية — جزء من الشغل الصح. أهم حاجات: تباين ألوان كافي، alt لكل صورة، label لكل خانة، ترتيب عناوين منطقي (h1 ثم h2)، وإمكانية الاستخدام بالكيبورد لوحده.\\n\\nالاختبار الأسرع: جرّب تستخدم موقعك بالـ Tab بس. لو مش قادر توصل لكل حاجة، فيه مشكلة.',
      pts: ['تباين 4.5:1 للنص العادي.', 'alt للصور.', 'label للخانات.', 'كل حاجة بالكيبورد.'],
      ex: 'افتح صفحتك واضغط Tab من الأول للآخر — هل بتشوف فين انت واقف؟ وهل تقدر توصل لكل زر؟',
      q: ['إيه أسرع اختبار إتاحة؟', 'الـ Tab test: امشي على الصفحة بالكيبورد لوحده. لو مش قادر توصل لحاجة أو مش شايف مؤشر التركيز، يبقى فيه مشكلة حقيقية بتأثر على مستخدمين كتير.'] }
  ]}
]};
