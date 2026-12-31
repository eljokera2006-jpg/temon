/* ===========================================================
   TEMON — Digital Universe
   كل المحتوى هنا، والتقدم بيتحفظ في المتصفح (localStorage)
   =========================================================== */

const store = {
  key: 'temon_v1',
  data: null,
  load() {
    try { this.data = JSON.parse(localStorage.getItem(this.key)) || {}; }
    catch (e) { this.data = {}; }
    if (!this.data.days) this.data.days = {};
    if (!this.data.tasks) this.data.tasks = [];
    if (!this.data.goals) this.data.goals = [];
    if (!this.data.notes) this.data.notes = {};
    if (!this.data.streak) this.data.streak = 0;
    if (!this.data.lastDay) this.data.lastDay = '';
    return this.data;
  },
  save() { localStorage.setItem(this.key, JSON.stringify(this.data)); }
};
store.load();


function todayKey() {
  const d = new Date();
  return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate();
}

/* ============================ الكورس ============================ */


const ROADMAP = [
  { w: 'الأسبوع ١', t: 'B1+ — الأساس المحكم', d: '٧ أيام مكثفة: الأزمنة الأساسية، ٢٠٠ كلمة، استماع وكلام يومي، واختبار كل يوم. ده اللي في الأكاديمية دلوقتي.', s: 'الحالي' },
  { w: 'الأسبوع ٢–٣', t: 'B1+ → B2', d: 'الأزمنة المركبة (present perfect continuous، passive)، reported speech، شروط ٢ و٣، و٥٠٠ كلمة جديدة + كتابة paragraph أسبوعيًا.', s: 'التالي' },
  { w: 'الأسبوع ٤–٦', t: 'B2 — الطلاقة', d: 'Phrasal verbs، collocations، التعامل في الشغل، مناقشات، listening حقيقي (بودكاست وأفلام) + speaking ١٥ دقيقة يوميًا.', s: 'بعدها' },
  { w: 'الأسبوع ٧–١٢', t: 'B2 → C1', d: 'Academic writing، idioms، accent وpronunciation، قراءة مقالات أصلية، وكتابة essays وتقارير.', s: 'الهدف الكبير' }
];

const COURSE = {
  title: 'من A2 إلى B1 في 7 أيام',
  intro: 'خطة مكثفة: ساعة ونص كل يوم. كل يوم فيه قاعدة، ١٢ كلمة، استماع، كلام، واختبار صغير. خلّص اليوم بالترتيب — مفيش فايدة تقفز.',
  plan: [
    ['١', 'قواعد + كلمات', '٤٥ دقيقة'],
    ['٢', 'استماع وتكرار', '٣٠ دقيقة'],
    ['٣', 'كلام بصوت عالي', '١٥ دقيقة']
  ],
  days: [
    {
      n: 1,
      title: 'يوم ١ — يومك العادي',
      sub: 'Present Simple vs Present Continuous',
      goal: 'تحكي عن يومك وعن اللي بيحصل دلوقتي.',
      grammar: {
        title: 'المضارع البسيط مقابل المضارع المستمر',
        text: 'البسيط للروتين والحقائق: I work, she goes. المستمر للحاجة دلوقتي أو المؤقتة: I am working now.',
        rules: [
          'كلمات دالة على البسيط: every day, usually, always, never.',
          'كلمات دالة على المستمر: now, right now, at the moment, today.',
          'مع he/she/it بنزود s في البسيط: he works / she goes.'
        ],
        examples: [
          'I <b>usually wake up</b> at 7, but today I <b>am waking up</b> late.',
          'She <b>studies</b> programming every evening. Right now she <b>is studying</b> English.',
          'He <b>doesn\'t work</b> on Fridays.'
        ]
      },
      words: [
        ['routine', 'روتين'], ['wake up', 'أصحى'], ['commute', 'مشوار الطريق'],
        ['schedule', 'جدول مواعيد'], ['deadline', 'آخر ميعاد'], ['manage', 'يدير'],
        ['hardly ever', 'نادرًا ما'], ['on time', 'في الميعاد'], ['late', 'متأخر'],
        ['busy', 'مشغول'], ['break', 'استراحة'], ['get ready', 'أجهّز نفسي']
      ],
      listening: {
        title: 'اسمع واقرا مع نفسك بصوت عالي',
        text: 'I usually start my day at seven. I get ready, have breakfast, and check my schedule. On Mondays I study programming for two hours, but today I am studying English because I have a test. I hardly ever work late, but this week I am working on a project with a tight deadline.',
        questions: [
          'إمتى بيبدأ يومه؟',
          'ليه النهاردة بيدرس إنجليزي؟'
        ]
      },
      speaking: {
        text: 'اتكلم ٦٠ ثانية عن يومك: ٣ حاجات بتعملها كل يوم + حاجة واحدة بتعملها الأيام دي بس.',
        tips: ['استخدم usually مرتين على الأقل', 'استخدم am/is/are + ing مرة واحدة']
      },
      quiz: [
        { q: 'I ___ to work by bus every day.', o: ['go', 'am going'], a: 0 },
        { q: 'Look! She ___ English right now.', o: ['studies', 'is studying'], a: 1 },
        { q: 'He ___ coffee in the morning.', o: ['drink', 'drinks'], a: 1 },
        { q: 'They ___ usually late.', o: ['are', 'is'], a: 0 }
      ]
    },
    {
      n: 2,
      title: 'يوم ٢ — احكي حكاية',
      sub: 'Past Simple',
      goal: 'تحكي عن حاجة حصلت امبارح أو السنة اللي فاتت.',
      grammar: {
        title: 'الماضي البسيط',
        text: 'للأفعال المنتظمة بنزود ed: work → worked. وغير المنتظمة بتتغير: go → went, buy → bought, see → saw.',
        rules: [
          'النفي والاستفهام بـ did: I didn\'t go / Did you go?',
          'بعد did الفعل يرجع للمصدر: Did you <b>see</b> him? (مش saw)',
          'كلمات دالة: yesterday, last week, two days ago, in 2024.'
        ],
        examples: [
          'Yesterday I <b>finished</b> my project and <b>sent</b> it.',
          'I <b>didn\'t sleep</b> well last night.',
          '<b>Did</b> you <b>watch</b> that video?'
        ]
      },
      words: [
        ['yesterday', 'امبارح'], ['last night', 'امبارح بالليل'], ['ago', 'منذ'],
        ['happen', 'يحصل'], ['finish', 'يخلص'], ['start', 'يبدأ'],
        ['decide', 'يقرر'], ['realise', 'يدرك'], ['meet', 'يقابل'],
        ['buy', 'يشتري'], ['send', 'يبعت'], ['forget', 'ينسى']
      ],
      listening: {
        title: 'حكاية قصيرة',
        text: 'Last week I decided to build a website. I started on Monday, and I worked on it every evening. On Thursday I found a big problem: the CSS file was not linked. I fixed it in ten minutes, and then I sent the link to my friend. She liked it a lot.',
        questions: ['إمتى بدأ الشغل؟', 'إيه المشكلة اللي لقاها؟']
      },
      speaking: {
        text: 'احكي حكاية ٦٠ ثانية عن حاجة عملتها الأسبوع اللي فات: إيه اللي حصل، إمتى، ومين كان معاك.',
        tips: ['استخدم ٣ أفعال في الماضي على الأقل', 'استخدم last week أو yesterday']
      },
      quiz: [
        { q: 'I ___ to the gym yesterday.', o: ['go', 'went'], a: 1 },
        { q: 'She ___ answer the phone.', o: ['didn\'t', 'doesn\'t'], a: 0 },
        { q: 'Did you ___ the email?', o: ['sent', 'send'], a: 1 },
        { q: 'We ___ the project last night.', o: ['finish', 'finished'], a: 1 }
      ]
    },
    {
      n: 3,
      title: 'يوم ٣ — الخطط والوعود',
      sub: 'going to / will',
      goal: 'تتكلم عن المستقبل: خطط ووعود وتوقعات.',
      grammar: {
        title: 'المستقبل',
        text: 'going to للخطة اللي قررت فيها: I\'m going to study tonight. will للقرار اللحظي والوعد والتوقع: I\'ll help you.',
        rules: [
          'خطة مؤكدة → am/is/are going to',
          'وعد أو قرار في اللحظة → will',
          'توقع مبني على إحساس → will / probably'
        ],
        examples: [
          'Tomorrow I <b>am going to</b> finish day 3.',
          'Don\'t worry, I <b>will</b> send it tonight.',
          'It <b>will probably</b> rain tomorrow.'
        ]
      },
      words: [
        ['plan', 'خطة'], ['promise', 'وعد'], ['probably', 'غالبًا'],
        ['maybe', 'يمكن'], ['tonight', 'الليلة'], ['tomorrow', 'بكرة'],
        ['soon', 'قريبًا'], ['decide', 'يقرر'], ['prepare', 'يجهّز'],
        ['expect', 'يتوقع'], ['appointment', 'ميعاد'], ['free time', 'وقت فاضي']
      ],
      listening: {
        title: 'مكالمة قصيرة',
        text: 'Next week I am going to start a new English course. I will study every day for one hour, and I will practise speaking with my friend. I am not sure about the weekend — maybe I will rest. I promise I will not skip a day.',
        questions: ['إيه اللي هيعمله الأسبوع الجاي؟', 'إيه اللي مش متأكد منه؟']
      },
      speaking: {
        text: 'اتكلم ٦٠ ثانية عن خططك الأسبوع الجاي: ٣ خطط بـ going to + وعد واحد بـ will.',
        tips: ['استخدم probably مرة', 'استخدم I\'m not going to مرة']
      },
      quiz: [
        { q: 'I ___ visit my family next Friday. (خطة)', o: ['am going to', 'will'], a: 0 },
        { q: 'Don\'t worry, I ___ help you. (وعد)', o: ['am going to', 'will'], a: 1 },
        { q: 'She ___ probably come late.', o: ['will', 'is'], a: 0 },
        { q: 'We ___ going to travel in July.', o: ['is', 'are'], a: 1 }
      ]
    },
    {
      n: 4,
      title: 'يوم ٤ — خبراتك',
      sub: 'Present Perfect',
      goal: 'تتكلم عن حاجات عملتها في حياتك من غير ما تحدد إمتى.',
      grammar: {
        title: 'المضارع التام',
        text: 'have/has + التصريف التالت. بنستخدمه للخبرة: I have visited Turkey. وللحاجة اللي لسه أثرها موجود: I have just finished.',
        rules: [
          'ever / never للخبرة: Have you ever been to Alexandria?',
          'just / already / yet: I have just sent it. / I haven\'t finished yet.',
          'مع he/she/it بنستخدم has.'
        ],
        examples: [
          'I <b>have never</b> worked with a team abroad.',
          'She <b>has just</b> finished the lesson.',
          '<b>Have</b> you <b>ever</b> built a website before?'
        ]
      },
      words: [
        ['experience', 'خبرة'], ['ever', 'في أي وقت'], ['never', 'أبدًا'],
        ['already', 'بالفعل'], ['yet', 'لسه'], ['just', 'لسه حالًا'],
        ['achieve', 'يحقق'], ['improve', 'يحسّن'], ['learn', 'يتعلم'],
        ['try', 'يجرب'], ['succeed', 'ينجح'], ['skill', 'مهارة']
      ],
      listening: {
        title: 'مقابلة قصيرة',
        text: 'I have worked with computers since 2022. I have learned Python and a little JavaScript, but I have never worked in a real company. I have already built three projects, and I have just started learning cyber security. I have not taken an English exam yet.',
        questions: ['إيه اللي لسه معملهوش؟', 'إمتى بدأ يشتغل على الكمبيوتر؟']
      },
      speaking: {
        text: 'اتكلم ٦٠ ثانية: ٣ حاجات عملتها في حياتك + حاجة واحدة لسه معملتهاش.',
        tips: ['استخدم I have + التصريف التالت', 'استخدم never و yet']
      },
      quiz: [
        { q: 'I ___ never been to London.', o: ['have', 'has'], a: 0 },
        { q: 'She ___ finished the report.', o: ['have', 'has'], a: 1 },
        { q: 'I haven\'t eaten ___.', o: ['yet', 'already'], a: 0 },
        { q: 'Have you ___ tried sushi?', o: ['ever', 'never'], a: 0 }
      ]
    },
    {
      n: 5,
      title: 'يوم ٥ — قارن ووصّف',
      sub: 'Comparatives & Superlatives',
      goal: 'تقارن بين حاجتين وتدي رأيك.',
      grammar: {
        title: 'المقارنة والتفضيل',
        text: 'الصفة القصيرة: fast → faster → the fastest. الطويلة: expensive → more expensive → the most expensive.',
        rules: [
          'good → better → the best / bad → worse → the worst',
          'للمقارنة بنستخدم than: Cairo is bigger than Giza.',
          'أفضل بـ as ... as: He is as tall as me.'
        ],
        examples: [
          'Python is <b>easier than</b> C++.',
          'This is <b>the most useful</b> lesson this week.',
          'My laptop is <b>slower than</b> yours.'
        ]
      },
      words: [
        ['expensive', 'غالي'], ['cheap', 'رخيص'], ['useful', 'مفيد'],
        ['difficult', 'صعب'], ['easy', 'سهل'], ['fast', 'سريع'],
        ['slow', 'بطيء'], ['better', 'أحسن'], ['worse', 'أسوأ'],
        ['similar', 'مشابه'], ['different', 'مختلف'], ['opinion', 'رأي']
      ],
      listening: {
        title: 'مقارنة بين حاجتين',
        text: 'I have two options for learning English. The first one is a mobile app: it is cheaper and easier, but it is less serious. The second one is a weekly class: it is more expensive, but it is more effective because I speak with real people. In my opinion, the class is the better choice for speaking, and the app is the best choice for vocabulary.',
        questions: ['إيه أحسن حاجة في التطبيق؟', 'ليه الكلاس أحسن للكلام؟']
      },
      speaking: {
        text: 'قارن بين حاجتين في حياتك (لابتوبك القديم والجديد، أو التليجرام والإنستجرام) واستخدم ٣ مقارنات.',
        tips: ['استخدم -er و more', 'قول رأيك بـ In my opinion']
      },
      quiz: [
        { q: 'This book is ___ than that one.', o: ['interesting', 'more interesting'], a: 1 },
        { q: 'He is the ___ student in class.', o: ['best', 'better'], a: 0 },
        { q: 'My phone is ___ than yours.', o: ['fast', 'faster'], a: 1 },
        { q: 'This is the ___ expensive option.', o: ['most', 'more'], a: 0 }
      ]
    },
    {
      n: 6,
      title: 'يوم ٦ — النصيحة والقواعد',
      sub: 'should / must / have to / can',
      goal: 'تدي نصيحة وتتكلم عن اللي مسموح واللي ممنوع.',
      grammar: {
        title: 'الأفعال الناقصة',
        text: 'should للنصيحة، must للإلزام القوي منك، have to لإلزام من بره، can للقدرة أو السماح.',
        rules: [
          'بعدهم الفعل مصدر من غير to: You should study.',
          'النفي: shouldn\'t / mustn\'t / don\'t have to (مش لازم).',
          'mustn\'t = ممنوع، don\'t have to = مش مطلوب.'
        ],
        examples: [
          'You <b>should</b> practise speaking every day.',
          'I <b>have to</b> finish this before Friday.',
          'You <b>mustn\'t</b> share your password. You <b>don\'t have to</b> pay now.'
        ]
      },
      words: [
        ['advice', 'نصيحة'], ['allow', 'يسمح'], ['forbid', 'يمنع'],
        ['necessary', 'ضروري'], ['optional', 'اختياري'], ['rule', 'قاعدة'],
        ['permission', 'إذن'], ['require', 'يتطلب'], ['avoid', 'يتجنب'],
        ['recommend', 'ينصح بـ'], ['instead', 'بدلًا من'], ['enough', 'كافي']
      ],
      listening: {
        title: 'نصايح',
        text: 'If you want to improve fast, you should study every day, even for twenty minutes. You must not translate every word — it slows you down. You don\'t have to be perfect; you have to be consistent. You can record your voice and listen to it. You shouldn\'t study only grammar: you must speak out loud.',
        questions: ['إيه الحاجة اللي ممنوعة؟', 'إيه اللي مش لازم تعمله؟']
      },
      speaking: {
        text: 'ادي ٣ نصايح لحد بيبدأ يتعلم البرمجة، واستخدم should و must و don\'t have to.',
        tips: ['ابدأ بـ If you want to...', 'استخدم shouldn\'t مرة']
      },
      quiz: [
        { q: 'You ___ smoke here. (ممنوع)', o: ['mustn\'t', 'don\'t have to'], a: 0 },
        { q: 'You ___ come if you are busy. (مش لازم)', o: ['mustn\'t', 'don\'t have to'], a: 1 },
        { q: 'You ___ see a doctor. (نصيحة)', o: ['should', 'must'], a: 0 },
        { q: 'She ___ speak three languages.', o: ['can', 'should'], a: 0 }
      ]
    },
    {
      n: 7,
      title: 'يوم ٧ — اربط أفكارك',
      sub: 'Conditionals + Linking words',
      goal: 'تتكلم بجمل أطول وتربط الأفكار.',
      grammar: {
        title: 'الشرط والربط',
        text: 'If + مضارع بسيط → will: If I study, I will pass. والربط: because, so, although, however.',
        rules: [
          'If + present, ... will + مصدر.',
          'although + جملة كاملة: Although it was hard, I finished.',
          'however بتبدأ جملة جديدة: It was hard. However, I finished.'
        ],
        examples: [
          '<b>If</b> you practise daily, you <b>will</b> improve.',
          'I studied hard <b>because</b> I had a test.',
          '<b>Although</b> it was late, I finished the lesson.'
        ]
      },
      words: [
        ['because', 'لأن'], ['although', 'رغم إن'], ['however', 'لكن'],
        ['therefore', 'لذلك'], ['instead', 'بدلًا'], ['unless', 'إلا لو'],
        ['in order to', 'عشان'], ['as a result', 'نتيجة لكده'], ['while', 'بينما'],
        ['finally', 'أخيرًا'], ['especially', 'خصوصًا'], ['actually', 'في الحقيقة']
      ],
      listening: {
        title: 'خلاصة الأسبوع',
        text: 'Although this week was short, I learned a lot. I studied grammar every morning because I wanted to speak correctly. However, grammar alone is not enough, so I practised speaking with my friend. If I continue like this, I will reach B1 soon. Actually, the most important thing was consistency.',
        questions: ['ليه درس قواعد؟', 'إيه أهم حاجة في رأيه؟']
      },
      speaking: {
        text: 'اتكلم دقيقتين: إيه اللي اتعلمته الأسبوع ده، وإيه اللي هتعمله الأسبوع الجاي. استخدم because و although و If.',
        tips: ['اربط ٥ جمل على الأقل', 'اقفل بـ In my opinion']
      },
      quiz: [
        { q: 'If I study, I ___ pass.', o: ['will', 'would'], a: 0 },
        { q: '___ it was raining, we went out.', o: ['Although', 'Because'], a: 0 },
        { q: 'I stayed home ___ I was tired.', o: ['because', 'although'], a: 0 },
        { q: 'It was hard. ___, I finished.', o: ['However', 'Because'], a: 0 }
      ]
    }
  ],
  finalTest: [
    { q: 'She ___ to work every day.', o: ['drive', 'drives'], a: 1 },
    { q: 'I ___ the email yesterday.', o: ['send', 'sent'], a: 1 },
    { q: 'We ___ going to travel next month.', o: ['is', 'are'], a: 1 },
    { q: 'He has ___ finished the report.', o: ['yet', 'just'], a: 1 },
    { q: 'This is the ___ useful app I have.', o: ['most', 'more'], a: 0 },
    { q: 'You ___ study if you want to pass.', o: ['should', 'mustn\'t'], a: 0 },
    { q: 'If you practise, you ___ improve.', o: ['will', 'would'], a: 0 },
    { q: '___ he was tired, he finished the lesson.', o: ['Although', 'Because'], a: 0 },
    { q: 'I have ___ been to Turkey.', o: ['ever', 'never'], a: 1 },
    { q: 'Did you ___ the file?', o: ['sent', 'send'], a: 1 }
  ]
};

/* ============================ محتوى الأقسام ============================ */

const SECURITY = [
  { t: 'الأساسيات: الشبكات', d: 'IP, DNS, HTTP, TCP/UDP، وإزاي الباكت بيمشي في الشبكة.', w: 'أسبوع ١', r: ['TryHackMe — Pre Security', 'Wireshark basics'] },
  { t: 'لينكس', d: 'الطرفية، الصلاحيات، العمليات، bash scripting.', w: 'أسبوع ٢', r: ['OverTheWire: Bandit', 'Linux Journey'] },
  { t: 'أمن الويب', d: 'OWASP Top 10: SQL injection, XSS, broken access control.', w: 'أسبوع ٣', r: ['PortSwigger Web Security Academy', 'OWASP Juice Shop'] },
  { t: 'اختبار الاختراق', d: 'Recon, scanning, exploitation أخلاقي داخل بيئة مسموحة.', w: 'أسبوع ٤', r: ['TryHackMe — Jr Penetration Tester', 'HackTheBox Starting Point'] }
];

const LIBRARY = [
  { t: 'English Grammar in Use', a: 'Raymond Murphy', n: 'أهم كتاب قواعد بمستوياته. ابدأ بـ Intermediate.', i: '📘' },
  { t: 'Word Power Made Easy', a: 'Norman Lewis', n: 'بيفكّك الكلمات لجذور، بيوسّع مخزونك بسرعة.', i: '🔤' },
  { t: 'English Vocabulary in Use', a: 'McCarthy & O\'Dell', n: 'كلمات مرتبة بالمواضيع — مناسب جدًا لمستوى B1.', i: '📗' },
  { t: 'Web Application Hacker\'s Handbook', a: 'Stuttard & Pinto', n: 'المرجع الكلاسيكي في أمن الويب.', i: '🛡' },
  { t: 'Automate the Boring Stuff', a: 'Al Sweigart', n: 'بايثون للشغل اليومي — مجاني أونلاين.', i: '🐍' },
  { t: 'رياض الصالحين', a: 'الإمام النووي', n: 'قاعدة يومية: حديث واحد كل يوم.', i: '📖' },
  { t: 'زاد المعاد', a: 'ابن القيم', n: 'من مكتبتك في موقع جواهر — اقرأ صفحة كل يوم.', i: '🕌' },
  { t: 'Deep Work', a: 'Cal Newport', n: 'إزاي تدرس ساعتين بتركيز أحسن من ٦ ساعات مشتتة.', i: '🎯' }
];

const IDEAS = [
  { t: 'بوت يلخّص محاضراتك', d: 'تسجّل صوت المحاضرة → نص → ملخص ونقاط للمراجعة.', tag: 'AI' },
  { t: 'كروت مراجعة تلقائية', d: 'من أي ملزمة PDF يطلع أسئلة flashcards ويختبرك.', tag: 'دراسة' },
  { t: 'لوحة أذكار التذكير', d: 'إشعار كل ساعتين بذكر قصير من موقع جواهر.', tag: 'مشروع' },
  { t: 'مولّد كروت القناة', d: 'نص → صورة بوست بخط وخلفية تلقائيًا، جاهزة للنشر.', tag: 'محتوى' },
  { t: 'مدرّب النطق', d: 'تسجّل صوتك، يتقارن بالنطق الأصلي ويوريك الفرق.', tag: 'إنجليزي' },
  { t: 'متابع المذاكرة', d: 'يعدّ ساعات مذاكرتك لكل مادة ويوريك وين بتضيع وقتك.', tag: 'إنتاجية' },
  { t: 'مكتبة أحاديث بحث', d: 'بحث سريع في رياض الصالحين بالكلمة والموضوع.', tag: 'مشروع' },
  { t: 'لعبة القطارات — تطوير', d: 'استبدال المكعبات بموديلات حقيقية وإضافة إشارات.', tag: 'لعبة' }
];

const PROJECTS = [
  { t: 'جواهر في رسائل', d: 'موقع إسلامي كامل، منشور على GitHub Pages.', s: 'منشور', p: 100, u: 'https://eljokera2006-jpg.github.io/jawaher-rasael/' },
  { t: 'TEMON AI Bot', d: 'بوت تليجرام بايثون بينشر في القناة.', s: 'شغال محليًا', p: 70 },
  { t: 'موقع شمس', d: 'هدية تفاعلية: بوابة، عداد، شهادة، رسائل.', s: 'منشور', p: 100, u: 'https://shamsoo.surge.sh' },
  { t: 'TEMON Digital Universe', d: 'الموقع اللي انت فيه دلوقتي.', s: 'شغال', p: 45 },
  { t: 'لعبة TEMON RAILWAYS', d: 'محاكي قطارات مصرية — محتاج موديلات وإشارات.', s: 'قيد التطوير', p: 30 }
];

const SNIPPETS = [
  { t: 'بايثون — قراءة ملف', l: 'python', c: "with open('data.txt', 'r', encoding='utf-8') as f:\n    for line in f:\n        print(line.strip())" },
  { t: 'بايثون — طلب API', l: 'python', c: "import requests\nr = requests.get('https://api.example.com/data')\nprint(r.json())" },
  { t: 'JavaScript — جلب بيانات', l: 'js', c: "const res = await fetch('https://api.example.com/data');\nconst data = await res.json();\nconsole.log(data);" },
  { t: 'JavaScript — حفظ في المتصفح', l: 'js', c: "localStorage.setItem('key', JSON.stringify(obj));\nconst obj = JSON.parse(localStorage.getItem('key'));" },
  { t: 'CSS — توسيط كامل', l: 'css', c: ".box {\n  display: grid;\n  place-items: center;\n  min-height: 100vh;\n}" },
  { t: 'CSS — متغيرات', l: 'css', c: ":root { --main: #9565ff; }\n.btn { background: var(--main); }" },
  { t: 'Git — أول رفع', l: 'bash', c: "git init\ngit add .\ngit commit -m \"first commit\"\ngit branch -M main\ngit remote add origin https://github.com/USER/REPO.git\ngit push -u origin main" },
  { t: 'بايثون — حلقة مع شرط', l: 'python', c: "for i, item in enumerate(items, 1):\n    if item['done']:\n        continue\n    print(i, item['title'])" }
];

const GOALS_SEED = [
  { t: 'أوصل B1 في الإنجليزي', target: 100, now: 15 },
  { t: 'أخلّص أساسيات Cyber Security', target: 100, now: 10 },
  { t: 'أنشر ٣٠ بوست في القناة', target: 30, now: 18 },
  { t: 'أطوّر لعبة القطارات', target: 100, now: 30 }
];

const TASKS_SEED = [
  'يوم ١ من كورس الإنجليزي',
  'مراجعة أساسيات Python',
  'دراسة أساسيات الشبكات',
  'نشر بوست في القناة'
];


/* ============================ إنجليزي الشغل ============================ */

const WORK = {
  titles: [
    ['CEO / Chief Executive Officer', 'المدير التنفيذي'],
    ['CTO / Chief Technology Officer', 'مدير التكنولوجيا'],
    ['Product Manager', 'مدير منتج'],
    ['Project Manager', 'مدير مشروع'],
    ['Team Lead', 'قائد فريق'],
    ['Software Engineer', 'مهندس برمجيات'],
    ['Frontend / Backend Developer', 'مطوّر واجهات / خلفية'],
    ['Full Stack Developer', 'مطوّر متكامل'],
    ['QA Engineer', 'مهندس اختبارات'],
    ['DevOps Engineer', 'مهندس نشر وتشغيل'],
    ['Data Analyst', 'محلل بيانات'],
    ['Data Scientist', 'عالم بيانات'],
    ['UX/UI Designer', 'مصمم تجربة وواجهة'],
    ['System Administrator', 'مسؤول أنظمة'],
    ['Security Analyst', 'محلل أمن معلومات'],
    ['HR Specialist', 'أخصائي موارد بشرية'],
    ['Recruiter', 'مسؤول توظيف'],
    ['Account Manager', 'مدير حسابات عملاء'],
    ['Sales Representative', 'مندوب مبيعات'],
    ['Marketing Specialist', 'أخصائي تسويق'],
    ['Intern', 'متدرب'],
    ['Freelancer', 'مستقل'],
    ['Full-time / Part-time', 'دوام كامل / جزئي'],
    ['Remote / On-site / Hybrid', 'عن بُعد / من المكتب / مختلط']
  ],
  words: [
    ['deadline', 'آخر ميعاد'], ['meeting', 'اجتماع'], ['agenda', 'جدول الأعمال'],
    ['report', 'تقرير'], ['task', 'مهمة'], ['requirement', 'متطلب'],
    ['feedback', 'ملاحظات'], ['performance', 'أداء'], ['target', 'هدف رقمي'],
    ['revenue', 'إيراد'], ['budget', 'ميزانية'], ['stakeholder', 'صاحب مصلحة'],
    ['onboarding', 'تهيئة الموظف الجديد'], ['promotion', 'ترقية'], ['resign', 'يستقيل'],
    ['salary', 'راتب'], ['benefits', 'مزايا'], ['contract', 'عقد'],
    ['probation period', 'فترة تجربة'], ['notice period', 'مدة الإخطار'],
    ['overtime', 'وقت إضافي'], ['workload', 'حجم الشغل'], ['handover', 'تسليم الشغل'],
    ['follow up', 'يتابع'], ['schedule a call', 'يحدد مكالمة'], ['align', 'يتوافق'],
    ['escalate', 'يصعّد الموضوع'], ['deliverable', 'مخرج مطلوب'], ['scope', 'نطاق العمل'],
    ['KPI', 'مؤشر أداء']
  ],
  interview: [
    { q: 'Tell me about yourself.', ar: 'احكيلي عن نفسك.',
      a: 'I am a Business Information Systems student with a strong interest in web development and cyber security. I have built several projects, including a full website and a Telegram bot in Python. I am looking for a role where I can keep learning and contribute from day one.',
      tip: '٤ جمل بس: مين انت، بتدرس إيه، عملت إيه، عايز إيه.' },
    { q: 'What are your strengths?', ar: 'إيه نقاط قوتك؟',
      a: 'I learn fast and I am consistent. When I started learning Python, I practised every day for a month and built three small projects. I also work well under pressure — I finished my last project two days before the deadline.',
      tip: 'قوة + دليل حقيقي. متقولش صفة من غير مثال.' },
    { q: 'What is your biggest weakness?', ar: 'إيه أكبر نقطة ضعف عندك؟',
      a: 'I used to take on too many tasks at once. I have started using a task list and limiting myself to three priorities a day, which has improved my focus a lot.',
      tip: 'ضعف حقيقي + إزاي بتعالجه. متقولش "أنا مشتغلش كتير".' },
    { q: 'Why do you want to work here?', ar: 'ليه عايز تشتغل هنا؟',
      a: 'I have followed your work for a while, and your team builds products I actually use. I want to grow in an environment where the standards are high and where I can learn from experienced engineers.',
      tip: 'اربط بالشركة نفسها، مش بأي شركة.' },
    { q: 'Where do you see yourself in five years?', ar: 'شايف نفسك فين بعد ٥ سنين؟',
      a: 'In five years I would like to be a senior developer who can lead a small team and take technical decisions. I know that starts with doing the basics very well now.',
      tip: 'طموح واقعي مرتبط بالوظيفة.' },
    { q: 'What are your salary expectations?', ar: 'توقعاتك للراتب؟',
      a: 'I would prefer to hear the range you have in mind for this role, so we can make sure we are aligned. Based on my research for this position, I would expect something between X and Y.',
      tip: 'متقولش رقم أول. اسأل عن الرينج، وبعدها ادي رقم مبني على بحث.' },
    { q: 'Do you have any questions for us?', ar: 'عندك أسئلة لينا؟',
      a: 'Yes — what does success look like in this role in the first three months? And how does the team usually handle code reviews?',
      tip: 'اسأل سؤالين على الأقل. ده بيبين اهتمام حقيقي.' },
    { q: 'Tell me about a difficult problem you solved.', ar: 'احكيلي عن مشكلة صعبة حلتها.',
      a: 'My website stopped loading its styles. I checked the console, found a 404 on the CSS file, and realised the path was wrong. I fixed the path, tested it on mobile and desktop, and wrote a note so it would not happen again.',
      tip: 'استخدم STAR: الموقف، المهمة، اللي عملته، النتيجة.' }
  ],
  phrases: [
    { t: 'في الاجتماعات', items: [
      'Can I add something here? — ممكن أضيف حاجة؟',
      'I see your point, but… — فاهم وجهة نظرك، بس…',
      'Just to make sure I understand — عشان أتأكد إني فهمت',
      'Can we come back to this later? — نرجع للحتة دي بعدين؟',
      'I will follow up by email. — هتابع بالإيميل.',
      'Let us take this offline. — نتناقش فيها بره الاجتماع.'
    ]},
    { t: 'الإيميلات', items: [
      'I hope this email finds you well. — أتمنى تكون بخير. (افتتاحية رسمية)',
      'I am writing to ask about… — بكتبلك أسأل عن…',
      'Could you please confirm…? — ممكن تأكدلي…؟',
      'Please find the file attached. — الملف مرفق.',
      'Apologies for the delay in replying. — آسف على تأخير الرد.',
      'Looking forward to hearing from you. — مستني ردك.',
      'Best regards, — مع أطيب التحيات'
    ]},
    { t: 'المكالمات والترحيب', items: [
      'Thanks for taking the call. — شكرًا إنك خدت المكالمة.',
      'Can you hear me clearly? — صوتي واضح؟',
      'Sorry, you are breaking up. — الصوت بيقطع.',
      'Let me summarise what we agreed. — خليني ألخص اللي اتفقنا عليه.',
      'I will send a short recap after this. — هبعت ملخص بعد المكالمة.'
    ]},
    { t: 'السيرة الذاتية واللينكد إن', items: [
      'Responsible for… — مسؤول عن…',
      'Built and maintained… — بنيت وحافظت على…',
      'Improved performance by 30%. — حسّنت الأداء بنسبة ٣٠٪.',
      'Worked closely with the design team. — اشتغلت بشكل مباشر مع فريق التصميم.',
      'Looking for opportunities in… — بدور على فرص في…'
    ]}
  ]
};


