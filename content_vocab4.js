/* ===== مفردات الجزء الرابع ===== */
const VOCAB_EXTRA4 = [
  { id: 'social', t: 'السوشيال ميديا والإنترنت', ic: '📱', w: [
    ['account','حساب'],['profile','بروفايل'],['post','بوست'],['story','ستوري'],['reel','ريل'],
    ['comment','تعليق'],['like','لايك'],['share','شير'],['save','حفظ'],['follow','متابعة'],
    ['follower','متابع'],['follower count','عدد المتابعين'],['hashtag','هاشتاج'],['mention','منشن'],['tag','تاج'],
    ['caption','كابشن'],['bio','بايو'],['notification','إشعار'],['message','رسالة'],['inbox','الرسائل'],
    ['live stream','بث مباشر'],['subscribe','اشتراك'],['channel','قناة'],['content creator','صانع محتوى'],['influencer','مؤثر'],
    ['trending','ترند'],['viral','انتشر بسرعة'],['algorithm','خوارزمية'],['reach','وصول'],['engagement','تفاعل'],
    ['privacy settings','إعدادات الخصوصية'],['block','حجب'],['report','إبلاغ'],['spam','سبام'],['fake account','حساب مزيف'],['verification','توثيق']
  ]},
  { id: 'religion', t: 'الدين والعبادة', ic: '🕌', w: [
    ['religion','دين'],['faith','إيمان'],['worship','عبادة'],['prayer','صلاة'],['call to prayer','أذان'],
    ['mosque','جامع'],['Friday prayer','صلاة الجمعة'],['fasting','صيام'],['Ramadan','رمضان'],['Eid','عيد'],
    ['pilgrimage','حج'],['charity','صدقة'],['Quran','القرآن'],['verse','آية'],['chapter','سورة'],
    ['prophet','نبي'],['companion','صحابي'],['scholar','عالم'],['hadith','حديث'],['supplication','دعاء'],
    ['repentance','توبة'],['patience','صبر'],['gratitude','شكر'],['mercy','رحمة'],['justice','عدل'],
    ['sin','ذنب'],['reward','ثواب'],['paradise','جنة'],['hellfire','نار'],['judgment day','يوم القيامة'],
    ['angels','ملائكة'],['destiny','قدر'],['sincerity','إخلاص'],['humility','تواضع'],['forgiveness','مغفرة'],['guidance','هداية']
  ]},
  { id: 'cooking', t: 'الطبخ وأفعاله', ic: '👨‍🍳', w: [
    ['cook','يطبخ'],['boil','يسلق'],['fry','يقلي'],['grill','يشوي'],['bake','يخبز'],
    ['roast','يشوي في الفرن'],['steam','يبخّر'],['simmer','يطبخ على نار هادية'],['stir','يقلّب'],['mix','يخلط'],
    ['chop','يقطع'],['slice','يشرّح'],['dice','يقطع مكعبات'],['peel','يقشّر'],['grate','يبشر'],
    ['knead','يعجن'],['season','يتبّل'],['taste','يدوق'],['serve','يقدّم'],['drain','يصفّي'],
    ['measure','يقيس'],['pour','يسكب'],['whisk','يخفق'],['mash','يهرس'],['freeze','يجمد'],
    ['thaw','يفك التجميد'],['heat','يسخّن'],['cool','يبرّد'],['recipe','وصفة'],['ingredient','مكوّن'],
    ['portion','حصة'],['leftovers','بواقي'],['sauce','صوص'],['dough','عجين'],['marinade','تتبيلة'],['garnish','تزيين']
  ]},
  { id: 'family2', t: 'العيلة الممتدة', ic: '👪', w: [
    ['father-in-law','حمو'],['mother-in-law','حماة'],['son-in-law','نسيب'],['daughter-in-law','كنة'],['brother-in-law','نسيب (أخ الزوجة)'],
    ['sister-in-law','سلفة'],['stepfather','زوج الأم'],['stepmother','زوجة الأب'],['stepbrother','أخ من أب/أم تانية'],['half-brother','أخ غير شقيق'],
    ['grandson','حفيد'],['granddaughter','حفيدة'],['great-grandfather','جد الجد'],['godfather','عرّاب'],['guardian','ولي أمر'],
    ['orphan','يتيم'],['widow','أرملة'],['widower','أرمل'],['engagement','خطوبة'],['wedding','فرح'],
    ['divorce','طلاق'],['pregnancy','حمل'],['newborn','مولود'],['toddler','طفل صغير'],['teenager','مراهق'],
    ['adult','بالغ'],['elderly','كبير السن'],['generation','جيل'],['relative','قريب'],['ancestor','جد من الأجداد'],
    ['household','أسرة معيشية'],['upbringing','تربية'],['inheritance','ميراث'],['custody','حضانة'],['sibling','أخ أو أخت'],['twin','توأم']
  ]},
  { id: 'insects', t: 'الحشرات والزواحف', ic: '🐜', w: [
    ['insect','حشرة'],['ant','نملة'],['bee','نحلة'],['wasp','دبور'],['fly','ذبابة'],
    ['mosquito','ناموسة'],['butterfly','فراشة'],['moth','عثة'],['cockroach','صرصار'],['spider','عنكبوت'],
    ['scorpion','عقرب'],['centipede','أم أربعة وأربعين'],['beetle','خنفساء'],['grasshopper','جرادة'],['cricket','جدجد'],
    ['termite','نمل أبيض'],['flea','برغوث'],['tick','قرادة'],['snail','حلزون'],['worm','دودة'],
    ['snake','تعبان'],['cobra','كوبرا'],['lizard','سحلية'],['gecko','بورصة'],['chameleon','حرباء'],
    ['turtle','زحلفة'],['frog','ضفدعة'],['toad','علجوم'],['crocodile','تمساح'],['nest','عش'],
    ['sting','لسعة'],['bite','عضة'],['venom','سم'],['swarm','سرب'],['hive','خلية نحل'],['web','شبكة عنكبوت']
  ]},
  { id: 'sea', t: 'البحر والأسماك', ic: '🐟', w: [
    ['sea','بحر'],['ocean','محيط'],['wave','موجة'],['tide','مد وجزر'],['shore','شاطئ'],
    ['sand','رمل'],['shell','صدفة'],['coral','شعاب مرجانية'],['reef','حاجز مرجاني'],['depth','عمق'],
    ['salt water','ماية مالحة'],['island','جزيرة'],['port','ميناء'],['harbor','مينا'],['lighthouse','فنار'],
    ['anchor','مرساة'],['sail','شراع'],['deck','سطح السفينة'],['captain','قبطان'],['crew','طاقم'],
    ['fishing','صيد'],['net','شبكة'],['hook','سنارة'],['bait','طعم'],['catch','صيد/يمسك'],
    ['fish','سمكة'],['shark','قرش'],['whale','حوت'],['dolphin','دولفين'],['octopus','أخطبوط'],
    ['crab','كابوريا'],['lobster','استاكوزا'],['shrimp','جمبري'],['squid','كاليماري'],['jellyfish','قنديل بحر'],['seal','فقمة']
  ]},
  { id: 'travel2', t: 'السفر والرحلات', ic: '🧳', w: [
    ['travel','سفر'],['trip','رحلة'],['journey','رحلة طويلة'],['tour','جولة'],['tourist','سائح'],
    ['guide','مرشد'],['guidebook','كتاب إرشادي'],['itinerary','برنامج الرحلة'],['destination','وجهة'],['departure','مغادرة'],
    ['arrival','وصول'],['booking','حجز'],['reservation','حجز مسبق'],['confirmation','تأكيد'],['cancellation','إلغاء'],
    ['luggage','شنط'],['backpack','شنطة ظهر'],['suitcase','شنطة سفر'],['passport','جواز سفر'],['visa','تأشيرة'],
    ['currency exchange','تحويل عملة'],['insurance','تأمين'],['souvenir','تذكار'],['map','خريطة'],['landmark','معلم سياحي'],
    ['sightseeing','زيارة معالم'],['package tour','رحلة منظمة'],['check-in','تسجيل وصول'],['check-out','مغادرة الفندق'],['layover','ترانزيت'],
    ['customs','جمارك'],['border','حدود'],['local time','توقيت محلي'],['jet lag','إرهاق السفر'],['travel agency','وكالة سفر'],['travel insurance','تأمين سفر']
  ]},
  { id: 'shopping2', t: 'الشراء والمنتجات', ic: '🛒', w: [
    ['product','منتج'],['brand','ماركة'],['quality','جودة'],['quantity','كمية'],['weight','وزن'],
    ['size','مقاس'],['color','لون'],['model','موديل'],['version','إصدار'],['feature','خاصية'],
    ['specification','مواصفات'],['manual','دليل استخدام'],['package','علبة'],['box','صندوق'],['wrapper','غلاف'],
    ['label','لافتة'],['barcode','باركود'],['price tag','بطاقة سعر'],['stock','متوفر'],['out of stock','خلص'],
    ['best seller','الأكثر مبيعاً'],['review','تقييم'],['rating','تقييم بالنجوم'],['comparison','مقارنة'],['alternative','بديل'],
    ['return policy','سياسة الاسترجاع'],['exchange','استبدال'],['refund','استرداد'],['warranty','ضمان'],['guarantee','ضمان الجودة'],
    ['shipping fee','رسوم شحن'],['cash on delivery','دفع عند الاستلام'],['order tracking','تتبع الطلب'],['coupon code','كود خصم'],['loyalty points','نقاط الولاء'],['invoice','فاتورة']
  ]}
];

const VOCAB_MORE4 = {
  clothes: [['suit','بدلة'],['tie','كرافتة'],['boots','بوت'],['sandals','صندل'],['slippers','شبشب'],['gloves','جوانتي'],['cap','كاب'],['ring','خاتم'],['watch','ساعة'],['bracelet','إسورة']],
  work: [['shift','وردية'],['overtime','وقت إضافي'],['bonus','بونص'],['commission','عمولة'],['appraisal','تقييم'],['recruitment','توظيف'],['onboarding','تدريب الموظف الجديد'],['resignation','استقالة'],['retirement','معاش'],['unemployment','بطالة']],
  hotel: [['lobby','لوبي'],['concierge','موظف استقبال'],['voucher','قسيمة'],['amenities','مرافق'],['laundry','غسيل'],['minibar','ميني بار'],['safe','خزنة'],['adjoining room','غرفة متصلة'],['complimentary','مجاني'],['no-show','عدم حضور']]
};
