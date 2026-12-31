/* ===== مفردات إضافية — مواضيع جديدة وكلمات أكتر ===== */
const VOCAB_MORE = {
  fruit: [['blueberry','بلوبيري'],['raspberry','توت'],['papaya','بابايا'],['avocado','أفوكادو'],['grapefruit','جريب فروت'],['lime','ليمون أخضر'],['mandarin','يوسفي'],['nectarine','خوخ ناعم'],['guava','جوافة'],['sugarcane','قصب']],
  veg: [['cauliflower','قرنبيط'],['broccoli','بروكلي'],['green bean','فاصوليا خضرا'],['okra','بامية'],['turnip','لفت'],['sweet potato','بطاطا'],['green onion','بصل أخضر'],['artichoke','خرشوف'],['molokhia','ملوخية'],['chickpea','حمص']],
  traffic: [['traffic officer','عسكري مرور'],['overtake','يتخطى'],['honk','يكلاكس'],['rear-view mirror','مراية'],['steering wheel','طارة'],['brake','فرامل'],['accelerate','يسرّع'],['give way','يدّي أولوية'],['bus lane','حارة الأتوبيس'],['pedestrian crossing','معبر مشاة']],
  market: [['aisle','ممر'],['weigh','يوزن'],['cash','كاش'],['card payment','دفع بالكارت'],['loyalty card','كارت خصم'],['bulk','بالجملة'],['organic','أورجانيك'],['return policy','سياسة الاسترجاع'],['stock','متوفر'],['aisle number','رقم الممر']]
};