/* ============================ المفردات والقراءة ============================ */

const THEMES = [
  { id: 'time', t: 'الوقت والشهور والأيام', ic: '📅', w: [
    ['January','يناير'],['February','فبراير'],['March','مارس'],['April','أبريل'],['May','مايو'],['June','يونيو'],
    ['July','يوليو'],['August','أغسطس'],['September','سبتمبر'],['October','أكتوبر'],['November','نوفمبر'],['December','ديسمبر'],
    ['Monday','الاتنين'],['Tuesday','التلات'],['Wednesday','الأربع'],['Thursday','الخميس'],['Friday','الجمعة'],['Saturday','السبت'],['Sunday','الأحد'],
    ['o\'clock','الساعة كام'],['quarter past','والربع'],['half past','والنص'],['quarter to','إلا ربع'],
    ['noon','الضهر'],['midnight','نص الليل'],['in the morning','الصبح'],['in the evening','بالليل']
  ]},
  { id: 'fruit', t: 'الفاكهة', ic: '🍎', w: [
    ['apple','تفاحة'],['banana','موزة'],['orange','برتقالة'],['grape','عنب'],['strawberry','فراولة'],
    ['watermelon','بطيخ'],['mango','مانجو'],['peach','خوخ'],['pear','كمثرى'],['lemon','ليمون'],
    ['date','بلح'],['fig','تين'],['pomegranate','رمان'],['pineapple','أناناس'],['cherry','كرز'],
    ['apricot','مشمش'],['coconut','جوز هند'],['kiwi','كيوي'],['plum','برقوق'],['melon','شمام']
  ]},
  { id: 'veg', t: 'الخضار', ic: '🥕', w: [
    ['tomato','طماطم'],['potato','بطاطس'],['onion','بصل'],['garlic','توم'],['carrot','جزر'],
    ['cucumber','خيار'],['lettuce','خس'],['pepper','فلفل'],['eggplant','باذنجان'],['zucchini','كوسة'],
    ['cabbage','كرنب'],['spinach','سبانخ'],['pea','بسلة'],['bean','فاصوليا'],['corn','ذرة'],
    ['mushroom','مشروم'],['beetroot','بنجر'],['radish','فجل'],['celery','كرفس'],['pumpkin','قرع']
  ]},
  { id: 'traffic', t: 'المرور والطريق', ic: '🚦', w: [
    ['traffic light','إشارة مرور'],['crosswalk','معبر المشاة'],['sidewalk','رصيف'],['intersection','تقاطع'],
    ['roundabout','دوار'],['highway','طريق سريع'],['lane','حارة'],['speed limit','حد السرعة'],
    ['seat belt','حزام الأمان'],['parking','ركن السيارة'],['traffic jam','زحمة مرور'],['detour','تحويلة'],
    ['pedestrian','مارّ مشاة'],['driver','سائق'],['license','رخصة'],['fine','غرامة'],
    ['accident','حادث'],['fuel station','محطة بنزين'],['toll','رسم طريق'],['one-way street','شارع باتجاه واحد']
  ]},
  { id: 'market', t: 'السوبر ماركت', ic: '🛒', w: [
    ['trolley','عربة تسوق'],['shelf','رف'],['receipt','إيصال'],['cashier','كاشير'],['discount','خصم'],
    ['offer','عرض'],['expiry date','تاريخ الانتهاء'],['frozen','مجمد'],['fresh','طازج'],['canned','معلّب'],
    ['dairy','منتجات ألبان'],['bakery','مخبوزات'],['checkout','الكاشير'],['queue','طابور'],
    ['plastic bag','كيس بلاستيك'],['price tag','بطاقة السعر'],['refund','استرداد'],['barcode','باركود'],
    ['home delivery','توصيل للمنزل'],['out of stock','خلص من المخزن']
  ]},
  { id: 'life', t: 'الحياة اليومية', ic: '🌅', w: [
    ['wake up','أصحى'],['get dressed','ألبس'],['have breakfast','أفطر'],['go out','أخرج'],
    ['come back','أرجع'],['take a shower','أستحمى'],['do the laundry','أغسل الهدوم'],['tidy up','أرتّب'],
    ['cook','أطبخ'],['wash the dishes','أغسل المواعين'],['go to bed','أنام'],['have a nap','أخد قيلولة'],
    ['meet friends','أقابل أصحابي'],['run errands','أقضي مشاوير'],['pay the bills','أدفع الفواتير'],
    ['charge my phone','أشحن تليفوني'],['scroll','أعمل سكرول'],['work out','أتمرن'],
    ['hang out','أتسكع'],['stay home','أقعد في البيت']
  ]},
  { id: 'house', t: 'البيت', ic: '🏠', w: [
    ['kitchen','مطبخ'],['bedroom','غرفة نوم'],['bathroom','حمام'],['living room','صالة'],['balcony','بلكونة'],
    ['roof','سطح'],['stairs','سلّم'],['door','باب'],['window','شباك'],['key','مفتاح'],
    ['furniture','أثاث'],['wardrobe','دولاب'],['mirror','مراية'],['carpet','سجادة'],['curtain','ستارة'],
    ['tap','صنبور'],['socket','فيشة'],['switch','مفتاح نور'],['air conditioner','تكييف'],['washing machine','غسالة']
  ]},
  { id: 'health', t: 'الجسم والصحة', ic: '🩺', w: [
    ['headache','صداع'],['fever','سخونة'],['cough','كحة'],['sore throat','التهاب حلق'],['stomachache','مغص'],
    ['medicine','دوا'],['prescription','روشتة'],['pharmacy','صيدلية'],['appointment','ميعاد'],['symptom','عَرَض'],
    ['pain','ألم'],['injury','إصابة'],['recover','يتعافى'],['allergy','حساسية'],['blood test','تحليل دم'],
    ['emergency','طارئ'],['ambulance','إسعاف'],['dizzy','دايخ'],['tired','تعبان'],['healthy','صحي']
  ]},
  { id: 'numbers', t: 'الأرقام والوقت', ic: '⏰', w: [
    ['first','الأول'],['second','التاني'],['third','التالت'],['quarter','ربع'],['half','نص'],
    ['minute','دقيقة'],['hour','ساعة'],['week','أسبوع'],['month','شهر'],['year','سنة'],
    ['early','بدري'],['late','متأخر'],['soon','قريب'],['sometimes','أحيانًا'],['often','غالبًا'],
    ['rarely','نادرًا'],['always','دايمًا'],['never','أبدًا'],['deadline','آخر ميعاد'],['schedule','جدول']
  ]}
];

/* دمج المفردات الإضافية */
if (typeof VOCAB_MORE !== 'undefined') {
  Object.keys(VOCAB_MORE).forEach(id => {
    const th = THEMES.find(t => t.id === id);
    if (th) th.w = th.w.concat(VOCAB_MORE[id]);
  });
}
if (typeof VOCAB_EXTRA !== 'undefined') THEMES.push(...VOCAB_EXTRA);
if (typeof VOCAB_MORE2 !== 'undefined') {
  Object.keys(VOCAB_MORE2).forEach(id => {
    const th = THEMES.find(t => t.id === id);
    if (th) th.w = th.w.concat(VOCAB_MORE2[id]);
  });
}
if (typeof VOCAB_EXTRA2 !== 'undefined') THEMES.push(...VOCAB_EXTRA2);
if (typeof VOCAB_MORE4 !== 'undefined') {
  Object.keys(VOCAB_MORE4).forEach(id => {
    const th = THEMES.find(t => t.id === id);
    if (th) th.w = th.w.concat(VOCAB_MORE4[id]);
  });
}
if (typeof VOCAB_EXTRA3 !== 'undefined') THEMES.push(...VOCAB_EXTRA3);
if (typeof VOCAB_EXTRA4 !== 'undefined') THEMES.push(...VOCAB_EXTRA4);
if (typeof VOCAB_EXTRA5 !== 'undefined') THEMES.push(...VOCAB_EXTRA5);
if (typeof VERBS2 !== 'undefined') VERBS.push(...VERBS2);
if (typeof ADJECTIVES2 !== 'undefined') ADJECTIVES.push(...ADJECTIVES2);

const READING = [
  {
    t: 'A Day in My Life', ar: 'يوم في حياتي', lvl: 'A2',
    text: `My name is Ahmed and I live in Giza. I usually wake up at seven in the morning. The first thing I do is drink a glass of water and check my phone. After that, I have breakfast with my family. We usually eat bread, cheese and eggs, and we drink tea. At eight o'clock I start studying. I study for two hours, and then I take a short break. In the afternoon I work on my website. I am building a site about Islamic reminders. Sometimes I go out with my friends, but most days I stay home and code. In the evening I watch a video in English to practise listening. I go to bed around midnight, but I know I should sleep earlier.`,
    gl: [['wake up','أصحى'],['breakfast','فطار'],['break','استراحة'],['afternoon','بعد الضهر'],['reminders','تذكيرات'],['most days','أغلب الأيام'],['practise','أتمرن'],['midnight','منتصف الليل']],
    q: ['إمتى بيصحى؟', 'بيعمل إيه بعد الفطار؟', 'إيه اللي بيعمله بالليل؟'],
    tr: `اسمي أحمد وعايش في الجيزة. عادةً بصحى الساعة سبعة الصبح. أول حاجة بعملها إني أشرب كوباية مية وأبص على تليفوني. بعد كده بفطر مع أهلي. عادةً بناكل عيش وجبنة وبيض، ونشرب شاي. الساعة تمانية ببدأ أذاكر. بذاكر لمدة ساعتين، وبعدها بأخد استراحة قصيرة. بعد الضهر بشتغل على موقعي. ببني موقع عن التذكيرات الإسلامية. أحيانًا بخروج مع أصحابي، بس أغلب الأيام بقعد في البيت وأكتب كود. بالليل بتفرج على فيديو بالإنجليزي عشان أتمرن على الاستماع. بنام حوالي نص الليل، بس عارف إن المفروض أنام بدري.`
  },
  {
    t: 'At the Supermarket', ar: 'في السوبر ماركت', lvl: 'A2',
    text: `Last Friday I went to the supermarket because the fridge was almost empty. I took a trolley and started with the vegetables. Tomatoes were on offer, so I bought two kilos. Then I looked for milk, but it was out of stock, so I bought yoghurt instead. I always check the expiry date before I put anything in the trolley. When I finished, I went to the checkout. There was a long queue, so I waited about ten minutes. The cashier asked me if I wanted a plastic bag, and I said no because I had my own bag. The total was two hundred and forty pounds. I paid by card and kept the receipt, because sometimes I need to return something.`,
    gl: [['fridge','تلاجة'],['empty','فاضي'],['on offer','عليه عرض'],['out of stock','خلص'],['instead','بدلًا من'],['expiry date','تاريخ الانتهاء'],['queue','طابور'],['receipt','إيصال']],
    q: ['ليه راح السوبر ماركت؟', 'إيه اللي عمله لما اللبن خلص؟', 'دفع إزاي؟'],
    tr: `الجمعة اللي فاتت رحت السوبر ماركت لأن التلاجة كانت فاضية تقريبًا. خدت عربية وبدأت بالخضار. الطماطم كان عليها عرض، فاشتريت كيلوين. بعدها دورت على اللبن، بس كان خلص، فاشتريت زبادي بدله. أنا دايمًا ببص على تاريخ الانتهاء قبل ما أحط أي حاجة في العربية. لما خلصت، رحت للكاشير. كان فيه طابور طويل، فاستنيت حوالي عشر دقايق. الكاشير سألني لو عايز كيس بلاستيك، قلتله لأ لأن معايا كيس بتاعي. الإجمالي كان مئتين وأربعين جنيه. دفعت بالكارت وحفظت الإيصال، لأن أحيانًا بتحتاج ترجع حاجة.`
  },
  {
    t: 'A Job Interview', ar: 'انترفيو شغل', lvl: 'B1',
    text: `Yesterday I had my first job interview. The company was looking for a junior web developer. I arrived fifteen minutes early, and I waited in the reception area. The manager asked me to tell her about myself. I explained that I am studying business information systems and that I have built several projects on my own. She asked about my strengths and weaknesses, and then she gave me a small technical task. I had to explain how I would fix a page that was not loading its styles. I said I would open the developer tools, check the console, and look for a 404 error. She seemed happy with my answer. At the end, she asked if I had any questions. I asked what success would look like in the first three months. She said they would contact me next week.`,
    gl: [['interview','مقابلة'],['junior','مبتدئ'],['reception','استقبال'],['strengths','نقاط القوة'],['weaknesses','نقاط الضعف'],['developer tools','أدوات المطور'],['console','الكونسول'],['contact','يتواصل']],
    q: ['كان بيتقدم لوظيفة إيه؟', 'إيه المهمة التقنية اللي اداها له؟', 'سأل إيه في الآخر؟'],
    tr: `امبارح كان أول انترفيو شغل ليا. الشركة كانت بتدور على مطور ويب مبتدئ. وصلت قبل الميعاد بربع ساعة، واستنيت في الاستقبال. المديرة طلبت مني أحكيلها عن نفسي. شرحت إني بدرس نظم معلومات أعمال وإني بنيت كذا مشروع لوحدي. سألتني عن نقاط قوتي وضعفي، وبعدها ادتني مهمة تقنية صغيرة. كان لازم أشرح إزاي هصلّح صفحة مش بتحمّل التنسيقات. قلت إني هفتح أدوات المطور، وأبص على الكونسول، وأدور على خطأ ٤٠٤. بانت مبسوطة من إجابتي. في الآخر سألتني لو عندي أسئلة. سألتها إيه شكل النجاح في أول تلات شهور. قالت إنهم هيتواصلوا معايا الأسبوع الجاي.`
  },
  {
    t: 'Why I Learn English', ar: 'ليه بتعلم إنجليزي', lvl: 'B1',
    text: `I started learning English seriously when I realised that most of the good material on the internet is in English. At first, I could only read simple sentences, and I translated every word in my head. It was slow and frustrating. Then I changed my method. I stopped translating word by word, and I started listening to short videos every day. I also began to speak out loud, even when I was alone in my room. After one month, I noticed that I could understand more without stopping. The most important lesson I learned is that consistency beats intensity. Twenty minutes every day is better than three hours once a week. My goal now is to reach B1 and then find a job where I can use English every day.`,
    gl: [['seriously','بجدية'],['material','محتوى/مادة'],['frustrating','محبط'],['method','طريقة'],['out loud','بصوت عالي'],['noticed','لاحظت'],['consistency','الاستمرارية'],['intensity','الكثافة']],
    q: ['ليه بدأ يتعلم إنجليزي؟', 'إيه اللي غيّره في طريقته؟', 'إيه أهم درس اتعلمه؟'],
    tr: `بدأت أتعلم إنجليزي بجدية لما أدركت إن أغلب المحتوى الكويس على الإنترنت بالإنجليزي. في الأول كنت بقدر أقرا جمل بسيطة بس، وكنت بترجم كل كلمة في دماغي. كان بطيء ومحبط. بعدها غيّرت طريقتي. بطلت أترجم كلمة كلمة، وبدأت أسمع فيديوهات قصيرة كل يوم. كمان بدأت أتكلم بصوت عالي، حتى لو كنت لوحدي في أوضتي. بعد شهر، لاحظت إني بقيت أفهم أكتر من غير ما أقف. أهم درس اتعلمته إن الاستمرارية أهم من الكثافة. عشرين دقيقة كل يوم أحسن من تلات ساعات مرة في الأسبوع. هدفي دلوقتي أوصل B1 وبعدها ألاقي شغل أستخدم فيه الإنجليزي كل يوم.`
  }
];

const WRITING = [
  ['أنا طالب في كلية نظم معلومات الأعمال.', 'I am a student at the Faculty of Business Information Systems.'],
  ['أصحى كل يوم الساعة سبعة الصبح.', 'I wake up at seven every morning.'],
  ['امبارح خلصت مشروعي وبعتّه لصاحبي.', 'Yesterday I finished my project and sent it to my friend.'],
  ['هبدأ أذاكر إنجليزي من بكرة.', 'I am going to start studying English tomorrow.'],
  ['عمري ما سافرت بره مصر.', 'I have never travelled outside Egypt.'],
  ['لازم أخلّص الشغل قبل الجمعة.', 'I have to finish the work before Friday.'],
  ['ممكن تساعدني في المشكلة دي؟', 'Can you help me with this problem?'],
  ['إزاي أروح للمحطة من هنا؟', 'How can I get to the station from here?'],
  ['أنا مش فاهم السؤال، ممكن تعيده؟', 'I do not understand the question, can you repeat it?'],
  ['الموقع بتاعي مش شغال على الموبايل.', 'My website does not work on mobile.'],
  ['بذاكر ساعتين كل يوم عشان أوصل B1.', 'I study two hours every day to reach B1.'],
  ['لو ذاكرت كل يوم هتتحسن بسرعة.', 'If you study every day, you will improve quickly.'],
  ['رغم إن الشغل كان صعب، خلصته.', 'Although the work was hard, I finished it.'],
  ['أنا بحب القهوة أكتر من الشاي.', 'I like coffee more than tea.'],
  ['إيه رأيك في الفيلم اللي اتفرجنا عليه؟', 'What do you think of the film we watched?'],
  ['محتاج أشتري خضار من السوبر ماركت.', 'I need to buy vegetables from the supermarket.'],
  ['ممكن تقولي العنوان بالتفصيل؟', 'Could you tell me the address in detail?'],
  ['أنا اشتغلت على المشروع ده لمدة شهر.', 'I worked on this project for a month.'],
  ['هو بيسكن في الجيزة وبيدرس في القاهرة.', 'He lives in Giza and studies in Cairo.'],
  ['أنا آسف على التأخير، كان فيه زحمة.', 'I am sorry for being late, there was traffic.']
];

const SPEED = {
  en: 'Learning a new language is like building a house. You start with the foundations, and everything else stands on top of them. If the foundations are weak, the whole building will fall later. The same is true with English. Grammar and vocabulary are the foundations, and speaking is the building. Many people try to speak before they build anything, and then they feel frustrated because they cannot express themselves. Take your time, study a little every day, and speak as much as you can. Progress is not always visible, but it is happening.',
  ar: 'التعلم مش عن إنك تبقى شاطر من أول يوم، التعلم عن إنك تفضل تعمل الحاجة كل يوم حتى لو مش شايف نتيجة. أغلب الناس بتوقف بعد أسبوع لأنهم مستنيين يتغيروا بسرعة، والحقيقة إن التغيير بيجي في آخر الطريق. خدها خطوة صغيرة كل يوم، وسيب الوقت يعمل شغله.'
};

const BASICS = [
  { t: '١. فعل الكينونة: am / is / are', d: 'أساس كل جملة إنجليزية.',
    r: ['I am — أنا', 'He / She / It is', 'You / We / They are'],
    e: ['I <b>am</b> a student.', 'She <b>is</b> at home.', 'They <b>are</b> my friends.'],
    n: 'في العربي مفيش فعل كينونة في المضارع، وعشان كده بنساه. اتخيل إن "am/is/are" هي اللي شايلة مكان "أنا/هو/هم".' },
  { t: '٢. أدوات التعريف: a / an / the', d: 'إمتى a وإمتى the.',
    r: ['a قبل كلمة تبدأ بحرف ساكن: a book', 'an قبل حرف متحرك (a,e,i,o,u): an apple', 'the لما تكون بتتكلم عن حاجة معروفة للطرفين'],
    e: ['I have <b>a</b> laptop.', 'She ate <b>an</b> orange.', 'The laptop on the desk is mine.'],
    n: 'لو بتتكلم عن حاجة لأول مرة استخدم a/an. لو بتتكلم عنها تاني استخدم the.' },
  { t: '٣. الجمع', d: 'إزاي تعمل جمع صح.',
    r: ['بنجمع بـ s: book → books', 'لو الكلمة خلصت بـ s, sh, ch, x بنزود es: box → boxes', 'لو خلصت بحرف ساكن + y: y → ies: city → cities'],
    e: ['two <b>books</b>', 'three <b>boxes</b>', 'many <b>cities</b>'],
    n: 'فيه جمع شاذ لازم تحفظه: man → men, woman → women, child → children, foot → feet.' },
  { t: '٤. الضمائر والملكية', d: 'my, your, his, her.',
    r: ['I → my / you → your / he → his / she → her / we → our / they → their', 'الضمير بيتحدد بالمِلك مش بالمتكلم'],
    e: ['This is <b>my</b> phone.', 'She loves <b>her</b> job.', 'They sold <b>their</b> car.'],
    n: 'غلطة شائعة: كتابة his مع الأنثى. she → her دايمًا.' },
  { t: '٥. ترتيب الجملة', d: 'فاعل + فعل + مفعول.',
    r: ['الإنجليزية ترتيبها ثابت: Subject + Verb + Object', 'الزمن بيتحدد من الفعل، مش من كلمة زيادة'],
    e: ['I <b>drink</b> coffee.', 'She <b>wrote</b> a letter.', 'We <b>are watching</b> a film.'],
    n: 'في العربي ممكن تقول "القهوة بشربها"، في الإنجليزي مينفعش — لازم الفاعل الأول.' }
];


/* ============================ نقاط وكلمة اليوم ============================ */
function addXP(n) {
  store.data.xp = (store.data.xp || 0) + n;
  store.save();
  const lvl = Math.floor(store.data.xp / 100) + 1;
  const t = document.createElement('div');
  t.textContent = '+' + n + ' نقطة';
  t.style.cssText = 'position:fixed;bottom:24px;left:24px;background:linear-gradient(135deg,#9565ff,#6b3ce0);color:#fff;padding:10px 16px;border-radius:12px;font-size:12px;z-index:999;box-shadow:0 10px 30px rgba(140,90,255,.5);animation:fadeUp .3s ease';
  document.body.appendChild(t);
  setTimeout(() => t.remove(), 1600);
  const lv = document.getElementById('lvlNum');
  if (lv) lv.textContent = lvl;
}

function wordOfDay() {
  const all = THEMES.flatMap(t => t.w.map(w => ({ en: w[0], ar: w[1], th: t.t })));
  const day = Math.floor(Date.now() / 86400000);
  return all[day % all.length];
}

function levelInfo() {
  const xp = store.data.xp || 0;
  const lvl = Math.floor(xp / 100) + 1;
  return { xp, lvl, inLevel: xp % 100, pct: (xp % 100) };
}

/* ============================ أدوات ============================ */

const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const esc = (s) => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

function dayDone(n) { return !!store.data.days[n]; }
function courseProgress() {
  const total = COURSE.days.length;
  const done = COURSE.days.filter(d => dayDone(d.n)).length;
  return { done, total, pct: Math.round(done / total * 100) };
}
function touchStreak() {
  const t = todayKey();
  if (store.data.lastDay === t) return;
  store.data.streak = (store.data.streak || 0) + 1;
  store.data.lastDay = t;
  store.save();
}

/* ============================ الصفحات ============================ */

const view = document.getElementById('view');

function pageHead(title, sub) {
  return `<section class="welcome">
    <div><h1>${title}</h1><p>${sub}</p></div>
    <div class="date">${new Intl.DateTimeFormat('ar-EG', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }).format(new Date())}</div>
  </section>`;
}

function renderHome() {
  const cp = courseProgress();
  const tasks = store.data.tasks;
  const open = tasks.filter(t => !t.done).length;
  const goals = store.data.goals;
  const avg = goals.length ? Math.round(goals.reduce((a, g) => a + (g.now / g.target * 100), 0) / goals.length) : 0;

  view.innerHTML = `
  ${pageHead('أهلاً بعودتك، <span>TEMON.</span> 👋', 'كل يوم فرصة جديدة تتعلم فيها شيئاً وتصنع شيئاً.')}

  <section class="hero">
    <div class="hero-content">
      <div class="eyebrow" dir="ltr">YOUR DIGITAL UNIVERSE</div>
      <h2>أهم حاجة النهاردة: يوم ${Math.min(cp.done + 1, cp.total)} من كورس الإنجليزي.</h2>
      <p>خطة ٧ أيام من A2 لـ B1: قاعدة، ١٢ كلمة، استماع، كلام، واختبار. خلّص يومك وسجّل تقدمك — والباقي هيمشي لوحده.</p>
      <div class="row" style="margin-top:16px">
        <button class="primary" data-go="schedule">ابدأ جدول اليوم ←</button>
        <button class="ghost" data-go="plan7">خطة B1 في أسبوع</button>
        <button class="ghost" data-go="talk">اتكلم إنجليزي</button>
      </div>
    </div>
  </section>

  <div class="section-head"><h3>نظرة عامة</h3><a data-go="academy">التفاصيل ←</a></div>
  <section class="stats">
    <div class="stat"><div class="stat-icon">🎓</div><strong>${cp.done}/${cp.total}</strong><small>أيام خلّصتها</small></div>
    <div class="stat"><div class="stat-icon">▦</div><strong>${String(open).padStart(2, '0')}</strong><small>مهام مفتوحة</small></div>
    <div class="stat"><div class="stat-icon">🔥</div><strong>${store.data.streak}</strong><small>أيام متتالية</small></div>
    <div class="stat"><div class="stat-icon">◎</div><strong>${avg}%</strong><small>متوسط الأهداف</small></div>
  </section>

  <div class="section-head"><h3>مساراتك</h3><a data-go="security">عرض الكل ←</a></div>
  <section class="cards">
    <article class="card" data-go="academy">
      <div class="card-top"><div class="card-icon">🎓</div><span class="tag">ENGLISH</span></div>
      <h4>A2 → B1 في ٧ أيام</h4>
      <p>${COURSE.intro.slice(0, 60)}...</p>
      <div class="progress"><span style="width:${cp.pct}%"></span></div>
      <div class="progress-text"><span>التقدم</span><span>${cp.pct}%</span></div>
    </article>
    <article class="card" data-go="security">
      <div class="card-top"><div class="card-icon">🛡</div><span class="tag">SECURITY</span></div>
      <h4>Cyber Security</h4>
      <p>أربع مراحل من الشبكات لحد اختبار الاختراق الأخلاقي.</p>
      <div class="progress"><span style="width:10%"></span></div>
      <div class="progress-text"><span>التقدم</span><span>10%</span></div>
    </article>
    <article class="card" data-go="lab">
      <div class="card-top"><div class="card-icon">⌘</div><span class="tag">CODE</span></div>
      <h4>المختبر البرمجي</h4>
      <p>أكواد جاهزة للنسخ: بايثون، جافاسكريبت، CSS، Git.</p>
    </article>
  </section>

  <div class="section-head"><h3>كلمة النهاردة</h3><a data-go="vocab">كل المواضيع ←</a></div>
  <div class="card" style="margin-bottom:6px">
    <div class="row" style="justify-content:space-between">
      <div>
        <div style="font-size:20px;font-weight:800;direction:ltr;text-align:right">${wordOfDay().en} ${speakBtn(wordOfDay().en)}</div>
        <div style="color:var(--muted);font-size:12px;margin-top:4px">${wordOfDay().ar} — من موضوع ${wordOfDay().th}</div>
      </div>
      <div style="text-align:center">
        <div style="font-size:11px;color:var(--muted)">المستوى</div>
        <div style="font-size:26px;font-weight:800;color:var(--light)" id="lvlNum">${levelInfo().lvl}</div>
      </div>
    </div>
    <div class="progress" style="margin-top:12px"><span style="width:${levelInfo().pct}%"></span></div>
    <div class="progress-text"><span>${levelInfo().xp} نقطة</span><span>${100 - levelInfo().inLevel} نقطة للمستوى الجاي</span></div>
  </div>

  <div class="section-head"><h3>مساحة العمل</h3><a data-go="tasks">كل المهام ←</a></div>
  <section class="bottom-grid">
    <div class="card">
      <h4>مهام النهاردة</h4>
      ${tasks.length ? tasks.slice(0, 5).map((t, i) => `
        <div class="task ${t.done ? 'done' : ''}">
          <input type="checkbox" data-task-toggle="${i}" ${t.done ? 'checked' : ''}>
          <div>${esc(t.title)}</div>
        </div>`).join('') : '<div class="empty">مفيش مهام. ضيف من قسم المهام.</div>'}
    </div>
    <div class="ai-box" data-go="ai" style="cursor:pointer">
      <div class="ai-heading">
        <div class="card-icon">✦</div>
        <div><strong>TEMON AI</strong><small>${store.data.geminiKey ? 'متصل ✓' : 'محتاج مفتاح'}</small></div>
      </div>
      <p class="ai-message">مساعدك الشخصي جوه الموقع — اسأله عن الإنجليزي أو الشغل أو أي حاجة.</p>
      <div class="row"><span class="pill">افتح المحادثة ←</span></div>
    </div>
  </section>`;

  bindHome();
}

function bindHome() {
  $$('[data-task-toggle]').forEach(el => el.addEventListener('change', e => {
    const i = +e.target.dataset.taskToggle;
    store.data.tasks[i].done = e.target.checked;
    store.save(); renderHome();
  }));
  $$('[data-go]').forEach(el => el.addEventListener('click', () => go(el.dataset.go)));

}

function renderAcademy() {
  const cp = courseProgress();
  view.innerHTML = `
  ${pageHead('أكاديمية TEMON', 'من A2 إلى B1 في ٧ أيام — ساعة ونص كل يوم.')}

  <section class="hero">
    <div class="hero-content">
      <div class="eyebrow" dir="ltr">7-DAY INTENSIVE</div>
      <h2>${COURSE.title}</h2>
      <p>${COURSE.intro}</p>
      <div class="row" style="margin-top:14px">
        ${COURSE.plan.map(p => `<span class="pill">${p[0]} · ${p[1]} · ${p[2]}</span>`).join('')}
      </div>
    </div>
  </section>

  <div class="card" style="margin-bottom:18px">
    <div class="bar-top"><span>تقدمك في الكورس</span><span>${cp.done} من ${cp.total} أيام</span></div>
    <div class="progress" style="margin:0"><span style="width:${cp.pct}%"></span></div>
  </div>

  <div class="section-head"><h3>خطة الطريق: من A2 لـ C1</h3><span class="chip">١٢ أسبوع</span></div>
  <div class="card" style="margin-bottom:18px">
    ${ROADMAP.map(r => `
      <div style="padding:11px 0;border-bottom:1px solid rgba(174,140,255,.09)">
        <div class="bar-top" style="margin:0"><span><b>${r.w}</b> — ${r.t}</span><span class="chip">${r.s}</span></div>
        <p style="font-size:11px;color:var(--muted);line-height:2;margin-top:5px">${r.d}</p>
      </div>`).join('')}
  </div>

  ${COURSE.days.map(d => `
  <div class="day" id="day-${d.n}">
    <div class="day-head" data-day="${d.n}">
      <div class="day-num">${d.n}</div>
      <div><h4>${d.title}</h4><small>${d.sub} — ${d.goal}</small></div>
      <div class="chk">${dayDone(d.n) ? '✓ خلصته' : 'لسه'}</div>
    </div>
    <div class="day-body">
      <h5>القاعدة</h5>
      <p><b>${d.grammar.title}</b> — ${d.grammar.text}</p>
      <ul>${d.grammar.rules.map(r => `<li>${r}</li>`).join('')}</ul>
      ${d.grammar.examples.map(e => `<div class="ex">${e}</div>`).join('')}

      <h5>١٢ كلمة</h5>
      <div class="words">${d.words.map(w => `<div class="word"><b>${w[0]}</b><span>${w[1]}</span></div>`).join('')}</div>

      <h5>استماع</h5>
      <p>${d.listening.title}</p>
      <div class="ex">${d.listening.text}</div>
      <ul>${d.listening.questions.map(q => `<li>${q}</li>`).join('')}</ul>

      <h5>كلام</h5>
      <p>${d.speaking.text}</p>
      <ul>${d.speaking.tips.map(t => `<li>${t}</li>`).join('')}</ul>

      <h5>اختبار اليوم</h5>
      ${d.quiz.map((q, qi) => `
        <div class="quiz-q">
          <p>${q.q}</p>
          ${q.o.map((o, oi) => `<button class="opt" data-q="${d.n}-${qi}" data-o="${oi}" data-a="${q.a}">${o}</button>`).join('')}
        </div>`).join('')}

      <div class="row" style="margin-top:14px">
        <button class="primary" data-finish="${d.n}">${dayDone(d.n) ? '✓ اليوم خلص' : 'خلّصت اليوم ده'}</button>
      </div>
    </div>
  </div>`).join('')}

  <div class="section-head"><h3>اختبار B1 النهائي</h3><span class="chip">١٠ أسئلة</span></div>
  <div class="card">
    ${COURSE.finalTest.map((q, qi) => `
      <div class="quiz-q">
        <p>${qi + 1}. ${q.q}</p>
        ${q.o.map((o, oi) => `<button class="opt" data-fq="${qi}" data-o="${oi}" data-a="${q.a}">${o}</button>`).join('')}
      </div>`).join('')}
    <div id="finalResult" class="note" style="display:none"></div>
  </div>`;

  bindAcademy();
}

