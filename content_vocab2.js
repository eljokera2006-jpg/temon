/* ===== مفردات الجزء التاني ===== */
const VOCAB_EXTRA2 = [
  { id: 'body', t: 'الجسم والأعضاء', ic: '🫀', w: [
    ['head','راس'],['hair','شعر'],['face','وش'],['eye','عين'],['ear','ودن'],
    ['nose','مناخير'],['mouth','بق'],['tooth','سنة'],['tongue','لسان'],['neck','رقبة'],
    ['shoulder','كتف'],['arm','دراع'],['elbow','كوع'],['hand','إيد'],['finger','صابع'],
    ['chest','صدر'],['back','ضهر'],['stomach','معدة'],['waist','وسط'],['leg','رجل'],
    ['knee','ركبة'],['foot','قدم'],['ankle','كاحل'],['skin','جلد'],['bone','عظمة'],
    ['muscle','عضلة'],['heart','قلب'],['lung','رئة'],['brain','مخ'],['blood','دم'],
    ['kidney','كلية'],['liver','كبد']
  ]},
  { id: 'kitchen', t: 'المطبخ وأدواته', ic: '🍳', w: [
    ['kitchen','مطبخ'],['fridge','تلاجة'],['freezer','فريزر'],['oven','فرن'],['stove','بوتاجاز'],
    ['microwave','ميكروويف'],['kettle','كاتيل'],['blender','خلاط'],['toaster','محمصة'],['sink','حوض'],
    ['pot','حلة'],['pan','طاسة'],['plate','طبق'],['bowl','سلطانية'],['cup','كوباية'],
    ['glass','كوب'],['fork','شوكة'],['knife','سكينة'],['spoon','معلقة'],['cutting board','لوح تقطيع'],
    ['grater','مبشرة'],['peeler','قشارة'],['colander','مصفاة'],['lid','غطا'],['apron','مريلة'],
    ['dishwasher','غسالة أطباق'],['washing machine','غسالة'],['trash','زبالة'],['drawer','درج'],['cabinet','دولاب']
  ]},
  { id: 'nature', t: 'الطبيعة', ic: '🌿', w: [
    ['nature','طبيعة'],['tree','شجرة'],['flower','زهرة'],['grass','نجيلة'],['leaf','ورقة شجر'],
    ['seed','بذرة'],['root','جذر'],['branch','فرع'],['forest','غابة'],['desert','صحراء'],
    ['mountain','جبل'],['hill','تلة'],['valley','وادي'],['river','نهر'],['sea','بحر'],
    ['ocean','محيط'],['lake','بحيرة'],['beach','شاطئ'],['island','جزيرة'],['sky','سما'],
    ['sun','شمس'],['moon','قمر'],['star','نجمة'],['cloud','سحابة'],['rain','مطر'],
    ['wind','ريح'],['sand','رمل'],['stone','حجر'],['soil','تراب'],['fire','نار']
  ]},
  { id: 'city', t: 'المدينة والأماكن', ic: '🏙', w: [
    ['city','مدينة'],['town','بلدة'],['village','قرية'],['street','شارع'],['square','ميدان'],
    ['building','عمارة'],['tower','برج'],['bridge','كوبري'],['park','حديقة'],['playground','ملعب أطفال'],
    ['mosque','جامع'],['church','كنيسة'],['school','مدرسة'],['hospital','مستشفى'],['pharmacy','صيدلية'],
    ['bank','بنك'],['post office','مكتب بريد'],['police station','قسم شرطة'],['fire station','مطافي'],['market','سوق'],
    ['mall','مول'],['restaurant','مطعم'],['cafe','كافيه'],['cinema','سينما'],['museum','متحف'],
    ['library','مكتبة'],['stadium','استاد'],['factory','مصنع'],['parking lot','جراج'],['bus stop','موقف أتوبيس']
  ]},
  { id: 'business', t: 'البيزنس والتسويق', ic: '📈', w: [
    ['business','شغل/تجارة'],['company','شركة'],['startup','شركة ناشئة'],['customer','عميل'],['market share','حصة سوقية'],
    ['profit','ربح'],['loss','خسارة'],['revenue','إيرادات'],['cost','تكلفة'],['budget','ميزانية'],
    ['investment','استثمار'],['investor','مستثمر'],['brand','علامة تجارية'],['logo','لوجو'],['slogan','شعار'],
    ['campaign','حملة'],['target audience','الجمهور المستهدف'],['content','محتوى'],['advertisement','إعلان'],['discount','خصم'],
    ['supply','توريد'],['demand','طلب'],['competition','منافسة'],['strategy','استراتيجية'],['growth','نمو'],
    ['partnership','شراكة'],['contract','عقد'],['invoice','فاتورة'],['tax','ضريبة'],['launch','إطلاق']
  ]},
  { id: 'law', t: 'القانون والحكومة', ic: '⚖️', w: [
    ['law','قانون'],['court','محكمة'],['judge','قاضي'],['lawyer','محامي'],['case','قضية'],
    ['crime','جريمة'],['evidence','دليل'],['witness','شاهد'],['sentence','حكم'],['prison','سجن'],
    ['fine','غرامة'],['contract','عقد'],['rights','حقوق'],['duty','واجب'],['government','حكومة'],
    ['ministry','وزارة'],['parliament','برلمان'],['president','رئيس'],['election','انتخابات'],['vote','تصويت'],
    ['citizen','مواطن'],['passport','جواز'],['identity card','بطاقة هوية'],['license','رخصة'],['permit','تصريح'],
    ['tax','ضريبة'],['customs','جمارك'],['border','حدود'],['embassy','سفارة'],['consulate','قنصلية']
  ]},
  { id: 'science', t: 'العلم والبحث', ic: '🔬', w: [
    ['science','علم'],['research','بحث'],['experiment','تجربة'],['theory','نظرية'],['hypothesis','فرضية'],
    ['data','بيانات'],['result','نتيجة'],['evidence','دليل'],['analysis','تحليل'],['sample','عينة'],
    ['method','طريقة'],['accuracy','دقة'],['measurement','قياس'],['laboratory','معمل'],['microscope','ميكروسكوب'],
    ['energy','طاقة'],['gravity','جاذبية'],['atom','ذرة'],['cell','خلية'],['gene','جين'],
    ['chemical','مادة كيميائية'],['reaction','تفاعل'],['temperature','درجة حرارة'],['pressure','ضغط'],['volume','حجم'],
    ['physics','فيزياء'],['chemistry','كيمياء'],['biology','أحياء'],['math','رياضيات'],['statistics','إحصاء']
  ]},
  { id: 'music', t: 'الموسيقى والفن', ic: '🎨', w: [
    ['music','موسيقى'],['song','أغنية'],['singer','مغني'],['band','فرقة'],['instrument','آلة موسيقية'],
    ['guitar','جيتار'],['piano','بيانو'],['drum','طبلة'],['violin','كمان'],['flute','ناي'],
    ['melody','لحن'],['rhythm','إيقاع'],['lyrics','كلمات الأغنية'],['concert','حفلة'],['audience','جمهور'],
    ['stage','مسرح'],['ticket','تذكرة'],['art','فن'],['painting','لوحة'],['artist','فنان'],
    ['drawing','رسم'],['sculpture','نحت'],['design','تصميم'],['color','لون'],['shade','درجة لون'],
    ['frame','برواز'],['gallery','جاليري'],['exhibition','معرض'],['photo','صورة'],['camera','كاميرا']
  ]},
  { id: 'foodtypes', t: 'أنواع الأكل والتوابل', ic: '🍲', w: [
    ['rice','رز'],['pasta','مكرونة'],['bread','عيش'],['meat','لحمة'],['chicken','فراخ'],
    ['fish','سمك'],['shrimp','جمبري'],['egg','بيض'],['cheese','جبنة'],['butter','زبدة'],
    ['yogurt','زبادي'],['soup','شوربة'],['salad','سلطة'],['sandwich','ساندوتش'],['pizza','بيتزا'],
    ['burger','برجر'],['fries','بطاطس محمرة'],['grilled','مشوي'],['fried','مقلي'],['baked','في الفرن'],
    ['salt','ملح'],['pepper','فلفل'],['cumin','كمون'],['cinnamon','قرفة'],['turmeric','كركم'],
    ['ginger','زنجبيل'],['garlic powder','بودرة توم'],['chili','شطة'],['vinegar','خل'],['oil','زيت']
  ]},
  { id: 'money', t: 'التسوق والمال', ic: '💳', w: [
    ['money','فلوس'],['cash','كاش'],['coin','عملة معدنية'],['note','ورقة فلوس'],['wallet','محفظة'],
    ['price','سعر'],['total','الإجمالي'],['change','الباقي'],['receipt','إيصال'],['bill','فاتورة'],
    ['discount','خصم'],['offer','عرض'],['coupon','كوبون'],['sale','تخفيضات'],['refund','استرداد'],
    ['warranty','ضمان'],['delivery fee','رسوم توصيل'],['shipping','شحن'],['order number','رقم الطلب'],['tracking','تتبع'],
    ['basket','سلة'],['cart','عربة'],['checkout','الدفع'],['installment','قسط'],['loan','قرض'],
    ['interest','فايدة'],['budget','ميزانية'],['expense','مصروف'],['income','دخل'],['savings','مدخرات']
  ]}
];

