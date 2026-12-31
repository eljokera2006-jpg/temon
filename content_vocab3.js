/* ===== مفردات الجزء التالت ===== */
const VOCAB_EXTRA3 = [
  { id: 'jobs', t: 'المهن والوظايف', ic: '👔', w: [
    ['doctor','دكتور'],['nurse','ممرضة'],['engineer','مهندس'],['teacher','مدرس'],['professor','أستاذ جامعي'],
    ['accountant','محاسب'],['lawyer','محامي'],['judge','قاضي'],['pilot','طيار'],['driver','سواق'],
    ['chef','شيف'],['waiter','جرسون'],['barber','حلاق'],['tailor','خياط'],['carpenter','نجار'],
    ['plumber','سباك'],['electrician','كهربائي'],['mechanic','ميكانيكي'],['farmer','فلاح'],['fisherman','صياد'],
    ['police officer','ظابط شرطة'],['firefighter','مطافي'],['soldier','عسكري'],['guard','حارس'],['journalist','صحفي'],
    ['photographer','مصور'],['designer','مصمم'],['programmer','مبرمج'],['developer','مطور'],['analyst','محلل'],
    ['manager','مدير'],['secretary','سكرتير'],['salesman','بياع'],['cashier','كاشير'],['banker','موظف بنك'],
    ['pharmacist','صيدلي'],['dentist','دكتور أسنان'],['vet','دكتور بيطري'],['translator','مترجم'],['researcher','باحث']
  ]},
  { id: 'colors', t: 'الألوان والأشكال', ic: '🎨', w: [
    ['color','لون'],['red','أحمر'],['blue','أزرق'],['green','أخضر'],['yellow','أصفر'],
    ['black','أسود'],['white','أبيض'],['grey','رمادي'],['brown','بني'],['orange','برتقالي'],
    ['purple','بنفسجي'],['pink','وردي'],['gold','ذهبي'],['silver','فضي'],['beige','بيج'],
    ['navy','كحلي'],['turquoise','تركواز'],['light blue','لبني'],['dark green','أخضر غامق'],['bright','فاتح/زاهي'],
    ['shape','شكل'],['circle','دايرة'],['square','مربع'],['triangle','مثلث'],['rectangle','مستطيل'],
    ['oval','بيضاوي'],['star','نجمة'],['line','خط'],['corner','ركن'],['edge','حرف'],
    ['size','مقاس'],['pattern','نقشة'],['stripe','خطوط']
  ]},
  { id: 'countries', t: 'البلاد والجنسيات', ic: '🌍', w: [
    ['Egypt','مصر'],['Egyptian','مصري'],['Saudi Arabia','السعودية'],['Saudi','سعودي'],['UAE','الإمارات'],
    ['Emirati','إماراتي'],['Kuwait','الكويت'],['Qatar','قطر'],['Jordan','الأردن'],['Jordanian','أردني'],
    ['Lebanon','لبنان'],['Syria','سوريا'],['Iraq','العراق'],['Palestine','فلسطين'],['Morocco','المغرب'],
    ['Tunisia','تونس'],['Algeria','الجزائر'],['Libya','ليبيا'],['Sudan','السودان'],['Yemen','اليمن'],
    ['Turkey','تركيا'],['Turkish','تركي'],['England','إنجلترا'],['British','بريطاني'],['America','أمريكا'],
    ['American','أمريكي'],['France','فرنسا'],['French','فرنسي'],['Germany','ألمانيا'],['German','ألماني'],
    ['Italy','إيطاليا'],['Spain','إسبانيا'],['China','الصين'],['Chinese','صيني'],['Japan','اليابان'],
    ['Japanese','ياباني'],['India','الهند'],['Indian','هندي'],['Russia','روسيا'],['Brazil','البرازيل'],
    ['Canada','كندا'],['Australia','أستراليا'],['nationality','جنسية'],['abroad','بالخارج'],['foreigner','أجنبي']
  ]},
  { id: 'sports2', t: 'الرياضة واللياقة', ic: '🏋️', w: [
    ['sport','رياضة'],['exercise','تمرين'],['workout','تمرين جيم'],['gym','جيم'],['treadmill','مشاية'],
    ['dumbbell','دامبل'],['weight','وزن'],['muscle','عضلة'],['stretch','تمدد'],['warm up','تسخين'],
    ['push up','تمرين ضغط'],['sit up','تمرين بطن'],['squat','قرفصاء'],['jogging','جري خفيف'],['sprint','جري سريع'],
    ['swimming','سباحة'],['cycling','عجلة'],['yoga','يوجا'],['boxing','ملاكمة'],['karate','كاراتيه'],
    ['football','كورة قدم'],['basketball','باسكت'],['volleyball','كرة طايرة'],['tennis','تنس'],['swimming pool','حمام سباحة'],
    ['referee','حكم'],['score','نتيجة'],['goal','هدف'],['team','فريق'],['coach','مدرب'],
    ['champion','بطل'],['tournament','بطولة'],['medal','ميدالية'],['injury','إصابة'],['fitness','لياقة'],['calories','سعرات']
  ]},
  { id: 'education', t: 'التعليم والدراسة', ic: '📚', w: [
    ['education','تعليم'],['school','مدرسة'],['university','جامعة'],['college','كلية'],['faculty','كلية/قسم'],
    ['degree','شهادة'],['bachelor','بكالوريوس'],['master','ماجستير'],['PhD','دكتوراه'],['diploma','دبلوم'],
    ['semester','ترم'],['academic year','سنة دراسية'],['curriculum','منهج'],['syllabus','مقرر'],['lecture','محاضرة'],
    ['tutorial','سكشن'],['assignment','تكليف'],['homework','واجب'],['project','مشروع'],['research','بحث'],
    ['thesis','رسالة'],['exam','امتحان'],['quiz','كويز'],['grade','درجة'],['GPA','معدل تراكمي'],
    ['scholarship','منحة'],['tuition','مصاريف دراسية'],['registration','تسجيل'],['attendance','حضور'],['absence','غياب'],
    ['library','مكتبة'],['notebook','كشكول'],['pen','قلم'],['highlighter','قلم تحديد'],['graduation','تخرج'],['certificate','شهادة']
  ]},
  { id: 'tools', t: 'الأدوات والصنعة', ic: '🔧', w: [
    ['tool','أداة'],['hammer','شاكوش'],['screwdriver','مفك'],['screw','مسمار برغي'],['nail','مسمار'],
    ['wrench','مفتاح إنجليزي'],['pliers','زرادية'],['saw','منشار'],['drill','شنيور'],['tape measure','متر'],
    ['level','ميزان مياه'],['ladder','سلم'],['rope','حبل'],['wire','سلك'],['cable','كابل'],
    ['plug','فيشة'],['socket','مقبس'],['switch','مفتاح كهربا'],['bulb','لمبة'],['battery','بطارية'],
    ['glue','صمغ'],['tape','لزق'],['paint','دهان'],['brush','فرشة'],['sandpaper','ورق صنفرة'],
    ['bolt','مسمار ملولب'],['nut','صامولة'],['washer','وردة'],['hinge','مفصلة'],['lock','قفل'],
    ['key','مفتاح'],['handle','مقبض'],['pipe','ماسورة'],['valve','محبس'],['spare part','قطعة غيار'],['repair kit','شنطة صيانة']
  ]},
  { id: 'vehicles', t: 'المركبات', ic: '🚗', w: [
    ['car','عربية'],['bus','أتوبيس'],['minibus','ميكروباص'],['taxi','تاكسي'],['truck','شاحنة'],
    ['van','فان'],['motorcycle','موتوسيكل'],['bicycle','عجلة'],['scooter','سكوتر'],['tuk tuk','توك توك'],
    ['train','قطر'],['tram','ترام'],['metro','مترو'],['airplane','طيارة'],['helicopter','هليكوبتر'],
    ['ship','سفينة'],['boat','مركب'],['ferry','معدية'],['yacht','يخت'],['ambulance','إسعاف'],
    ['fire truck','عربية مطافي'],['police car','عربية شرطة'],['tractor','تراكتور'],['forklift','ونش شوكة'],['pickup','بيك أب'],
    ['engine','محرك'],['tire','كاوتش'],['brake','فرامل'],['gear','غيار'],['clutch','دبرياج'],
    ['steering wheel','طارة'],['seat belt','حزام أمان'],['headlight','كشاف'],['mirror','مراية'],['fuel','وقود'],['license plate','لوحة أرقام']
  ]},
  { id: 'office', t: 'المكتب والأدوات المكتبية', ic: '🖇', w: [
    ['desk','مكتب'],['chair','كرسي'],['computer','كمبيوتر'],['monitor','شاشة'],['keyboard','كيبورد'],
    ['printer','طابعة'],['scanner','سكانر'],['photocopier','ماكينة تصوير'],['stapler','دباسة'],['paper clip','مشبك ورق'],
    ['folder','فايل'],['file','ملف'],['envelope','مظروف'],['stamp','ختم'],['ink','حبر'],
    ['notepad','نوتة'],['memo','مذكرة'],['agenda','جدول أعمال'],['minutes','محضر اجتماع'],['report','تقرير'],
    ['invoice','فاتورة'],['receipt','إيصال'],['contract','عقد'],['signature','توقيع'],['letterhead','ترويسة'],
    ['meeting room','قاعة اجتماعات'],['whiteboard','سبورة'],['projector','بروجيكتور'],['calendar','تقويم'],['schedule','جدول'],
    ['deadline','موعد نهائي'],['archive','أرشيف'],['filing cabinet','دولاب ملفات'],['business card','كارت شخصي'],['conference call','مكالمة جماعية'],['stationery','أدوات مكتبية']
  ]}
];