function bindAcademy() {
  $$('[data-day]').forEach(h => h.addEventListener('click', () => {
    h.parentElement.classList.toggle('open');
    $$('.reveal', h.parentElement).forEach(el => el.classList.add('in'));
  }));

  $$('.opt[data-q]').forEach(b => b.addEventListener('click', e => {
    const correct = +b.dataset.a === +b.dataset.o;
    b.classList.add(correct ? 'right' : 'wrong');
    if (!correct) {
      const box = b.parentElement;
      $$('.opt', box).forEach(o => { if (+o.dataset.a === +o.dataset.o) o.classList.add('right'); });
    }
  }));

  $$('[data-finish]').forEach(b => b.addEventListener('click', () => {
    const n = b.dataset.finish;
    const wasNew = !store.data.days[n];
    store.data.days[n] = true;
    touchStreak();
    store.save();
    if (wasNew) { addXP(50); logEvent('خلصت ' + d.title, '🎓'); }
    renderAcademy();
    const el = document.getElementById('day-' + n);
    if (el) el.classList.add('open');
  }));

  let fScore = 0, fAnswered = 0;
  $$('.opt[data-fq]').forEach(b => b.addEventListener('click', () => {
    if (b.dataset.locked) return;
    const box = b.parentElement;
    $$('.opt', box).forEach(o => o.dataset.locked = '1');
    const correct = +b.dataset.a === +b.dataset.o;
    b.classList.add(correct ? 'right' : 'wrong');
    if (!correct) $$('.opt', box).forEach(o => { if (+o.dataset.a === +o.dataset.o) o.classList.add('right'); });
    fAnswered++; if (correct) { fScore++; addXP(2); }
    const res = $('#finalResult');
    res.style.display = 'block';
    const pct = Math.round(fScore / COURSE.finalTest.length * 100);
    res.innerHTML = `نتيجتك: <b>${fScore}</b> من ${COURSE.finalTest.length} (${pct}%) — جاوبت على ${fAnswered}.<br>${pct >= 70 ? 'ده مستوى B1 في القواعد. كمّل كلام واستماع كل يوم عشان يثبت.' : 'محتاج تعيد الأيام اللي فيها الغلط قبل ما تعتبر نفسك B1.'}`;
  }));
}

function renderSecurity() {
  view.innerHTML = `
  ${pageHead('Cyber Security', 'أربع مراحل بالترتيب. متقفزش — كل مرحلة بتبني على اللي قبلها.')}
  <div class="note">الأساس الأول: إنت بتتعلم تحمي، مش تهاجم. أي تجربة تبقى على أنظمة إنت مالكها أو مسموح لك بيها.</div>
  <section class="cards" style="grid-template-columns:1fr 1fr">
    ${SECURITY.map(s => `
      <article class="card">
        <div class="card-top"><div class="card-icon">🛡</div><span class="tag">${s.w}</span></div>
        <h4>${s.t}</h4>
        <p>${s.d}</p>
        <p style="margin-top:8px;color:#b7a9d8">${s.r.map(r => '• ' + r).join('<br>')}</p>
      </article>`).join('')}
  </section>
  <div class="section-head"><h3>خطة يومية مقترحة</h3></div>
  <div class="card">
    <div class="task"><div>٤٥ دقيقة درس/فيديو في الموضوع</div></div>
    <div class="task"><div>٣٠ دقيقة تطبيق عملي (TryHackMe أو جهازك)</div></div>
    <div class="task"><div>١٥ دقيقة تكتب فيها اللي فهمته بكلامك</div></div>
  </div>`;
}

function renderAI() {
  const key = store.data.geminiKey || '';
  view.innerHTML = `
  ${pageHead('TEMON AI', key ? 'متصل — اسأل أي حاجة.' : 'شغال من غير مفتاح — قواعد وكلمات وتصحيح وخطط. المفتاح بس للردود المفتوحة.')}

  ${key ? '' : `
  <div class="card" style="margin-bottom:14px">
    <h4>مفتاح Gemini (اختياري)</h4>
    <p style="font-size:11px;color:var(--muted);margin:6px 0 10px">الموقع شغال من غيره. لو عايز ردود مفتوحة على أي موضوع: aistudio.google.com/apikey → Create API key → الصقه هنا. بيتحفظ على جهازك بس.</p>
    <div class="row">
      <input type="text" id="keyInline" placeholder="AIza..." style="flex:1;min-width:200px;direction:ltr">
      <button class="primary" id="keySave">حفظ وتشغيل</button>
    </div>
    <p id="keyMsg2" style="margin-top:8px;font-size:11px;color:var(--green)"></p>
  </div>`}

  <div class="section-head"><h3>اختار المساعد</h3><span class="chip">كل واحد متخصص في حاجة</span></div>
  <div class="card" style="margin-bottom:14px">
    <div class="row">
      ${AGENTS.map(a => `<button class="ghost agent-chip" data-agent="${a.id}" style="${(store.data.agent || 'tutor') === a.id ? 'background:rgba(149,101,255,.25);border-color:rgba(174,140,255,.6);color:#fff' : ''}">${a.ic} ${a.n}</button>`).join('')}
    </div>
  </div>

  <div class="ai-box" style="min-height:320px;display:flex;flex-direction:column">
    <div class="ai-heading">
      <div class="card-icon">✦</div>
      <div><strong>TEMON AI — ${(AGENTS.find(a => a.id === (store.data.agent || 'tutor')) || AGENTS[0]).n}</strong><small>${key ? 'جاهز' : 'مش متصل'}</small></div>
      ${key ? '<button class="ghost" id="clearChat" style="margin-right:auto;padding:6px 12px;font-size:10px">مسح المحادثة</button>' : ''}
    </div>
    <div id="chatLog" style="flex:1;overflow-y:auto;max-height:52vh;display:flex;flex-direction:column;gap:9px;margin-bottom:12px"></div>
    <div class="ai-input">
      <input id="aiInput" placeholder="اكتب سؤالك... (شغال من غير مفتاح)">
      <button id="sendBtn">➤</button>
    </div>
  </div>

  <div class="section-head"><h3>جرّب تسأل</h3></div>
  <div class="card">
    ${['اشرحلي Present Perfect ببساطة', 'اديني ١٠ كلمات شغل في الانترفيو', 'صحح الجملة: I have went to Cairo', 'إزاي أرد على Tell me about yourself؟', 'اعملي خطة مذاكرة إنجليزي ساعة كل يوم'].map(t => `<div class="task"><div>${t}</div></div>`).join('')}
  </div>`;

  const log = $('#chatLog');
  const input = $('#aiInput');
  const btn = $('#sendBtn');

  if ($('#keySave')) {
    $('#keySave').addEventListener('click', () => {
      const v = $('#keyInline').value.trim();
      if (!v) return;
      store.data.geminiKey = v;
      store.save();
      renderAI();
    });
  }

  $$('[data-agent]').forEach(b => b.addEventListener('click', () => {
    store.data.agent = b.dataset.agent;
    store.save();
    renderAI();
  }));

  const bubble = (role, text) => {
    const d = document.createElement('div');
    d.style.cssText = role === 'user'
      ? 'align-self:flex-start;background:rgba(149,101,255,.22);border:1px solid rgba(174,140,255,.35);padding:10px 13px;border-radius:14px 14px 14px 4px;font-size:12px;line-height:2;max-width:88%;white-space:pre-wrap'
      : 'align-self:flex-end;background:rgba(255,255,255,.05);border:1px solid rgba(174,140,255,.16);padding:10px 13px;border-radius:14px 14px 4px 14px;font-size:12px;line-height:2;max-width:88%;white-space:pre-wrap';
    d.textContent = text;
    log.appendChild(d);
    log.scrollTop = log.scrollHeight;
    return d;
  };

  if (!store.data.chat) store.data.chat = [];
  store.data.chat.forEach(m => bubble(m.role, m.text));

  if ($('#clearChat')) $('#clearChat').addEventListener('click', () => {
    store.data.chat = []; store.save(); renderAI();
  });

  const ask = async () => {
    const text = input.value.trim();
    if (!text) return;
    input.value = '';
    store.data.chat.push({ role: 'user', text });
    bubble('user', text);
    const wait = bubble('ai', '...');
    btn.disabled = true;

    const ag = AGENTS.find(a => a.id === (store.data.agent || 'tutor')) || AGENTS[0];
    const cp2 = courseProgress();
    const sys = ag.p + `

معلومات عن صاحبك من بيانات الموقع: اسمه أحمد، طالب نظم معلومات أعمال، مستواه في الإنجليزي A2 وهدفه B1، خلّص ${cp2.done} من ${cp2.total} أيام في الكورس، وعنده ${store.data.tasks.filter(t => !t.done).length} مهمة مفتوحة.
قواعد عامة: اتكلم مصري بسيط ومباشر. متطولش من غير داعي. استخدم أسطر عادية مش ماركداون كتير.`;

    const history = store.data.chat.slice(-10).map(m => ({
      role: m.role === 'user' ? 'user' : 'model',
      parts: [{ text: m.text }]
    }));

    try {
      const res = await fetch('https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent?key=' + encodeURIComponent(store.data.geminiKey), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: sys }] },
          contents: history,
          generationConfig: { temperature: 0.7, maxOutputTokens: 900 }
        })
      });
      const data = await res.json();
      if (data.error) throw new Error(data.error.message || 'خطأ من جوجل');
      const out = (data.candidates?.[0]?.content?.parts || []).map(p => p.text).filter(Boolean).join('\n').trim();
      wait.textContent = out || 'مفيش رد. جرّب تاني.';
      store.data.chat.push({ role: 'ai', text: wait.textContent });
      store.save();
    } catch (e) {
      const local = localAnswer(text, ag.id);
      wait.textContent = local;
      store.data.chat.push({ role: 'ai', text: local });
      store.save();
    }
    btn.disabled = false;
    log.scrollTop = log.scrollHeight;
  };

  if (btn) {
    btn.addEventListener('click', ask);
    input.addEventListener('keydown', e => { if (e.key === 'Enter') ask(); });
  }
}

function renderLab() {
  view.innerHTML = `
  ${pageHead('المختبر البرمجي', 'أكواد جاهزة للنسخ. دوس Copy وحطها في مشروعك.')}
  ${SNIPPETS.map((s, i) => `
    <div class="code">
      <header><span>${s.t} · ${s.l}</span><button data-copy="${i}">Copy</button></header>
      <pre>${esc(s.c)}</pre>
    </div>`).join('')}`;

  $$('[data-copy]').forEach(b => b.addEventListener('click', () => {
    const txt = SNIPPETS[+b.dataset.copy].c;
    navigator.clipboard.writeText(txt).then(() => {
      b.textContent = '✓ اتنسخ';
      setTimeout(() => b.textContent = 'Copy', 1500);
    });
  }));
}

function renderLibrary() {
  view.innerHTML = `
  ${pageHead('المكتبة', 'كتب تستاهل وقتك — مقسومة: إنجليزي، أمن، دين، إنتاجية.')}
  <div class="card">
    ${LIBRARY.map(b => `
      <div class="book">
        <div class="b-ic">${b.i}</div>
        <div><b>${b.t}</b><small>${b.a} — ${b.n}</small></div>
      </div>`).join('')}
  </div>`;
}

function renderIdeas() {
  view.innerHTML = `
  ${pageHead('الأفكار والمعرفة', 'أفكار مشاريع تقدر تبدأها بمستواك الحالي.')}
  <section class="cards">
    ${IDEAS.map(i => `
      <article class="card">
        <div class="card-top"><div class="card-icon">◈</div><span class="tag">${i.tag}</span></div>
        <h4>${i.t}</h4><p>${i.d}</p>
      </article>`).join('')}
  </section>`;
}

function renderGoals() {
  view.innerHTML = `
  ${pageHead('خططي وأهدافي', 'عدّل النسبة كل ما تتقدم. الرقم بيتحفظ.')}
  <div class="card" id="goalsList">
    ${store.data.goals.map((g, i) => {
      const pct = Math.min(100, Math.round(g.now / g.target * 100));
      return `<div style="padding:12px 0;border-bottom:1px solid var(--border)">
        <div class="bar-top"><span>${esc(g.t)}</span><span>${g.now} / ${g.target}</span></div>
        <div class="progress" style="margin:6px 0"><span style="width:${pct}%"></span></div>
        <div class="row" style="margin-top:6px">
          <button class="ghost" data-ginc="${i}">+ تقدّم</button>
          <span class="chip">${pct}%</span>
        </div>
      </div>`;
    }).join('')}
  </div>
  <div class="card" style="margin-top:14px">
    <h4>هدف جديد</h4>
    <div class="row" style="margin-top:10px">
      <input type="text" id="goalTitle" placeholder="اسم الهدف">
      <input type="number" id="goalTarget" placeholder="الهدف الرقمي" value="100" style="width:130px">
      <button class="primary" id="addGoal">ضيف</button>
    </div>
  </div>`;

  $$('[data-ginc]').forEach(b => b.addEventListener('click', () => {
    const g = store.data.goals[+b.dataset.ginc];
    g.now = Math.min(g.target, g.now + Math.max(1, Math.round(g.target * 0.05)));
    store.save(); renderGoals();
  }));
  $('#addGoal').addEventListener('click', () => {
    const t = $('#goalTitle').value.trim();
    const target = +$('#goalTarget').value || 100;
    if (!t) return;
    store.data.goals.push({ t, target, now: 0 });
    store.save(); renderGoals();
  });
}

function renderTasks() {
  const tasks = store.data.tasks;
  view.innerHTML = `
  ${pageHead('المهام والتقويم', 'المهام بتتحفظ في المتصفح، وبتفضل موجودة لما ترجع.')}
  <div class="card">
    <div class="row">
      <input type="text" id="newTask" placeholder="مهمة جديدة..." style="flex:1;min-width:180px">
      <button class="primary" id="addTask">ضيف</button>
    </div>
    <div style="margin-top:14px">
      ${tasks.length ? tasks.map((t, i) => `
        <div class="task ${t.done ? 'done' : ''}">
          <input type="checkbox" data-toggle="${i}" ${t.done ? 'checked' : ''}>
          <div>${esc(t.title)}</div>
          <button data-del="${i}">✕</button>
        </div>`).join('') : '<div class="empty">مفيش مهام لسه. ابدأ بواحدة صغيرة.</div>'}
    </div>
    <div class="bar-top" style="margin-top:14px">
      <span>خلصت ${tasks.filter(t => t.done).length} من ${tasks.length}</span>
      <span>${tasks.length ? Math.round(tasks.filter(t => t.done).length / tasks.length * 100) : 0}%</span>
    </div>
  </div>`;

  $('#addTask').addEventListener('click', () => {
    const v = $('#newTask').value.trim(); if (!v) return;
    store.data.tasks.unshift({ title: v, done: false });
    store.save(); logEvent('أضفت مهمة: ' + v, '➕'); renderTasks();
  });
  $('#newTask').addEventListener('keydown', e => { if (e.key === 'Enter') $('#addTask').click(); });
  $$('[data-toggle]').forEach(c => c.addEventListener('change', e => {
    store.data.tasks[+e.target.dataset.toggle].done = e.target.checked;
    store.save();
    if (e.target.checked) { addXP(5); logEvent('خلصت مهمة', '✅'); }
    renderTasks();
  }));
  $$('[data-del]').forEach(b => b.addEventListener('click', () => {
    store.data.tasks.splice(+b.dataset.del, 1);
    store.save(); renderTasks();
  }));
}

function renderProjects() {
  view.innerHTML = `
  ${pageHead('مشاريعي', 'كل اللي شغال عليه دلوقتي وحالته الحقيقية.')}
  <section class="cards">
    ${PROJECTS.map(p => `
      <article class="card">
        <div class="card-top"><div class="card-icon">◫</div><span class="tag">${p.s}</span></div>
        <h4>${p.t}</h4><p>${p.d}</p>
        <div class="progress"><span style="width:${p.p}%"></span></div>
        <div class="progress-text"><span>التقدم</span><span>${p.p}%</span></div>
        ${p.u ? `<div class="row" style="margin-top:10px"><a class="ghost" href="${p.u}" target="_blank" style="text-decoration:none">افتح</a></div>` : ''}
      </article>`).join('')}
  </section>`;
}


function renderWork() {
  view.innerHTML = `
  ${pageHead('إنجليزي الشغل', 'المصطلحات، الأسئلة، والجمل اللي هتحتاجها في أي انترفيو أو شغل.')}

  <div class="note">القاعدة: الإنجليزي في الشغل مش عن الكلمات الصعبة — عن الوضوح. جملة قصيرة صح أحسن من جملة طويلة غلط.</div>

  <div class="section-head"><h3>المسميات الوظيفية</h3><span class="chip">${WORK.titles.length} مسمى</span></div>
  <div class="card"><div class="words">
    ${WORK.titles.map(t => `<div class="word"><b dir="ltr">${t[0]}</b><span>${t[1]}</span></div>`).join('')}
  </div></div>

  <div class="section-head"><h3>كلمات الشغل</h3><span class="chip">${WORK.words.length} كلمة</span></div>
  <div class="card"><div class="words">
    ${WORK.words.map(t => `<div class="word"><b dir="ltr">${t[0]}</b><span>${t[1]}</span></div>`).join('')}
  </div></div>

  <div class="section-head"><h3>أسئلة الانترفيو</h3><span class="chip">${WORK.interview.length} سؤال</span></div>
  ${WORK.interview.map((q, i) => `
    <div class="day" id="iq-${i}">
      <div class="day-head" data-iq="${i}">
        <div class="day-num">${i + 1}</div>
        <div><h4 dir="ltr" style="text-align:right">${q.q}</h4><small>${q.ar}</small></div>
        <div class="chk">إجابة</div>
      </div>
      <div class="day-body">
        <h5>إجابة نموذجية</h5>
        <div class="ex">${q.a}</div>
        <h5>نصيحة</h5>
        <p>${q.tip}</p>
      </div>
    </div>`).join('')}

  <div class="section-head"><h3>جمل جاهزة</h3></div>
  ${WORK.phrases.map(p => `
    <div class="card" style="margin-bottom:12px">
      <h4>${p.t}</h4>
      ${p.items.map(i => `<div class="task"><div style="line-height:2">${i}</div></div>`).join('')}
    </div>`).join('')}
  
  <div class="section-head"><h3>فيديوهات الشغل</h3><span class="chip">${WORK_VIDEOS.length} فيديو</span></div>
  <div class="card">
    ${WORK_VIDEOS.map(v => `
      <div class="row" style="justify-content:space-between;align-items:flex-start;gap:10px;padding:9px 0;border-bottom:1px solid rgba(174,140,255,.1)">
        <div style="flex:1"><b style="font-size:12.5px;display:block">${v.t}</b><small style="font-size:10.5px;color:#8d84ad">${v.d}</small></div>
        <button class="ghost" data-wvid="${v.id}">▶ شغّل</button>
      </div>`).join('')}
    <div id="workVid"></div>
  </div>
`;

  $$('[data-iq]').forEach(h => h.addEventListener('click', () => {
    h.parentElement.classList.toggle('open');
    $$('.reveal', h.parentElement).forEach(el => el.classList.add('in'));
  }));

  $$('[data-wvid]').forEach(b => b.addEventListener('click', () => {
    const box = document.getElementById('workVid');
    if (!box) return;
    box.innerHTML = '<div style="position:relative;padding-top:56.25%;border-radius:12px;overflow:hidden;margin-top:10px"><iframe src="https://www.youtube.com/embed/' + b.dataset.wvid + '?rel=0" style="position:absolute;inset:0;width:100%;height:100%;border:0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe></div>';
    box.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }));
}


/* ============================ النطق ============================ */
let VOICE = null;
function pickVoice() {
  if (!('speechSynthesis' in window)) return;
  const vs = speechSynthesis.getVoices();
  VOICE = vs.find(v => /en[-_]US/i.test(v.lang) && /female|samantha|zira|google us/i.test(v.name))
       || vs.find(v => /en[-_]US/i.test(v.lang))
       || vs.find(v => /^en/i.test(v.lang)) || null;
}
if ('speechSynthesis' in window) {
  pickVoice();
  speechSynthesis.onvoiceschanged = pickVoice;
}
function speak(text, rate) {
  if (!('speechSynthesis' in window)) { alert('المتصفح ده مش بيدعم النطق. جرّب Chrome.'); return; }
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = 'en-US';
  u.rate = rate || 0.88;
  if (VOICE) u.voice = VOICE;
  speechSynthesis.speak(u);
}
function speakBtn(text) {
  return `<button class="spk" data-say="${esc(text)}" title="اسمع">🔊</button>`;
}

/* ============================ المفردات ============================ */
function renderVocab() {
  view.innerHTML = `
  ${pageHead('المفردات', THEMES.length + ' موضوع، كل كلمة ليها نطق. دوس 🔊 وكرّر بصوت عالي.')}
  <div class="note">الطريقة اللي بتفرق: اسمع الكلمة → قولها بصوت عالي → اكتبها. التلاتة مع بعض بتثبّت الكلمة في دماغك.</div>
  <section class="cards">
    ${THEMES.map(t => `
      <article class="card" data-theme="${t.id}" style="cursor:pointer">
        <div class="card-top"><div class="card-icon">${t.ic}</div><span class="tag">${t.w.length} كلمة</span></div>
        <h4>${t.t}</h4>
        <p>دوس تفتح الكلمات وتسمعها.</p>
      </article>`).join('')}
  </section>
  <div id="themeBox"></div>`;

  $$('[data-theme]').forEach(c => c.addEventListener('click', () => openTheme(c.dataset.theme)));
}

function openTheme(id) {
  const th = THEMES.find(t => t.id === id);
  const box = $('#themeBox');
  box.innerHTML = `
  <div class="section-head"><h3>${th.ic} ${th.t}</h3><a id="closeTheme">اقفل ←</a></div>
  <div class="card">
    <div class="row" style="margin-bottom:12px">
      <button class="ghost" id="playAll">▶ اسمعهم كلهم</button>
    </div>
    <div class="words">
      ${th.w.map(w => `<div class="word"><b dir="ltr">${w[0]} ${speakBtn(w[0])}</b><span>${w[1]}</span></div>`).join('')}
    </div>
  </div>
  ${(typeof THEME_VIDEOS !== 'undefined' && THEME_VIDEOS[th.id]) ? `
  <div class="card" style="margin-top:14px">
    <h4>🎬 فيديو الموضوع</h4>
    ${THEME_VIDEOS[th.id].map(v => `
      <div class="row" style="justify-content:space-between;align-items:center;gap:10px;padding:6px 0">
        <small style="font-size:11.5px;color:#cdc6e4">${v.t}</small>
        <button class="ghost" data-tvid="${v.id}">▶ شغّل</button>
      </div>`).join('')}
    <div id="themeVid"></div>
  </div>` : ''}`;
  box.scrollIntoView({ behavior: 'smooth', block: 'start' });
  bindSpeak(box);
  $('#closeTheme').addEventListener('click', () => box.innerHTML = '');
  $$('[data-tvid]').forEach(b => b.addEventListener('click', () => {
    const box = $('#themeVid');
    box.innerHTML = `<div style="position:relative;padding-top:56.25%;border-radius:12px;overflow:hidden;margin-top:10px">
      <iframe src="https://www.youtube.com/embed/${b.dataset.tvid}?rel=0" style="position:absolute;inset:0;width:100%;height:100%;border:0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
    </div>`;
    box.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }));
  $('#playAll').addEventListener('click', () => {
    let i = 0;
    const next = () => {
      if (i >= th.w.length) return;
      speak(th.w[i][0]);
      i++;
      setTimeout(next, 1400);
    };
    next();
  });
}

function bindSpeak(root) {
  $$('[data-say]', root || document).forEach(b => {
    if (b.dataset.bound) return;
    b.dataset.bound = '1';
    b.addEventListener('click', (e) => { e.stopPropagation(); speak(b.dataset.say); });
  });
}

/* ============================ القراءة والترجمة ============================ */
function renderReading() {
  view.innerHTML = `
  ${pageHead('القراءة والترجمة', '٤ مقاطع. اقرا، اسمع، ترجم، وبعدها شوف الترجمة.')}
  ${READING.map((r, i) => `
    <div class="day" id="rd-${i}">
      <div class="day-head" data-rd="${i}">
        <div class="day-num">${i + 1}</div>
        <div><h4 dir="ltr" style="text-align:right">${r.t}</h4><small>${r.ar} — مستوى ${r.lvl}</small></div>
        <div class="chk">افتح</div>
      </div>
      <div class="day-body">
        <div class="row" style="margin:10px 0">
          <button class="ghost" data-read="${i}">▶ اسمع المقطع</button>
          <button class="ghost" data-tr="${i}">اعرض الترجمة</button>
        </div>
        <div class="ex" style="line-height:2.2;font-size:12px">${r.text}</div>
        <h5>كلمات مهمة</h5>
        <div class="words">
          ${r.gl.map(g => `<div class="word"><b dir="ltr">${g[0]} ${speakBtn(g[0])}</b><span>${g[1]}</span></div>`).join('')}
        </div>
        <h5>أسئلة</h5>
        <ul>${r.q.map(q => `<li>${q}</li>`).join('')}</ul>
        <div id="tr-${i}" style="display:none">
          <h5>الترجمة</h5>
          <p style="line-height:2.2">${r.tr}</p>
        </div>
      </div>
    </div>`).join('')}`;

  $$('[data-rd]').forEach(h => h.addEventListener('click', () => {
    h.parentElement.classList.toggle('open');
    $$('.reveal', h.parentElement).forEach(el => el.classList.add('in'));
  }));
  $$('[data-read]').forEach(b => b.addEventListener('click', () => speak(READING[+b.dataset.read].text, 0.85)));
  $$('[data-tr]').forEach(b => b.addEventListener('click', () => {
    const el = $('#tr-' + b.dataset.tr);
    el.style.display = el.style.display === 'none' ? 'block' : 'none';
  }));
  bindSpeak();
}

/* ============================ الاختبارات ============================ */
function renderTests() {
  view.innerHTML = `
  ${pageHead('الاختبارات', 'استهجاء، كتابة، وسرعة. كل واحد بيقيس حاجة مختلفة.')}

  <div class="section-head"><h3>✍️ اختبار الاستهجاء</h3><span class="chip">اسمع واكتب</span></div>
  <div class="card">
    <p style="font-size:11.5px;color:var(--muted);margin-bottom:10px">هتسمع كلمة، اكتبها صح. الكلمة من كل المواضيع.</p>
    <div class="row">
      <button class="ghost" id="spPlay">🔊 اسمع الكلمة</button>
      <input type="text" id="spInput" placeholder="اكتب الكلمة" style="flex:1;min-width:160px;direction:ltr">
      <button class="primary" id="spCheck">تحقق</button>
    </div>
    <p id="spMsg" style="margin-top:10px;font-size:12px"></p>
    <p style="margin-top:8px;font-size:11px;color:var(--muted)">نتيجتك: <span id="spScore">0</span> صح من <span id="spTotal">0</span></p>
  </div>

  <div class="section-head"><h3>✏️ اختبار الكتابة (عربي ← إنجليزي)</h3><span class="chip">${WRITING.length} جملة</span></div>
  <div class="card">
    <p id="wrPrompt" style="font-size:14px;line-height:2;margin-bottom:12px"></p>
    <div class="row">
      <input type="text" id="wrInput" placeholder="اكتب بالإنجليزي" style="flex:1;min-width:200px;direction:ltr">
      <button class="primary" id="wrCheck">تحقق</button>
      <button class="ghost" id="wrShow">وريني الإجابة</button>
      <button class="ghost" id="wrNext">التالي ←</button>
    </div>
    <p id="wrMsg" style="margin-top:10px;font-size:12px;line-height:2"></p>
  </div>

  <div class="section-head"><h3>⚡ اختبار السرعة</h3><span class="chip">دقيقة واحدة</span></div>
  <div class="card">
    <div class="row" style="margin-bottom:10px">
      <button class="ghost" id="spdEn">إنجليزي</button>
      <button class="ghost" id="spdAr">عربي</button>
      <span class="chip" id="spdTimer">٦٠ ثانية</span>
    </div>
    <div class="ex" id="spdText" style="line-height:2.2">اختار لغة وابدأ.</div>
    <textarea id="spdInput" placeholder="ابدأ الكتابة هنا..." style="width:100%;min-height:120px;margin-top:10px;background:rgba(10,8,20,.85);border:1px solid var(--border);border-radius:11px;padding:12px;color:#fff;font-size:12px;outline:0;direction:ltr;text-align:left"></textarea>
    <p id="spdResult" style="margin-top:10px;font-size:12px;color:var(--light)"></p>
  </div>`;

  bindTests();
}