const VOCAB_MORE2 = {
  fruit: [['mulberry','توت'],['persimmon','كاكا'],['quince','سفرجل']],
  veg: [['leek','كرات'],['fennel','شمر'],['watercress','جرجير']],
  traffic: [['tow truck','ونش'],['pothole','مطب'],['speed bump','مطب صناعي']],
  market: [['shopping list','قائمة مشتريات'],['trolley token','توكن عربية'],['shelf label','لافتة الرف']],
  metro: [['metro map','خريطة المترو'],['fare card','كارت التذاكر'],['emergency exit','مخرج طوارئ']],
  train: [['train driver','سواق القطر'],['platform number','رقم الرصيف'],['seat reservation','حجز مقعد']],
  airport: [['boarding gate','بوابة الصعود'],['duty free','ديوتي فري'],['flight number','رقم الرحلة']],
  restaurant: [['table number','رقم الطربيزة'],['kids menu','منيو أطفال'],['chef special','طبق الشيف']],
  work: [['team leader','قائد فريق'],['job offer','عرض عمل'],['performance review','تقييم أداء']],
  tech: [['password reset','إعادة تعيين الباسورد'],['cloud storage','تخزين سحابي'],['screen time','وقت الشاشة']],

  time: [['decade','عقد'],['century','قرن'],['fortnight','أسبوعين'],['weekend','ويك إند'],['weekday','يوم عمل'],['sunrise','شروق'],['sunset','غروب'],['dawn','فجر'],['dusk','مغرب'],['era','حقبة']],
  life: [['routine','روتين'],['habit','عادة'],['chore','شغل البيت'],['appointment','ميعاد'],['errand','مشوار'],['free time','وقت فراغ'],['deadline','موعد نهائي'],['schedule','جدول'],['reminder','تذكير'],['plan','خطة']],
  house: [['balcony','بلكونة'],['roof','سطح'],['garage','جراج'],['gate','بوابة'],['stairs','سلم'],['hallway','طرقة'],['curtain','ستارة'],['carpet','سجادة'],['wardrobe','دولاب'],['socket','فيشة']],
  health: [['symptom','عَرَض'],['treatment','علاج'],['recovery','شفاء'],['vaccine','تطعيم'],['checkup','فحص'],['surgery','عملية'],['therapy','علاج طبيعي'],['nutrition','تغذية'],['diet','نظام أكل'],['fitness','لياقة']],
  numbers: [['dozen','دستة'],['half','نص'],['quarter','ربع'],['double','ضعف'],['triple','تلات أضعاف'],['average','متوسط'],['percent','بالمية'],['total','إجمالي'],['amount','مقدار'],['figure','رقم']]
};