const VOCAB_EXTRA = [
  { id: 'metro', t: 'المترو', ic: '🚇', w: [
    ['metro','مترو'],['station','محطة'],['platform','رصيف المحطة'],['ticket','تذكرة'],['ticket machine','ماكينة التذاكر'],
    ['line','خط'],['transfer','تحويل'],['exit','خروج'],['entrance','مدخل'],['escalator','سلم متحرك'],
    ['elevator','أسانسير'],['crowded','زحمة'],['carriage','عربة'],['next stop','المحطة الجاية'],['terminal','آخر المحطة'],
    ['fare','سعر التذكرة'],['smart card','كارت ذكي'],['barrier','بوابة'],['delay','تأخير'],['announcement','إعلان'],
    ['seat','كرسي'],['standing','واقف'],['rush hour','وقت الزحمة'],['last train','آخر قطار']
  ]},
  { id: 'train', t: 'القطر والمحطة', ic: '🚆', w: [
    ['train','قطر'],['railway','سكة حديد'],['track','قضبان'],['locomotive','قاطرة'],['coach','عربة قطر'],
    ['first class','درجة أولى'],['second class','درجة تانية'],['sleeper','عربة نوم'],['departure','قيام'],['arrival','وصول'],
    ['timetable','جدول المواعيد'],['one-way ticket','تذكرة اتجاه واحد'],['return ticket','تذكرة ذهاب وعودة'],['reserved seat','مقعد محجوز'],['conductor','كمسارى'],
    ['crossing','مزلقان'],['buffer','صدّام'],['carriage number','رقم العربة'],['luggage rack','رف الشنط'],['dining car','عربة سفرة'],
    ['signal','إشارة'],['junction','ملتقى السكك'],['derail','يخرج عن القضبان'],['level crossing','مزلقان']
  ]},
  { id: 'airport', t: 'الطيارة والمطار', ic: '✈️', w: [
    ['airport','مطار'],['terminal','صالة'],['boarding pass','كارت صعود الطيارة'],['passport','جواز سفر'],['visa','تأشيرة'],
    ['check-in','تسجيل الوصول'],['security check','فحص أمني'],['gate','بوابة'],['boarding','الصعود'],['departure lounge','صالة المغادرة'],
    ['runway','مدرج'],['takeoff','إقلاع'],['landing','هبوط'],['delay','تأخير'],['cancelled','ملغية'],
    ['luggage','شنط'],['hand luggage','شنطة يد'],['customs','جمارك'],['aisle seat','كرسي ممر'],['window seat','كرسي شباك'],
    ['flight attendant','مضيفة'],['seat belt','حزام الأمان'],['turbulence','مطبات هوائية'],['connecting flight','طيارة ترانزيت']
  ]},
  { id: 'restaurant', t: 'المطعم والطلبات', ic: '🍽', w: [
    ['menu','منيو'],['order','طلب'],['waiter','جرسون'],['table for two','طربيزة لاتنين'],['reservation','حجز'],
    ['starter','مقبلات'],['main course','الطبق الرئيسي'],['dessert','حلو'],['drink','مشروب'],['bill','الحساب'],
    ['tip','بقشيش'],['takeaway','تيك أواي'],['delivery','توصيل'],['medium rare','نصف استواء'],['well done','مستوي'],
    ['spicy','حار'],['mild','مش حار'],['vegetarian','نباتي'],['allergy','حساسية'],['extra cheese','جبنة زيادة'],
    ['no ice','من غير تلج'],['refill','إعادة تعبئة'],['change','الباقي'],['card or cash','كارت ولا كاش']
  ]},
  { id: 'cafe', t: 'الكافيه والمشروبات', ic: '☕', w: [
    ['coffee','قهوة'],['tea','شاي'],['espresso','إسبريسو'],['latte','لاتيه'],['cappuccino','كابتشينو'],
    ['americano','أمريكانو'],['mocha','موكا'],['hot chocolate','شوكولاتة ساخنة'],['juice','عصير'],['smoothie','سموذي'],
    ['water','مية'],['sparkling water','مية غازية'],['sugar','سكر'],['milk','لبن'],['cream','كريمة'],
    ['iced','بالثلج'],['large','كبير'],['small','صغير'],['to go','للمشي'],['straw','شفاطة']
  ]},
  { id: 'hotel', t: 'الفندق', ic: '🏨', w: [
    ['hotel','فندق'],['reception','استقبال'],['check-in','تسجيل وصول'],['check-out','مغادرة'],['room key','مفتاح الغرفة'],
    ['single room','غرفة فردية'],['double room','غرفة مزدوجة'],['suite','سويت'],['floor','دور'],['view','منظر'],
    ['breakfast included','الفطار مشمول'],['room service','خدمة الغرف'],['housekeeping','تنظيف الغرف'],['towels','فوط'],['air conditioning','تكييف'],
    ['Wi-Fi password','باسورد الواي فاي'],['luggage storage','تخزين الشنط'],['wake-up call','مكالمة تنبيه'],['complaint','شكوى'],['extra bed','سرير زيادة']
  ]},
  { id: 'clothes', t: 'الهدوم والمقاسات', ic: '👕', w: [
    ['shirt','قميص'],['t-shirt','تيشيرت'],['trousers','بنطلون'],['jeans','جينز'],['jacket','جاكيت'],
    ['coat','بالطو'],['dress','فستان'],['skirt','جيبة'],['shoes','جزمة'],['sneakers','سنيكرز'],
    ['socks','شرابات'],['belt','حزام'],['scarf','سكارف'],['hat','طاقية'],['glasses','نظارة'],
    ['size','مقاس'],['fit','قصة'],['tight','ضيق'],['loose','واسع'],['try on','يقيس'],
    ['fitting room','غرفة القياس'],['receipt','إيصال'],['exchange','استبدال'],['on sale','عليه خصم']
  ]},
  { id: 'work', t: 'الشغل والمكتب', ic: '💼', w: [
    ['office','مكتب'],['meeting','اجتماع'],['deadline','موعد نهائي'],['report','تقرير'],['manager','مدير'],
    ['colleague','زميل'],['client','عميل'],['salary','راتب'],['contract','عقد'],['interview','انترفيو'],
    ['task','مهمة'],['project','مشروع'],['schedule','جدول'],['overtime','ساعات إضافية'],['leave','إجازة'],
    ['resign','يستقيل'],['promotion','ترقية'],['training','تدريب'],['presentation','عرض تقديمي'],['feedback','تقييم'],
    ['work from home','شغل من البيت'],['shift','وردية'],['target','هدف'],['paperwork','ورق']
  ]},
  { id: 'tech', t: 'الكمبيوتر والإنترنت', ic: '💻', w: [
    ['computer','كمبيوتر'],['laptop','لابتوب'],['screen','شاشة'],['keyboard','كيبورد'],['mouse','ماوس'],
    ['charger','شاحن'],['battery','بطارية'],['password','باسورد'],['account','حساب'],['download','تحميل'],
    ['upload','رفع'],['install','تركيب'],['update','تحديث'],['crash','يقف'],['backup','نسخة احتياطية'],
    ['browser','متصفح'],['tab','تاب'],['link','رابط'],['attachment','مرفق'],['Wi-Fi','واي فاي'],
    ['storage','مساحة تخزين'],['file','ملف'],['folder','فولدر'],['search','بحث']
  ]},
  { id: 'family', t: 'العيلة والناس', ic: '👨‍👩‍👧', w: [
    ['family','عيلة'],['father','أب'],['mother','أم'],['brother','أخ'],['sister','أخت'],
    ['son','ابن'],['daughter','بنت'],['grandfather','جد'],['grandmother','جدة'],['uncle','عم/خال'],
    ['aunt','عمة/خالة'],['cousin','ابن عم'],['nephew','ابن الأخ'],['niece','بنت الأخ'],['husband','جوز'],
    ['wife','مرات'],['friend','صاحب'],['neighbour','جار'],['relative','قريب'],['guest','ضيف'],
    ['engaged','مخطوب'],['married','متجوز'],['single','أعزب'],['twins','توأم']
  ]},
  { id: 'school', t: 'المدرسة والجامعة', ic: '🎓', w: [
    ['school','مدرسة'],['university','جامعة'],['lecture','محاضرة'],['exam','امتحان'],['grade','درجة'],
    ['homework','واجب'],['assignment','تكليف'],['semester','ترم'],['subject','مادة'],['professor','أستاذ'],
    ['student','طالب'],['library','مكتبة'],['notebook','كشكول'],['pen','قلم'],['schedule','جدول'],
    ['attendance','حضور'],['scholarship','منحة'],['graduation','تخرج'],['degree','شهادة'],['research','بحث'],
    ['presentation','عرض'],['group work','شغل جماعي'],['deadline','آخر موعد'],['revision','مراجعة']
  ]},
  { id: 'weather', t: 'الجو', ic: '🌤', w: [
    ['weather','جو'],['sunny','مشمس'],['cloudy','غايم'],['rainy','مطر'],['windy','فيه هوا'],
    ['hot','حر'],['cold','برد'],['humid','رطوبة'],['dry','ناشف'],['storm','عاصفة'],
    ['thunder','رعد'],['lightning','برق'],['fog','شبورة'],['snow','تلج'],['temperature','درجة الحرارة'],
    ['forecast','توقعات الجو'],['umbrella','شمسية'],['heatwave','موجة حر'],['breeze','نسيم'],['shower','مطرة سريعة']
  ]},
  { id: 'animals', t: 'الحيوانات', ic: '🐾', w: [
    ['cat','قطة'],['dog','كلب'],['horse','حصان'],['cow','بقرة'],['sheep','خروف'],
    ['goat','عنزة'],['chicken','فرخة'],['duck','بطة'],['pigeon','حمامة'],['camel','جمل'],
    ['donkey','حمار'],['lion','أسد'],['tiger','نمر'],['elephant','فيل'],['monkey','قرد'],
    ['fish','سمكة'],['bird','عصفور'],['snake','تعبان'],['rabbit','أرنب'],['mouse','فار'],
    ['insect','حشرة'],['butterfly','فراشة'],['bee','نحلة'],['ant','نملة']
  ]},
  { id: 'feelings', t: 'المشاعر', ic: '💬', w: [
    ['happy','مبسوط'],['sad','زعلان'],['angry','غضبان'],['tired','تعبان'],['excited','متحمس'],
    ['nervous','متوتر'],['scared','خايف'],['bored','زهقان'],['proud','فخور'],['grateful','ممتن'],
    ['confused','محتار'],['relieved','مرتاح'],['lonely','وحيد'],['confident','واثق'],['jealous','غيران'],
    ['surprised','متفاجئ'],['disappointed','مخيَّب'],['stressed','مضغوط'],['calm','هادي'],['hopeful','متفائل']
  ]},
  { id: 'directions', t: 'الاتجاهات والسؤال عن الطريق', ic: '🧭', w: [
    ['turn right','اتجه يمين'],['turn left','اتجه شمال'],['go straight','امشي على طول'],['roundabout','دوار'],['next to','جنب'],
    ['opposite','قبالة'],['behind','ورا'],['in front of','قُدّام'],['between','بين'],['nearby','قريب'],
    ['far','بعيد'],['corner','ناصية'],['traffic light','إشارة'],['bridge','كوبري'],['square','ميدان'],
    ['block','حي/شارع'],['entrance','مدخل'],['exit','مخرج'],['landmark','علامة مميزة'],['how far','قد إيه بعيد']
  ]},
  { id: 'bank', t: 'البنك والفلوس', ic: '🏦', w: [
    ['bank','بنك'],['account','حساب'],['balance','رصيد'],['deposit','إيداع'],['withdraw','سحب'],
    ['transfer','تحويل'],['loan','قرض'],['interest','فايدة'],['installment','قسط'],['credit card','كريدت كارد'],
    ['debit card','كارت خصم'],['ATM','ماكينة صراف'],['PIN','رقم سري'],['statement','كشف حساب'],['currency','عملة'],
    ['exchange rate','سعر الصرف'],['fee','عمولة'],['receipt','إيصال'],['overdraft','سحب على المكشوف'],['savings','مدخرات']
  ]},
  { id: 'doctor', t: 'الدكتور والصيدلية', ic: '🩺', w: [
    ['doctor','دكتور'],['clinic','عيادة'],['hospital','مستشفى'],['appointment','ميعاد'],['symptom','عَرَض'],
    ['fever','سخونية'],['headache','صداع'],['cough','كحة'],['sore throat','التهاب زور'],['stomach ache','مغص'],
    ['allergy','حساسية'],['prescription','روشتة'],['pharmacy','صيدلية'],['medicine','دوا'],['pill','قرص'],
    ['dose','جرعة'],['side effect','عرض جانبي'],['injection','حقنة'],['bandage','لزقة'],['X-ray','أشعة']
  ]},
  { id: 'sports', t: 'الرياضة', ic: '⚽', w: [
    ['football','كورة قدم'],['match','ماتش'],['team','فريق'],['coach','مدرب'],['player','لاعب'],
    ['goal','هدف'],['referee','حكم'],['stadium','استاد'],['training','تمرين'],['gym','جيم'],
    ['swimming','سباحة'],['running','جري'],['cycling','عجلة'],['basketball','باسكت'],['tennis','تنس'],
    ['warm up','تسخين'],['injury','إصابة'],['score','نتيجة'],['champion','بطل'],['fitness','لياقة']
  ]}
];