function norm(s) {
  return String(s).toLowerCase().replace(/[.,!?;:'"’]/g, '').replace(/\s+/g, ' ').trim();
}

function bindTests() {
  bindSpeak();

  /* --- استهجاء --- */
  const allWords = THEMES.flatMap(t => t.w.map(w => w[0]));
  let cur = '', score = 0, total = 0;
  const nextWord = () => {
    cur = allWords[Math.floor(Math.random() * allWords.length)];
    $('#spMsg').textContent = '';
    $('#spInput').value = '';
    speak(cur, 0.8);
  };
  $('#spPlay').addEventListener('click', () => speak(cur, 0.8));
  $('#spCheck').addEventListener('click', () => {
    const v = norm($('#spInput').value);
    if (!v) return;
    total++;
    if (v === norm(cur)) {
      score++;
      $('#spMsg').style.color = 'var(--green)';
      $('#spMsg').textContent = '✓ صح';
      setTimeout(nextWord, 700);
    } else {
      $('#spMsg').style.color = 'var(--red)';
      $('#spMsg').textContent = '✗ الصح: ' + cur;
      setTimeout(nextWord, 1600);
    }
    $('#spScore').textContent = score;
    $('#spTotal').textContent = total;
  });
  $('#spInput').addEventListener('keydown', e => { if (e.key === 'Enter') $('#spCheck').click(); });
  nextWord();

  /* --- كتابة --- */
  let wi = 0;
  const showW = () => {
    $('#wrPrompt').textContent = WRITING[wi][0];
    $('#wrInput').value = '';
    $('#wrMsg').textContent = '';
  };
  showW();
  $('#wrCheck').addEventListener('click', () => {
    const v = norm($('#wrInput').value);
    const target = norm(WRITING[wi][1]);
    const words = target.split(' ');
    const got = v.split(' ');
    const hit = words.filter(w => got.includes(w)).length;
    const pct = Math.round(hit / words.length * 100);
    const msg = $('#wrMsg');
    if (v === target) { msg.style.color = 'var(--green)'; msg.textContent = '✓ ممتاز، صح بالظبط.'; }
    else if (pct >= 70) { msg.style.color = 'var(--light)'; msg.textContent = `قريب جدًا (${pct}%). الصح: ${WRITING[wi][1]}`; }
    else { msg.style.color = 'var(--red)'; msg.textContent = `محتاج شغل (${pct}%). الصح: ${WRITING[wi][1]}`; }
  });
  $('#wrShow').addEventListener('click', () => {
    $('#wrMsg').style.color = 'var(--light)';
    $('#wrMsg').textContent = WRITING[wi][1];
  });
  $('#wrNext').addEventListener('click', () => { wi = (wi + 1) % WRITING.length; showW(); });

  /* --- سرعة --- */
  let timer = null, left = 60, startText = '';
  const startSpeed = (lang) => {
    clearInterval(timer);
    left = 60; startText = SPEED[lang];
    $('#spdText').textContent = startText;
    $('#spdText').style.direction = lang === 'ar' ? 'rtl' : 'ltr';
    $('#spdInput').style.direction = lang === 'ar' ? 'rtl' : 'ltr';
    $('#spdInput').value = '';
    $('#spdInput').focus();
    $('#spdResult').textContent = '';
    $('#spdTimer').textContent = '٦٠ ثانية';
    timer = setInterval(() => {
      left--;
      $('#spdTimer').textContent = left + ' ثانية';
      if (left <= 0) {
        clearInterval(timer);
        const typed = $('#spdInput').value.trim();
        const words = typed ? typed.split(/\s+/).length : 0;
        const target = startText.split(/\s+/);
        const got = typed.split(/\s+/);
        let correct = 0;
        for (let i = 0; i < Math.min(target.length, got.length); i++) if (target[i] === got[i]) correct++;
        const acc = got.length ? Math.round(correct / got.length * 100) : 0;
        $('#spdResult').textContent = `سرعتك: ${words} كلمة في الدقيقة — دقة ${acc}%`;
      }
    }, 1000);
  };
  $('#spdEn').addEventListener('click', () => startSpeed('en'));
  $('#spdAr').addEventListener('click', () => startSpeed('ar'));
}

/* ============================ القواعد من الأول ============================ */
function renderBasics() {
  view.innerHTML = `
  ${pageHead('القواعد من الأول', 'خمس قواعد لو مش ثابتين، كل اللي بعدهم هيتهز.')}
  ${BASICS.map((b, i) => `
    <div class="day ${i === 0 ? 'open' : ''}">
      <div class="day-head" data-bs="${i}">
        <div class="day-num">${i + 1}</div>
        <div><h4>${b.t}</h4><small>${b.d}</small></div>
        <div class="chk">افتح</div>
      </div>
      <div class="day-body">
        <ul>${b.r.map(x => `<li>${x}</li>`).join('')}</ul>
        <h5>أمثلة</h5>
        ${b.e.map(x => `<div class="ex">${x} ${speakBtn(x.replace(/<[^>]+>/g, ''))}</div>`).join('')}
        <div class="note">${b.n}</div>
      </div>
    </div>`).join('')}`;
  $$('[data-bs]').forEach(h => h.addEventListener('click', () => {
    h.parentElement.classList.toggle('open');
    $$('.reveal', h.parentElement).forEach(el => el.classList.add('in'));
  }));
  bindSpeak();
}


/* ============================ المسارات التقنية ============================ */

const TRACKS = {
  cyber: {
    t: 'Cyber Security', ic: '🛡', d: '٦ مراحل بالترتيب. كل مرحلة بتبني على اللي قبلها، ومفيش مرحلة بتتخطى.',
    mods: [
      { t: '١. أساسيات الشبكات', ic: '🌐', lessons: [
        { t: 'إزاي الإنترنت بيشتغل', b: 'الإنترنت شبكة شبكات. لما تفتح موقع، اسمه بيتحول لرقم IP عن طريق DNS، وبعدها المتصفح بيكلم السيرفر على بورت ٤٤٣ (HTTPS) ويطلب الصفحة. الفهم ده أساس كل حاجة بعدها.' },
        { t: 'IP و Ports', b: 'الـ IP عنوان الجهاز (زي 192.168.1.1)، والـ Port رقم الشباك جوه الجهاز. الويب 80/443، SSH 22، DNS 53، FTP 21. لو عرفت البورت المفتوح، عرفت الخدمة اللي شغالة.' },
        { t: 'TCP vs UDP', b: 'TCP بيضمن الوصول بالترتيب (زي تحميل ملف)، UDP أسرع ومش بيضمن (زي الفيديو والمكالمات). الفرق ده بيحدد شكل الهجوم والدفاع.' },
        { t: 'أداة عملية: ping و tracert', b: 'ping بيقيس الوصول، tracert بيوريك المسار. جربهم على موقع تعرفه من CMD.', c: 'ping google.com\ntracert google.com\nnslookup google.com' }
      ]},
      { t: '٢. لينكس', ic: '🐧', lessons: [
        { t: 'الملفات والمسارات', b: 'كل حاجة في لينكس ملف. / الجذر، ~ بيت المستخدم، /etc الإعدادات، /var/log السجلات. أهم أمرين هتستخدمهم: ls و cd.', c: 'ls -la\ncd /var/log\ntail -n 50 syslog' },
        { t: 'الصلاحيات', b: 'كل ملف له مالك وصلاحيات: r قراية، w كتابة، x تنفيذ. chmod بيغيّرها و chown بيغيّر المالك. فهمها مهم جدًا لأن أغلب ثغرات لينكس من صلاحيات غلط.', c: 'chmod 644 file.txt\nchmod +x script.sh\nchown user:user file.txt' },
        { t: 'العمليات', b: 'ps بيوريك العمليات، top بيرتبها بالمعالج، kill بيوقفها. لو فيه عملية بتاكل الجهاز، ده أول مكان تبص فيه.', c: 'ps aux | grep python\ntop\nkill -9 1234' },
        { t: 'bash للمبتدئين', b: 'الشل لغة. تقدر تعمل حلقات وشروط وتخزن نتايج. ده اللي بيخليك تعمل سكربتات أتمتة.', c: 'for f in *.txt; do\n  echo "file: $f"\ndone' }
      ]},
      { t: '٣. أمن الويب — OWASP', ic: '🕸', lessons: [
        { t: 'Injection (SQL)', b: 'لما الموقع يحط مدخلات المستخدم جوه استعلام SQL من غير تنقية، حد يقدر يقرا أو يمسح قاعدة البيانات. الحل: Prepared Statements، ومش بناء الاستعلام بـ string concatenation.', c: "-- غلط\nSELECT * FROM users WHERE name = '\" + input + \"';\n\n-- صح (parameterized)\nSELECT * FROM users WHERE name = ?;" },
        { t: 'XSS', b: 'حقن جافاسكريبت في صفحة يشوفها غيرك. بيحصل لما الموقع يطبع مدخل المستخدم كـ HTML. الحل: escaping للمخرجات و Content-Security-Policy.' },
        { t: 'Broken Access Control', b: 'المستخدم يوصل لحاجة مش بتاعته لأنه بيتغير ID في الرابط (IDOR). الحل: كل طلب يتحقق من الصلاحية على السيرفر، مش في الواجهة.' },
        { t: 'تمرين عملي', b: 'نزّل OWASP Juice Shop وشغّله محليًا، وحاول تلاقي ٣ ثغرات. ده أفضل تمرين للمبتدئين لأن كل حاجة فيه قانونية.' }
      ]},
      { t: '٤. التشفير', ic: '🔐', lessons: [
        { t: 'تشفير متماثل وغير متماثل', b: 'المتماثل مفتاح واحد (AES) وسريع. غير المتماثل مفتاحين عام وخاص (RSA) وبتبني عليه HTTPS. HTTPS = TLS بيستخدم الاتنين مع بعض.' },
        { t: 'الهاش', b: 'الهاش دالة اتجاه واحد: SHA-256 بتحول أي بيانات لبصمة ثابتة. بتستخدم في كلمات السر والتوقيعات. مفيش رجوع، وعشان كده بنخزن الهاش مش الباسورد.' },
        { t: 'كلمات السر', b: 'التخزين الصح: bcrypt أو argon2 مع salt. التخزين الغلط: MD5 أو SHA1 من غير salt — بيتكسر في ثواني.' }
      ]},
      { t: '٥. اختبار الاختراق الأخلاقي', ic: '🎯', lessons: [
        { t: 'المراحل الخمس', b: 'Recon (جمع معلومات) → Scanning (بورتات وخدمات) → Exploitation (استغلال) → Post-exploitation (الوصول الأعمق) → Reporting (التقرير). التقرير هو اللي بيتدفع فيه فلوس.' },
        { t: 'أدوات أساسية', b: 'Nmap للمسح، Burp Suite لاعتراض طلبات الويب، Wireshark لتحليل الباكتس، Metasploit للاستغلال. اتعلمهم بالترتيب ده.', c: 'nmap -sV -sC target.com\nnmap -p- target.com' },
        { t: 'القانون والأخلاق', b: 'أي اختبار على نظام مش بتاعك من غير إذن مكتوب = جريمة. التدريب بيبقى على منصات زي TryHackMe و HackTheBox أو أجهزتك.' }
      ]},
      { t: '٦. خطة ٩٠ يوم', ic: '📅', lessons: [
        { t: 'الشهر ١', b: 'شبكات + لينكس + TryHackMe Pre Security. ساعة يوميًا.' },
        { t: 'الشهر ٢', b: 'OWASP Top 10 على PortSwigger Academy + بناء تطبيق صغير وتأمينه.' },
        { t: 'الشهر ٣', b: 'Jr Penetration Tester path + كتابة تقرير اختبار كامل كتدريب.' }
      ]}
    ]
  },

  python: {
    t: 'Python', ic: '🐍', d: '٨ دروس من الصفر لحد بناء أدوات حقيقية. كل درس فيه كود تشغله.',
    mods: [
      { t: '١. الأساسيات', ic: '⌨️', lessons: [
        { t: 'المتغيرات والأنواع', b: 'المتغير صندوق بيحمل قيمة. الأنواع الأساسية: نص str، رقم صحيح int، عشري float، صح/غلط bool.', c: "name = 'Ahmed'\nage = 19\nheight = 1.75\nis_student = True\nprint(name, age)" },
        { t: 'الشروط', b: 'if بتشتغل لو الشرط صح، elif لو الأول غلط والتاني صح، else لو كلهم غلط. المسافات البادئة إجبارية في بايثون.', c: "score = 75\nif score >= 90:\n    print('ممتاز')\nelif score >= 70:\n    print('جيد')\nelse:\n    print('محتاج تحسين')" },
        { t: 'الحلقات', b: 'for بتمر على مجموعة، while بتفضل تلف طول ما الشرط صح. break بتوقف، continue بتتخطى الدورة.', c: "for i in range(1, 6):\n    print(i)\n\nn = 0\nwhile n < 3:\n    n += 1" }
      ]},
      { t: '٢. الدوال والمجموعات', ic: '🧩', lessons: [
        { t: 'الدوال', b: 'الدالة بتجمع كود تقدر تستخدمه أكتر من مرة. بتاخد مدخلات (parameters) وبترجع قيمة (return).', c: "def greet(name):\n    return 'Hello ' + name\n\nprint(greet('Ahmed'))" },
        { t: 'القوائم والقواميس', b: 'list مجموعة مرتبة [1,2,3]، dict مفاتيح وقيم {key: value}. دول أكثر حاجتين هتستخدمهم.', c: "tasks = ['study', 'code']\ntasks.append('sleep')\n\nuser = {'name': 'Ahmed', 'age': 19}\nprint(user['name'])" }
      ]},
      { t: '٣. الملفات والأخطاء', ic: '📄', lessons: [
        { t: 'قراءة وكتابة ملف', b: 'with بتقفل الملف لوحدها حتى لو حصل خطأ. encoding مهم للعربي.', c: "with open('notes.txt', 'w', encoding='utf-8') as f:\n    f.write('مرحبا')\n\nwith open('notes.txt', encoding='utf-8') as f:\n    print(f.read())" },
        { t: 'try / except', b: 'الكود اللي ممكن يفشل بنحطه في try، ولو فشل بنمسك الخطأ في except بدل ما البرنامج يقع.', c: "try:\n    x = int('abc')\nexcept ValueError:\n    print('ده مش رقم')" }
      ]},
      { t: '٤. مشروع عملي', ic: '🚀', lessons: [
        { t: 'أداة تنظيم ملفات', b: 'سكربت بيقرا فولدر ويرتب الملفات في مجلدات حسب النوع. مشروع صغير بيجمع كل اللي اتعلمته.', c: "import os, shutil\n\nsrc = 'downloads'\nfor f in os.listdir(src):\n    if f.endswith('.pdf'):\n        os.makedirs('pdfs', exist_ok=True)\n        shutil.move(os.path.join(src, f), 'pdfs')" },
        { t: 'API وطلبات', b: 'requests بتخليك تكلم أي API. جرّب API عام زي quotes، واطبع النتيجة.', c: "import requests\nr = requests.get('https://api.quotable.io/random')\nprint(r.json()['content'])" }
      ]}
    ]
  },



  writing: {
    t: 'تعلّم الكتابة', ic: '✍️', d: 'من الجملة الصح للفقرة الكاملة. ٧ مراحل بالترتيب.',
    mods: [
      { t: '١. الجملة الصح', ic: '🧱', lessons: [
        { t: 'الترتيب الثابت', b: 'الإنجليزية بتبني الجملة بترتيب ثابت: فاعل + فعل + مفعول. أي كلمة زيادة مكانها بتحدد معناه. مينفعش تبدأ بالمفعول زي العربي.', c: 'I wrote the email.\nSubject + Verb + Object' },
        { t: 'جملة قصيرة أحسن من طويلة غلط', b: 'المبتدئ بيفكر إن الجملة الطويلة معناها مستوى أعلى. العكس: الجملة القصيرة الواضحة أقوى. لو الجملة بقت طويلة، اقسمها لنقطتين.', c: 'بدل: I went to the market and I bought some vegetables and then I met my friend and we drank coffee.\n\nأحسن: I went to the market and bought vegetables. Then I met my friend and we drank coffee.' },
        { t: 'تجنب الترجمة الحرفية', b: 'أغلب الأخطاء بتيجي من الترجمة كلمة بكلمة. الجملة لازم تتبني بترتيب الإنجليزية مش العربي.', c: 'غلط: I have 20 years.\nصح: I am 20 years old.\n\nغلط: He gave me a advice.\nصح: He gave me some advice.' }
      ]},
      { t: '٢. علامات الترقيم', ic: '🔖', lessons: [
        { t: 'النقطة والفاصلة', b: 'النقطة (.) بتقفل الجملة. الفاصلة (,) بتفصل بين أجزاء قصيرة أو بعد أداة ربط في أول الجملة.', c: 'I study English every day. However, I still make mistakes.\nFirst, I wake up. Then, I drink coffee.' },
        { t: 'علامة الاستفهام والتعجب', b: 'الاستفهام (?) في آخر السؤال بس. التعجب (!) نادر — كتره بيخلي الكتابة childish.' },
        { t: 'الفاصلة العليا', b: 'الأبوستروف (’) للاختصار أو الملكية. it\'s = it is، و its = ملكية. خلطهم غلطة شائعة جدًا.', c: "It's a good book.\nThe book lost its cover." }
      ]},
      { t: '٣. الحروف الكبيرة', ic: '🔠', lessons: [
        { t: 'إمتى تكبّر', b: 'أول كل جملة، الأسماء (أحمد، مصر، القاهرة)، أيام الأسبوع والشهور، اللغات والجنسيات، وأول ضمير I.', c: 'Ahmed lives in Cairo. He speaks Arabic and English. On Monday, I will start.' },
        { t: 'إمتى متكبّرش', b: 'مش بنكبّر أسماء المواد العامة ولا الوظائف ولا الاتجاهات إلا لو جزء من اسم علم.', c: 'صح: I study business information systems.\nصح: I want to be a web developer.' }
      ]},
      { t: '٤. أدوات الربط', ic: '🔗', lessons: [
        { t: 'الربط البسيط', b: 'and للجمع، but للتعارض، because للسبب، so للنتيجة، or للاختيار.', c: 'I studied hard because I had an exam, so I passed.' },
        { t: 'الربط المتقدم', b: 'however للتعارض الرسمي، therefore للنتيجة، although للتنازل، in addition للإضافة. دول اللي بيرفعوا مستواك من A2 لـ B1.', c: 'Although the exam was difficult, I passed. However, I need more practice.' },
        { t: 'قاعدة مهمة', b: 'however و therefore بتيجي في أول جملة جديدة وبعدها فاصلة. although بتربط جملتين في جملة واحدة.' }
      ]},
      { t: '٥. الفقرة', ic: '📄', lessons: [
        { t: 'البنية', b: 'أي فقرة كويسة: جملة افتتاحية بتقول الفكرة، ٣ جمل شرح، وجملة ختام. مش أكتر من ٥-٦ جمل.' },
        { t: 'مثال كامل', b: 'لاحظ إزاي كل جملة بتخدم الفكرة الأساسية.', c: 'Learning English changed my life. First, I can now read articles and understand them without translation. Second, I found friends online who speak English. Finally, I feel more confident when I speak in public. For these reasons, I believe English is the best investment I have made.' }
      ]},
      { t: '٦. أخطاء العرب الشائعة', ic: '⚠️', lessons: [
        { t: 'أخطاء الأزمنة', b: 'أشهر ٥ أخطاء: I am agree (الصح I agree)، He don\'t (الصح doesn\'t)، I have 20 years (الصح I am 20 years old)، since 2 years (الصح for 2 years)، I didn\'t went (الصح didn\'t go).' },
        { t: 'أخطاء الكلمات', b: 'information مش informations، advice مش advices، people مش peoples، news مفرد. ودول كلهم مش بيتجمعوا بـ s.' },
        { t: 'حروف الجر', b: 'in للشهور والسنين، on للأيام والتواريخ، at للساعات. وبنقول good at مش good in.' }
      ]},
      { t: '٧. تمرين', ic: '🏋️', lessons: [
        { t: 'اكتب فقرة', b: 'اكتب ٥ جمل عن «إيه اللي اتعلمته الأسبوع ده». استخدم because و although و however. بعدها ابعتها للمساعد TEMON AI وقوله يصححها ويشرح الأخطاء.' },
        { t: 'تمرين يومي', b: 'كل يوم اكتب ٣ جمل عن يومك بالإنجليزي. عشر دقايق بس، وده اللي بيفرق أكتر من أي قاعدة.' }
      ]}
    ]
  },

  arabic: {
    t: 'النحو والصرف', ic: '📜', d: 'عربي من الأول: أقسام الكلمة، الجملة، الإعراب، والصرف. ٧ مراحل.',
    mods: [
      { t: '١. أقسام الكلمة', ic: '🧩', lessons: [
        { t: 'اسم وفعل وحرف', b: 'الكلمة في العربي تلات أنواع بس: اسم (أحمد، كتاب، بيت)، فعل (كتب، يكتب، اكتب)، وحرف (في، من، على، و، أو). أي كلمة تسمعها لازم تعرف نوعها.' },
        { t: 'علامات الاسم', b: 'الاسم بيتعرف بـ: التنوين (كتابٌ)، وال (الكتاب)، وحروف الجر قبله (في الكتاب)، والنداء (يا أحمد).' },
        { t: 'علامات الفعل', b: 'الفعل بيتعرف بـ: قد (قد كتب)، والسين (سيكتب)، وسوف (سوف يكتب)، وتاء التأنيث الساكنة (كتبتْ).' }
      ]},
      { t: '٢. الجملة', ic: '📝', lessons: [
        { t: 'الجملة الاسمية', b: 'بتبدأ باسم، وبتتكون من مبتدأ وخبر. المبتدأ مرفوع والخبر مرفوع.', c: 'العلمُ نورٌ\n(العلم: مبتدأ مرفوع / نور: خبر مرفوع)' },
        { t: 'الجملة الفعلية', b: 'بتبدأ بفعل، وبتتكون من فعل وفاعل ومفعول به (لو الفعل متعدي). الفاعل مرفوع والمفعول منصوب.', c: 'كتبَ أحمدُ الدرسَ\n(أحمد: فاعل مرفوع / الدرس: مفعول به منصوب)' },
        { t: 'الفرق العملي', b: 'لو أول كلمة اسم فالجملة اسمية، ولو أول كلمة فعل فالجملة فعلية. بسيطة كده.' }
      ]},
      { t: '٣. المرفوعات', ic: '⬆️', lessons: [
        { t: 'الفاعل', b: 'اللي بيعمل الفعل، ومرفوع دايمًا. علامة رفعه الضمة، أو الواو في جمع المذكر السالم، أو الألف في المثنى.', c: 'نجحَ الطالبُ\nجاءَ المعلمون\nجاءَ المعلمان' },
        { t: 'المبتدأ والخبر', b: 'في الجملة الاسمية، الاتنين مرفوعين. الخبر ممكن يكون مفرد أو جملة أو شبه جملة.', c: 'الجوُّ جميلٌ\nالطالبُ يدرسُ (الخبر جملة فعلية)' },
        { t: 'نائب الفاعل', b: 'لما الفعل يتبني للمجهول، الفاعل بيغيب ونائبه بياخد حكمه — مرفوع.', c: 'كُتِبَ الدرسُ (الدرس: نائب فاعل مرفوع)' }
      ]},
      { t: '٤. المنصوبات', ic: '⬇️', lessons: [
        { t: 'المفعول به', b: 'اللي وقع عليه الفعل، منصوب. علامته الفتحة، أو الياء في المثنى، أو الكسرة في جمع المؤنث السالم.', c: 'قرأتُ الكتابَ\nرأيتُ المعلمينَ\nقرأتُ الكتبَ (جمع مؤنث سالم)' },
        { t: 'المفعول المطلق', b: 'مصدر منصوب بيأكد الفعل أو يبين نوعه أو عدده.', c: 'فرحتُ فرحًا\nضربتُه ضربتين' },
        { t: 'الحال والتمييز', b: 'الحال بيبين هيئة صاحبها (جاء زيدٌ راكبًا). التمييز بيرفع الإبهام عن مقدار (اشتريتُ رطلًا عسلًا).' }
      ]},
      { t: '٥. المجرورات', ic: '🔻', lessons: [
        { t: 'المجرور بحرف الجر', b: 'أي اسم بعد حرف جر مجرور. علامته الكسرة، أو الياء في المثنى وجمع المذكر السالم.', c: 'ذهبتُ إلى المدرسةِ\nسلّمتُ على المعلمينَ' },
        { t: 'المضاف إليه', b: 'الاسم اللي بعد المضاف مجرور دايمًا.', c: 'بابُ البيتِ\nكتابُ الطالبِ' }
      ]},
      { t: '٦. كان وأخواتها / إن وأخواتها', ic: '🔄', lessons: [
        { t: 'كان وأخواتها', b: 'أفعال ناقصة بتدخل على الجملة الاسمية فترفع المبتدأ (ويبقى اسمها) وتنصب الخبر (ويبقى خبرها).', c: 'كان الجوُّ جميلًا\nأصبح الطالبُ نشيطًا' },
        { t: 'إن وأخواتها', b: 'حروف مشبهة بالفعل بتدخل على الجملة الاسمية فتنصب المبتدأ (اسمها) وترفع الخبر (خبرها).', c: 'إنَّ العلمَ نورٌ\nلعلَّ اللهَ رحيمٌ' }
      ]},
      { t: '٧. الصرف', ic: '🔬', lessons: [
        { t: 'الميزان الصرفي', b: 'بنزن الكلمة على وزن «فَعَلَ» عشان نعرف أصلها وحروفها الزايدة. الكلمة اللي على وزن فاعل زي كاتب، واللي على وزن مفعول زي مكتوب.', c: 'كتب → فَعَلَ\nكاتب → فاعل\nمكتوب → مفعول\nاستكتب → استفعل' },
        { t: 'الاشتقاق', b: 'من الجذر الواحد (ك-ت-ب) بتطلع كلمات كتير: كتاب، كاتب، مكتوب، مكتبة، اكتتاب. معرفة الجذر بتخليك تفهم كلمات جديدة من غير قاموس.' },
        { t: 'الميزان والإعلال', b: 'الإعلال بيحصل في حروف العلة (ا، و، ي): قال أصلها قَوَلَ، وباع أصلها بَيَعَ. ده اللي بيفسّر ليه الكلمة بتتغير في التصريف.' }
      ]}
    ]
  },

  ai: {
    t: 'تعلّم الـ AI', ic: '🤖', d: 'من «إيه هو» لحد إنك تستخدمه صح وتفهم حدوده. ٦ مراحل.',
    mods: [
      { t: '١. المصطلحات', ic: '📖', lessons: [
        { t: 'AI / ML / LLM', b: 'الذكاء الاصطناعي (AI) هو المجال كله. تعلم الآلة (ML) فرع منه بيدي الكمبيوتر بيانات ويتعلم منها بدل ما تبرمجه بقواعد. النموذج اللغوي الكبير (LLM) زي ChatGPT وGemini متخصص في النص.' },
        { t: 'البرومبت', b: 'البرومبت هو اللي بتكتبه للنموذج. جودة البرومبت بتحدد جودة الرد أكتر من أي حاجة تانية — وده أهم مهارة هتتعلمها هنا.' },
        { t: 'التوكن', b: 'النموذج بيقرا النص مقسم لوحدات صغيرة اسمها tokens (تقريبًا ٤ حروف أو نص كلمة). عشان كده فيه حد أقصى لطول الكلام اللي بيشيله.' }
      ]},
      { t: '٢. إزاي بيشتغل فعلاً', ic: '⚙️', lessons: [
        { t: 'مش بيفهم — بيتوقع', b: 'النموذج اتدرب على كميات ضخمة من النص، واتعلم يتوقع الكلمة اللي بعدها. لما بترد عليه، هو بيبني الرد كلمة كلمة على أساس الاحتمال. ده مش تفكير زي الإنسان.' },
        { t: 'ليه بيهلوس', b: 'لأنه بيتوقع «اللي شبه الصح» مش «اللي صح». ممكن يخترع مصدر أو رقم بثقة كاملة. عشان كده أي رقم أو معلومة مهمة لازم تتأكد منها بنفسك.' },
        { t: 'التدريب مش الذاكرة', b: 'النموذج مش بيدور في الإنترنت وقت الرد (إلا لو أداة بحث مضافة). معلوماته من وقت التدريب + اللي انت بتحطه في المحادثة.' }
      ]},
      { t: '٣. هندسة الأوامر', ic: '✍️', lessons: [
        { t: 'القاعدة ١: الدور', b: 'قول للنموذج مين هو. «انت مدرس إنجليزي بيفهم مصري» أحسن بكتير من «صححلي».', c: 'انت مدرس إنجليزي متخصص في مستوى A2→B1، وبتشرح بالمصري.' },
        { t: 'القاعدة ٢: المهمة والمخرَج', b: 'حدد المطلوب بالظبط وشكله. «اكتب ٥ جمل، كل واحدة فيها كلمة من القائمة، وبعدها الترجمة».', c: 'اكتب ٥ جمل إنجليزية قصيرة عن الشغل، مستوى A2، وبعد كل جملة الترجمة العربية.' },
        { t: 'القاعدة ٣: السياق', b: 'ادي معلومة عن حالتك. النموذج مش عارف إنك طالب ولا إن مستواك A2 ولا إنك بتعمل موقع.', c: 'أنا طالب نظم معلومات، مستواي A2، بجهز للانترفيو بعد أسبوع. عايز خطة يومية ساعة.' },
        { t: 'القاعدة ٤: الأمثلة', b: 'لو عايز شكل معين، ادي مثال واحد. ده أقوى من أي وصف.', c: 'اكتب بالشكل ده:\nالكلمة: deadline\nالمعنى: آخر ميعاد\nمثال: I have a deadline on Friday.' },
        { t: 'القاعدة ٥: التصحيح', b: 'متقبلش أول رد. قوله «وضّح أكتر»، «اختصر»، «ادي ٣ بدائل»، «فين الأخطاء في ده؟».' }
      ]},
      { t: '٤. استخدامه في المذاكرة والشغل', ic: '🎯', lessons: [
        { t: 'مدرس خاص', b: 'اطلب منه يشرح، وبعدها اطلب منه يسألك ٥ أسئلة على اللي شرحه. لو جاوبت غلط، اطلب شرح بطريقة تانية. ده بيخلي المذاكرة تفاعلية.' },
        { t: 'تصحيح الكتابة', b: 'اكتب بالإنجليزي واطلب: صحح الأخطاء، اشرح كل خطأ، واديني النسخة الصح. متطلبش منه يكتب هو بدالك — اكتب انت الأول.' },
        { t: 'تلخيص ومراجعة', b: 'الصق محاضرة أو مقال واطلب: ١٠ نقاط، ٥ أسئلة محتملة في الامتحان، وملخص في ٣ سطور.' },
        { t: 'البرمجة', b: 'اطلب شرح كود، أو تصحيح خطأ مع سبب المشكلة. أهم حاجة: افهم الحل مش تنسخه. اطلب منه يشرح سطر سطر.' }
      ]},
      { t: '٥. الأدوات', ic: '🧰', lessons: [
        { t: 'نماذج المحادثة', b: 'ChatGPT و Gemini و Claude. Gemini عندك مفتاحه جاهز ومربوط بالموقع ده. جرّب نفس السؤال في اتنين وقارن.' },
        { t: 'أدوات مساعدة', b: 'NotebookLM لتحليل ملفاتك، Perplexity للبحث بمصادر، وأدوات الصور زي Midjourney أو FLUX.' },
        { t: 'البرمجة بالمساعد', b: 'Copilot أو Cursor جوه محرر الكود. مفيدين جدًا بس خطرين لو انت مش فاهم الكود اللي بيكتبوه.' }
      ]},
      { t: '٦. الحدود والمخاطر', ic: '⚠️', lessons: [
        { t: 'الهلوسة', b: 'أي رقم أو اسم كتاب أو مصدر أو رابط: تحقق منه. النموذج بيألف بثقة، وده أخطر حاجة فيه.' },
        { t: 'الخصوصية', b: 'متلزقش بيانات شخصية أو باسوردات أو ملفات حد تاني في أي أداة. اللي بتكتبه ممكن يتخزن.' },
        { t: 'الاعتماد الزائد', b: 'لو خليته يكتب كل حاجة، هتفقد المهارة. القاعدة: هو يساعدك تفكر، مش يفكر بدالك.' },
        { t: 'في الدراسة', b: 'استخدامه للشرح والفهم حاجة، وتسليم شغله باسمك حاجة تانية. التانية بتتكتشف وبتضرك.' }
      ]}
    ]
  },

  web: {
    t: 'تطوير الويب', ic: '🌍', d: 'HTML و CSS و JavaScript بالترتيب — نفس الترتيب اللي بيبني أي موقع.',
    mods: [
      { t: '١. HTML', ic: '📄', lessons: [
        { t: 'الهيكل', b: 'كل صفحة: head فيها العنوان والتنسيقات، و body فيها المحتوى. الوسوم بتفتح وتقفل.', c: "<!DOCTYPE html>\n<html lang=\"ar\" dir=\"rtl\">\n<head><title>موقعي</title></head>\n<body><h1>أهلاً</h1></body>\n</html>" },
        { t: 'الوسوم المهمة', b: 'h1-h6 عناوين، p فقرة، a لينك، img صورة، ul/li قائمة، div حاوية، button زرار.', c: "<h2>عنوان</h2>\n<p>فقرة نص</p>\n<a href=\"https://example.com\">لينك</a>\n<img src=\"photo.jpg\" alt=\"صورة\">" }
      ]},
      { t: '٢. CSS', ic: '🎨', lessons: [
        { t: 'الربط والاختيار', b: 'الـ CSS بيتوصل بالـ HTML بـ link. المحددات: .class و #id واسم الوسم.', c: "<link rel=\"stylesheet\" href=\"style.css\">\n\n.title { color: #9565ff; }\n#main { padding: 20px; }" },
        { t: 'الترتيب (Flexbox)', b: 'display:flex بيحط العناصر جنب بعض وبيتحكم في المسافات. ده أهم حاجة في التصميم الحديث.', c: ".row {\n  display: flex;\n  gap: 12px;\n  align-items: center;\n  justify-content: space-between;\n}" },
        { t: 'الموبايل', b: 'الموقع لازم يشتغل على الموبايل. media query بتغيّر التنسيق تحت عرض معين.', c: "@media (max-width: 700px) {\n  .cards { grid-template-columns: 1fr; }\n}" }
      ]},
      { t: '٣. JavaScript', ic: '⚡', lessons: [
        { t: 'المتغيرات والدوال', b: 'let للمتغير اللي بيتغير، const للثابت. الدالة بتتجمع فيها الخطوات.', c: "const name = 'Ahmed';\nfunction greet(n) {\n  return 'Hello ' + n;\n}" },
        { t: 'التعامل مع الصفحة', b: 'querySelector بيجيب عنصر، addEventListener بيراقب حدث زي الضغط.', c: "const btn = document.querySelector('#go');\nbtn.addEventListener('click', () => {\n  alert('اتضغط');\n});" },
        { t: 'الحفظ في المتصفح', b: 'localStorage بيحفظ بيانات تفضل بعد ما تقفل الصفحة.', c: "localStorage.setItem('name', 'Ahmed');\nconst n = localStorage.getItem('name');" }
      ]}
    ]
  }
};

function renderTrack(id) {
  const tr = TRACKS[id];
  view.innerHTML = `
  ${pageHead(tr.ic + ' ' + tr.t, tr.d)}
  ${tr.mods.map((m, mi) => `
    <div class="day">
      <div class="day-head" data-mod="${mi}">
        <div class="day-num">${mi + 1}</div>
        <div><h4>${m.t}</h4><small>${m.lessons.length} دروس</small></div>
        <div class="chk">افتح</div>
      </div>
      <div class="day-body">
        ${m.lessons.map((l, li) => `
          <div class="lesson">
            <h5>${l.t}</h5>
            ${(l.b || '').split('\n\n').map(par => `<p style="line-height:2.15;margin:0 0 10px">${par}</p>`).join('')}
            ${l.pts && l.pts.length ? `<div class="lesson-pts"><b>أهم النقاط</b><ul>${l.pts.map(p => `<li>${p}</li>`).join('')}</ul></div>` : ''}
            ${l.c ? `<div class="code"><header><span>${tr.t}</span><button data-cp="${esc(l.c)}">Copy</button></header><pre>${esc(l.c)}</pre></div>` : ''}
            ${l.ex ? `<div class="lesson-ex"><b>📝 تمرين</b><p>${l.ex}</p></div>` : ''}
            ${l.q ? `<div class="lesson-q"><b>💡 سؤال</b><p>${l.q[0]}</p><button class="ghost" data-qa="${mi}-${li}">اعرض الإجابة</button><div class="qa-ans" id="qa-${mi}-${li}" style="display:none">${l.q[1]}</div></div>` : ''}
          </div>
        `).join('')}
      </div>
    </div>`).join('')}`;

  $$('[data-mod]').forEach(h => h.addEventListener('click', () => {
    h.parentElement.classList.toggle('open');
    $$('.reveal', h.parentElement).forEach(el => el.classList.add('in'));
  }));
  $$('[data-cp]').forEach(b => b.addEventListener('click', () => {
    navigator.clipboard.writeText(b.dataset.cp).then(() => {
      b.textContent = '✓';
      setTimeout(() => b.textContent = 'Copy', 1400);
    });
  }));
  $$('[data-qa]').forEach(b => b.addEventListener('click', () => {
    const box = document.getElementById('qa-' + b.dataset.qa);
    const open = box.style.display !== 'none';
    box.style.display = open ? 'none' : 'block';
    b.textContent = open ? 'اعرض الإجابة' : 'اخفي الإجابة';
  }));
}


/* ============================ الوقت والصلاة ============================ */

const PRAYER_CFG = { lat: 30.0131, lon: 31.2089, tz: 2, fajrAngle: 19.5, ishaAngle: 17.5 };

function deg2rad(d) { return d * Math.PI / 180; }
function rad2deg(r) { return r * 180 / Math.PI; }
function fixAngle(a) { a = a - 360 * Math.floor(a / 360); return a < 0 ? a + 360 : a; }
function fixHour(a) { a = a - 24 * Math.floor(a / 24); return a < 0 ? a + 24 : a; }

function sunPosition(jd) {
  const D = jd - 2451545.0;
  const g = fixAngle(357.529 + 0.98560028 * D);
  const q = fixAngle(280.459 + 0.98564736 * D);
  const L = fixAngle(q + 1.915 * Math.sin(deg2rad(g)) + 0.020 * Math.sin(deg2rad(2 * g)));
  const e = 23.439 - 0.00000036 * D;
  const RA = rad2deg(Math.atan2(Math.cos(deg2rad(e)) * Math.sin(deg2rad(L)), Math.cos(deg2rad(L)))) / 15;
  const decl = rad2deg(Math.asin(Math.sin(deg2rad(e)) * Math.sin(deg2rad(L))));
  const eqTime = q / 15 - fixHour(RA);
  return { decl, eqTime };
}

function julianDate(y, m, d) {
  if (m <= 2) { y -= 1; m += 12; }
  const A = Math.floor(y / 100);
  const B = 2 - A + Math.floor(A / 4);
  return Math.floor(365.25 * (y + 4716)) + Math.floor(30.6001 * (m + 1)) + d + B - 1524.5;
}

function prayerTimes(date) {
  const jd = julianDate(date.getFullYear(), date.getMonth() + 1, date.getDate()) - PRAYER_CFG.lon / (15 * 24);
  const { decl, eqTime } = sunPosition(jd);
  const lat = PRAYER_CFG.lat;

  const dhuhr = fixHour(12 + PRAYER_CFG.tz - PRAYER_CFG.lon / 15 - eqTime);

  const T = (angle) => {
    const cosH = (Math.sin(deg2rad(-angle)) - Math.sin(deg2rad(lat)) * Math.sin(deg2rad(decl)))
      / (Math.cos(deg2rad(lat)) * Math.cos(deg2rad(decl)));
    if (cosH > 1 || cosH < -1) return null;
    return rad2deg(Math.acos(cosH)) / 15;
  };

  const tFajr = T(PRAYER_CFG.fajrAngle);
  const tIsha = T(PRAYER_CFG.ishaAngle);
  const tSun = T(0.833);

  // العصر: ظل مثل الشيء
  const asrAngle = -rad2deg(Math.atan(1 / (1 + Math.tan(deg2rad(Math.abs(lat - decl))))));
  const tAsr = T(asrAngle);

  const mk = (h) => h === null ? null : fixHour(h);
  return {
    fajr: mk(dhuhr - tFajr),
    sunrise: mk(dhuhr - tSun),
    dhuhr: mk(dhuhr + 0.0333),
    asr: mk(dhuhr + tAsr),
    maghrib: mk(dhuhr + tSun + 0.0333),
    isha: mk(dhuhr + tIsha)
  };
}

function fmtTime(h) {
  if (h === null || h === undefined) return '—';
  let hh = Math.floor(h);
  let mm = Math.round((h - hh) * 60);
  if (mm === 60) { mm = 0; hh = (hh + 1) % 24; }
  const suffix = hh >= 12 ? 'م' : 'ص';
  let h12 = hh % 12; if (h12 === 0) h12 = 12;
  return h12 + ':' + String(mm).padStart(2, '0') + ' ' + suffix;
}

function prayerList(date) {
  const p = prayerTimes(date);
  return [
    ['الفجر', p.fajr], ['الشروق', p.sunrise], ['الظهر', p.dhuhr],
    ['العصر', p.asr], ['المغرب', p.maghrib], ['العشاء', p.isha]
  ];
}

function nextPrayer() {
  const now = new Date();
  const cur = now.getHours() + now.getMinutes() / 60 + now.getSeconds() / 3600;
  const list = prayerList(now).filter(x => x[1] !== null);
  for (const [name, h] of list) {
    if (h > cur) return { name, h, mins: Math.round((h - cur) * 60) };
  }
  const p = prayerTimes(new Date(now.getTime() + 86400000));
  return { name: 'الفجر', h: p.fajr, mins: Math.round((24 - cur + p.fajr) * 60) };
}

function hijriToday() {
  try {
    return new Intl.DateTimeFormat('ar-SA-u-ca-islamic-umalqura', { day: 'numeric', month: 'long', year: 'numeric' }).format(new Date());
  } catch (e) { return ''; }
}

/* ============================ الصفحة ============================ */
function renderTime() {
  const list = prayerList(new Date());
  const nx = nextPrayer();
  view.innerHTML = `
  ${pageHead('الوقت والصلاة', 'الساعة، التاريخ، مواقيت الصلاة، والمؤقت والمنبه.')}

  <section class="hero">
    <div class="hero-content">
      <div class="eyebrow" dir="ltr">${new Intl.DateTimeFormat('ar-EG', { weekday: 'long' }).format(new Date())}</div>
      <h2 id="bigClock" style="font-size:46px;letter-spacing:2px">--:--</h2>
      <p id="bigDate">${new Intl.DateTimeFormat('ar-EG', { day: 'numeric', month: 'long', year: 'numeric' }).format(new Date())} — ${hijriToday()} هـ</p>
      <div class="row" style="margin-top:12px">
        <span class="pill">الصلاة الجاية: ${nx.name}</span>
        <span class="pill" id="nxCount">بعد ${Math.floor(nx.mins/60)} س ${nx.mins%60} د</span>
      </div>
    </div>
  </section>

  <div class="section-head"><h3>مواقيت الصلاة النهاردة</h3><span class="chip">الجيزة</span></div>
  <div class="card">
    ${list.map(([n, h]) => `
      <div class="task" style="${n === nx.name ? 'background:rgba(149,101,255,.14);border-radius:10px;padding-right:8px' : ''}">
        <div style="flex:1">${n}</div>
        <div style="color:${n === nx.name ? 'var(--light)' : 'var(--muted)'};font-weight:${n === nx.name ? '700' : '400'}">${fmtTime(h)}</div>
      </div>`).join('')}
    <p style="margin-top:10px;font-size:10px;color:var(--muted)">حساب محلي بطريقة الهيئة المصرية العامة للمساحة. لو انت مش في الجيزة، غيّر الإحداثيات في أول script.js.</p>
  </div>

  <div class="section-head"><h3>🍅 بومودورو</h3><span class="chip">٢٥ شغل / ٥ راحة</span></div>
  <div class="card">
    <div class="row">
      <button class="primary" id="pomoStart">ابدأ جلسة</button>
      <button class="ghost" id="pomoStop">وقف</button>
      <span class="chip" id="pomoPhase">شغل</span>
    </div>
    <div id="pomoShow" style="font-size:44px;font-weight:800;text-align:center;margin:16px 0;letter-spacing:2px;color:var(--light)">25:00</div>
    <div class="progress"><span id="pomoBar" style="width:0%"></span></div>
    <p id="pomoDone" style="margin-top:8px;font-size:11px;color:var(--muted)">خلصت ٠ جلسة النهاردة</p>
  </div>

  <div class="section-head"><h3>⏱ مؤقت</h3><span class="chip">بيصفر لما يخلص</span></div>
  <div class="card">
    <div class="row">
      <input type="number" id="tMin" placeholder="دقايق" value="25" style="width:110px">
      <button class="primary" id="tStart">ابدأ</button>
      <button class="ghost" id="tStop">وقف</button>
      <button class="ghost" id="tReset">تصفير</button>
    </div>
    <div id="tShow" style="font-size:40px;font-weight:800;text-align:center;margin:16px 0;letter-spacing:2px;color:var(--light)">25:00</div>
  </div>

  <div class="section-head"><h3>⏲ ساعة إيقاف</h3></div>
  <div class="card">
    <div class="row">
      <button class="primary" id="sStart">ابدأ</button>
      <button class="ghost" id="sStop">وقف</button>
      <button class="ghost" id="sReset">تصفير</button>
    </div>
    <div id="sShow" style="font-size:40px;font-weight:800;text-align:center;margin:16px 0;letter-spacing:2px;color:var(--light)">00:00.0</div>
  </div>

  <div class="section-head"><h3>⏰ منبه</h3><span class="chip">طول ما الصفحة مفتوحة</span></div>
  <div class="card">
    <div class="row">
      <input type="time" id="alarmAt" style="background:rgba(10,8,20,.85);border:1px solid var(--border);border-radius:10px;padding:9px 11px;color:#fff">
      <button class="primary" id="alarmSet">شغّل المنبه</button>
      <span id="alarmState" style="font-size:11px;color:var(--muted)"></span>
    </div>
  </div>`;

  startClock();
  bindTimeTools();
}

let clockTimer = null;
function startClock() {
  if (clockTimer) clearInterval(clockTimer);
  const tick = () => {
    const el = document.getElementById('bigClock');
    if (!el) { clearInterval(clockTimer); clockTimer = null; return; }
    const now = new Date();
    const hh = String(now.getHours() % 12 || 12);
    const mm = String(now.getMinutes()).padStart(2, '0');
    const ss = String(now.getSeconds()).padStart(2, '0');
    el.textContent = hh + ':' + mm + ':' + ss + ' ' + (now.getHours() >= 12 ? 'م' : 'ص');
    const nx = nextPrayer();
    const c = document.getElementById('nxCount');
    if (c) c.textContent = 'بعد ' + Math.floor(nx.mins / 60) + ' س ' + (nx.mins % 60) + ' د';
  };
  tick();
  clockTimer = setInterval(tick, 1000);
}

function beep() {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    [0, 0.35, 0.7].forEach(t => {
      const o = ctx.createOscillator(); const g = ctx.createGain();
      o.connect(g); g.connect(ctx.destination);
      o.frequency.value = 880; o.type = 'sine';
      g.gain.setValueAtTime(0.001, ctx.currentTime + t);
      g.gain.exponentialRampToValueAtTime(0.3, ctx.currentTime + t + 0.02);
      g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + t + 0.3);
      o.start(ctx.currentTime + t); o.stop(ctx.currentTime + t + 0.32);
    });
  } catch (e) {}
}

