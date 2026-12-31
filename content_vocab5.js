/* ===== مفردات الجزء الخامس: ظروف، روابط، أفعال مركبة، حروف جر ===== */
const VOCAB_EXTRA5 = [
  { id: 'phrasal', t: 'الأفعال المركبة (Phrasal Verbs)', ic: '🔗', w: [
    ['give up','يستسلم'],['find out','يكتشف'],['look for','يبحث عن'],['look after','يعتني بـ'],['look forward to','يتشوق لـ'],
    ['take off','يقلع/يخلع'],['take care of','يهتم بـ'],['put on','يلبس'],['put off','يأجل'],['put away','يرتب'],
    ['turn on','يشغّل'],['turn off','يقفل'],['turn up','يوصل/يرفع الصوت'],['turn down','يرفض/يخفض'],['pick up','يجيب/يرفع'],
    ['drop off','ينزّل حد'],['get up','يصحى'],['get on','يركب'],['get off','ينزل'],['get along with','يتفاهم مع'],
    ['go on','يكمل'],['go out','يخرج'],['come back','يرجع'],['come up with','يجيب بفكرة'],['carry on','يكمل'],
    ['set up','يجهّز/يؤسس'],['set off','يبدأ رحلة'],['break down','يتعطل'],['break up','ينفصل'],['bring up','يربي/يذكر'],
    ['call back','يرجع يتصل'],['call off','يلغي'],['check in','يسجل وصول'],['check out','يسجل خروج'],['fill in','يملا'],
    ['fill out','يملا استمارة'],['figure out','يفهم/يحل'],['hang out','يتجمع مع أصحابه'],['hold on','يستنى'],['keep on','يكمل'],
    ['keep up','يواكب'],['let down','يخيّب'],['look up','يدور على معلومة'],['make up','يختلق/يتصالح'],['move on','يكمل'],
    ['pass out','يغمى عليه'],['pay back','يرجع فلوس'],['point out','يوضح'],['run out of','يخلص منه'],['show up','يحضر'],
    ['sort out','يحل/يرتب'],['take part in','يشارك في'],['throw away','يرمي'],['try on','يقيس'],['wake up','يصحى'],
    ['work out','يتمرن/ينجح'],['write down','يكتب'],['deal with','يتعامل مع'],['end up','ينتهي بـ'],['give back','يرجّع']
  ]},
  { id: 'adverbs', t: 'الظروف (Adverbs)', ic: '⚡', w: [
    ['always','دايماً'],['usually','عادةً'],['often','كثيراً'],['sometimes','أحياناً'],['rarely','نادراً'],
    ['never','أبداً'],['already','بالفعل'],['yet','لسه'],['still','لسه'],['just','لسه حالاً'],
    ['ever','في أي وقت'],['soon','قريباً'],['recently','مؤخراً'],['immediately','فوراً'],['suddenly','فجأة'],
    ['finally','أخيراً'],['eventually','في الآخر'],['gradually','تدريجياً'],['quickly','بسرعة'],['slowly','ببطء'],
    ['carefully','بحذر'],['easily','بسهولة'],['hardly','بالعافيه'],['almost','تقريباً'],['completely','تماماً'],
    ['probably','على الأرجح'],['certainly','بالتأكيد'],['maybe','يمكن'],['actually','في الحقيقة'],['especially','خصوصاً'],
    ['however','لكن'],['therefore','لذلك'],['otherwise','وإلا'],['instead','بدلاً من'],['besides','جانب كده'],
    ['moreover','علاوة على'],['meanwhile','في نفس الوقت'],['furthermore','كمان'],['nevertheless','مع ذلك'],['anyway','على أي حال'],
    ['here','هنا'],['there','هناك'],['everywhere','في كل مكان'],['somewhere','في مكان ما'],['nowhere','في أي مكان'],
    ['abroad','بالخارج'],['upstairs','فوق'],['downstairs','تحت'],['indoors','جوه'],['outdoors','بره'],
    ['twice','مرتين'],['once','مرة'],['again','تاني'],['together','مع بعض'],['alone','لوحده'],
    ['forward','للأمام'],['backward','للخلف'],['straight','على طول'],['exactly','بالظبط'],['at least','على الأقل'],
    ['at most','على الأكثر'],['in fact','في الواقع'],['of course','طبعاً'],['by the way','بالمناسبة'],['as usual','كالعادة']
  ]},
  { id: 'connectors', t: 'أدوات الربط', ic: '🪢', w: [
    ['and','و'],['but','لكن'],['or','أو'],['so','فـ'],['because','لأن'],
    ['although','رغم إن'],['though','مع إن'],['while','بينما'],['whereas','في حين'],['unless','إلا لو'],
    ['if','لو'],['in case','في حالة'],['as long as','طالما'],['until','لحد ما'],['since','منذ/بما إن'],
    ['as soon as','بمجرد ما'],['before','قبل'],['after','بعد'],['during','خلال'],['instead of','بدل ما'],
    ['in addition','بالإضافة'],['for example','مثلاً'],['for instance','على سبيل المثال'],['such as','زي'],['in other words','بمعنى آخر'],
    ['on the other hand','من ناحية تانية'],['as a result','نتيجة لذلك'],['due to','بسبب'],['because of','بسبب'],['thanks to','بفضل'],
    ['even though','رغم إن'],['despite','رغم'],['in spite of','رغم'],['not only','مش بس'],['but also','لكن كمان'],
    ['either','أيضاً (في النفي)'],['neither','ولا'],['both','الاتنين'],['all','كل'],['none','ولا واحد'],
    ['first','أولاً'],['then','بعدها'],['next','التالي'],['finally','أخيراً'],['to sum up','خلاصة القول']
  ]},
  { id: 'preps', t: 'حروف الجر واستخداماتها', ic: '📍', w: [
    ['in','في'],['on','على'],['at','عند'],['to','إلى'],['from','من'],
    ['with','مع'],['without','بدون'],['by','بواسطة'],['for','لـ'],['about','عن'],
    ['of','من (ملكية)'],['into','إلى داخل'],['onto','على سطح'],['through','من خلال'],['across','عبر'],
    ['along','على طول'],['around','حول'],['behind','ورا'],['in front of','قدام'],['between','بين'],
    ['among','بين (أكتر من اتنين)'],['above','فوق'],['below','تحت'],['under','تحت'],['over','فوق/أكتر من'],
    ['next to','جنب'],['near','قريب من'],['opposite','قبالة'],['against','ضد'],['towards','باتجاه'],
    ['during','خلال'],['before','قبل'],['after','بعد'],['until','لحد'],['since','منذ'],
    ['despite','رغم'],['except','ما عدا'],['according to','حسب'],['instead of','بدل'],['in spite of','رغم']
  ]},
  { id: 'qwords', t: 'أدوات الاستفهام والضمائر', ic: '❓', w: [
    ['what','إيه'],['who','مين'],['where','فين'],['when','إمتى'],['why','ليه'],
    ['how','إزاي'],['which','أنهي'],['whose','بتاع مين'],['how much','بكام/قد إيه'],['how many','كام واحد'],
    ['how long','قد إيه مدة'],['how often','كل قد إيه'],['how far','قد إيه بعيد'],['what time','الساعة كام'],['what kind','أنهي نوع'],
    ['I','أنا'],['you','انت'],['he','هو'],['she','هي'],['it','هو/هي (لغير العاقل)'],
    ['we','إحنا'],['they','هم'],['me','ني'],['him','ه'],['her','ها'],
    ['us','نا'],['them','هم'],['my','بتاعي'],['your','بتاعك'],['his','بتاعه'],
    ['her','بتاعها'],['our','بتاعنا'],['their','بتاعهم'],['mine','بتاعي (لوحده)'],['yours','بتاعك (لوحده)'],
    ['myself','نفسي'],['yourself','نفسك'],['himself','نفسه'],['ourselves','نفسنا'],['themselves','نفسهم']
  ]},
  { id: 'timeexp', t: 'تعبيرات الوقت', ic: '🕰', w: [
    ['now','دلوقتي'],['right now','حالاً'],['today','النهاردة'],['tonight','الليلة'],['tomorrow','بكرة'],
    ['yesterday','امبارح'],['the day after tomorrow','بعد بكرة'],['the day before yesterday','أول امبارح'],['this morning','الصبح'],['this evening','بالليل'],
    ['last night','امبارح بالليل'],['next week','الأسبوع الجاي'],['last week','الأسبوع اللي فات'],['next month','الشهر الجاي'],['last month','الشهر اللي فات'],
    ['next year','السنة الجاية'],['last year','السنة اللي فاتت'],['in a minute','بعد دقيقة'],['in an hour','بعد ساعة'],['in a few days','بعد كام يوم'],
    ['a while ago','من شوية'],['recently','مؤخراً'],['lately','الأيام دي'],['soon','قريب'],['later','بعدين'],
    ['early','مبكر'],['late','متأخر'],['on time','في الميعاد'],['in time','قبل الميعاد'],['just in time','بالعافية في الميعاد'],
    ['every day','كل يوم'],['every week','كل أسبوع'],['once a week','مرة في الأسبوع'],['twice a month','مرتين في الشهر'],['all day','طول اليوم'],
    ['all the time','طول الوقت'],['from time to time','من وقت للتاني'],['at the moment','في اللحظة دي'],['for now','مؤقتاً'],['so far','لحد دلوقتي']
  ]}
];