function bindTimeTools() {

  /* بومودورو */
  let pomoLeft = 25 * 60, pomoWork = true, pomoTimer = null, pomoCount = store.data.pomo || 0;
  const pomoShow = () => {
    const el = document.getElementById('pomoShow');
    if (!el) return;
    const m = Math.floor(pomoLeft / 60), sec = pomoLeft % 60;
    el.textContent = String(m).padStart(2, '0') + ':' + String(sec).padStart(2, '0');
    const total = pomoWork ? 25 * 60 : 5 * 60;
    const bar = document.getElementById('pomoBar');
    if (bar) bar.style.width = Math.round((1 - pomoLeft / total) * 100) + '%';
  };
  const pomoRun = () => {
    if (pomoTimer) clearInterval(pomoTimer);
    pomoTimer = setInterval(() => {
      pomoLeft--;
      if (pomoLeft <= 0) {
        beep();
        if (pomoWork) {
          pomoCount++;
          store.data.pomo = pomoCount;
          store.save();
          const d = document.getElementById('pomoDone');
          if (d) d.textContent = 'خلصت ' + pomoCount + ' جلسة النهاردة';
          addXP(15);
        }
        pomoWork = !pomoWork;
        pomoLeft = (pomoWork ? 25 : 5) * 60;
        const ph = document.getElementById('pomoPhase');
        if (ph) ph.textContent = pomoWork ? 'شغل' : 'راحة';
      }
      pomoShow();
    }, 1000);
  };
  const ps = document.getElementById('pomoStart');
  if (ps) {
    ps.addEventListener('click', pomoRun);
    document.getElementById('pomoStop').addEventListener('click', () => {
      if (pomoTimer) { clearInterval(pomoTimer); pomoTimer = null; }
    });
    const d = document.getElementById('pomoDone');
    if (d) d.textContent = 'خلصت ' + pomoCount + ' جلسة النهاردة';
    pomoShow();
  }

  /* مؤقت */
  let tLeft = 25 * 60, tTimer = null;
  const tShow = () => {
    const m = Math.floor(tLeft / 60), s = tLeft % 60;
    const el = document.getElementById('tShow');
    if (el) el.textContent = String(m).padStart(2, '0') + ':' + String(s).padStart(2, '0');
  };
  document.getElementById('tStart').addEventListener('click', () => {
    const v = +document.getElementById('tMin').value || 0;
    if (tLeft <= 0 || !tTimer) tLeft = v * 60;
    if (tTimer) clearInterval(tTimer);
    tTimer = setInterval(() => {
      tLeft--;
      tShow();
      if (tLeft <= 0) { clearInterval(tTimer); tTimer = null; beep(); }
    }, 1000);
  });
  document.getElementById('tStop').addEventListener('click', () => { if (tTimer) { clearInterval(tTimer); tTimer = null; } });
  document.getElementById('tReset').addEventListener('click', () => {
    if (tTimer) { clearInterval(tTimer); tTimer = null; }
    tLeft = (+document.getElementById('tMin').value || 25) * 60;
    tShow();
  });
  tShow();

  /* ساعة إيقاف */
  let sMs = 0, sStart = 0, sTimer = null;
  const sShow = () => {
    const total = sMs + (sTimer ? Date.now() - sStart : 0);
    const m = Math.floor(total / 60000), s = Math.floor(total % 60000 / 1000), d = Math.floor(total % 1000 / 100);
    const el = document.getElementById('sShow');
    if (el) el.textContent = String(m).padStart(2, '0') + ':' + String(s).padStart(2, '0') + '.' + d;
  };
  document.getElementById('sStart').addEventListener('click', () => {
    if (sTimer) return;
    sStart = Date.now();
    sTimer = setInterval(sShow, 100);
  });
  document.getElementById('sStop').addEventListener('click', () => {
    if (!sTimer) return;
    sMs += Date.now() - sStart;
    clearInterval(sTimer); sTimer = null;
    sShow();
  });
  document.getElementById('sReset').addEventListener('click', () => {
    if (sTimer) { clearInterval(sTimer); sTimer = null; }
    sMs = 0; sShow();
  });

  /* منبه */
  document.getElementById('alarmSet').addEventListener('click', () => {
    const v = document.getElementById('alarmAt').value;
    const st = document.getElementById('alarmState');
    if (!v) { st.textContent = 'اختار وقت الأول'; return; }
    const [hh, mm] = v.split(':').map(Number);
    st.textContent = 'المنبه متظبط على ' + fmtTime(hh + mm / 60);
    if (window.__alarmTimer) clearInterval(window.__alarmTimer);
    window.__alarmTimer = setInterval(() => {
      const n = new Date();
      if (n.getHours() === hh && n.getMinutes() === mm && n.getSeconds() === 0) {
        beep();
        setTimeout(beep, 1200);
        document.getElementById('alarmState').textContent = '⏰ المنبه رن!';
        clearInterval(window.__alarmTimer); window.__alarmTimer = null;
      }
    }, 1000);
  });
}


function renderNotes() {
  const key = todayKey();
  if (!store.data.notes) store.data.notes = {};
  view.innerHTML = `
  ${pageHead('ملاحظاتي', 'ملاحظة لكل يوم. بتتحفظ لوحدها وانت بتكتب.')}
  <div class="card">
    <div class="row" style="margin-bottom:10px"><span class="chip">${key}</span><span class="chip" id="noteState">محفوظ</span></div>
    <textarea id="noteBox" placeholder="اكتب أي حاجة: فكرة، حاجة اتعلمتها، حاجة عايز تعملها..." style="width:100%;min-height:240px;background:rgba(10,8,20,.85);border:1px solid var(--border);border-radius:12px;padding:14px;color:#fff;font-size:12.5px;line-height:2;outline:0;resize:vertical">${esc(store.data.notes[key] || '')}</textarea>
  </div>
  <div class="section-head"><h3>ملاحظات أيام فاتت</h3></div>
  <div class="card">
    ${Object.keys(store.data.notes).filter(k => k !== key && store.data.notes[k].trim()).sort().reverse().slice(0, 12).map(k => `
      <div style="padding:10px 0;border-bottom:1px solid rgba(174,140,255,.09)">
        <div class="chip" style="margin-bottom:6px">${k}</div>
        <p style="font-size:11.5px;color:#c6bed8;line-height:2;white-space:pre-wrap">${esc(store.data.notes[k].slice(0, 220))}</p>
      </div>`).join('') || '<div class="empty">لسه مفيش ملاحظات تانية.</div>'}
  </div>`;

  const box = $('#noteBox');
  let t = null;
  box.addEventListener('input', () => {
    $('#noteState').textContent = 'بيكتب...';
    clearTimeout(t);
    t = setTimeout(() => {
      store.data.notes[key] = box.value;
      store.save();
      $('#noteState').textContent = 'محفوظ ✓';
    }, 600);
  });
}


/* ============================ إعدادات العرض ============================ */
function applySettings() {
  const st = store.data.settings || {};
  const html = document.documentElement;
  html.style.fontSize = (st.fontScale || 100) + '%';
  html.classList.toggle('contrast', !!st.contrast);
  html.classList.toggle('focus', !!st.focus);
  html.classList.toggle('bigui', !!st.bigui);
}

/* ============================ سجل النشاط ============================ */
function logEvent(text, ic) {
  store.data.log = store.data.log || [];
  store.data.log.unshift({ t: Date.now(), text, ic: ic || '•' });
  if (store.data.log.length > 200) store.data.log.length = 200;
  store.save();
}

/* ============================ الطابور أوفلاين ============================ */
function queueOp(op) {
  if (navigator.onLine) return;
  store.data.queue = store.data.queue || [];
  store.data.queue.push({ t: Date.now(), op });
  store.save();
}
function flushQueue() {
  const q = store.data.queue || [];
  if (!q.length) return;
  store.data.queue = [];
  store.save();
  logEvent('اتزامنت ' + q.length + ' عملية بعد رجوع الإنترنت', '☁️');
  toast('☁️ اتزامنت ' + q.length + ' عملية');
}
window.addEventListener('online', flushQueue);

function toast(msg) {
  const t = document.createElement('div');
  t.textContent = msg;
  t.style.cssText = 'position:fixed;bottom:24px;left:24px;background:rgba(30,24,50,.96);border:1px solid rgba(174,140,255,.4);color:#fff;padding:10px 16px;border-radius:12px;font-size:12px;z-index:9999;box-shadow:0 10px 30px rgba(0,0,0,.5)';
  document.body.appendChild(t);
  setTimeout(() => t.remove(), 2200);
}

/* ============================ البحث الشامل ============================ */
function buildIndex() {
  const idx = [];
  COURSE.days.forEach(d => idx.push({ s: 'الأكاديمية', p: 'academy', t: d.title, d: d.sub + ' — ' + d.goal }));
  THEMES.forEach(th => th.w.forEach(w => idx.push({ s: 'المفردات · ' + th.t, p: 'vocab', t: w[0], d: w[1] })));
  READING.forEach(r => idx.push({ s: 'القراءة', p: 'reading', t: r.t, d: r.ar }));
  WORK.titles.forEach(x => idx.push({ s: 'إنجليزي الشغل', p: 'work', t: x[0], d: x[1] }));
  WORK.words.forEach(x => idx.push({ s: 'إنجليزي الشغل', p: 'work', t: x[0], d: x[1] }));
  Object.keys(TRACKS).forEach(k => TRACKS[k].mods.forEach(m => m.lessons.forEach(l =>
    idx.push({ s: TRACKS[k].t, p: k === 'cyber' ? 'security' : k, t: l.t, d: l.b.slice(0, 90) }))));
  LIBRARY.forEach(b => idx.push({ s: 'المكتبة', p: 'library', t: b.t, d: b.a + ' — ' + b.n }));
  IDEAS.forEach(i => idx.push({ s: 'الأفكار', p: 'ideas', t: i.t, d: i.d }));
  SNIPPETS.forEach(s => idx.push({ s: 'المختبر', p: 'lab', t: s.t, d: s.l }));
  return idx;
}
let SEARCH_INDEX = null;

function globalSearch(q) {
  if (!SEARCH_INDEX) SEARCH_INDEX = buildIndex();
  const s = q.trim().toLowerCase();
  if (s.length < 2) return [];
  return SEARCH_INDEX.filter(x => (x.t + ' ' + x.d + ' ' + x.s).toLowerCase().includes(s)).slice(0, 14);
}

/* ============================ لوحة الأوامر ============================ */
const COMMANDS = [
  { k: 'الرئيسية', d: 'روح للرئيسية', p: 'home', ic: '⌂' },
  { k: 'الوقت والصلاة', d: 'الساعة ومواقيت الصلاة', p: 'time', ic: '🕌' },
  { k: 'الأكاديمية', d: 'كورس الإنجليزي', p: 'academy', ic: '🎓' },
  { k: 'المفردات', d: 'كلمات بنطق', p: 'vocab', ic: '🔊' },
  { k: 'الاختبارات', d: 'استهجاء وكتابة وسرعة', p: 'tests', ic: '✍️' },
  { k: 'المهام', d: 'قائمة المهام', p: 'tasks', ic: '▦' },
  { k: 'التقويم', d: 'تقويم الشهر', p: 'calendar', ic: '📅' },
  { k: 'السجل', d: 'سجل إنجازاتك', p: 'timeline', ic: '🕘' },
  { k: 'المصادر', d: 'دورات وكتب ومصادر', p: 'resources', ic: '🔗' },
  { k: 'الإعدادات', d: 'الخط والتباين والبيانات', p: 'settings', ic: '⚙️' },
  { k: 'التركيز', d: 'شغّل/اقفل وضع التركيز', act: 'focus', ic: '🎯' },
  { k: 'مهمة جديدة', d: 'ضيف مهمة بسرعة', act: 'newtask', ic: '➕' },
  { k: 'تصدير', d: 'نزّل نسخة من بياناتك', act: 'export', ic: '⬇' },
  { k: 'بومودورو', d: 'ابدأ جلسة ٢٥ دقيقة', act: 'pomo', ic: '🍅' },
  { k: 'كلمة النهاردة', d: 'اسمع كلمة اليوم', act: 'wod', ic: '🔊' }
];

function openPalette() {
  const el = document.getElementById('palette');
  if (!el) return;
  el.classList.add('show');
  const inp = document.getElementById('palInput');
  inp.value = '';
  renderPalette('');
  setTimeout(() => inp.focus(), 30);
}
function closePalette() {
  const el = document.getElementById('palette');
  if (el) el.classList.remove('show');
}
function renderPalette(q) {
  const box = document.getElementById('palList');
  const s = q.trim().toLowerCase();
  const cmds = COMMANDS.filter(c => !s || (c.k + c.d).toLowerCase().includes(s));
  const res = s.length >= 2 ? globalSearch(s) : [];
  box.innerHTML = `
    ${cmds.length ? `<div class="pal-group">أوامر</div>` + cmds.map((c, i) => `
      <div class="pal-item" data-cmd="${COMMANDS.indexOf(c)}">
        <span class="pal-ic">${c.ic}</span>
        <span><b>${c.k}</b><small>${c.d}</small></span>
      </div>`).join('') : ''}
    ${res.length ? `<div class="pal-group">نتايج البحث</div>` + res.map(r => `
      <div class="pal-item" data-go2="${r.p}">
        <span class="pal-ic">🔎</span>
        <span><b>${esc(r.t)}</b><small>${esc(r.s)} — ${esc(r.d)}</small></span>
      </div>`).join('') : ''}
    ${!cmds.length && !res.length ? '<div class="empty" style="padding:16px">مفيش نتايج.</div>' : ''}`;

  $$('.pal-item', box).forEach(el => el.addEventListener('click', () => {
    closePalette();
    if (el.dataset.cmd !== undefined) runCommand(COMMANDS[+el.dataset.cmd]);
    else if (el.dataset.go2) go(el.dataset.go2);
  }));
}
function runCommand(c) {
  if (c.p) return go(c.p);
  if (c.act === 'focus') { toggleFocus(); return; }
  if (c.act === 'newtask') { go('tasks'); setTimeout(() => { const i = document.getElementById('newTask'); if (i) i.focus(); }, 200); return; }
  if (c.act === 'export') { go('settings'); setTimeout(() => { const b = document.getElementById('exportBtn'); if (b) b.click(); }, 200); return; }
  if (c.act === 'pomo') { go('time'); setTimeout(() => { const b = document.getElementById('pomoStart'); if (b) b.click(); }, 200); return; }
  if (c.act === 'wod') { speak(wordOfDay().en); return; }
}
function toggleFocus() {
  store.data.settings = store.data.settings || {};
  store.data.settings.focus = !store.data.settings.focus;
  store.save();
  applySettings();
  toast(store.data.settings.focus ? '🎯 وضع التركيز شغال' : 'رجع كل حاجة زي ما كانت');
}

/* ============================ التقويم ============================ */
function renderCalendar() {
  const now = new Date();
  const y = store.data.calY || now.getFullYear();
  const m = store.data.calM === undefined ? now.getMonth() : store.data.calM;
  const first = new Date(y, m, 1);
  const days = new Date(y, m + 1, 0).getDate();
  const startDow = first.getDay(); // 0=Sunday
  const monthName = new Intl.DateTimeFormat('ar-EG', { month: 'long', year: 'numeric' }).format(first);

  const byDay = {};
  store.data.tasks.forEach(t => {
    if (t.due) byDay[t.due] = (byDay[t.due] || 0) + 1;
  });

  let cells = '';
  for (let i = 0; i < startDow; i++) cells += '<div class="cal-cell empty-cell"></div>';
  for (let d = 1; d <= days; d++) {
    const key = y + '-' + (m + 1) + '-' + d;
    const isToday = d === now.getDate() && m === now.getMonth() && y === now.getFullYear();
    cells += `<div class="cal-cell ${isToday ? 'today' : ''}" data-day="${key}">
      <span>${d}</span>${byDay[key] ? `<i class="dot"></i>` : ''}
    </div>`;
  }

  view.innerHTML = `
  ${pageHead('التقويم', 'كل مهامك بمواعيدها في مكان واحد.')}
  <div class="card">
    <div class="row" style="justify-content:space-between;margin-bottom:12px">
      <button class="ghost" id="calPrev">→</button>
      <b>${monthName}</b>
      <button class="ghost" id="calNext">←</button>
    </div>
    <div class="cal-head">${['أحد','اثن','ثلا','أرب','خمي','جمع','سبت'].map(d => `<div>${d}</div>`).join('')}</div>
    <div class="cal-grid">${cells}</div>
  </div>
  <div id="dayBox"></div>`;

  const shift = (n) => {
    let mm = m + n, yy = y;
    if (mm < 0) { mm = 11; yy--; }
    if (mm > 11) { mm = 0; yy++; }
    store.data.calY = yy; store.data.calM = mm; store.save(); renderCalendar();
  };
  document.getElementById('calPrev').addEventListener('click', () => shift(-1));
  document.getElementById('calNext').addEventListener('click', () => shift(1));

  $$('.cal-cell[data-day]').forEach(c => c.addEventListener('click', () => {
    const key = c.dataset.day;
    const list = store.data.tasks.filter(t => t.due === key);
    const box = document.getElementById('dayBox');
    box.innerHTML = `
      <div class="section-head"><h3>${key}</h3></div>
      <div class="card">
        ${list.length ? list.map(t => `<div class="task ${t.done ? 'done' : ''}"><div>${esc(t.title)}</div></div>`).join('') : '<div class="empty">مفيش مهام في اليوم ده.</div>'}
        <div class="row" style="margin-top:12px">
          <input type="text" id="calTask" placeholder="مهمة في اليوم ده" style="flex:1;min-width:160px">
          <button class="primary" id="calAdd">ضيف</button>
        </div>
      </div>`;
    document.getElementById('calAdd').addEventListener('click', () => {
      const v = document.getElementById('calTask').value.trim();
      if (!v) return;
      store.data.tasks.unshift({ title: v, done: false, due: key });
      store.save(); logEvent('أضفت مهمة: ' + v, '➕'); renderCalendar();
    });
    box.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }));
}

/* ============================ السجل ============================ */
function renderTimeline() {
  const log = store.data.log || [];
  view.innerHTML = `
  ${pageHead('سجل النشاط', 'كل حاجة عملتها، بالتاريخ والوقت.')}
  <div class="card">
    ${log.length ? log.map(e => `
      <div class="task" style="align-items:flex-start">
        <div style="font-size:16px">${e.ic}</div>
        <div style="flex:1">
          <div>${esc(e.text)}</div>
          <small style="color:var(--muted);font-size:10px">${new Intl.DateTimeFormat('ar-EG', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }).format(new Date(e.t))}</small>
        </div>
      </div>`).join('') : '<div class="empty">لسه مفيش نشاط. ابدأ بأي درس.</div>'}
  </div>`;
}

/* ============================ المصادر ============================ */
const RESOURCES = [
  { g: 'إنجليزي', items: [
    ['BBC Learning English', 'دروس قصيرة يومية', 'https://www.bbc.co.uk/learningenglish'],
    ['British Council LearnEnglish', 'مستويات مرتبة A1→C1', 'https://learnenglish.britishcouncil.org'],
    ['Cambridge Dictionary', 'معنى + نطق + أمثلة', 'https://dictionary.cambridge.org'],
    ['YouGlish', 'اسمع أي كلمة في فيديوهات حقيقية', 'https://youglish.com'],
    ['Anki', 'كروت مراجعة بتبني الذاكرة', 'https://apps.ankiweb.net']
  ]},
  { g: 'برمجة', items: [
    ['freeCodeCamp', 'مناهج كاملة مجانية', 'https://www.freecodecamp.org'],
    ['MDN Web Docs', 'مرجع HTML/CSS/JS', 'https://developer.mozilla.org'],
    ['Python Docs', 'التوثيق الرسمي', 'https://docs.python.org/3/'],
    ['Exercism', 'تمارين مع مراجعة بشرية', 'https://exercism.org']
  ]},
  { g: 'أمن معلومات', items: [
    ['TryHackMe', 'غرف عملية للمبتدئين', 'https://tryhackme.com'],
    ['PortSwigger Academy', 'أفضل مكان لتعلم أمن الويب', 'https://portswigger.net/web-security'],
    ['OverTheWire', 'تمارين لينكس وأمن', 'https://overthewire.org'],
    ['HackTheBox', 'تحديات متقدمة', 'https://www.hackthebox.com']
  ]},
  { g: 'عربي وشرعي', items: [
    ['المكتبة الشاملة', 'كتب التراث', 'https://shamela.ws'],
    ['جامع الدروس العربية', 'نحو وصرف مبسط', 'https://al-maktaba.org'],
    ['معجم المعاني', 'معاجم عربية', 'https://www.almaany.com']
  ]}
];

function renderResources() {
  view.innerHTML = `
  ${pageHead('مركز المصادر', 'أفضل المصادر المجانية لكل مسار. كلهم بيفتحوا في تاب جديد.')}
  ${RESOURCES.map(g => `
    <div class="section-head"><h3>${g.g}</h3></div>
    <div class="card" style="margin-bottom:14px">
      ${g.items.map(i => `
        <div class="task" style="align-items:flex-start">
          <div style="flex:1">
            <div style="font-size:12.5px">${i[0]}</div>
            <small style="color:var(--muted);font-size:10.5px">${i[1]}</small>
          </div>
          <a class="ghost" href="${i[2]}" target="_blank" rel="noopener" style="text-decoration:none;padding:6px 12px;font-size:10.5px">افتح</a>
        </div>`).join('')}
    </div>`).join('')}`;
}

/* ============================ التصدير والاستيراد ============================ */
function downloadBackup() {
  const blob = new Blob([JSON.stringify(store.data, null, 2)], { type: 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'temon-backup-' + todayKey() + '.json';
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 3000);
  logEvent('نزّلت نسخة احتياطية من بياناتك', '⬇');
  toast('⬇ اتنزل ملف النسخة');
}

function importBackup(file) {
  const r = new FileReader();
  r.onload = () => {
    try {
      const obj = JSON.parse(r.result);
      if (typeof obj !== 'object' || obj === null) throw 0;
      localStorage.setItem(store.key, JSON.stringify(obj));
      store.load();
      applySettings();
      toast('✓ اتستورد');
      go('settings');
    } catch (e) { alert('الملف مش نسخة صحيحة من TEMON.'); }
  };
  r.readAsText(file);
}


/* ============================ محرك التعلم ============================ */
const SRS_STEPS = [1, 3, 7, 16, 35, 75];

function srsAll() {
  if (!store.data.srs) store.data.srs = {};
  return store.data.srs;
}
function srsKey(th, w) { return th + '|' + w; }
function srsDue() {
  const all = srsAll();
  const now = Date.now();
  const due = [];
  THEMES.forEach(th => th.w.forEach(w => {
    const k = srsKey(th.t, w[0]);
    const rec = all[k];
    if (!rec || rec.due <= now) due.push({ key: k, en: w[0], ar: w[1], th: th.t, box: rec ? rec.box : 0 });
  }));
  return due;
}
function srsAnswer(key, correct) {
  const all = srsAll();
  const rec = all[key] || { box: 0, seen: 0, right: 0 };
  rec.seen++;
  if (correct) {
    rec.right++;
    rec.box = Math.min(rec.box + 1, SRS_STEPS.length - 1);
  } else {
    rec.box = 0;
  }
  const days = SRS_STEPS[rec.box];
  rec.due = Date.now() + days * 86400000;
  all[key] = rec;
  store.save();
}

function srsStats() {
  const all = srsAll();
  const total = THEMES.reduce((a, t) => a + t.w.length, 0);
  const learned = Object.keys(all).length;
  const due = srsDue().length;
  const mastered = Object.values(all).filter(r => r.box >= 4).length;
  return { total, learned, due, mastered };
}

function renderReview() {
  const due = srsDue();
  const st = srsStats();
  view.innerHTML = `
  ${pageHead('المراجعة الذكية', 'النظام بيرجّعلك الكلمة قبل ما تنساها بالظبط.')}
  <div class="stats" style="margin-bottom:16px">
    <div class="stat"><div class="stat-icon">📚</div><strong>${st.learned}</strong><small>كلمة دخلت الذاكرة</small></div>
    <div class="stat"><div class="stat-icon">⏰</div><strong>${st.due}</strong><small>مستنية مراجعة</small></div>
    <div class="stat"><div class="stat-icon">✅</div><strong>${st.mastered}</strong><small>اتقنتها</small></div>
    <div class="stat"><div class="stat-icon">🎯</div><strong>${st.total}</strong><small>إجمالي الكلمات</small></div>
  </div>
  <div class="card">
    ${due.length ? `
      <p style="font-size:11.5px;color:var(--muted);margin-bottom:12px">عندك ${due.length} كلمة مستنية. اسمع الكلمة، قول معناها، وبعدين قيّم نفسك بصراحة.</p>
      <div id="revBox"></div>
    ` : '<div class="empty">مفيش كلمات مستنية دلوقتي. ارجع بكرة، أو ذاكر كلمات جديدة من قسم المفردات.</div>'}
  </div>`;
  if (due.length) startReview(due);
}

let revQueue = [], revIdx = 0, revShown = false;
function startReview(due) {
  revQueue = due.sort(() => Math.random() - 0.5).slice(0, 15);
  revIdx = 0; revShown = false;
  nextCard();
}
function nextCard() {
  const box = document.getElementById('revBox');
  if (!box) return;
  if (revIdx >= revQueue.length) {
    box.innerHTML = '<div class="note">خلصت المراجعة. الكلمات اللي عرفتها هترجع بعد أيام، واللي منعرفهاش هترجع بكرة.</div>';
    return;
  }
  const c = revQueue[revIdx];
  box.innerHTML = `
    <div style="text-align:center;padding:20px 0">
      <div style="font-size:30px;font-weight:800;direction:ltr">${c.en} ${speakBtn(c.en)}</div>
      <div style="color:var(--muted);font-size:11px;margin-top:6px">${c.th} · مستوى ${c.box + 1}</div>
      <div id="revAns" style="font-size:16px;margin:18px 0;color:var(--light);min-height:26px"></div>
      <div class="row" style="justify-content:center">
        <button class="ghost" id="revShow">وريني المعنى</button>
        <button class="primary" id="revOk">عرفتها ✓</button>
        <button class="ghost" id="revNo">منعرفهاش ✗</button>
      </div>
    </div>`;
  document.getElementById('revShow').addEventListener('click', () => {
    document.getElementById('revAns').textContent = c.ar;
  });
  document.getElementById('revOk').addEventListener('click', () => {
    srsAnswer(c.key, true); addXP(2); revIdx++; nextCard();
  });
  document.getElementById('revNo').addEventListener('click', () => {
    document.getElementById('revAns').textContent = c.ar;
    srsAnswer(c.key, false); revIdx++;
    setTimeout(nextCard, 900);
  });
}

/* ============================ اختبار تحديد المستوى ============================ */
const PLACEMENT = [
  { q: 'I ___ a student.', o: ['am', 'is'], a: 0, lv: 'A1' },
  { q: 'She ___ to school every day.', o: ['go', 'goes'], a: 1, lv: 'A1' },
  { q: 'There ___ two books on the table.', o: ['is', 'are'], a: 1, lv: 'A1' },
  { q: 'I ___ coffee yesterday morning.', o: ['drink', 'drank'], a: 1, lv: 'A2' },
  { q: 'He is ___ than his brother.', o: ['tall', 'taller'], a: 1, lv: 'A2' },
  { q: 'We ___ going to travel next week.', o: ['is', 'are'], a: 1, lv: 'A2' },
  { q: 'I have ___ finished my homework.', o: ['just', 'yet'], a: 0, lv: 'B1' },
  { q: 'If it rains, we ___ stay home.', o: ['will', 'would'], a: 0, lv: 'B1' },
  { q: 'She has been working here ___ 2020.', o: ['since', 'for'], a: 0, lv: 'B1' },
  { q: 'The report ___ by the manager yesterday.', o: ['wrote', 'was written'], a: 1, lv: 'B1' },
  { q: 'I wish I ___ more time.', o: ['have', 'had'], a: 1, lv: 'B2' },
  { q: 'He suggested ___ the meeting.', o: ['to postpone', 'postponing'], a: 1, lv: 'B2' },
  { q: 'By next year, I ___ here for five years.', o: ['will work', 'will have been working'], a: 1, lv: 'B2' },
  { q: 'Despite ___ hard, he failed.', o: ['trying', 'he tried'], a: 0, lv: 'B2' },
  { q: 'Hardly ___ when the phone rang.', o: ['I had sat down', 'had I sat down'], a: 1, lv: 'C1' },
  { q: 'It is essential that he ___ on time.', o: ['be', 'is'], a: 0, lv: 'C1' },
  { q: 'The proposal was turned ___ by the board.', o: ['down', 'off'], a: 0, lv: 'C1' },
  { q: 'Were I in your position, I ___ accept.', o: ['would', 'will'], a: 0, lv: 'C1' }
];

function renderPlacement() {
  const prev = store.data.placement;
  view.innerHTML = `
  ${pageHead('تحديد المستوى', '١٨ سؤال من A1 لـ C1. جاوب من غير ما تدور على إجابة.')}
  ${prev ? `<div class="note">آخر مرة عملته: مستواك ${prev.level} — ${new Date(prev.date).toLocaleDateString('ar-EG')}</div>` : ''}
  <div class="card">
    ${PLACEMENT.map((q, i) => `
      <div class="quiz-q">
        <p>${i + 1}. ${q.q} <span class="chip" style="font-size:9px">${q.lv}</span></p>
        ${q.o.map((o, oi) => `<button class="opt" data-pl="${i}" data-o="${oi}" data-a="${q.a}">${o}</button>`).join('')}
      </div>`).join('')}
    <div id="plResult" class="note" style="display:none"></div>
  </div>`;

  let score = 0, answered = 0;
  $$('.opt[data-pl]').forEach(b => b.addEventListener('click', () => {
    const box = b.parentElement;
    if (box.dataset.done) return;
    box.dataset.done = '1';
    $$('.opt', box).forEach(o => { if (+o.dataset.a === +o.dataset.o) o.classList.add('right'); });
    const ok = +b.dataset.a === +b.dataset.o;
    if (!ok) b.classList.add('wrong');
    if (ok) score++;
    answered++;
    if (answered === PLACEMENT.length) finishPlacement(score);
  }));
}

function finishPlacement(score) {
  const total = PLACEMENT.length;
  const pct = Math.round(score / total * 100);
  let level = 'A1';
  if (pct >= 85) level = 'C1';
  else if (pct >= 70) level = 'B2';
  else if (pct >= 50) level = 'B1';
  else if (pct >= 30) level = 'A2';
  store.data.placement = { level, score, date: Date.now() };
  store.save();
  logEvent('عملت اختبار تحديد المستوى: ' + level, '📊');
  const res = document.getElementById('plResult');
  res.style.display = 'block';
  res.innerHTML = `مستواك الحالي: <b>${level}</b> — جاوبت ${score} من ${total} (${pct}%).<br>${level === 'A2' || level === 'A1' ? 'ابدأ من الأكاديمية يوم ١ وخدها بالترتيب.' : 'روح للأكاديمية وأكمل الأيام، وركّز على المراجعة الذكية.'}`;
  addXP(10);
}

/* ============================ وكلاء الذكاء الاصطناعي ============================ */
const AGENTS = [
  { id: 'tutor', ic: '🎓', n: 'المدرس', p: 'أنت مدرس إنجليزي مصري بيشرح بالمصري لمستوى A2→B1. اشرح ببساطة، ادي أمثلة، وبعد الشرح اسأل سؤال للتأكد إنه فهم.' },
  { id: 'code', ic: '💻', n: 'الكود', p: 'أنت مهندس برمجيات بتراجع كود بايثون وجافاسكريبت. لما تبعتلك كود: اشرح المشكلة، ادي النسخة الصح، وقول ليه. خلي الشرح بسيط بالمصري.' },
  { id: 'english', ic: '🗣', n: 'مدرب الإنجليزي', p: 'أنت مدرب إنجليزي. لما يكتبلك جملة إنجليزية: صحح الأخطاء، اشرح كل خطأ في سطر، واديه النسخة الطبيعية اللي بيتكلمها أهل اللغة.' },
  { id: 'cyber', ic: '🛡', n: 'مرشد الأمن', p: 'أنت مرشد أمن معلومات للمبتدئين. اشرح المفاهيم بأمثلة عملية، ووضّح دايمًا الجانب القانوني والأخلاقي.' },
  { id: 'writer', ic: '✍️', n: 'الكاتب', p: 'أنت مساعد كتابة. بتساعد في كتابة إيميلات ومقالات وبوستات بالعربي والإنجليزي. بتسأل عن الجمهور والهدف قبل ما تكتب، وبتدي نسختين.' },
  { id: 'planner', ic: '📋', n: 'المخطط', p: 'أنت مدرب إنتاجية. بتقسم أي هدف لخطوات يومية واقعية، وبتسأل عن الوقت المتاح قبل ما تحط خطة.' },
  { id: 'researcher', ic: '🔎', n: 'الباحث', p: 'أنت باحث. بتلخص المعلومات في نقاط، وبتقول دايمًا إن المعلومات محتاجة تأكيد من مصدر حديث لو كانت أرقام أو أسعار أو أخبار.' }
];


/* ===========================================================
   العقل المحلي — بيشتغل بدون أي مفتاح أو إنترنت
   =========================================================== */
const GRAMMAR_KB = [
  { k: ['present perfect', 'المضارع التام', 'have p.p', 'have been'], t: 'Present Perfect',
    d: 'بنستخدمه لما حاجة حصلت في وقت مش محدد، أو لسه أثرها موجود دلوقتي.\nالتكوين: have/has + التصريف التالت (V3).',
    e: ['I have finished my homework. — خلّصت الواجب (مش مهم إمتى).', 'She has lived in Cairo for 3 years. — عايشة في القاهرة من ٣ سنين (لسه).', 'Have you ever been to Alexandria? — رحت إسكندرية قبل كده؟'],
    n: 'الغلطة الشائعة: I have went ✗ → I have gone ✓. وكمان بنستخدم for مع المدة و since مع نقطة البداية.' },
  { k: ['past simple', 'الماضي البسيط', 'v2'], t: 'Past Simple',
    d: 'حاجة حصلت وخلصت في وقت محدد في الماضي.\nالتكوين: V2 للأفعال العادية، أو did + المصدر في السؤال والنفي.',
    e: ['I watched a film yesterday.', 'He did not come to school.', 'Did you finish the report?'],
    n: 'مع did الفعل يرجع مصدر: Did you went ✗ → Did you go ✓.' },
  { k: ['present continuous', 'المضارع المستمر', 'ing'], t: 'Present Continuous',
    d: 'حاجة بتحصل دلوقتي أو مخطط لها قريب.\nالتكوين: am/is/are + الفعل + ing.',
    e: ['I am studying English now.', 'They are traveling to Hurghada tomorrow.', 'She is not working today.'],
    n: 'أفعال الحالة (know, like, want, need) مش بتاخد ing: I am knowing ✗ → I know ✓.' },
  { k: ['future', 'المستقبل', 'will', 'going to'], t: 'Future — will / going to',
    d: 'will للقرار اللحظي والوعود والتوقعات. going to لخطة متخذة قبل الكلام أو حاجة واضحة من الدليل.',
    e: ['I will help you. — قررت دلوقتي.', 'We are going to visit my uncle Friday. — خطة.', 'Look at those clouds, it is going to rain.'],
    n: 'مش بنقول will بعد when/if في المستقبل: When I will arrive ✗ → When I arrive ✓.' },
  { k: ['conditional', 'if', 'الشرط', 'would'], t: 'الجمل الشرطية',
    d: 'النوع الأول: If + مضارع, will + مصدر (احتمال حقيقي).\nالنوع الثاني: If + ماضي بسيط, would + مصدر (خيال).\nالنوع الثالث: If + had + V3, would have + V3 (ندم على الماضي).',
    e: ['If you study, you will pass.', 'If I had money, I would travel.', 'If I had studied, I would have passed.'],
    n: 'في النوع الثالث بنستخدم had + V3 في الجزء الأول، و would have + V3 في التاني. الاتنين لازم يكونوا نفس النوع.' },
  { k: ['passive', 'المبني للمجهول'], t: 'Passive Voice',
    d: 'بنستخدمه لما الفاعل مش مهم أو مش معروف.\nالتكوين: be + V3 (وبنحول الفاعل لآخر الجملة أو نشيله).',
    e: ['The report was written by Ahmed.', 'English is spoken all over the world.', 'The car has been repaired.'],
    n: 'لازم تحول الزمن على فعل be نفسه: is written / was written / has been written.' },
  { k: ['reported speech', 'الكلام المنقول', 'قال لي', 'نقل كلام'], t: 'Reported Speech',
    d: 'لما تنقل كلام حد، الزمن بيرجع خطوة لورا، والضمائر بتتغير.',
    e: ['"I am tired" → He said he was tired.', '"I will call you" → She said she would call me.'],
    n: 'say من غير مفعول، tell لازم بعده مفعول: He said me ✗ → He told me ✓.' },
  { k: ['article', 'a an the', 'أدوات التعريف', 'الفرق بين a و the'], t: 'a / an / the',
    d: 'a/an لأول ذكر وحاجة من نفس نوعها. the لحاجة معروفة للطرفين أو اتذكرت قبل كده.',
    e: ['I need a pen. (أي قلم)', 'The pen you gave me is broken.'],
    n: 'an قبل صوت متحرك بس: an hour (الـ h مش بتنطق) لكن a university (بتنطق "يو").' },
  { k: ['preposition', 'حروف الجر', 'in on at', 'in و on', 'on و at', 'in و at', 'الفرق بين in', 'الفرق بين on', 'الفرق بين at'], t: 'حروف الجر: in / on / at',
    d: 'at للوقت المحدد والأماكن الصغيرة. on لليوم والتاريخ والأسطح. in للشهور والسنين والأماكن الكبيرة.',
    e: ['at 7 o\'clock, at the door', 'on Monday, on 5 May, on the table', 'in July, in 2026, in Egypt'],
    n: 'في/على/بـ مش دايماً in/on/by. احفظ التعبير كوحدة: interested in, good at, depend on.' },
  { k: ['modal', 'can could should must may', 'الأفعال الناقصة'], t: 'الأفعال الناقصة (Modals)',
    d: 'can قدرة، could قدرة في الماضي أو طلب مؤدب، should نصيحة، must إلزام، may احتمال أو استئذان.',
    e: ['I can swim.', 'You should sleep early.', 'It may rain today.'],
    n: 'بعد الـ modal الفعل مصدر بدون to: I can to swim ✗ → I can swim ✓.' },
  { k: ['comparative', 'superlative', 'المقارنة', 'التفضيل'], t: 'المقارنة والتفضيل',
    d: 'الصفة القصيرة: -er / -est. الصفة الطويلة: more / most.',
    e: ['bigger than, the biggest', 'more expensive than, the most expensive'],
    n: 'good → better → the best، bad → worse → the worst. ومبنقولش more better.' },
  { k: ['question', 'السؤال', 'do does did'], t: 'تكوين السؤال',
    d: 'مع المضارع البسيط: Do/Does + فاعل + مصدر. مع الماضي: Did + فاعل + مصدر. مع فعل be: بنقدّم be.',
    e: ['Do you work here?', 'Does she like coffee?', 'Did they arrive?', 'Are you ready?'],
    n: 'بعد does/did الفعل يرجع مصدر: Does he works ✗ → Does he work ✓.' },
  { k: ['gerund', 'infinitive', 'ing or to'], t: 'Gerund و Infinitive',
    d: 'أفعال بعدها ing: enjoy, finish, avoid, mind, suggest. أفعال بعدها to: want, decide, hope, need, plan.',
    e: ['I enjoy reading.', 'She decided to travel.'],
    n: 'بعض الأفعال بتاخد الاتنين بمعنى مختلف: stop smoking (تبطل) / stop to smoke (توقف عشان تدخن).' }
];

const INTERVIEW_WORDS = [
  ['experience', 'خبرة'], ['skills', 'مهارات'], ['strengths', 'نقاط القوة'], ['weaknesses', 'نقاط الضعف'],
  ['achievement', 'إنجاز'], ['responsibility', 'مسؤولية'], ['deadline', 'موعد نهائي'], ['teamwork', 'عمل جماعي'],
  ['challenge', 'تحدي'], ['opportunity', 'فرصة'], ['salary', 'راتب'], ['notice period', 'مدة الإخطار'],
  ['position', 'وظيفة/منصب'], ['qualification', 'مؤهل'], ['goal', 'هدف'], ['improve', 'يطوّر']
];

const V3 = { went:'gone', saw:'seen', ate:'eaten', came:'come', took:'taken', made:'made', gave:'given', got:'got', did:'done', wrote:'written', spoke:'spoken', broke:'broken', chose:'chosen', drove:'driven', knew:'known', ran:'run', began:'begun', drank:'drunk', forgot:'forgotten', lost:'lost', met:'met', paid:'paid', said:'said', sold:'sold', sent:'sent', told:'told', thought:'thought', won:'won', found:'found', built:'built', bought:'bought', brought:'brought', caught:'caught', taught:'taught', understood:'understood', slept:'slept', left:'left', felt:'felt', kept:'kept', heard:'heard', held:'held', stood:'stood', wore:'worn', threw:'thrown', flew:'flown', grew:'grown', knew:'known', rode:'ridden', rose:'risen', sang:'sung', swam:'swum', rang:'rung' };

const MISTAKES = [
  [/\bi\b/g, 'I', 'الضمير I دايمًا capital'],
  [/\b(i)\s+(am|have|will|can)\s+agree\b/gi, 'I agree', 'agree فعل لوحده، مش بنقول I am agree'],
  [/\bhe\s+don't\b/gi, "he doesn't", 'مع he/she/it بنستخدم doesn\'t'],
  [/\bshe\s+don't\b/gi, "she doesn't", 'مع he/she/it بنستخدم doesn\'t'],
  [/\bthey\s+is\b/gi, 'they are', 'they بياخد are'],
  [/\bwe\s+is\b/gi, 'we are', 'we بياخد are'],
  [/\byou\s+is\b/gi, 'you are', 'you بياخد are'],
  [/\bpeople\s+is\b/gi, 'people are', 'people جمع فبياخد are'],
  [/\b(did|does|do)\s+(\w+)\s+(went|saw|ate|came|took|made|gave|got)\b/gi, null, 'بعد did/does/do الفعل يرجع مصدر'],
  [/\bmore\s+(better|worse|bigger|easier)\b/gi, null, 'مبنقولش more مع صفة أصلاً في صيغة المقارنة'],
  [/\bcan\s+to\s+/gi, 'can ', 'بعد can الفعل من غير to'],
  [/\bmust\s+to\s+/gi, 'must ', 'بعد must الفعل من غير to'],
  [/\bshould\s+to\s+/gi, 'should ', 'بعد should الفعل من غير to'],
  [/\b(have|has)\s+(went|saw|ate|came|took|made|gave|got|did|wrote|spoke|broke|chose|drove|knew|began|drank|forgot|threw|flew|grew|rode|sang|swam|rang|wore|stole)\b/gi, null, 'بعد have/has بنستخدم التصريف التالت (V3)'],
  [/\binformations\b/gi, 'information', 'information مش بتتجمع'],
  [/\badvices\b/gi, 'advice', 'advice مش بتتجمع'],
  [/\bpeoples\b/gi, 'people', 'people أصلاً جمع'],
  [/\bdiscuss\s+about\b/gi, 'discuss', 'discuss من غير about'],
  [/\bexplain\s+me\b/gi, 'explain to me', 'بنقول explain to me']
];

function normAr(s) {
  return s.replace(/[\u064B-\u0652]/g, '').replace(/[أإآ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه').trim();
}

function ingForm(v) {
  v = v.toLowerCase();
  if (/e$/.test(v) && !/ee$/.test(v)) return v.slice(0, -1) + 'ing';
  if (/^(run|swim|sit|get|put|stop|begin|plan)$/.test(v)) return v + v.slice(-1) + 'ing';
  return v + 'ing';
}

function fixEnglish(sentence) {
  let out = sentence.trim();
  const notes = [];
  MISTAKES.forEach(([re, rep, note]) => {
    if (re.test(out)) {
      notes.push(note);
      if (rep !== null) out = out.replace(re, rep);
    }
    re.lastIndex = 0;
  });
  out = out.replace(/\b(have|has)\s+([a-z]+)\b/gi, (m, aux, v) => V3[v.toLowerCase()] ? aux + ' ' + V3[v.toLowerCase()] : m);
  out = out.replace(/\b(am|is|are)\s+(student|teacher|engineer|doctor|manager|designer|employee)\b/gi, (m, a, n) => a + (/^[aeiou]/i.test(n) ? ' an ' : ' a ') + n);
  out = out.replace(/\b(like|love|enjoy|hate|prefer)\s+(play|go|read|watch|eat|run|swim|learn|study|work|travel|listen|cook|write|draw|sing)\b/gi, (m, v, b) => v + ' ' + ingForm(b));
  out = out.replace(/\b(am|is|are)\s+(work|study|live|play|go|need|want|know)\b/gi, (m, a, v) => v);
  if (/\b(have|has)\b/i.test(out) && /\b(yesterday|last (night|week|month|year)|\d+ (days?|weeks?|years?) ago)\b/i.test(out)) notes.push('مع وقت محدد في الماضي استخدم الماضي البسيط مش المضارع التام: I went yesterday');
  out = out.replace(/\s+/g, ' ').replace(/^([a-z])/, m => m.toUpperCase());
  if (!/[.!?]$/.test(out)) out += '.';
  return { fixed: out, notes: [...new Set(notes)] };
}

function localAnswer(q, agentId) {
  const raw = (q || '').trim();
  const t = normAr(raw.toLowerCase());
  const ar = normAr(raw);

  /* ترحيب وشكر */
  if (/^(اهلا|هاي|هلا|سلام|ازيك|hello|hi|hey)\b/.test(t) || /^السلام/.test(ar))
    return 'أهلاً يا أحمد 👋\nأنا شغال دلوقتي من غير مفتاح، يعني برد عليك من مكتبة الموقع نفسها: قواعد، كلمات، تصحيح جمل، وخطط مذاكرة.\nاسألني زي: «اشرحلي Present Perfect» أو «صحح: I have went to Cairo».';
  if (/(شكرا|تسلم|ميرسي|thanks|thank you)/.test(t))
    return 'العفو يا أحمد ❤️\nلو عايز تكمل: قولّي «كلمات الانترفيو» أو «خطة مذاكرة ساعة يوميًا».';

  /* تصحيح جملة إنجليزية */
  const looksEnglish = /[a-z]{3,}/i.test(raw) && (raw.match(/[a-zA-Z]/g) || []).length > (raw.match(/[\u0600-\u06FF]/g) || []).length;
  if (/(صحح|صحّح|correct|fix|غلط فين|راجع)/.test(t) && looksEnglish) {
    const r = fixEnglish(raw.replace(/(صحح|صحّح|correct|fix|راجع|الجملة|:)/gi, '').trim());
    let out = 'الجملة الصح:\n' + r.fixed;
    const changed = r.fixed.toLowerCase().replace(/[.!?]$/, '') !== raw.replace(/(صحح|صحّح|correct|fix|راجع|الجملة|:)/gi, '').trim().toLowerCase().replace(/[.!?]$/, '');
    if (changed && r.notes.length) out += '\n\nاللي اتصلح:\n' + r.notes.map(n => '• ' + n).join('\n');
    else out = 'الجملة دي سليمة:\n' + r.fixed + '\n\nمفيش أخطاء في القواعد الأساسية. لو عايز نسخة بأسلوب أهل اللغة أكتر، فعّل المفتاح من الإعدادات.';
    return out;
  }

  /* كلمات الانترفيو */
  if (/(انترفيو|interview|مقابله عمل|مقابلة عمل)/.test(t))
    return '١٦ كلمة أساسية في الانترفيو:\n\n' + INTERVIEW_WORDS.map(w => '• ' + w[0] + ' — ' + w[1]).join('\n') +
      '\n\nجملة جاهزة: "I have two years of experience in business information systems, and my strength is solving problems under deadlines."';

  /* مجموعة كلمات */
  const themeHit = THEMES.find(th => t.includes(normAr(th.t.toLowerCase()))) ||
    THEMES.find(th => th.id && t.includes(th.id));
  if (/(كلمات|مفردات|vocab|عايز كلمات|اديني كلمات)/.test(t) && themeHit) {
    return 'كلمات ' + themeHit.t + ' ' + themeHit.ic + ':\n\n' +
      themeHit.w.slice(0, 15).map(w => '• ' + w[0] + ' — ' + w[1]).join('\n');
  }

  /* Tell me about yourself */
  if (/(tell me about yourself|عرفني بنفسك|اعرف نفسي|introduce yourself)/.test(t))
    return 'قالب جاهز تقوله في أي انترفيو:\n\n"My name is Ahmed Sayed. I am a third-year Business Information Systems student. I build web projects and a Telegram bot in my free time, which taught me problem solving and self-learning. I am looking for a role where I can grow in data and systems analysis."\n\nنصايح: ٤ جمل بس، اذكر مهارة + دليل عليها، واقفل بالوظيفة اللي بتقدم لها.';

  /* قواعد */
  const g = GRAMMAR_KB.find(x => x.k.some(k => t.includes(normAr(k.toLowerCase()))));
  if (g) {
    return g.t + '\n\n' + g.d + '\n\nأمثلة:\n' + g.e.map(e => '• ' + e).join('\n') + '\n\n⚠️ ' + g.n;
  }
  const b = BASICS.find(x => t.includes(normAr(x.t.replace(/[٠-٩0-9.]/g, '').trim().slice(0, 8))));
  if (b) {
    return b.t + '\n\n' + b.d + '\n\n' + b.r.map(r => '• ' + r).join('\n') + '\n\nأمثلة:\n' + b.e.map(e => '• ' + e.replace(/<\/?b>/g, '')).join('\n') + '\n\n⚠️ ' + b.n;
  }

  /* بحث عن كلمة في القاموس */
  const words = THEMES.flatMap(th => th.w.map(w => ({ en: w[0], ar: w[1], th: th.t })));
  const qEn = (raw.toLowerCase().match(/[a-z']+/g) || []).filter(w => w.length > 2).sort((a, b) => b.length - a.length);
  for (const cand of qEn) {
    const hit = words.find(w => w.en.toLowerCase() === cand) ||
      words.find(w => w.en.toLowerCase().includes(cand) && cand.length > 3);
    if (hit) {
      const same = words.filter(w => w.th === hit.th && w.en !== hit.en).slice(0, 6);
      return '«' + hit.en + '» = ' + hit.ar + '\nمن مجموعة: ' + hit.th +
        '\n\nكلمات قريبة:\n' + same.map(w => '• ' + w.en + ' — ' + w.ar).join('\n');
    }
  }
  const arHit = words.find(w => normAr(w.ar).includes(ar) && ar.length > 1 && ar.length < 15);
  if (arHit && !/(اشرح|ازاي|ليه|امتي|يعني اي)/.test(t))
    return '«' + arHit.ar + '» بالإنجليزي: ' + arHit.en + '\nمن مجموعة: ' + arHit.th;

  /* خطة مذاكرة */
  if (/(خطه|خطة|plan|مذاكره|مذاكرة|جدول|schedule)/.test(t)) {
    const mins = (raw.match(/\d+/) || [])[0] || '60';
    return 'خطة ' + mins + ' دقيقة في اليوم:\n\n' +
      '• ١٥ دقيقة مفردات: ١٠ كلمات جديدة + مراجعة أمس (صفحة المفردات).\n' +
      '• ٢٠ دقيقة استماع: مقطع واحد، واكتب ٥ جمل منه.\n' +
      '• ١٥ دقيقة قواعد: قاعدة واحدة من الأكاديمية + ١٠ تمارين.\n' +
      '• ١٠ دقايق كلام: سجّل نفسك دقيقة عن موضوع اليوم واسمع نفسك.\n\n' +
      'ثبّت الخطة في صفحة «الخطة» عشان تعدّي أيام متتالية، ومراجعة الـ SRS كل تلات أيام.';
  }

  /* مساعدة في الموقع */
  if (/(ازاي|إزاي|فين|how do i|how to)/.test(t))
    return 'أقدر أساعدك في الموقع كذا:\n\n• الأكاديمية: كورس ٧ أيام + قواعد + قراءة.\n• المفردات: ٩ مجموعات بنطق صوتي.\n• TEMON AI: المساعد (شغال بدون مفتاح للقواعد والكلمات).\n• المختبر: أكواد جاهزة للنسخ.\n• الخطة والمهام: تتبع يومك ونقاطك.\n• المخزن: اكتب أي حاجة وعايز ترجع لها.\n\nقولّي انت عايز تعمل إيه بالظبط وأنا أدلّك على الصفحة.';

  /* افتراضي */
  return 'سؤالك: «' + raw + '»\n\n' +
    'أنا دلوقتي بشتغل من غير مفتاح، فبرد من مكتبة الموقع: قواعد إنجليزي، مفردات، تصحيح جمل، وخطط مذاكرة.\n\n' +
    'جرّب واحد من دول:\n• «اشرحلي Present Perfect»\n• «صحح: I have went to Cairo»\n• «كلمات الانترفيو»\n• «خطة مذاكرة ساعة في اليوم»\n\n' +
    'ولو عايز إجابات مفتوحة على أي موضوع، حط مفتاح Gemini من الإعدادات وأنا أرد بذكاء كامل.';
}



function localExam(text, n) {
  const clean = (text || '').replace(/\s+/g, ' ').trim();
  const sents = clean.split(/(?<=[.!?؟])\s+/).filter(s => s.split(' ').length >= 6);
  const words = clean.match(/[\u0600-\u06FF]{5,}|[A-Za-z]{5,}/g) || [];
  const uniq = [...new Set(words)];
  const out = [];
  for (let i = 0; i < Math.min(n, sents.length); i++) {
    const s = sents[i];
    const cand = (s.match(/[\u0600-\u06FF]{5,}|[A-Za-z]{5,}/g) || []);
    if (!cand.length) continue;
    const answer = cand[Math.floor(cand.length / 2)];
    const others = uniq.filter(w => w !== answer).sort(() => Math.random() - 0.5).slice(0, 3);
    if (others.length < 3) break;
    const opts = [answer, ...others].sort(() => Math.random() - 0.5);
    out.push({ q: s.replace(answer, '______'), o: opts, a: opts.indexOf(answer) });
  }
  return out;
}

/* ============================ العقل الثاني ============================ */
function brainAll() {
  if (!store.data.brain) store.data.brain = [];
  return store.data.brain;
}

function renderBrain() {
  const items = brainAll();
  const tags = [...new Set(items.flatMap(i => i.tags || []))];
  const q = store.data.brainQuery || '';
  const filtered = items.filter(i => !q || (i.t + ' ' + i.b + ' ' + (i.tags || []).join(' ')).toLowerCase().includes(q.toLowerCase()));

  view.innerHTML = `
  ${pageHead('العقل الثاني', 'كل فكرة تخطر في بالك، محفوظة ومربوطة.')}
  <div class="card" style="margin-bottom:14px">
    <div class="row">
      <input type="text" id="brTitle" placeholder="عنوان الفكرة" style="flex:1;min-width:150px">
      <input type="text" id="brTags" placeholder="تاجات (بفاصلة)" style="width:170px">
      <button class="primary" id="brAdd">احفظ</button>
    </div>
    <textarea id="brBody" placeholder="اكتب الفكرة... أي حاجة: ملاحظة، سؤال، اقتباس، رابط." style="width:100%;min-height:80px;margin-top:10px;background:rgba(10,8,20,.85);border:1px solid var(--border);border-radius:11px;padding:12px;color:#fff;font-size:12px;line-height:2;outline:0"></textarea>
  </div>

  <div class="row" style="margin-bottom:12px">
    <input type="text" id="brSearch" placeholder="دوّر في أفكارك..." value="${esc(q)}" style="flex:1;min-width:180px">
    ${tags.slice(0, 10).map(t => `<button class="chip" data-tag="${esc(t)}" style="cursor:pointer">${esc(t)}</button>`).join('')}
  </div>

  <div class="section-head"><h3>أفكارك (${filtered.length})</h3></div>
  ${filtered.length ? filtered.map(i => `
    <div class="card" style="margin-bottom:10px">
      <div class="row" style="justify-content:space-between">
        <b style="font-size:13px">${esc(i.t)}</b>
        <small style="color:var(--muted);font-size:10px">${new Intl.DateTimeFormat('ar-EG', { day: 'numeric', month: 'short' }).format(new Date(i.ts))}</small>
      </div>
      <p style="font-size:11.5px;line-height:2;color:#c6bed8;margin-top:8px;white-space:pre-wrap">${esc(i.b)}</p>
      <div class="row" style="margin-top:10px">
        ${(i.tags || []).map(t => `<span class="chip">${esc(t)}</span>`).join('')}
        <button class="ghost" data-brdel="${i.id}" style="margin-right:auto;padding:5px 10px;font-size:10px">مسح</button>
      </div>
    </div>`).join('') : '<div class="empty">لسه مفيش أفكار. أول فكرة اكتبها فوق.</div>'}`;

  const add = () => {
    const t = document.getElementById('brTitle').value.trim();
    const b = document.getElementById('brBody').value.trim();
    const tg = document.getElementById('brTags').value.split(',').map(x => x.trim()).filter(Boolean);
    if (!t && !b) return;
    brainAll().unshift({ id: Date.now(), t: t || b.slice(0, 30), b, tags: tg, ts: Date.now() });
    store.save();
    logEvent('فكرة جديدة: ' + (t || b.slice(0, 25)), '🧠');
    addXP(3);
    renderBrain();
  };
  document.getElementById('brAdd').addEventListener('click', add);
  document.getElementById('brSearch').addEventListener('input', (e) => {
    store.data.brainQuery = e.target.value;
    clearTimeout(window.__bq);
    window.__bq = setTimeout(renderBrain, 400);
  });
  $$('[data-tag]').forEach(b => b.addEventListener('click', () => {
    store.data.brainQuery = b.dataset.tag; store.save(); renderBrain();
  }));
  $$('[data-brdel]').forEach(b => b.addEventListener('click', () => {
    store.data.brain = brainAll().filter(i => i.id !== +b.dataset.brdel);
    store.save(); renderBrain();
  }));
}

/* ============================ التحديات والشارات ============================ */
const CHALLENGES = [
  { id: 'eng30', t: 'تحدي ٣٠ يوم إنجليزي', d: 'كل يوم: ٢٠ دقيقة إنجليزي على الأقل.', days: 30, ic: '🎓' },
  { id: 'code100', t: 'تحدي ١٠٠ يوم برمجة', d: 'كل يوم سطر كود واحد على الأقل.', days: 100, ic: '💻' },
  { id: 'read30', t: 'تحدي القراءة', d: 'كل يوم ١٠ صفحات.', days: 30, ic: '📚' },
  { id: 'write21', t: 'تحدي الكتابة', d: 'كل يوم ٣ جمل بالإنجليزي.', days: 21, ic: '✍️' }
];

const BADGES = [
  { id: 'first', ic: '🌱', t: 'البداية', d: 'أول يوم خلصته', test: (d) => Object.keys(d.days || {}).length >= 1 },
  { id: 'week', ic: '🔥', t: 'أسبوع كامل', d: '٧ أيام متتالية', test: (d) => (d.streak || 0) >= 7 },
  { id: 'course', ic: '🏆', t: 'خلصت الكورس', d: '٧ أيام من الأكاديمية', test: (d) => Object.keys(d.days || {}).length >= 7 },
  { id: 'xp100', ic: '⭐', t: '١٠٠ نقطة', d: 'وصلت ١٠٠ نقطة', test: (d) => (d.xp || 0) >= 100 },
  { id: 'xp500', ic: '💫', t: '٥٠٠ نقطة', d: 'وصلت ٥٠٠ نقطة', test: (d) => (d.xp || 0) >= 500 },
  { id: 'words', ic: '📖', t: '٥٠ كلمة', d: '٥٠ كلمة في المراجعة', test: (d) => Object.keys(d.srs || {}).length >= 50 },
  { id: 'brain', ic: '🧠', t: 'مفكر', d: '١٠ أفكار في العقل الثاني', test: (d) => (d.brain || []).length >= 10 },
  { id: 'chal', ic: '🎯', t: 'تحدي كامل', d: 'خلصت تحدي من آخره', test: (d) => Object.values(d.challenges || {}).some(c => c.done >= c.total) }
];

function renderChallenges() {
  if (!store.data.challenges) store.data.challenges = {};
  const ch = store.data.challenges;
  const earned = BADGES.filter(b => b.test(store.data));

  view.innerHTML = `
  ${pageHead('التحديات والشارات', 'التحدي بيخليك تكمل لما الحماس يخلص.')}

  <div class="section-head"><h3>الشارات</h3><span class="chip">${earned.length} من ${BADGES.length}</span></div>
  <div class="cards" style="grid-template-columns:repeat(4,1fr)">
    ${BADGES.map(b => {
      const has = earned.includes(b);
      return `<div class="card" style="text-align:center;opacity:${has ? 1 : .38}">
        <div style="font-size:26px">${b.ic}</div>
        <h4 style="margin:8px 0 3px">${b.t}</h4>
        <p style="font-size:10px">${b.d}</p>
      </div>`;
    }).join('')}
  </div>

  <div class="section-head"><h3>التحديات</h3></div>
  ${CHALLENGES.map(c => {
    const st = ch[c.id] || { done: 0, total: c.days, last: '', start: null };
    const pct = Math.round(st.done / st.total * 100);
    const today = todayKey();
    const checked = st.last === today;
    return `<div class="card" style="margin-bottom:11px">
      <div class="row" style="justify-content:space-between">
        <div><b style="font-size:13px">${c.ic} ${c.t}</b><p style="font-size:10.5px;color:var(--muted);margin-top:4px">${c.d}</p></div>
        <span class="chip" dir="ltr">${st.done} / ${st.total}</span>
      </div>
      <div class="progress" style="margin:12px 0 8px"><span style="width:${pct}%"></span></div>
      <div class="row">
        <button class="primary" data-check="${c.id}" ${checked || st.done >= st.total ? 'disabled style="opacity:.5"' : ''}>${checked ? '✓ سجلت النهاردة' : 'سجّل النهاردة'}</button>
        <button class="ghost" data-reset="${c.id}" style="padding:8px 12px;font-size:10.5px">ابدأ من الأول</button>
      </div>
    </div>`;
  }).join('')}`;

  $$('[data-check]').forEach(b => b.addEventListener('click', () => {
    const id = b.dataset.check;
    const c = CHALLENGES.find(x => x.id === id);
    const st = store.data.challenges[id] || { done: 0, total: c.days, last: '', start: Date.now() };
    if (st.last === todayKey()) return;
    st.done = Math.min(st.total, st.done + 1);
    st.last = todayKey();
    if (!st.start) st.start = Date.now();
    store.data.challenges[id] = st;
    store.save();
    addXP(5);
    logEvent('سجلت يوم في ' + c.t, c.ic);
    if (st.done >= st.total) logEvent('خلصت ' + c.t + ' بالكامل!', '🏆');
    renderChallenges();
  }));
  $$('[data-reset]').forEach(b => b.addEventListener('click', () => {
    if (!confirm('تبدأ التحدي من الأول؟')) return;
    delete store.data.challenges[b.dataset.reset];
    store.save(); renderChallenges();
  }));
}


/* ============================ مركز الامتحانات ============================ */
function renderExam() {
  view.innerHTML = `
  ${pageHead('مركز الامتحانات', 'الصق أي نص أو ملزمة، والمساعد يطلعلك منها امتحان.')}
  <div class="note">الصق محتوى المحاضرة أو الفصل، اختار عدد الأسئلة، وهيطلعلك امتحان MCQ بوقت وتصحيح تلقائي. محتاج مفتاح TEMON AI.</div>
  <div class="card">
    <textarea id="exText" placeholder="الصق النص هنا..." style="width:100%;min-height:150px;background:rgba(10,8,20,.85);border:1px solid var(--border);border-radius:11px;padding:12px;color:#fff;font-size:12px;line-height:2;outline:0"></textarea>
    <div class="row" style="margin-top:10px">
      <select id="exCount" style="background:rgba(10,8,20,.85);border:1px solid var(--border);border-radius:10px;padding:9px 11px;color:#fff;font-size:11.5px">
        <option value="5">٥ أسئلة</option><option value="8">٨ أسئلة</option><option value="10" selected>١٠ أسئلة</option>
      </select>
      <select id="exMin" style="background:rgba(10,8,20,.85);border:1px solid var(--border);border-radius:10px;padding:9px 11px;color:#fff;font-size:11.5px">
        <option value="0">من غير وقت</option><option value="5">٥ دقايق</option><option value="10" selected>١٠ دقايق</option><option value="20">٢٠ دقيقة</option>
      </select>
      <button class="primary" id="exGo">اعمل الامتحان</button>
    </div>
    <p id="exState" style="margin-top:10px;font-size:11.5px;color:var(--muted)"></p>
  </div>
  <div id="exBox"></div>`;

  document.getElementById('exGo').addEventListener('click', async () => {
    const text = document.getElementById('exText').value.trim();
    const n = +document.getElementById('exCount').value;
    const mins = +document.getElementById('exMin').value;
    const st = document.getElementById('exState');
    if (text.length < 80) { st.textContent = 'النص قصير جدًا — الصق محتوى أطول.'; return; }
    if (!store.data.geminiKey) {
      const lq = localExam(text, n);
      if (!lq.length) { st.textContent = 'النص قصير — الصق فقرة أطول.'; return; }
      st.textContent = 'الامتحان جاهز — ' + lq.length + ' سؤال.';
      runExam(lq, mins);
      return;
    }
    st.textContent = 'بيجهز الأسئلة...';
    try {
      const prompt = `من النص التالي، اعمل ${n} سؤال اختيار من متعدد بالعربي. رجّع JSON فقط بالشكل ده بدون أي كلام قبله أو بعده:
[{"q":"نص السؤال","o":["أ","ب","ج","د"],"a":0}]
حيث a هو رقم الإجابة الصحيحة (0-3). الأسئلة تغطي أهم النقاط في النص.
النص:
${text.slice(0, 6000)}`;
      const res = await fetch('https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent?key=' + encodeURIComponent(store.data.geminiKey), {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }], generationConfig: { temperature: 0.4, maxOutputTokens: 2000 } })
      });
      const data = await res.json();
      if (data.error) throw new Error(data.error.message);
      let raw = (data.candidates?.[0]?.content?.parts || []).map(p => p.text).join('').trim();
      raw = raw.replace(/```json|```/g, '').trim();
      const start = raw.indexOf('[');
      const end = raw.lastIndexOf(']');
      const qs = JSON.parse(raw.slice(start, end + 1));
      st.textContent = 'الامتحان جاهز — ' + qs.length + ' سؤال.';
      runExam(qs, mins);
    } catch (e) {
      st.textContent = 'حصلت مشكلة: ' + (e.message || 'جرّب تاني');
    }
  });
}

let examTimer = null;
function runExam(qs, mins) {
  const box = document.getElementById('exBox');
  let left = mins * 60;
  box.innerHTML = `
    <div class="section-head"><h3>الامتحان</h3><span class="chip" id="exTimer">${mins ? mins + ':00' : 'بدون وقت'}</span></div>
    <div class="card" id="exQs">
      ${qs.map((q, i) => `
        <div class="quiz-q" data-qbox="${i}">
          <p>${i + 1}. ${esc(q.q)}</p>
          ${q.o.map((o, oi) => `<button class="opt" data-ex="${i}" data-o="${oi}" data-a="${q.a}">${esc(o)}</button>`).join('')}
        </div>`).join('')}
      <button class="primary" id="exSubmit" style="margin-top:12px">سلّم</button>
    </div>
    <div id="exResult"></div>`;

  const answers = {};
  $$('[data-ex]').forEach(b => b.addEventListener('click', () => {
    const qi = +b.dataset.ex;
    answers[qi] = +b.dataset.o;
    $$(`[data-ex="${qi}"]`).forEach(o => o.style.borderColor = 'rgba(174,140,255,.16)');
    b.style.borderColor = 'rgba(174,140,255,.8)';
  }));

  if (mins) {
    if (examTimer) clearInterval(examTimer);
    examTimer = setInterval(() => {
      left--;
      const el = document.getElementById('exTimer');
      if (el) el.textContent = Math.floor(left / 60) + ':' + String(left % 60).padStart(2, '0');
      if (left <= 0) { clearInterval(examTimer); examTimer = null; document.getElementById('exSubmit').click(); }
    }, 1000);
  }

  document.getElementById('exSubmit').addEventListener('click', () => {
    if (examTimer) { clearInterval(examTimer); examTimer = null; }
    let score = 0;
    const wrong = [];
    qs.forEach((q, i) => {
      const box2 = document.querySelector(`[data-qbox="${i}"]`);
      const chosen = answers[i];
      const isRight = chosen === q.a;
      if (isRight) score++; else wrong.push(q);
      $$(`[data-ex="${i}"]`).forEach(o => {
        const oi = +o.dataset.o;
        if (oi === q.a) o.classList.add('right');
        else if (oi === chosen) o.classList.add('wrong');
      });
    });
    const pct = Math.round(score / qs.length * 100);
    addXP(score * 2);
    logEvent('امتحان: ' + score + ' من ' + qs.length, '📝');
    document.getElementById('exResult').innerHTML = `
      <div class="note">نتيجتك: <b>${score}</b> من ${qs.length} (${pct}%).</div>
      ${wrong.length ? `<button class="primary" id="exRetry">امتحن تاني في اللي غلطت فيه (${wrong.length})</button>` : '<div class="note">كل حاجة صح 👏</div>'}`;
    const rt = document.getElementById('exRetry');
    if (rt) rt.addEventListener('click', () => runExam(wrong, 0));
  });
}

/* ============================ مصنع المشاريع ============================ */
const PHASES = [
  ['التخطيط', ['تحديد الهدف والجمهور', 'كتابة المتطلبات', 'تقسيم الشغل لمراحل']],
  ['التصميم', ['رسم الواجهات', 'اختيار الألوان والخطوط', 'تجهيز المحتوى']],
  ['التنفيذ', ['بناء الجزء الأساسي', 'ربط الأجزاء', 'تجربة أول نسخة']],
  ['الاختبار', ['تجربة على الموبايل', 'إصلاح الأخطاء', 'مراجعة مع حد تاني']],
  ['النشر', ['رفع على استضافة', 'كتابة وصف المشروع', 'مشاركة اللينك']]
];

function renderFactory() {
  if (!store.data.factory) store.data.factory = [];
  const list = store.data.factory;
  view.innerHTML = `
  ${pageHead('مصنع المشاريع', 'أي فكرة تتحول لمشروع بمراحل ومهام.')}
  <div class="card">
    <div class="row">
      <input type="text" id="pfName" placeholder="اسم المشروع" style="flex:1;min-width:160px">
      <button class="primary" id="pfAdd">اعمل المشروع</button>
    </div>
    <input type="text" id="pfDesc" placeholder="وصف قصير: المشروع بيعمل إيه ولمين" style="width:100%;margin-top:10px;background:rgba(10,8,20,.85);border:1px solid var(--border);border-radius:10px;padding:10px 12px;color:#fff;font-size:11.5px;outline:0">
  </div>

  ${list.length ? list.map(p => {
    const done = p.phases.reduce((a, ph) => a + ph.tasks.filter(t => t.done).length, 0);
    const total = p.phases.reduce((a, ph) => a + ph.tasks.length, 0);
    const pct = Math.round(done / total * 100);
    return `<div class="card" style="margin-bottom:12px">
      <div class="row" style="justify-content:space-between">
        <b style="font-size:13px">${esc(p.name)}</b>
        <span class="chip">${pct}%</span>
      </div>
      ${p.desc ? `<p style="font-size:10.5px;color:var(--muted);margin-top:5px">${esc(p.desc)}</p>` : ''}
      <div class="progress" style="margin:11px 0"><span style="width:${pct}%"></span></div>
      ${p.phases.map((ph, pi) => `
        <div style="margin-top:9px">
          <div style="font-size:11px;color:var(--light);margin-bottom:5px">${ph.t}</div>
          ${ph.tasks.map((t, ti) => `
            <label style="display:flex;gap:8px;align-items:center;font-size:11px;padding:4px 0;cursor:pointer">
              <input type="checkbox" data-pf="${p.id}" data-ph="${pi}" data-t="${ti}" ${t.done ? 'checked' : ''}>
              <span style="${t.done ? 'opacity:.45;text-decoration:line-through' : ''}">${esc(t.t)}</span>
            </label>`).join('')}
        </div>`).join('')}
      <button class="ghost" data-pfdel="${p.id}" style="margin-top:10px;padding:5px 10px;font-size:10px">مسح المشروع</button>
    </div>`;
  }).join('') : '<div class="empty">مفيش مشاريع لسه. اكتب اسم فكرة فوق وابدأ.</div>'}`;

  document.getElementById('pfAdd').addEventListener('click', () => {
    const name = document.getElementById('pfName').value.trim();
    const desc = document.getElementById('pfDesc').value.trim();
    if (!name) return;
    store.data.factory.unshift({
      id: Date.now(), name, desc,
      phases: PHASES.map(([t, tasks]) => ({ t, tasks: tasks.map(x => ({ t: x, done: false })) }))
    });
    store.save();
    logEvent('مشروع جديد: ' + name, '🏭');
    addXP(5);
    renderFactory();
  });
  $$('[data-pf]').forEach(c => c.addEventListener('change', () => {
    const p = store.data.factory.find(x => x.id === +c.dataset.pf);
    p.phases[+c.dataset.ph].tasks[+c.dataset.t].done = c.checked;
    store.save();
    if (c.checked) addXP(3);
    renderFactory();
  }));
  $$('[data-pfdel]').forEach(b => b.addEventListener('click', () => {
    store.data.factory = store.data.factory.filter(x => x.id !== +b.dataset.pfdel);
    store.save(); renderFactory();
  }));
}






/* ============================ الجدول اليومي ============================ */
const DAY_BLOCKS = [
  { id: 'vocab', t: 'كلمات جديدة', d: 'موضوع مفردات + اكتب ١٠ كلمات في ملاحظاتك', m: 20, page: 'vocab', ic: '🔊', core: true },
  { id: 'grammar', t: 'قواعد', d: 'درس اليوم في الأكاديمية + ٥ جمل كتابة', m: 30, page: 'academy', ic: '🎓', core: true },
  { id: 'verbs', t: 'استماع — ٦ أجزاء أفعال', d: '٣٠٠ فعل. اسمع مرة، وتاني مرة كرّر ورا المتكلم', m: 60, page: 'videos', ic: '🔁', core: true },
  { id: 'adj', t: 'جزء صفات', d: 'جزء واحد كل يوم', m: 12, page: 'videos', ic: '🎨', core: false },
  { id: 'sent', t: 'جزءين جمل', d: 'اسمعهم وانت ماشي أو قبل النوم', m: 40, page: 'videos', ic: '💬', core: false },
  { id: 'words', t: 'جزءين من كورس ٥٠٠٠ كلمة', d: 'الكلمات الأهم في اللغة', m: 30, page: 'videos', ic: '📚', core: false },
  { id: 'talk', t: 'محادثة إنجليزي', d: 'اتكلم مع المدرب ١٥ دقيقة، وراجع التصحيح', m: 15, page: 'talk', ic: '🗣', core: true },
  { id: 'review', t: 'مراجعة ذكية', d: 'راجع اللي حفظته بالـ SRS', m: 10, page: 'review', ic: '🧠', core: true },
  { id: 'test', t: 'اختبار اليوم', d: 'اختبر نفسك في اللي اتعلمته', m: 10, page: 'tests', ic: '✍️', core: true }
];

function schedKey() { return new Date().toISOString().slice(0, 10); }

function renderSchedule() {
  if (!store.data.sched) store.data.sched = {};
  const key = schedKey();
  if (!store.data.sched[key]) store.data.sched[key] = {};
  const today = store.data.sched[key];
  const intense = store.data.schedIntense !== false;
  const list = intense ? DAY_BLOCKS : DAY_BLOCKS.filter(b => b.core);
  const doneCount = list.filter(b => today[b.id]).length;
  const totalMin = list.reduce((a, b) => a + b.m, 0);
  const doneMin = list.filter(b => today[b.id]).reduce((a, b) => a + b.m, 0);
  const pct = Math.round(doneCount / list.length * 100);

  const days = [];
  for (let i = 6; i >= 0; i--) {
    const dt = new Date(); dt.setDate(dt.getDate() - i);
    const k = dt.toISOString().slice(0, 10);
    const rec = store.data.sched[k] || {};
    const c = DAY_BLOCKS.filter(b => rec[b.id]).length;
    days.push({ k, label: ['الأحد','الاتنين','التلات','الأربع','الخميس','الجمعة','السبت'][dt.getDay()], c });
  }

  let clock = 7 * 60 + 30;
  const fmt = m => String(Math.floor(m / 60)).padStart(2, '0') + ':' + String(m % 60).padStart(2, '0');

  view.innerHTML = `
  ${pageHead('جدول اليوم', 'الجدول اللي بتمشي عليه كل يوم. علّم على اللي خلصته وهو بيحسبلك الوقت والنسبة.')}
  <div class="card" style="margin-bottom:14px">
    <div class="row" style="justify-content:space-between;align-items:center;margin-bottom:10px">
      <div><b style="font-size:20px">${doneCount}/${list.length}</b><small style="color:var(--muted);display:block;font-size:11px">${doneMin} من ${totalMin} دقيقة</small></div>
      <div class="row" style="gap:8px">
        <button class="ghost ${intense ? 'primary' : ''}" data-mode="1">مكثف (${totalMin}د)</button>
        <button class="ghost ${!intense ? 'primary' : ''}" data-mode="0">أساسي</button>
      </div>
    </div>
    <div style="height:8px;background:rgba(255,255,255,.08);border-radius:99px;overflow:hidden">
      <div style="height:100%;width:${pct}%;background:linear-gradient(90deg,#9565ff,#6b3ce0)"></div>
    </div>
  </div>
  <div class="card" style="margin-bottom:14px">
    <div class="row" style="justify-content:space-between;gap:6px">
      ${days.map(d => `<div style="text-align:center;flex:1">
        <small style="font-size:9.5px;color:#8d84ad;display:block">${d.label}</small>
        <div style="width:26px;height:26px;margin:4px auto;border-radius:8px;display:flex;align-items:center;justify-content:center;font-size:10px;${d.c ? 'background:rgba(70,220,160,.22);color:#7fe8c0' : 'background:rgba(255,255,255,.06);color:#6f6790'}">${d.c || '·'}</div>
      </div>`).join('')}
    </div>
  </div>
  <div class="card">
    ${list.map(b => {
      const st = clock; clock += b.m;
      return `<div class="sched-row ${today[b.id] ? 'sched-done' : ''}">
        <div class="sched-time">${fmt(st)}</div>
        <div class="sched-main">
          <b>${b.ic} ${b.t}</b>
          <small>${b.d}</small>
        </div>
        <div class="sched-dur">${b.m}د</div>
        <button class="ghost" data-go="${b.page}">افتح</button>
        <label class="sched-chk"><input type="checkbox" data-block="${b.id}" ${today[b.id] ? 'checked' : ''}></label>
      </div>`;
    }).join('')}
  </div>
  <div class="note" style="margin-top:14px">الجدول ده بيكمّل خطة «B1 في أسبوع» — لو خلصت الأسبوع، كمّل على نفس الجدول وغيّر القواعد لمسارات البيزنس والبرمجة.</div>`;

  $$('[data-mode]').forEach(b => b.addEventListener('click', () => {
    store.data.schedIntense = b.dataset.mode === '1';
    store.save(); renderSchedule();
  }));
  $$('[data-go]').forEach(b => b.addEventListener('click', () => go(b.dataset.go)));
  $$('[data-block]').forEach(c => c.addEventListener('change', () => {
    const k = schedKey();
    if (!store.data.sched[k]) store.data.sched[k] = {};
    store.data.sched[k][c.dataset.block] = c.checked;
    store.save();
    if (c.checked) addXP(10);
    renderSchedule();
  }));
}

/* ============================ خطة B1 في أسبوع ============================ */
const PLAN7 = [
  { d: 1, goal: 'تحكي عن يومك', theme: 'life', talk: 'day', verbs: [1, 2], min: 90 },
  { d: 2, goal: 'تحكي حكاية حصلت', theme: 'time', talk: 'day', verbs: [3, 4], min: 90 },
  { d: 3, goal: 'تتكلم عن شغلك ودراستك', theme: 'work', talk: 'work', verbs: [5, 6], min: 95 },
  { d: 4, goal: 'تطلب وتتعامل في مطعم وسوق', theme: 'restaurant', talk: 'food', verbs: [7, 8], min: 95 },
  { d: 5, goal: 'تسافر وتتعامل في المطار', theme: 'travel2', talk: 'travel', verbs: [9, 10], min: 100 },
  { d: 6, goal: 'تعبر عن رأيك وتناقش', theme: 'feelings', talk: 'opinion', verbs: [11, 12], min: 100 },
  { d: 7, goal: 'مراجعة كاملة واختبار نفسك', theme: 'city', talk: 'intro', verbs: [13, 14], min: 110 }
];

function renderPlan7() {
  if (!store.data.plan7) store.data.plan7 = {};
  const doneDays = Object.keys(store.data.plan7).filter(k => store.data.plan7[k]).length;
  const pct = Math.round(doneDays / 7 * 100);

  view.innerHTML = `
  ${pageHead('خطة B1 في أسبوع', '٧ أيام، ساعة ونص كل يوم. كل يوم فيه قواعد + كلمات + استماع + كلام + اختبار.')}
  <div class="card" style="margin-bottom:14px">
    <div class="row" style="justify-content:space-between;align-items:center">
      <div><b style="font-size:22px">${doneDays}/7</b><small style="color:var(--muted);display:block;font-size:11px">أيام خلصتها</small></div>
      <div style="flex:1;margin-inline-start:18px">
        <div style="height:8px;background:rgba(255,255,255,.08);border-radius:99px;overflow:hidden">
          <div style="height:100%;width:${pct}%;background:linear-gradient(90deg,#9565ff,#6b3ce0)"></div>
        </div>
        <small style="color:var(--muted);font-size:10.5px">${pct}%</small>
      </div>
    </div>
  </div>

  ${PLAN7.map(p => `
    <div class="day ${store.data.plan7[p.d] ? 'open' : ''}" data-p7="${p.d}">
      <div class="day-head">
        <div class="day-num">${p.d}</div>
        <div><h4>يوم ${p.d} — ${p.goal}</h4><small>${p.min} دقيقة · ${store.data.plan7[p.d] ? 'خلصته ✓' : 'لسه'}</small></div>
        <div class="chk">افتح</div>
      </div>
      <div class="day-body">
        <div class="p7-block"><b>١. قواعد — ٣٠ دقيقة</b><p>افتح الأكاديمية واقرا درس اليوم ${p.d}: القاعدة + الأمثلة، وبعدها حل تمرين كتابة ٥ جمل.</p><button class="ghost" data-go="academy">افتح درس اليوم</button></div>
        <div class="p7-block"><b>٢. كلمات — ٢٠ دقيقة</b><p>افتح موضوع «${(THEMES.find(t => t.id === p.theme) || { t: p.theme }).t}» في المفردات، اسمع الكلمات، واكتب ١٠ منهم في ملاحظاتك بجمل.</p><button class="ghost" data-go="vocab">افتح المفردات</button></div>
        <div class="p7-block"><b>٣. استماع — ٢٠ دقيقة</b><p>شغّل جزءين من سلسلة الأفعال (الجزء ${p.verbs[0]} والجزء ${p.verbs[1]}). اسمع مرة، وتاني مرة كرّر ورا المتكلم.</p><button class="ghost" data-go="videos">افتح السلاسل</button></div>
        <div class="p7-block"><b>٤. كلام — ١٥ دقيقة</b><p>افتح «محادثة إنجليزي» واتكلم مع المدرب. اكتب أو اتكلم بالميكروفون، وراجع التصحيح اللي بيطلعلك.</p><button class="ghost" data-go="talk">افتح المحادثة</button></div>
        <div class="p7-block"><b>٥. اختبار — ١٠ دقيقة</b><p>اختبر نفسك: اختبار اليوم في الأكاديمية + زرار «اختبرني» في السلاسل.</p><button class="ghost" data-go="tests">افتح الاختبارات</button></div>
        <label style="display:flex;gap:9px;align-items:center;font-size:12px;margin-top:12px;cursor:pointer">
          <input type="checkbox" data-p7done="${p.d}" ${store.data.plan7[p.d] ? 'checked' : ''}>
          <span>خلصت يوم ${p.d} كامل</span>
        </label>
      </div>
    </div>`).join('')}

  <div class="section-head"><h3>بعد الأسبوع — تكمل إزاي</h3></div>
  <div class="card">
    <p style="font-size:12px;line-height:2;color:#cdc6e4">الأسبوع ده بيوصلك B1 — يعني تفهم وتتكلم في المواقف اليومية. اللي بعده هو اللي بيخليك طليق فعلاً:</p>
    <ul style="font-size:12px;line-height:2.1;padding-inline-start:18px;color:#d7d0ea">
      <li><b>الأسبوع ٢–٣:</b> الأزمنة المركبة (present perfect continuous، passive)، reported speech، شروط ٢ و٣، و٥٠٠ كلمة جديدة. كمّل سلسلة الأفعال (جزء ١٥ لحد ٣٠) وسلسلة الكلمات.</li>
      <li><b>الأسبوع ٤–٦:</b> الطلاقة — phrasal verbs وcollocations، بودكاست وأفلام، و١٥ دقيقة كلام يومي مع مدرب المحادثة.</li>
      <li><b>الأسبوع ٧–١٢:</b> B2 → C1 — academic writing، idioms، نطق وaccent، مقالات أصلية، وكتابة essays.</li>
    </ul>
    <div class="row" style="margin-top:12px">
      <button class="ghost" data-go="videos">كمّل السلاسل</button>
      <button class="ghost" data-go="writing">تعلّم الكتابة</button>
      <button class="ghost" data-go="review">المراجعة الذكية</button>
    </div>
  </div>`;

  $$('[data-p7] .day-head').forEach(h => h.addEventListener('click', () => h.parentElement.classList.toggle('open')));
  $$('[data-go]').forEach(b => b.addEventListener('click', () => go(b.dataset.go)));
  $$('[data-p7done]').forEach(c => c.addEventListener('change', () => {
    store.data.plan7[c.dataset.p7done] = c.checked;
    store.save();
    if (c.checked) addXP(20);
    renderPlan7();
  }));
}

/* ============================ السلاسل ============================ */
const SERIES_META = {
  verbs: { ic: '🔁', t: 'سلسلة الأفعال', c: '#b9a8ff' },
  adjectives: { ic: '🎨', t: 'سلسلة الصفات', c: '#ffd79a' },
  sentences: { ic: '💬', t: 'سلسلة الجمل', c: '#9fd8ff' },
  words: { ic: '📚', t: 'كورس ٥٠٠٠ كلمة', c: '#7fe8c0' }
};
const PLAN = [
  { key: 'verbs', per: 6 },
  { key: 'adjectives', per: 1 },
  { key: 'sentences', per: 2 },
  { key: 'words', per: 2 }
];

function seriesState(id) {
  if (!store.data.series || Array.isArray(store.data.series)) {
    store.data.series = { verbs: Array.isArray(store.data.series) ? store.data.series : [], adjectives: [] };
  }
  if (!Array.isArray(store.data.series[id])) store.data.series[id] = [];
  return store.data.series[id];
}

function renderVideos() {
  const tab = store.data.seriesTab || 'verbs';
  const ser = SERIES[tab] || SERIES.verbs;
  const done = seriesState(tab);
  const total = ser.parts.length;
  const pct = Math.round(done.length / total * 100);
  const perDay = (PLAN.find(p => p.key === tab) || { per: 3 }).per;
  const totalDays = Math.ceil(total / perDay);
  const currentDay = Math.min(totalDays, Math.floor(done.length / perDay) + 1);
  const dayStart = (currentDay - 1) * perDay;
  const todayParts = ser.parts.slice(dayStart, dayStart + perDay);
  const todayDone = todayParts.filter(p => done.includes(p.n)).length;

  const vDone = seriesState('verbs');
  const aDone = seriesState('adjectives');
  const sDone = seriesState('sentences');
  const todaySent = SENT_SERIES.parts.find(p => !sDone.includes(p.n));
  const nextSent = SENT_SERIES.parts.filter(p => !sDone.includes(p.n)).slice(0, 2);
  const vDay = Math.min(VERB_SERIES.parts.length, vDone.length + 1);
  const aDay = Math.min(ADJ_SERIES.parts.length, aDone.length + 1);
  const todayVerb = VERB_SERIES.parts.find(p => !vDone.includes(p.n));
  const todayAdj = ADJ_SERIES.parts.find(p => !aDone.includes(p.n));

  view.innerHTML = `
  ${pageHead('السلاسل', 'شغّل الجزء جوه الموقع، علّمه خلص، واختبر نفسك بعده.')}
  <div class="row" style="margin-bottom:14px;flex-wrap:wrap;gap:8px">
    ${Object.keys(SERIES).map(k => `<button class="ghost ${tab === k ? 'primary' : ''}" data-tab="${k}">${SERIES_META[k].ic} ${SERIES_META[k].t} (${SERIES[k].parts.length})</button>`).join('')}
  </div>
  <div class="card" style="margin-bottom:14px">
    <div class="row" style="justify-content:space-between;align-items:center">
      <div><b style="font-size:22px">${done.length}/${total}</b><small style="color:var(--muted);display:block;font-size:11px">أجزاء خلصتها</small></div>
      <div style="flex:1;margin-inline-start:18px">
        <div style="height:8px;background:rgba(255,255,255,.08);border-radius:99px;overflow:hidden">
          <div style="height:100%;width:${pct}%;background:linear-gradient(90deg,#9565ff,#6b3ce0)"></div>
        </div>
        <small style="color:var(--muted);font-size:10.5px">${pct}%</small>
      </div>
    </div>
  </div>
  <div class="card" style="margin-bottom:14px">
    <div class="row" style="justify-content:space-between;align-items:center;margin-bottom:10px">
      <b style="font-size:13px">📅 خطة اليوم</b>
      <small style="color:var(--muted);font-size:10.5px">${PLAN.map(p => SERIES_META[p.key].ic + ' ' + seriesState(p.key).length + '/' + SERIES[p.key].parts.length).join(' · ')}</small>
    </div>
    ${PLAN.map(p => {
      const st = seriesState(p.key);
      const parts = SERIES[p.key].parts;
      const dayIdx = Math.floor(st.length / p.per);
      const todays = parts.slice(dayIdx * p.per, dayIdx * p.per + p.per);
      const left = parts.filter(x => !st.includes(x.n)).slice(0, p.per);
      const show = left.length ? left : [];
      return `<div style="margin-bottom:12px">
        <small style="font-size:10.5px;color:${SERIES_META[p.key].c};display:block;margin-bottom:6px">${SERIES_META[p.key].ic} ${SERIES_META[p.key].t} — ${p.per} ${p.per === 1 ? 'جزء' : 'أجزاء'} في اليوم</small>
        <div class="row" style="flex-wrap:wrap;gap:8px">
          ${show.length ? show.map(x => `<button class="ghost primary" data-play="${x.id}">▶ ${x.n}</button>`).join('') : `<small style="color:#5fe0b0;font-size:11px">خلصت السلسلة كلها ✓</small>`}
        </div>
      </div>`;
    }).join('')}
    <p style="font-size:11px;color:var(--muted);margin-top:4px">الأفعال ١١ يوم · الصفات ٧ أيام · الجمل ٣٥ يوم · الكلمات ٣٥ يوم. كل سلسلة بتتحسب لوحدها.</p>
  </div>
  <div class="card" style="margin-bottom:14px">
    <div class="row"><button class="primary" id="quizBtn">🎯 اختبرني في ١٠ ${tab === 'verbs' ? 'أفعال' : tab === 'sentences' ? 'جمل' : tab === 'words' ? 'كلمات' : 'صفات'}</button><button class="ghost" id="nextBtn">▶ كمّل من أول جزء مش متعلم</button></div>
    <div id="quizBox" style="margin-top:12px"></div>
  </div>
  ${tab === 'sentences' ? `
  <div class="card" style="margin-bottom:14px">
    <div class="row" style="justify-content:space-between;align-items:center;margin-bottom:8px">
      <b style="font-size:13px">⭐ فيديو مرجعي</b>
    </div>
    ${FEATURED_VIDEOS.map(v => `
      <div class="row" style="justify-content:space-between;align-items:center;gap:10px;padding:6px 0">
        <div><b style="font-size:12.5px;display:block">${v.t}</b><small style="font-size:10.5px;color:#8d84ad">${v.d}</small></div>
        <button class="ghost" data-play="${v.id}">▶ شغّل</button>
      </div>`).join('')}
  </div>` : ''}
  <div class="card">
    <div class="vid-grid">
      ${ser.parts.map(p => `
        <div class="vid-row ${done.includes(p.n) ? 'vid-done' : ''}">
          <label class="vid-chk"><input type="checkbox" data-vid="${p.n}" ${done.includes(p.n) ? 'checked' : ''}></label>
          <div class="vid-num">${p.n}</div>
          <div class="vid-main"><b>الجزء ${p.n}</b><small>${tab === 'verbs' ? '50 فعل' : 'صفات'}</small></div>
          <button class="ghost" data-play="${p.id}">▶ شغّل</button>
        </div>`).join('')}
    </div>
  </div>
  <div id="playerBox"></div>`;

  $$('[data-tab]').forEach(b => b.addEventListener('click', () => {
    store.data.seriesTab = b.dataset.tab;
    store.save();
    renderVideos();
  }));

  $$('[data-play]').forEach(b => b.addEventListener('click', () => {
    const box = $('#playerBox');
    box.innerHTML = `
      <div class="card" style="margin-top:14px">
        <div style="position:relative;padding-top:56.25%;border-radius:12px;overflow:hidden">
          <iframe src="https://www.youtube.com/embed/${b.dataset.play}?rel=0" style="position:absolute;inset:0;width:100%;height:100%;border:0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
        </div>
      </div>`;
    box.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }));

  $$('[data-vid]').forEach(c => c.addEventListener('change', () => {
    const n = +c.dataset.vid;
    const arr = seriesState(tab);
    const i = arr.indexOf(n);
    if (c.checked && i === -1) arr.push(n);
    if (!c.checked && i > -1) arr.splice(i, 1);
    store.save();
    addXP(5);
    renderVideos();
  }));

  $('#nextBtn').addEventListener('click', () => {
    const arr = seriesState(tab);
    const next = ser.parts.find(p => !arr.includes(p.n));
    if (!next) return alert('خلصت السلسلة كلها 👏');
    const btn = document.querySelector('[data-play="' + next.id + '"]');
    if (btn) btn.click();
  });

  $('#quizBtn').addEventListener('click', () => {
    const source = tab === 'verbs' ? VERBS
      : tab === 'sentences' ? PHRASE_SETS.flatMap(x => x.items)
      : tab === 'words' ? THEMES.flatMap(t => t.w.map(w => [w[0], w[1]]))
      : ADJECTIVES;
    const pool = source.slice().sort(() => Math.random() - 0.5).slice(0, 10);
    const box = $('#quizBox');
    box.innerHTML = pool.map((v, i) => `
      <div class="quiz-q" style="margin-bottom:12px">
        <b dir="ltr" style="font-size:13px">${i + 1}. ${v[0]}</b>
        <div class="row" style="flex-wrap:wrap;gap:6px;margin-top:6px">
          ${[v[1], ...source.filter(x => x[1] !== v[1]).sort(() => Math.random() - 0.5).slice(0, 3).map(x => x[1])]
            .sort(() => Math.random() - 0.5)
            .map(o => `<button class="ghost qopt" data-ok="${o === v[1] ? 1 : 0}">${o}</button>`).join('')}
        </div>
      </div>`).join('') + '<div id="quizScore" style="font-size:12px;color:var(--muted)"></div>';
    let right = 0, answered = 0;
    $$('.qopt', box).forEach(b => b.addEventListener('click', () => {
      if (b.dataset.locked) return;
      b.dataset.locked = '1';
      const ok = b.dataset.ok === '1';
      b.style.background = ok ? 'rgba(70,220,160,.25)' : 'rgba(255,90,120,.25)';
      if (ok) { right++; addXP(2); }
      answered++;
      $('#quizScore').textContent = 'نتيجتك: ' + right + ' من ' + answered;
    }));
  });
}

/* ============================ الصفات ============================ */
function renderAdjectives() {
  const q = (store.data.adjQuery || '').toLowerCase();
  const list = ADJECTIVES.filter(a => !q || a[0].includes(q) || a[1].includes(q) || a[2].includes(q) || a[3].includes(q));
  view.innerHTML = `
  ${pageHead('الصفات', ADJECTIVES.length + ' صفة: المعنى + الضد + المرادف. اسمع النطق وكرّر.')}
  <div class="card" style="margin-bottom:14px">
    <div class="row"><input id="adjSearch" placeholder="ابحث بالعربي أو الإنجليزي..." value="${q}" style="flex:1"></div>
  </div>
  <div class="card">
    <div class="adj-list">
      ${list.map(a => `
        <div class="adj-row">
          <div class="adj-main"><b dir="ltr">${a[0]} ${speakBtn(a[0])}</b><span>${a[1]}</span></div>
          <div class="adj-opp"><small>الضد</small> <b dir="ltr">${a[2]}</b> <span>${a[3]}</span></div>
          <div class="adj-syn"><small>المرادف</small> <b dir="ltr">${a[4]}</b></div>
        </div>`).join('')}
    </div>
    ${list.length ? '' : '<div class="empty">مفيش نتايج. جرّب كلمة تانية.</div>'}
  </div>`;
  bindSpeak(view);
  $('#adjSearch').addEventListener('input', e => {
    store.data.adjQuery = e.target.value;
    const pos = e.target.selectionStart;
    renderAdjectives();
    const el = $('#adjSearch');
    if (el) { el.focus(); el.setSelectionRange(pos, pos); }
  });
}

/* ============================ الأفعال ============================ */
function renderVerbs() {
  const q = (store.data.verbQuery || '').toLowerCase();
  const list = VERBS.filter(v => !q || v[0].includes(q) || v[1].includes(q) || v[3].includes(q) || v[4].includes(q));
  view.innerHTML = `
  ${pageHead('الأفعال', VERBS.length + ' فعل: المعنى + الماضي + الضد. دوس 🔊 على أي فعل.')}
  <div class="card" style="margin-bottom:14px">
    <div class="row"><input id="verbSearch" placeholder="ابحث بالعربي أو الإنجليزي..." value="${q}" style="flex:1"></div>
  </div>
  <div class="card">
    <div class="adj-list">
      ${list.map(v => `
        <div class="adj-row">
          <div class="adj-main"><b dir="ltr">${v[0]} ${speakBtn(v[0])}</b><span>${v[1]}</span></div>
          <div class="adj-opp"><small>الماضي</small> <b dir="ltr">${v[2]}</b></div>
          <div class="adj-syn"><small>الضد</small> <b dir="ltr">${v[3]}</b> <span>${v[4]}</span></div>
        </div>`).join('')}
    </div>
    ${list.length ? '' : '<div class="empty">مفيش نتايج.</div>'}
  </div>`;
  bindSpeak(view);
  $('#verbSearch').addEventListener('input', e => {
    store.data.verbQuery = e.target.value;
    const pos = e.target.selectionStart;
    renderVerbs();
    const el = $('#verbSearch');
    if (el) { el.focus(); el.setSelectionRange(pos, pos); }
  });
}

/* ============================ العبارات الجاهزة ============================ */
function renderPhrases() {
  view.innerHTML = `
  ${pageHead('عبارات جاهزة', PHRASE_SETS.length + ' موقف، ' + PHRASE_SETS.reduce((a, s) => a + s.items.length, 0) + ' عبارة. اسمعها وكرّرها بصوت عالي.')}
  <div class="note">الطريقة: اسمع العبارة → قولها → استخدمها في موقف حقيقي في نفس اليوم. العبارة اللي مش بتتستخدم بتتنسي.</div>
  ${PHRASE_SETS.map(set => `
    <div class="day" data-set="${set.id}">
      <div class="day-head">
        <div class="day-num">${set.ic}</div>
        <div><h4>${set.t}</h4><small>${set.items.length} عبارة</small></div>
        <div class="chk">افتح</div>
      </div>
      <div class="day-body">
        <div class="row" style="margin-bottom:10px"><button class="ghost" data-playall="${set.id}">▶ اسمع الكل</button></div>
        ${set.items.map(it => `
          <div class="phrase">
            <div class="phrase-en" dir="ltr">${it[0]} ${speakBtn(it[0])}</div>
            <div class="phrase-ar">${it[1]}</div>
          </div>`).join('')}
      </div>
    </div>`).join('')}`;

  $$('[data-set] .day-head').forEach(h => h.addEventListener('click', () => {
    h.parentElement.classList.toggle('open');
  }));
  bindSpeak(view);
  $$('[data-playall]').forEach(b => b.addEventListener('click', () => {
    const set = PHRASE_SETS.find(s => s.id === b.dataset.playall);
    let i = 0;
    const next = () => { if (i >= set.items.length) return; speak(set.items[i][0]); i++; setTimeout(next, 2200); };
    next();
  }));
}

/* ============================ مدرب المحادثة ============================ */
function renderTalk() {
  if (!store.data.talk) store.data.talk = { topic: 'intro', log: [] };
  const topic = TALK_TOPICS.find(t => t.id === store.data.talk.topic) || TALK_TOPICS[0];

  view.innerHTML = `
  ${pageHead('محادثة إنجليزي', 'اتكلم إنجليزي معايا، وأنا هصححلك وأكمّل معاك. اكتب أو اتكلم بالميكروفون.')}
  <div class="row" style="flex-wrap:wrap;margin-bottom:14px">
    ${TALK_TOPICS.map(t => `<button class="ghost ${t.id === topic.id ? 'primary' : ''}" data-topic="${t.id}">${t.ic} ${t.t}</button>`).join('')}
  </div>
  <div class="card">
    <div id="talkLog" style="display:flex;flex-direction:column;gap:10px;max-height:52vh;overflow-y:auto;margin-bottom:12px"></div>
    <div class="ai-input">
      <input id="talkInput" placeholder="Type in English..." dir="ltr">
      <button id="talkMic" class="ghost" title="اتكلم">🎤</button>
      <button id="talkSend">➤</button>
    </div>
    <p style="font-size:11px;color:var(--muted);margin-top:8px">${topic.ic} ${topic.hint}</p>
  </div>
  <div class="row" style="margin-top:10px"><button class="ghost" id="talkReset">ابدأ من الأول</button><button class="ghost" id="talkClear">امسح المحادثة</button></div>`;

  const log = $('#talkLog');

  const bubble = (who, text, extra) => {
    const d = document.createElement('div');
    d.style.cssText = who === 'me'
      ? 'align-self:flex-start;background:rgba(149,101,255,.22);border:1px solid rgba(174,140,255,.35);padding:10px 13px;border-radius:14px 14px 14px 4px;font-size:12.5px;line-height:1.9;max-width:88%;direction:ltr;text-align:left'
      : 'align-self:flex-end;background:rgba(255,255,255,.05);border:1px solid rgba(174,140,255,.16);padding:10px 13px;border-radius:14px 14px 4px 14px;font-size:12.5px;line-height:1.9;max-width:88%;direction:ltr;text-align:left';
    d.textContent = text;
    log.appendChild(d);
    if (extra) {
      const e = document.createElement('div');
      e.style.cssText = 'align-self:flex-end;max-width:88%;font-size:11px;line-height:1.9;color:#ffd79a;background:rgba(255,196,80,.08);border:1px solid rgba(255,196,80,.22);border-radius:10px;padding:8px 11px';
      e.innerHTML = extra;
      log.appendChild(e);
    }
    log.scrollTop = log.scrollHeight;
    return d;
  };

  if (!store.data.talk.log.length) {
    store.data.talk.log.push({ who: 'ai', text: topic.opener });
    store.save();
  }
  store.data.talk.log.forEach(m => bubble(m.who, m.text, m.extra));

  const send = () => {
    const input = $('#talkInput');
    const text = input.value.trim();
    if (!text) return;
    input.value = '';
    store.data.talk.log.push({ who: 'me', text });
    bubble('me', text);
    const r = talkReply(text, topic.id);
    let extra = '';
    if (r.notes.length && r.corrected.toLowerCase() !== text.toLowerCase()) {
      extra = '<b>تصحيح:</b> ' + r.corrected + '<br>' + r.notes.map(n => '• ' + n).join('<br>');
    }
    store.data.talk.log.push({ who: 'ai', text: r.reply, extra });
    bubble('ai', r.reply, extra);
    speak(r.reply);
    store.save();
  };

  $('#talkSend').addEventListener('click', send);
  $('#talkInput').addEventListener('keydown', e => { if (e.key === 'Enter') send(); });

  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  $('#talkMic').addEventListener('click', () => {
    if (!SR) { alert('الميكروفون مش مدعوم في المتصفح ده. اكتب بالإنجليزي وأنا هصحح.'); return; }
    const rec = new SR();
    rec.lang = 'en-US';
    rec.interimResults = false;
    rec.onresult = ev => { $('#talkInput').value = ev.results[0][0].transcript; send(); };
    rec.start();
    $('#talkMic').textContent = '🔴';
    rec.onend = () => { $('#talkMic').textContent = '🎤'; };
  });

  $$('[data-topic]').forEach(b => b.addEventListener('click', () => {
    store.data.talk.topic = b.dataset.topic;
    store.data.talk.log = [];
    store.save();
    renderTalk();
  }));
  $('#talkReset').addEventListener('click', () => {
    const t = TALK_TOPICS.find(x => x.id === store.data.talk.topic) || TALK_TOPICS[0];
    store.data.talk.log = [{ who: 'ai', text: t.opener }];
    store.save(); renderTalk();
  });
  $('#talkClear').addEventListener('click', () => { store.data.talk.log = []; store.save(); renderTalk(); });
}

/* ============================ الحياة اليومية ============================ */
const ROUTINE = {
  morning: ['صحية: شرب مية', 'أذكار الصباح', 'مراجعة سريعة (١٠ دقايق)', 'أهم ٣ مهام لليوم'],
  evening: ['مراجعة كلمة النهاردة', 'مذاكرة ساعة', 'أذكار المساء', 'تقييم اليوم']
};

function renderDaily() {
  const key = todayKey();
  if (!store.data.daily) store.data.daily = {};
  const d = store.data.daily[key] || { m: [], e: [], sleep: '', study: '', note: '' };

  view.innerHTML = `
  ${pageHead('الحياة اليومية', 'روتين الصبح والليل، نومك، ومذاكرتك.')}
  <div class="grid2">
    <div class="card">
      <h4>🌅 روتين الصبح</h4>
      ${ROUTINE.morning.map((t, i) => `
        <label style="display:flex;gap:9px;align-items:center;font-size:11.5px;padding:7px 0;cursor:pointer">
          <input type="checkbox" data-dm="${i}" ${d.m.includes(i) ? 'checked' : ''}>
          <span style="${d.m.includes(i) ? 'opacity:.5;text-decoration:line-through' : ''}">${t}</span>
        </label>`).join('')}
    </div>
    <div class="card">
      <h4>🌙 روتين الليل</h4>
      ${ROUTINE.evening.map((t, i) => `
        <label style="display:flex;gap:9px;align-items:center;font-size:11.5px;padding:7px 0;cursor:pointer">
          <input type="checkbox" data-de="${i}" ${d.e.includes(i) ? 'checked' : ''}>
          <span style="${d.e.includes(i) ? 'opacity:.5;text-decoration:line-through' : ''}">${t}</span>
        </label>`).join('')}
    </div>
  </div>

  <div class="card" style="margin-top:14px">
    <h4>أرقام النهاردة</h4>
    <div class="row" style="margin-top:10px">
      <span style="font-size:11.5px">نمت كام ساعة؟</span>
      <input type="number" id="dSleep" value="${d.sleep}" step="0.5" style="width:90px">
      <span style="font-size:11.5px;margin-right:12px">ذاكرت كام ساعة؟</span>
      <input type="number" id="dStudy" value="${d.study}" step="0.5" style="width:90px">
      <button class="primary" id="dSave">حفظ</button>
    </div>
  </div>

  <div class="card" style="margin-top:14px">
    <h4>مراجعة آخر اليوم</h4>
    <p style="font-size:11px;color:var(--muted);margin:6px 0 10px">إيه اللي مشي كويس؟ وإيه اللي هتعمله أحسن بكرة؟</p>
    <textarea id="dNote" style="width:100%;min-height:90px;background:rgba(10,8,20,.85);border:1px solid var(--border);border-radius:11px;padding:12px;color:#fff;font-size:12px;line-height:2;outline:0">${esc(d.note)}</textarea>
  </div>`;

  const save = () => {
    const cur = store.data.daily[key] || { m: [], e: [], sleep: '', study: '', note: '' };
    cur.sleep = document.getElementById('dSleep').value;
    cur.study = document.getElementById('dStudy').value;
    cur.note = document.getElementById('dNote').value;
    store.data.daily[key] = cur;
    store.save();
    toast('✓ اتحفظ');
  };
  $$('[data-dm]').forEach(c => c.addEventListener('change', () => {
    const cur = store.data.daily[key] || { m: [], e: [], sleep: '', study: '', note: '' };
    const i = +c.dataset.dm;
    cur.m = c.checked ? [...new Set([...cur.m, i])] : cur.m.filter(x => x !== i);
    store.data.daily[key] = cur; store.save();
    if (c.checked) addXP(2);
    renderDaily();
  }));
  $$('[data-de]').forEach(c => c.addEventListener('change', () => {
    const cur = store.data.daily[key] || { m: [], e: [], sleep: '', study: '', note: '' };
    const i = +c.dataset.de;
    cur.e = c.checked ? [...new Set([...cur.e, i])] : cur.e.filter(x => x !== i);
    store.data.daily[key] = cur; store.save();
    if (c.checked) addXP(2);
    renderDaily();
  }));
  document.getElementById('dSave').addEventListener('click', save);
  document.getElementById('dNote').addEventListener('blur', save);
}

function renderSettings() {
  view.innerHTML = `
  ${pageHead('الإعدادات', 'بياناتك محفوظة في المتصفح بس.')}
  <div class="card">
    <h4>البيانات</h4>
    <p style="margin-top:6px">كل تقدمك (الأيام، المهام، الأهداف) محفوظ في localStorage على الجهاز ده. لو مسحت بيانات المتصفح هيروح.</p>
    <div class="row" style="margin-top:14px">
      <button class="ghost" id="exportBtn">تصدير كود التقدم</button>
      <button class="ghost" id="resetBtn">مسح كل التقدم</button>
    </div>
    <div id="exportBox" class="note" style="display:none;word-break:break-all;direction:ltr;text-align:left"></div>

    <h4 style="margin-top:22px">استيراد من ملف</h4>
    <p style="margin-top:6px">لو نزّلت نسخة احتياطية قبل كده، ارفعها هنا وهترجع كل حاجة زي ما كانت.</p>
    <div class="row" style="margin-top:10px">
      <input type="file" id="importFile" accept=".json,application/json" style="font-size:11px;color:#cbbfe8">
    </div>

    <h4 style="margin-top:22px">الوصولية</h4>
    <p style="margin-top:6px">ظبط الموقع على مزاج عينك.</p>
    <div class="row" style="margin-top:12px">
      <span style="font-size:11px;color:var(--muted)">حجم الخط</span>
      <input type="range" id="fontScale" min="85" max="130" step="5" value="${(store.data.settings && store.data.settings.fontScale) || 100}" style="flex:1;min-width:140px">
      <span class="chip" id="fsVal">${(store.data.settings && store.data.settings.fontScale) || 100}%</span>
    </div>
    <div class="row" style="margin-top:10px">
      <label style="font-size:11.5px;display:flex;align-items:center;gap:8px"><input type="checkbox" id="contrastToggle" ${store.data.settings && store.data.settings.contrast ? 'checked' : ''}> تباين عالي</label>
      <label style="font-size:11.5px;display:flex;align-items:center;gap:8px"><input type="checkbox" id="biguiToggle" ${store.data.settings && store.data.settings.bigui ? 'checked' : ''}> واجهة أكبر</label>
      <button class="ghost" id="focusToggle">🎯 وضع التركيز</button>
    </div>

    <h4 style="margin-top:22px">نقل التقدم من جهاز لجهاز</h4>
    <p style="margin-top:6px">المتصفح بيحفظ كل جهاز لوحده. عشان تنقل تقدمك من اللاب للموبايل: دوس «تصدير كود التقدم» هنا، خد الكود، والصقه في المربع ده على الجهاز التاني واضغط استيراد.</p>
    <div class="row" style="margin-top:12px">
      <input type="text" id="importBox" placeholder="الصق الكود هنا" style="flex:1;min-width:200px;direction:ltr">
      <button class="primary" id="importBtn">استيراد</button>
    </div>
    <p id="importMsg" style="margin-top:8px;color:var(--green);font-size:11px"></p>
  </div>
  <div class="card" style="margin-top:14px">
    <h4>مفتاح TEMON AI</h4>
    <p style="margin-top:6px">هات مفتاح مجاني من aistudio.google.com/apikey والصقه هنا. بيتحفظ على جهازك بس، ومش بيتبعت لأي حد غير جوجل.</p>
    <div class="row" style="margin-top:12px">
      <input type="text" id="apiKey" placeholder="AIza..." value="${store.data.geminiKey || ''}" style="flex:1;min-width:200px;direction:ltr">
      <button class="primary" id="saveKey">حفظ</button>
    </div>
    <p id="keyMsg" style="margin-top:8px;color:var(--green);font-size:11px"></p>
  </div>

  <div class="card" style="margin-top:14px">
    <h4>عن الموقع</h4>
    <p style="margin-top:6px">TEMON — Digital Universe. HTML + CSS + JavaScript بس، من غير أي مكتبات. يشتغل من غير إنترنت (ما عدا خط Cairo).</p>
  </div>`;

  $('#exportBtn').addEventListener('click', () => {
    const box = $('#exportBox');
    box.style.display = 'block';
    box.textContent = JSON.stringify(store.data);
    downloadBackup();
  });
  const imp = $('#importFile');
  if (imp) imp.addEventListener('change', (e) => { if (e.target.files[0]) importBackup(e.target.files[0]); });
  const fs = $('#fontScale');
  if (fs) fs.addEventListener('input', () => {
    store.data.settings = store.data.settings || {};
    store.data.settings.fontScale = +fs.value;
    store.save(); applySettings();
    $('#fsVal').textContent = fs.value + '%';
  });
  const ct = $('#contrastToggle');
  if (ct) ct.addEventListener('change', () => {
    store.data.settings = store.data.settings || {};
    store.data.settings.contrast = ct.checked;
    store.save(); applySettings();
  });
  const bg = $('#biguiToggle');
  if (bg) bg.addEventListener('change', () => {
    store.data.settings = store.data.settings || {};
    store.data.settings.bigui = bg.checked;
    store.save(); applySettings();
  });
  const fz = $('#focusToggle');
  if (fz) fz.addEventListener('click', toggleFocus);
  $('#saveKey').addEventListener('click', () => {
    store.data.geminiKey = $('#apiKey').value.trim();
    store.save();
    $('#keyMsg').textContent = store.data.geminiKey ? '✓ اتحفظ. روح لـ TEMON AI وجربه.' : 'اتمسح.';
  });
  $('#importBtn').addEventListener('click', () => {
    const raw = $('#importBox').value.trim();
    const msg = $('#importMsg');
    if (!raw) return;
    try {
      const obj = JSON.parse(raw);
      if (typeof obj !== 'object' || obj === null) throw new Error('bad');
      localStorage.setItem(store.key, JSON.stringify(obj));
      store.load();
      msg.style.color = 'var(--green)';
      msg.textContent = '✓ اتستورد. راجع الأكاديمية والمهام.';
      document.getElementById('streakNum').textContent = store.data.streak;
    } catch (e) {
      msg.style.color = 'var(--red)';
      msg.textContent = 'الكود مش صح. اتأكد إنك نسخته كله.';
    }
  });
  $('#resetBtn').addEventListener('click', () => {
    if (!confirm('متأكد؟ كل التقدم هيمسح.')) return;
    localStorage.removeItem(store.key);
    store.load(); renderSettings();
  });
}

/* ============================ الراوتر ============================ */

if (typeof TRACK_CYBER !== 'undefined') TRACKS.cyber = TRACK_CYBER;
if (typeof TRACK_PYTHON !== 'undefined') TRACKS.python = TRACK_PYTHON;
if (typeof TRACK_WEB !== 'undefined') TRACKS.web = TRACK_WEB;
if (typeof TRACK_AI !== 'undefined') TRACKS.ai = TRACK_AI;
if (typeof TRACK_WRITING !== 'undefined') TRACKS.writing = TRACK_WRITING;
if (typeof TRACK_ARABIC !== 'undefined') TRACKS.arabic = TRACK_ARABIC;

const PAGES = {
  home: renderHome, academy: renderAcademy, work: renderWork, vocab: renderVocab,
  reading: renderReading, tests: renderTests, basics: renderBasics,
  time: renderTime, security: () => renderTrack('cyber'), python: () => renderTrack('python'), web: () => renderTrack('web'), aiLearn: () => renderTrack('ai'), writing: () => renderTrack('writing'), arabic: () => renderTrack('arabic'), ai: renderAI, lab: renderLab,
  library: renderLibrary, ideas: renderIdeas, goals: renderGoals,
  notes: renderNotes, adjectives: renderAdjectives, verbs: renderVerbs, videos: renderVideos, plan7: renderPlan7, schedule: renderSchedule, phrases: renderPhrases, talk: renderTalk, brain: renderBrain, challenges: renderChallenges, exam: renderExam, factory: renderFactory, daily: renderDaily, review: renderReview, placement: renderPlacement, calendar: renderCalendar, timeline: renderTimeline, resources: renderResources, tasks: renderTasks, projects: renderProjects, settings: renderSettings
};

function revealAll() {
  const els = $$('.welcome, .hero, .section-head, .stats, .cards, .bottom-grid, .day, .card, .note, .book, .ai-box')
    .filter(el => !el.closest('.day-body'));
  els.forEach(el => el.classList.add('reveal'));
  $$('.stats, .cards').forEach(el => el.classList.add('stagger'));
  if (!('IntersectionObserver' in window)) { els.forEach(el => el.classList.add('in')); return; }
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
  }, { threshold: 0.06 });
  els.forEach(el => io.observe(el));
}

function go(page) {
  const fn = PAGES[page] || renderHome;
  const v = document.getElementById('view');
  if (v) {
    v.classList.remove('page-in');
    void v.offsetWidth;
  }
  fn();
  revealAll();
  if (v) v.classList.add('page-in');
  $$('.nav-item').forEach(i => i.classList.toggle('active', i.dataset.page === page));
  document.getElementById('sidebar').classList.remove('open');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

$$('.nav-item').forEach(i => i.addEventListener('click', () => go(i.dataset.page)));

document.getElementById('menuBtn').addEventListener('click', () => {
  document.getElementById('sidebar').classList.toggle('open');
});




/* ============================ تثبيت التطبيق ============================ */
let deferredPrompt = null;
const installBtn = document.getElementById('installBtn');

window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  deferredPrompt = e;
});

window.addEventListener('appinstalled', () => {
  if (installBtn) installBtn.style.display = 'none';
  deferredPrompt = null;
});

if (installBtn) {
  installBtn.addEventListener('click', async () => {
    if (deferredPrompt) {
      deferredPrompt.prompt();
      const res = await deferredPrompt.userChoice;
      deferredPrompt = null;
      if (res.outcome === 'accepted') installBtn.style.display = 'none';
      return;
    }
    const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent);
    alert(isIOS
      ? 'على الآيفون: دوس زرار المشاركة (المربع اللي فيه سهم) تحت، وبعدين «إضافة إلى الشاشة الرئيسية».'
      : 'افتح الموقع من Chrome أو Edge، وبعدين من القائمة (⋮) اختار «تثبيت التطبيق» أو «إضافة إلى الشاشة الرئيسية».\n\nملاحظة: لازم الموقع يكون على لينك https — من ملف على الجهاز مش هينفع.');
  });
}

if (window.matchMedia('(display-mode: standalone)').matches && installBtn) {
  installBtn.style.display = 'none';
}


/* ساعة الشريط العلوي */
setInterval(() => {
  const el = document.getElementById('topClock');
  if (!el) return;
  const n = new Date();
  el.textContent = String(n.getHours() % 12 || 12) + ':' + String(n.getMinutes()).padStart(2, '0') + ' ' + (n.getHours() >= 12 ? 'م' : 'ص');
}, 1000);

/* ============================ البداية ============================ */

(function init() {
  if (!store.data.goals.length) store.data.goals = GOALS_SEED.map(g => ({ ...g }));
  if (!store.data.tasks.length) store.data.tasks = TASKS_SEED.map(t => ({ title: t, done: false }));
  store.save();
  document.getElementById('streakNum').textContent = store.data.streak;
  applySettings();
  const pal = document.getElementById('palette');
  if (pal) {
    document.getElementById('palInput').addEventListener('input', (e) => renderPalette(e.target.value));
    document.getElementById('palInput').addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closePalette();
      if (e.key === 'Enter') {
        const first = document.querySelector('.pal-item');
        if (first) first.click();
      }
    });
    pal.addEventListener('click', (e) => { if (e.target === pal) closePalette(); });
  }
  document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); openPalette(); }
    if (e.key === 'Escape') closePalette();
  });
  const sbox = document.getElementById('search');
  if (sbox) {
    sbox.addEventListener('focus', () => { sbox.blur(); openPalette(); });
    sbox.addEventListener('click', () => { sbox.blur(); openPalette(); });
  }
  go('home');
})();
