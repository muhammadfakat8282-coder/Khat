// Омӯзиш: learn the Persian script, lesson by lesson
(()=>{
const $=s=>document.querySelector(s),esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);
const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const pickN=(a,n)=>shuf(a).slice(0,n);
// letters: [glyph, cyrillic, note, example fa, example tj]
const LT={'ا':['а / о','дар оғоз «а», дар мобайн «о»','باد','бод'],'آ':['о','«о» дар оғози калима','آب','об'],'ب':['б','','بد','бад'],'د':['д','ба ҳарфи баъдӣ намепайвандад','در','дар'],'ر':['р','ба ҳарфи баъдӣ намепайвандад','بر','бар'],
'ت':['т','ду нуқта дар боло','تب','таб'],'پ':['п','се нуқта дар поён','پدر','падар'],'ن':['н','як нуқта дар боло','نان','нон'],
'ی':['и / ӣ / е / й','дар охир бе нуқта: ی','دین','дин'],'و':['в / у / ӯ','ба ҳарфи баъдӣ намепайвандад','نور','нур'],
'م':['м','','من','ман'],'ل':['л','','دل','дил'],'ک':['к','','کار','кор'],'گ':['г','ک бо як хати иловагӣ','گل','гул'],
'س':['с','','سال','сол'],'ش':['ш','س бо се нуқта','شب','шаб'],'ز':['з','ر бо як нуқта','زن','зан'],'ژ':['ж','ر бо се нуқта','ژرف','жарф'],
'ج':['ҷ','','جان','ҷон'],'چ':['ч','ج бо се нуқта','چای','чой'],'خ':['х','нуқта дар боло','خوب','хуб'],'ح':['ҳ','бе нуқта','حال','ҳол'],
'ف':['ф','як нуқта','برف','барф'],'ق':['қ','ду нуқта','قلم','қалам'],'غ':['ғ','нуқта дар боло','باغ','боғ'],'ع':['ъ','бе нуқта; гоҳо садо надорад','شعر','шеър'],
'ه':['ҳ / а','дар охир аксар «а»: خانه хона','ماه','моҳ'],
'ص':['с','ҳамсадои س','صد','сад'],'ض':['з','ҳамсадои ز','رضا','Ризо'],'ط':['т','ҳамсадои ت','خط','хат'],'ظ':['з','ҳамсадои ز','نظر','назар'],'ث':['с','ҳамсадои س','ثروت','сарват'],'ذ':['з','ҳамсадои ز','ذکر','зикр']};
const NJ=new Set([...'اآدذرزژو']);
const LS=[
 {t:'Аввалин ҳарфҳо',l:'ا آ ب د ر',w:[['آب','об'],['باد','бод'],['بد','бад'],['در','дар'],['بر','бар'],['درد','дард'],['دار','дор'],['بار','бор'],['ابر','абр'],['برادر','бародар']]},
 {t:'Нуқтаҳо',l:'ت پ ن',w:[['نان','нон'],['تن','тан'],['پدر','падар'],['دندان','дандон'],['تب','таб'],['بند','банд'],['باران','борон'],['تار','тор'],['پر','пар']]},
 {t:'Ҳарфҳои садонок',l:'ی و',w:[['دور','дур'],['دیو','дев'],['نی','най'],['بید','бед'],['تیر','тир'],['نور','нур'],['پیر','пир'],['دین','дин'],['رود','рӯд'],['یار','ёр'],['دیوار','девор']]},
 {t:'Калимаҳои аввал',l:'م ل ک گ',w:[['من','ман'],['گل','гул'],['دل','дил'],['مرد','мард'],['کتاب','китоб'],['گرم','гарм'],['کار','кор'],['مادر','модар'],['نمک','намак'],['لب','лаб'],['گرگ','гург'],['کلید','калид']]},
 {t:'Се нуқта',l:'س ش ز ژ',w:[['سر','сар'],['شب','шаб'],['زن','зан'],['سال','сол'],['شیر','шер'],['زمین','замин'],['دوست','дӯст'],['سبز','сабз'],['روز','рӯз'],['آسمان','осмон'],['سیب','себ'],['پشت','пушт']]},
 {t:'Оилаи ج',l:'ج چ خ ح',w:[['جان','ҷон'],['چشم','чашм'],['خوب','хуб'],['چای','чой'],['حال','ҳол'],['جوان','ҷавон'],['خاک','хок'],['چرخ','чарх'],['خورشید','хуршед'],['حرف','ҳарф'],['جنگ','ҷанг'],['درخت','дарахт']]},
 {t:'Ҳарфҳои нав',l:'ف ق غ ع',w:[['فردا','фардо'],['قلم','қалам'],['باغ','боғ'],['عشق','ишқ'],['قند','қанд'],['فکر','фикр'],['غم','ғам'],['علم','илм'],['قلب','қалб'],['شعر','шеър'],['برف','барф']]},
 {t:'Ҳарфи ه',l:'ه',w:[['خانه','хона'],['کوه','кӯҳ'],['ماه','моҳ'],['شاه','шоҳ'],['نامه','нома'],['میوه','мева'],['هوا','ҳаво'],['همه','ҳама'],['راه','роҳ'],['بچه','бача'],['ستاره','ситора']]},
 {t:'Ҳарфҳои ҳамсадо',l:'ص ض ط ظ ث ذ',w:[['صبح','субҳ'],['طلا','тилло'],['ثروت','сарват'],['ذکر','зикр'],['صد','сад'],['طبیب','табиб'],['حاضر','ҳозир'],['نظر','назар'],['خط','хат'],['صدا','садо'],['ظرف','зарф']]},
 {t:'Номҳои ватан',l:'',w:[['تاجیکستان','Тоҷикистон'],['دوشنبه','Душанбе'],['سمرقند','Самарқанд'],['بخارا','Бухоро'],['خجند','Хуҷанд'],['پامیر','Помир'],['سلام','салом'],['رودکی','Рӯдакӣ'],['فردوسی','Фирдавсӣ'],['ایران','Эрон']],
  s:[['بوی جوی مولیان آید همی','Бӯи ҷӯи Мӯлиён ояд ҳаме'],['یاد یار مهربان آید همی','Ёди ёри меҳрубон ояд ҳаме']]}];

// ---- Қисми 2: words and sentences ----
const U2=[
 {t:'Салом ва хайр',g:'سلام',rule:'Дар хати форсӣ садонокҳои кӯтоҳ (а, и, у) аксар навишта намешаванд. «Раҳмат» танҳо бо ҳарфҳои р-ҳ-м-т навишта мешавад: رحمت.',
  w:[['سلام','салом'],['خداحافظ','худоҳофиз'],['رحمت','раҳмат'],['بلی','бале'],['خوش','хуш'],['ممنون','мамнун'],['ببخشید','бубахшед'],['آمدید','омадед']],
  s:[['خوش آمدید','Хуш омадед'],['صبح بخیر','Субҳ ба хайр'],['حال شما چه طور است','Ҳоли шумо чӣ тавр аст']],
  sp:[['سلام','صلام'],['رحمت','رهمت'],['خداحافظ','خداهافظ']]},
 {t:'Оила',g:'پدر',rule:'Дар баъзе калимаҳо пас аз «х» як و ҳаст, ки хонда намешавад: хоҳар → خواهر, хоб → خواب, хеш → خویش.',
  w:[['پدر','падар'],['مادر','модар'],['برادر','бародар'],['خواهر','хоҳар'],['پسر','писар'],['دختر','духтар'],['خانواده','хонавода'],['فرزند','фарзанд'],['شوهر','шавҳар']],
  s:[['این پدر من است','Ин падари ман аст'],['خواهر من خوب است','Хоҳари ман хуб аст']],
  sp:[['خواهر','خاهر'],['خانواده','خانوادا'],['شوهر','شوحر']]},
 {t:'Рақамҳо',g:'۱۲',rule:'Рақамҳои форсӣ: ۰ ۱ ۲ ۳ ۴ ۵ ۶ ۷ ۸ ۹. Онҳо ҳатто дар матни форсӣ аз чап ба рост навишта мешаванд: ۱۲ = 12.',
  w:[['یک','як'],['دو','ду'],['سه','се'],['چهار','чор'],['پنج','панҷ'],['شش','шаш'],['هفت','ҳафт'],['هشت','ҳашт'],['ده','даҳ']],
  dg:[['۱','1'],['۲','2'],['۳','3'],['۴','4'],['۵','5'],['۶','6'],['۷','7'],['۸','8'],['۹','9'],['۱۰','10'],['۲۵','25'],['۱۹۹۱','1991']],
  s:[['من ده سال دارم','Ман даҳ сол дорам']],
  sp:[['هفت','حفت'],['پنج','پنچ'],['هشت','حشت']]},
 {t:'Ранг ва вақт',g:'رنگ',rule:'«Ӯ» бо و навишта мешавад: имрӯз → امروز, дирӯз → دیروز. «У»-и кӯтоҳ аксар навишта намешавад: сурх → سرخ, гул → گل.',
  w:[['سرخ','сурх'],['سفید','сафед'],['سیاه','сиёҳ'],['زرد','зард'],['کبود','кабуд'],['امروز','имрӯз'],['دیروز','дирӯз'],['ساعت','соат'],['رنگ','ранг']],
  s:[['امروز هوا خوب است','Имрӯз ҳаво хуб аст'],['گل سرخ زیباست','Гули сурх зебост']],
  sp:[['سیاه','سیا'],['سفید','صفید'],['امروز','امرز']]},
 {t:'Пасванди ‑ҳо',g:'ها',rule:'«‑ҳо» бо ها навишта мешавад ва бо нимфосила аз калима ҷудо мешавад: китобҳо → کتاب‌ها. «‑он» бо ان: дӯстон → دوستان.',
  w:[['کتاب‌ها','китобҳо'],['گل‌ها','гулҳо'],['دست‌ها','дастҳо'],['خانه‌ها','хонаҳо'],['درخت‌ها','дарахтҳо'],['دوستان','дӯстон'],['کودکان','кӯдакон'],['مردم','мардум']],
  s:[['کتاب‌ها روی میز است','Китобҳо рӯи миз аст'],['گل‌ها زیبا هستند','Гулҳо зебо ҳастанд']],
  sp:[['کتاب‌ها','کتابحا'],['خانه‌ها','خانحا'],['درخت‌ها','درختهو']]},
 {t:'Пешванди ме‑',g:'می',rule:'«Ме‑» ҳамеша می навишта мешавад ва бо нимфосила ҷудо мешавад: мехонам → می‌خوانم, мекунам → می‌کنم.',
  w:[['می‌روم','меравам'],['می‌خوانم','мехонам'],['می‌کنم','мекунам'],['می‌گویم','мегӯям'],['می‌آیم','меоям'],['می‌دانم','медонам'],['می‌نویسم','менависам'],['می‌خورم','мехӯрам']],
  s:[['من به مکتب می‌روم','Ман ба мактаб меравам'],['او کتاب می‌خواند','Ӯ китоб мехонад']],
  sp:[['می‌خوانم','می‌خانم'],['می‌دانم','مه‌دانم'],['می‌نویسم','می‌نوسم']]},
 {t:'Изофа',g:'کتاب من',rule:'Изофаи «‑и» навишта намешавад: китоби ман → کتاب من. Агар калима бо «‑а» тамом шавад, болои ه ҳамзаи хурд меояд: хонаи ман → خانهٔ من.',
  w:[['کتاب من','китоби ман'],['دوست خوب','дӯсти хуб'],['شهر ما','шаҳри мо'],['زبان تاجیکی','забони тоҷикӣ'],['خانهٔ ما','хонаи мо'],['نام شما','номи шумо']],
  s:[['کتاب من کجاست','Китоби ман куҷост'],['زبان مادری من تاجیکی است','Забони модарии ман тоҷикӣ аст']],
  sp:[['کتاب من','کتابی من'],['دوست خوب','دوستی خوب'],['شهر ما','شهری ما']]},
 {t:'Як садо, чанд ҳарф',g:'س ص',rule:'Садои «с» се ҳарф дорад: س ص ث. «З» — чор: ز ذ ض ظ. «Ҳ» — ду: ه ح. «Т» — ду: ت ط. Кадомаш меояд — калимаро ҳамин тавр ёд гиред.',
  w:[['صبح','субҳ'],['صد','сад'],['ساعت','соат'],['ثانیه','сония'],['حرف','ҳарф'],['هوا','ҳаво'],['صدا','садо'],['حاضر','ҳозир'],['هفته','ҳафта'],['زمان','замон']],
  s:[['صبح ساعت هفت','Субҳ соати ҳафт']],
  sp:[['صبح','سبح'],['ساعت','صاعت'],['حرف','هرف'],['هفته','حفته']]},
 {t:'Ҷумлаҳои кӯтоҳ',g:'است',rule:'«Аст» → است, «ҳастам» → هستم. Дар ҷумлаи форсӣ ҳам, мисли тоҷикӣ, феъл дар охир меояд.',
  w:[['دانشجو','донишҷӯ'],['نام','ном'],['معلم','муаллим'],['سرد','сард'],['هستم','ҳастам'],['هستیم','ҳастем'],['است','аст']],
  s:[['من دانشجو هستم','Ман донишҷӯ ҳастам'],['نام من علی است','Номи ман Алӣ аст'],['ما از تاجیکستان هستیم','Мо аз Тоҷикистон ҳастем'],['او معلم است','Ӯ муаллим аст'],['هوا سرد است','Ҳаво сард аст']],
  sp:[['است','اصت'],['هستم','حستم'],['معلم','موعلم']]},
 {t:'Зарбулмасалҳо',g:'☆',rule:'Зарбулмасалҳо дар ҳарду хат як хел маъно доранд: забон як аст, танҳо хат дигар.',
  w:[['قطره','қатра'],['دریا','дарё'],['نیکو','некӯ'],['حرکت','ҳаракат'],['برکت','баракат'],['بام','бом'],['دیر','дер']],
  s:[['از تو حرکت از خدا برکت','Аз ту ҳаракат, аз Худо баракат'],['دیر آید درست آید','Дер ояд, дуруст ояд'],['دوست آن باشد که گیرد دست دوست','Дӯст он бошад, ки гирад дасти дӯст'],['هر که بامش بیش برفش بیشتر','Ҳар ки бомаш беш, барфаш бештар'],['قطره قطره جمع گردد وانگهی دریا شود','Қатра-қатра ҷамъ гардад, вангаҳе дарё шавад']],
  sp:[['دریا','دریه'],['حرکت','هرکت'],['برکت','برکط']]}];
U2.forEach(L=>{L.u=2;LS.push(L)});

// ---- Қисми 3: reading poetry. '_' joins words that count as one token ----
const U3=[
 {t:'Рӯдакӣ',g:'رودکی',h:'rudaki',bio:'Абӯабдуллоҳи Рӯдакӣ (858–941) — падари шеъри форсу тоҷик. Дар деҳаи Панҷрӯди наздики Панҷакент ба дунё омадааст.',
  c:[['بوی جوی مولیان آید همی','Бӯи ҷӯи Мӯлиён ояд ҳаме','یاد یار مهربان آید همی','Ёди ёри меҳрубон ояд ҳаме'],['میر ماه است_و بخارا آسمان','Мир моҳ аст_у Бухоро осмон','ماه سوی آسمان آید همی','Моҳ сӯйи осмон ояд ҳаме']],
  w:[['بوی','бӯй'],['جوی','ҷӯй'],['یاد','ёд'],['مهربان','меҳрубон'],['ماه','моҳ'],['آسمان','осмон']]},
 {t:'Фирдавсӣ',g:'فردوسی',h:'shohnoma',bio:'Абулқосими Фирдавсӣ (940–1020) «Шоҳнома»-ро дар сӣ сол навишт: достони шоҳону паҳлавонони қадим, аз Каюмарс то Яздгирд.',
  c:[['توانا بود هر_که دانا بود','Тавоно бувад, ҳар_кӣ доно бувад','ز دانش دل پیر برنا بود','Зи дониш дили пир барно бувад'],['نگوید سخن جز همه راستی','Нагӯяд сухан ҷуз ҳама ростӣ','نخواهد به داد اندرون کاستی','Нахоҳад ба дод андарун костӣ']],
  w:[['توانا','тавоно'],['دانا','доно'],['دانش','дониш'],['پیر','пир'],['سخن','сухан'],['راستی','ростӣ']]},
 {t:'Хайём',g:'خیام',h:'khayyom',bio:'Умари Хайём (1048–1131) — шоир, риёзидон ва ситорашинос. Рубоиҳои ӯро ба бисёр забонҳои дунё тарҷума кардаанд.',
  c:[['این قافلهٔ عمر عجب می‌گذرد','Ин қофилаи умр аҷаб мегузарад','دریاب دمی که با طرب می‌گذرد','Дарёб даме, ки бо тараб мегузарад'],['ساقی غم فردای حریفان چه خوری','Соқӣ, ғами фардои ҳарифон чӣ хурӣ','پیش آر پیاله_را که شب می‌گذرد','Пеш ор пиёларо, ки шаб мегузарад']],
  w:[['عمر','умр'],['عجب','аҷаб'],['می‌گذرد','мегузарад'],['فردا','фардо'],['پیاله','пиёла'],['دم','дам']]},
 {t:'Саъдӣ',g:'سعدی',h:'sadi',bio:'Саъдии Шерозӣ (тақр. 1210–1291) — муаллифи «Гулистон» ва «Бӯстон». Байтҳои «Бани Одам» дар бораи якдилии ҳамаи одамон дар тамоми ҷаҳон машҳуранд.',
  c:[['بنی_آدم اعضای یکدیگرند','Бани_Одам аъзои якдигаранд','که در آفرینش ز یک گوهرند','Ки дар офариниш зи як гавҳаранд'],['چو عضوی به درد آورد روزگار','Чу узве ба дард оварад рӯзгор','دگر عضوها_را نماند قرار','Дигар узвҳоро намонад қарор']],
  w:[['آفرینش','офариниш'],['گوهر','гавҳар'],['درد','дард'],['روزگار','рӯзгор'],['قرار','қарор'],['یک','як']]},
 {t:'Мавлоно',g:'مولانا',h:'mavlono',bio:'Мавлоно Ҷалолиддини Балхӣ (1207–1273) дар Балх ба дунё омадааст. «Маснавии маънавӣ» бо ҳикояти най оғоз мешавад: найе, ки аз найистон ҷудо шудааст.',
  c:[['بشنو از نی چون حکایت می‌کند','Бишнав аз най чун ҳикоят мекунад','از جدایی‌ها شکایت می‌کند','Аз ҷудоиҳо шикоят мекунад'],['کز نیستان تا مرا ببریده‌اند','К-аз найистон то маро бубридаанд','از نفیرم مرد_و زن نالیده‌اند','Аз нафирам марду зан нолидаанд']],
  w:[['نی','най'],['حکایت','ҳикоят'],['شکایت','шикоят'],['جدایی','ҷудоӣ'],['نیستان','найистон'],['زن','зан']]},
 {t:'Ҳофиз',g:'حافظ',h:'hofiz',bio:'Ҳофизи Шерозӣ (тақр. 1325–1390) — устоди ғазал. То имрӯз мардум бо девони ӯ фол мекушоянд.',
  c:[['اگر آن ترک شیرازی به دست آرد دل ما_را','Агар он турки шерозӣ ба даст орад дили моро','به خال هندویش بخشم سمرقند_و بخارا_را','Ба холи ҳиндуяш бахшам Самарқанду Бухороро'],['صبا به لطف بگو آن غزال رعنا_را','Сабо, ба лутф бигӯ он ғизоли раъноро','که سر به کوه_و بیابان تو داده‌ای ما_را','Ки сар ба кӯҳу биёбон ту додаӣ моро']],
  w:[['اگر','агар'],['دست','даст'],['سمرقند','Самарқанд'],['بخارا','Бухоро'],['کوه','кӯҳ'],['بیابان','биёбон']]},
 {t:'Шеърҳои ватан',g:'وطن',h:'rudaki',bio:'Ривоят мекунанд, ки амири Сомонӣ солҳо дар Ҳирот монд ва Рӯдакӣ бо шеъри «Бӯи ҷӯи Мӯлиён» ӯро ба Бухоро баргардонд. Фирдавсӣ бошад забони порсиро зинда нигоҳ дошт.',
  c:[['ای بخارا شاد باش_و دیر زی','Эй Бухоро, шод бош_у дер зӣ','میر زی تو شادمان آید همی','Мир зӣ ту шодмон ояд ҳаме'],['میر سرو است_و بخارا بوستان','Мир сарв аст_у Бухоро бӯстон','سرو سوی بوستان آید همی','Сарв сӯйи бӯстон ояд ҳаме'],['بسی رنج بردم در این سال سی','Басе ранҷ бурдам дар ин соли сӣ','عجم زنده کردم بدین پارسی','Аҷам зинда кардам бад-ин порсӣ']],
  w:[['شاد','шод'],['سرو','сарв'],['بوستان','бӯстон'],['رنج','ранҷ'],['زنده','зинда'],['پارسی','порсӣ']]},
 {t:'Имтиҳон',g:'★',exam:1,bio:'Имтиҳони охир: ҳамаи байтҳои ин қисмро якҷо такрор мекунед. Агар гузаред — шумо хати ниёгонро мехонед!',c:[],w:[]}];
const NB=' ',tk=t=>t.replace(/_/g,NB);
U3.forEach(L=>{L.u=3;L.c=L.c.map(c=>c.map(tk));LS.push(L)});
const U3C=()=>U3.flatMap(L=>L.c);
const UNITS=[{n:1,a:0,t:'Алифбои форсӣ'},{n:2,a:10,t:'Калимаҳо ва ҷумлаҳо'},{n:3,a:20,t:'Хондани шеър'}];
const nz=t=>t.toLowerCase().replace(/[.,!?«»"'\-‑–—:;]/g,' ').replace(/[ҳ]/g,'х').replace(/ҷ/g,'ч').replace(/ӯ/g,'у').replace(/ӣ/g,'и').replace(/қ/g,'к').replace(/ғ/g,'г').replace(/\s+/g,' ').trim();
LS.forEach(L=>L.L=L.l?L.l.split(' '):[]);
// state
const today=()=>{const d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()};
const yday=()=>{const d=new Date();d.setDate(d.getDate()-1);return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()};
let S={done:{},xp:0,streak:0,last:'',hearts:10,hd:'',dx:0,dd:''};
try{Object.assign(S,JSON.parse(localStorage.getItem('khat-learn'))||{})}catch(e){}
const MAXH=10;if(!S.h10){S.hearts=Math.min(MAXH,(S.hearts??5)+5);S.h10=1}
const save=()=>{try{localStorage.setItem('khat-learn',JSON.stringify(S))}catch(e){}};
for(const[k,v]of Object.entries({coins:0,st:{},bdg:{},own:{},wear:'',frz:0,snd:1,best:{}}))if(S[k]==null)S[k]=v;
const dnum=s=>{const[a,b,c]=String(s||'').split('-').map(Number);return a?Math.round(new Date(a,b-1,c)/864e5):0};
let FRZ=0;
const norm=()=>{const t=today();if(S.hd!==t){S.hearts=MAXH;S.hd=t}if(S.dd!==t){S.dx=0;S.dd=t}
 if(S.last&&S.last!==t&&S.last!==yday()){const gap=dnum(t)-dnum(S.last)-1;if(S.streak>0&&gap>0&&S.frz>=gap){S.frz-=gap;S.last=yday();FRZ=gap;save()}else S.streak=0}
 if(!S.q||S.q.d!==t){let h=0;for(const c of t)h=(h*31+c.charCodeAt(0))>>>0;const a=QP.map(q=>q.id),ids=[];while(ids.length<3){h=(h*1103515245+12345)>>>0;const id=a[(h>>>8)%a.length];if(!ids.includes(id))ids.push(id)}
  if(!ids.some(i=>['xp','les','perf','cor','cmb'].includes(i)))ids[0]='les';S.q={d:t,ids,p:{},got:{},chest:0};save()}};
const GOAL=20;
// ---------- game layer: sound, coins, levels, quests, badges, shop ----------
let AC=null;
const tone=(f,d,type='triangle',v=.1,t0=0,f2)=>{const t=AC.currentTime+t0,o=AC.createOscillator(),g=AC.createGain();o.type=type;o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+d);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+.015);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g).connect(AC.destination);o.start(t);o.stop(t+d+.05)};
const SFX={tap:()=>tone(620,.06,'sine',.06),ok:()=>{tone(660,.12);tone(990,.22,'triangle',.1,.09)},no:()=>{tone(220,.28,'sawtooth',.045,0,150)},
 coin:()=>{tone(1320,.07,'square',.035);tone(1980,.22,'square',.035,.06)},win:()=>[523,659,784,1047].forEach((f,i)=>tone(f,.25,'triangle',.09,i*.11)),
 lvl:()=>[392,523,659,784,1047,1319].forEach((f,i)=>tone(f,.3,'triangle',.08,i*.08)),flip:()=>tone(440,.08,'sine',.05,0,660),pop:()=>tone(880,.09,'sine',.07,0,1400),land:()=>tone(160,.3,'sine',.12,0,60)};
const sfx=n=>{if(!S.snd)return;try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();if(AC.state==='suspended')AC.resume();SFX[n]?.()}catch(e){}};
const buzz=p=>{try{S.snd&&navigator.vibrate?.(p)}catch(e){}};
const lvlOf=x=>Math.floor((1+Math.sqrt(1+8*x/25))/2),lvlXp=n=>12.5*n*(n-1);
const QP=[{id:'xp',n:30,t:n=>`${n} хол гиред`},{id:'les',n:2,t:n=>`${n} дарс тамом кунед`},{id:'perf',n:1,t:()=>'Як дарси бехато'},{id:'cor',n:15,t:n=>`${n} ҷавоби дуруст диҳед`},
 {id:'cmb',n:6,t:n=>`${n} ҷавоби дуруст пай дар пай`},{id:'game',n:2,t:n=>`${n} бор бозӣ кунед`},{id:'hb',n:15,t:n=>`Дар «Ҳарфборон» ${n} хол`},{id:'mem',n:1,t:()=>'«Хотира»-ро тамом кунед'}];
const QMAX=new Set(['cmb','hb']);
const unitDone=(a,b)=>{for(let i=a;i<b;i++)if(!S.done[i])return false;return true};
const BD=[['l1','🌱','Қадами аввал','Аввалин дарсро тамом кунед',()=>Object.keys(S.done).length>=1],['l5','📘','Шогирд','5 дарс',()=>Object.keys(S.done).length>=5],
 ['u1','🔤','Алифбодон','Қисми 1 тамом',()=>unitDone(0,10)],['u2','🧩','Ҷумласоз','Қисми 2 тамом',()=>unitDone(10,20)],['u3','📜','Шеърхон','Қисми 3 тамом',()=>unitDone(20,LS.length)],
 ['p1','🎯','Бехато','Як дарси бехато',()=>(S.st.perf||0)>=1],['p10','💎','Устоди дақиқ','10 дарси бехато',()=>(S.st.perf||0)>=10],['c10','⚡','Барқ','10 ҷавоби дуруст пай дар пай',()=>(S.st.cmb||0)>=10],
 ['s3','🔥','Оташак','3 рӯз пай дар пай',()=>(S.st.ms||0)>=3],['s7','🌟','Як ҳафта','7 рӯз пай дар пай',()=>(S.st.ms||0)>=7],['s30','🏔️','Қуллаи Помир','30 рӯз пай дар пай',()=>(S.st.ms||0)>=30],
 ['x100','⭐','Сад хол','100 хол',()=>S.xp>=100],['x500','🏅','Панҷсад хол','500 хол',()=>S.xp>=500],['x1k','👑','Ҳазор хол','1000 хол',()=>S.xp>=1000],['v5','🎖️','Сатҳи 5','Ба сатҳи 5 расед',()=>lvlOf(S.xp)>=5],
 ['g1','🎮','Бозингар','Аввалин бозӣ',()=>(S.st.game||0)>=1],['hb30','🌧️','Борони ҳарфҳо','30 хол дар «Ҳарфборон»',()=>(S.best.hb||0)>=30],['m10','🧠','Хотираи тез','«Хотира» дар 10 ҳаракат ё камтар',()=>S.best.mem>0&&S.best.mem<=10],
 ['q1','🎁','Сандуқи аввал','Ҳамаи вазифаҳои рӯзро иҷро кунед',()=>(S.st.chest||0)>=1],['q7','🗝️','Ҳафт сандуқ','7 сандуқ кушоед',()=>(S.st.chest||0)>=7],['buy','🛍️','Харидор','Аввалин харид аз мағоза',()=>(S.st.buy||0)>=1],
 ['t1','🐫','Мусофир','Аввалин шаҳри Роҳи Абрешим',()=>Object.keys(S.trip?.done||{}).length>=1],['t3','🕌','Корвонсолор','3 шаҳри Роҳи Абрешим',()=>Object.keys(S.trip?.done||{}).length>=3],['t7','🗺️','Роҳи Абрешим','Ҳамаи 7 шаҳрро сафар кунед',()=>Object.keys(S.trip?.done||{}).length>=7]];
const TQ=[];let tqOn=false;
const gtoast=(html,snd)=>{TQ.push([html,snd]);if(TQ.length>3)TQ.splice(0,TQ.length-3);if(tqOn)return;tqOn=true;const nx=()=>{const it=TQ.shift();if(!it){tqOn=false;return}const e=document.createElement('div');e.className='gtoast';e.innerHTML=it[0];document.body.appendChild(e);it[1]&&sfx(it[1]);setTimeout(()=>e.classList.add('out'),1900);setTimeout(()=>{e.remove();nx()},2250)};nx()};
const COIN='<svg class="tcoin" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10" fill="#e3ab1b" stroke="#a87a06" stroke-width="2"/><circle cx="12" cy="12" r="6" fill="none" stroke="#fff3c4" stroke-width="1.6"/></svg>';
const addCoins=n=>{S.coins=(S.coins||0)+n;S.st.earn=(S.st.earn||0)+n};
const badges=()=>{for(const b of BD)if(!S.bdg[b[0]]&&b[4]()){S.bdg[b[0]]=today();gtoast(`<span class="gb">${b[1]}</span><span><small>Нишони нав</small><b>${esc(b[2])}</b></span>`,'win')}};
const ev=(type,n=1)=>{const t=today();norm();if(QMAX.has(type))S.st[type]=Math.max(S.st[type]||0,n);else S.st[type]=(S.st[type]||0)+n;
 if(S.q.ids.includes(type)&&!S.q.got[type]){S.q.p[type]=QMAX.has(type)?Math.max(S.q.p[type]||0,n):(S.q.p[type]||0)+n;const Q=QP.find(q=>q.id===type);
  if(S.q.p[type]>=Q.n){S.q.got[type]=1;addCoins(5);gtoast(`${COIN}<span><small>Вазифа иҷро шуд · +5</small><b>${esc(Q.t(Q.n))}</b></span>`,'coin')}}
 S.st.ms=Math.max(S.st.ms||0,S.streak);badges();save()};
const reward=(xp,coins)=>{const t=today(),l0=lvlOf(S.xp);norm();if(xp&&S.last!==t){S.streak=S.last===yday()?S.streak+1:1;S.last=t}S.xp+=xp;S.dx+=xp;addCoins(coins);
 const up=lvlOf(S.xp)>l0;if(up)addCoins(10);save();if(xp)ev('xp',xp);return up};
// mascot: a little snow leopard
const pal=(mood='',w=S.wear)=>`<svg class="pal ${mood}" viewBox="0 0 120 120" aria-hidden="true">${w==='chapon'?WEAR.chapon:''}<g><path d="M22 40 30 14 50 30Z M98 40 90 14 70 30Z" fill="#cfd5da" stroke="#5b6670" stroke-width="3" stroke-linejoin="round"/><path d="M29 33 32 21 42 29Z M91 33 88 21 78 29Z" fill="#f2b8c0"/>
<ellipse cx="60" cy="66" rx="44" ry="40" fill="#eef1f3" stroke="#5b6670" stroke-width="3"/>
<g fill="#5b6670"><circle cx="34" cy="44" r="4"/><circle cx="44" cy="36" r="3"/><circle cx="86" cy="44" r="4"/><circle cx="76" cy="36" r="3"/><circle cx="60" cy="33" r="3.5"/><circle cx="24" cy="66" r="3"/><circle cx="96" cy="66" r="3"/><circle cx="28" cy="80" r="2.5"/><circle cx="92" cy="80" r="2.5"/></g>
<g class="eyes"><ellipse cx="44" cy="62" rx="9" ry="10" fill="#9fd3c7" stroke="#2b3238" stroke-width="2.5"/><ellipse cx="76" cy="62" rx="9" ry="10" fill="#9fd3c7" stroke="#2b3238" stroke-width="2.5"/><circle cx="45" cy="63" r="4.5" fill="#1d2226"/><circle cx="77" cy="63" r="4.5" fill="#1d2226"/><circle cx="47" cy="60" r="1.6" fill="#fff"/><circle cx="79" cy="60" r="1.6" fill="#fff"/></g>
<path d="M54 76h12l-6 6z" fill="#e58a98" stroke="#5b6670" stroke-width="2" stroke-linejoin="round"/>
<path class="mouth" d="M60 82v4 M60 86c-4 5-10 5-12 1 M60 86c4 5 10 5 12 1" fill="none" stroke="#5b6670" stroke-width="2.5" stroke-linecap="round"/>
<g class="cheek" fill="#f2b8c0" opacity=".7"><ellipse cx="30" cy="78" rx="6" ry="4"/><ellipse cx="90" cy="78" rx="6" ry="4"/></g>${w&&w!=='chapon'?WEAR[w]:''}</g></svg>`;
const ICON={fire:'<svg viewBox="0 0 24 24"><path d="M12 2c1 4 5 6 5 11a5 5 0 0 1-10 0c0-2 1-3.5 2-4.5 0 2 1 3 2 3-1-3 0-6 1-9.5z" fill="currentColor"/></svg>',star:'<svg viewBox="0 0 24 24"><path d="m12 2.8 2.8 5.8 6.4.9-4.6 4.5 1.1 6.3L12 17.3l-5.7 3 1.1-6.3L2.8 9.5l6.4-.9z" fill="currentColor"/></svg>',heart:'<svg viewBox="0 0 24 24"><path d="M12 21s-8.5-5.2-8.5-11.4A4.8 4.8 0 0 1 12 6.6a4.8 4.8 0 0 1 8.5 3c0 6.2-8.5 11.4-8.5 11.4z" fill="currentColor"/></svg>',check:'<svg viewBox="0 0 24 24"><path d="m5 12.5 4.5 4.5L19 7.5" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/></svg>',lock:'<svg viewBox="0 0 24 24"><rect x="5" y="11" width="14" height="10" rx="2.5" fill="currentColor"/><path d="M8 11V8a4 4 0 0 1 8 0v3" fill="none" stroke="currentColor" stroke-width="2.6"/></svg>',x:'<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18" stroke="currentColor" stroke-width="2.8" stroke-linecap="round"/></svg>'};
const WEAR=(()=>{const y=x=>(92+((x-60)/56)**2*16).toFixed(1),C=['#2b4c9b','#1f8a5b','#7a2e8e','#e3ab1b'];let ch='<g class="wear">';for(let k=0;k<8;k++){const a=4+k*14,b=a+14;ch+=`<path d="M${a} 121V${y(a)}L${b} ${y(b)}V121Z" fill="${C[k%4]}"/>`}
 ch+='<path d="M46 93 60 121 74 93" fill="none" stroke="#f6efe2" stroke-width="5"/></g>';
 return{chapon:ch,
 toqi:'<g class="wear"><path d="M36 33C36 18 44 11 60 11s24 7 24 22c-8-3-16-4-24-4s-16 1-24 4Z" fill="#1d2226"/><path d="M36 33c8-3 16-4 24-4s16 1 24 4" fill="none" stroke="#f6efe2" stroke-width="2.4"/><g fill="#f6efe2"><path d="M47 25c-1-5 2-8 5-9-1 3 0 6-1 9-1 1-3 1-4 0Z"/><path d="M58 23c-1-5 2-8 5-9-1 3 0 6-1 9-1 1-3 1-4 0Z"/><path d="M69 25c-1-5 2-8 5-9-1 3 0 6-1 9-1 1-3 1-4 0Z"/></g></g>',
 salla:'<g class="wear"><path d="M24 36c-2-16 14-28 36-28s38 12 36 28c-10-5-22-7-36-7s-26 2-36 7Z" fill="#f6efe2" stroke="#b9a88a" stroke-width="2.4" stroke-linejoin="round"/><path d="M30 27c14-6 46-8 62 2M34 18c12-5 40-6 52 3M44 11c8-3 24-3 32 2" fill="none" stroke="#b9a88a" stroke-width="2" stroke-linecap="round"/><path d="M60 2c-5 4-6 10-3 14" fill="none" stroke="#0a7a3c" stroke-width="3" stroke-linecap="round"/><circle cx="60" cy="19" r="4.5" fill="#b3121c" stroke="#e3ab1b" stroke-width="2"/></g>'}})();
// ---------- path ----------
const unlocked=i=>i===0||!!S.done[i-1];
const drawPath=()=>{norm();const box=$('#lpath');if(!box)return;const cur=LS.findIndex((_,i)=>!S.done[i]);
 const ring=Math.min(1,S.dx/GOAL),C=2*Math.PI*15;
 const lv=lvlOf(S.xp),lp=(S.xp-lvlXp(lv))/(lvlXp(lv+1)-lvlXp(lv));
 $('#lstat').innerHTML=`<span class="st fire${S.last===today()?' on':''}" title="Рӯзҳои пай дар пай${S.frz?' · ҳифз: '+S.frz:''}">${ICON.fire}<b>${S.streak}</b>${S.frz?'<em class="frz">🧊</em>':''}</span><span class="st hp" title="Ҷон">${ICON.heart}<b>${S.hearts}</b></span><button class="st coin" data-g="shop" title="Тилло · мағоза">${COIN}<b>${S.coins}</b></button><button class="st lv" data-g="bdg" title="Сатҳ ${lv} · ${S.xp} хол">${ICON.star}<b>${lv}</b><i style="--p:${lp.toFixed(3)}"></i></button><span class="st goal" title="Ҳадафи рӯз"><svg viewBox="0 0 36 36"><circle cx="18" cy="18" r="15" fill="none" stroke="var(--line)" stroke-width="4"/><circle cx="18" cy="18" r="15" fill="none" stroke="var(--gold)" stroke-width="4" stroke-linecap="round" stroke-dasharray="${C}" stroke-dashoffset="${C*(1-ring)}" transform="rotate(-90 18 18)"/></svg><b>${Math.min(S.dx,GOAL)}/${GOAL}</b></span>`;
 drawHub();if(FRZ){gtoast(`<span class="gb">🧊</span><span><small>Ҳифзи силсила</small><b>Силсилаи ${S.streak} рӯз нигоҳ дошта шуд</b></span>`,'coin');FRZ=0}
 const nd=Object.keys(S.done).length;
 let h='';const ub=U=>{const end=(UNITS[UNITS.indexOf(U)+1]?.a??LS.length),dn=LS.slice(U.a,end).filter((_,j)=>S.done[U.a+j]).length;return `${U.a?'</div>':''}<div class="unit u${U.n}"><div><small>Қисми ${U.n}</small><h3>${U.t}</h3><p>${dn} аз ${end-U.a} дарс</p></div><button class="ubtn lPrac"${nd||S.hearts<MAXH?'':' disabled'}>Такрор</button></div><div class="nodes">`};
 LS.forEach((L,i)=>{const x=Math.round(Math.sin(i*1.05)*78),st=S.done[i]?'done':i===cur?'cur':unlocked(i)?'open':'lock';
  const U=UNITS.find(u=>u.a===i);if(U)h+=ub(U);const g=L.g||(L.L.length?L.L.slice(0,3).join(''):'★');
  h+=`<div class="nd ${st}" style="--x:${x}px">${st==='cur'?'<span class="bub">Оғоз</span>':''}<button data-l="${i}" ${st==='lock'?'disabled':''} aria-label="Дарси ${i+1}: ${esc(L.t)}"><span class="g${[...g].length>3?' sm':''}" lang="fa">${st==='done'?ICON.check:st==='lock'?ICON.lock:esc(g)}</span></button><span class="nt">${i+1}. ${esc(L.t)}</span></div>`;
  if([2,7,12,17,23].includes(i))h+=`<div class="mas" style="--x:${-x}px">${pal()}<span class="say">${{2:'Офарин! Пеш равед!',7:'Қариб тамом!',12:'Ҳоло калимаҳо!',17:'Шумо аллакай мехонед!',23:'Шеър — дили забон!'}[i]}</span></div>`});
 h+='</div>';box.innerHTML=h;
 box.querySelectorAll('.lPrac').forEach(b=>b.addEventListener('click',()=>start(-1)));
 box.querySelectorAll('.nd button').forEach(b=>b.addEventListener('click',()=>start(+b.dataset.l)))};
const drawHub=()=>{S.st.ms=Math.max(S.st.ms||0,S.streak);if(!S.b0){for(const b of BD)if(b[4]())S.bdg[b[0]]=today();S.b0=1;save()}let H=$('#lhub');if(!H){H=document.createElement('div');H.id='lhub';$('#lpath').before(H);
  const on=e=>{const a=e.target.closest('[data-g]');if(!a)return;const g=a.dataset.g;sfx('tap');
   if(g==='shop')shopP();else if(g==='bdg')badgeP();else if(g==='chest')chest();else if(g==='snd'){S.snd=S.snd?0:1;save();drawHub();sfx('ok')}else window.KGames?.[g]?.()};
  H.addEventListener('click',on);$('#lstat').addEventListener('click',on)}
 const all=S.q.ids.every(id=>S.q.got[id]),nb=Object.keys(S.bdg).length;
 H.innerHTML=`<div class="qcard"><div class="qh"><h4>Вазифаҳои рӯз</h4><button class="chest${all&&!S.q.chest?' ready':''}${S.q.chest?' open':''}" data-g="chest" aria-label="Сандуқ"${all&&!S.q.chest?'':' aria-disabled="true"'}>${CHEST}</button></div>${S.q.ids.map(id=>{const Q=QP.find(q=>q.id===id),p=Math.min(S.q.p[id]||0,Q.n),g=S.q.got[id];return `<div class="qr${g?' got':''}"><span>${esc(Q.t(Q.n))}</span><div class="qb"><i style="width:${g?100:100*p/Q.n}%"></i><em>${g?ICON.check:p+' / '+Q.n}</em></div></div>`}).join('')}</div>
 <button class="tvcard-h" data-g="trip"><span class="tvh-art" aria-hidden="true">🐫<i></i></span><span class="gt"><small class="kick">Сафар</small><b>Роҳи Абрешим</b><small>${(()=>{const d=Object.keys(S.trip?.done||{}).length;return d>=7?'Ҳамаи 7 мӯҳр ҷамъ шуд! 🏆':d?`${d} аз 7 шаҳр · мӯҳрҳоро ҷамъ кунед`:S.done[2]?'Панҷакент шуморо интизор аст!':'Пас аз дарси 3 кушода мешавад'})()}</small></span><span class="tvgo" aria-hidden="true">›</span></button>
 <div class="games"><button class="gcard hb" data-g="harf"><span class="gi" aria-hidden="true"><i lang="fa">ب</i><i lang="fa">ش</i><i lang="fa">ر</i></span><span class="gt"><b>Ҳарфборон</b><small>${S.best.hb?'Беҳтарин: '+S.best.hb:'Ҳарфҳоро пеш аз афтидан гиред'}</small></span></button><button class="gcard mem" data-g="mem"><span class="gi" aria-hidden="true"><i></i><i lang="fa">خ</i></span><span class="gt"><b>Хотира</b><small>${S.best.mem?'Беҳтарин: '+S.best.mem+' ҳаракат':'Ҷуфтҳоро ёбед'}</small></span></button></div>
 <div class="hrow"><button data-g="shop">🛍️ Мағоза</button><button data-g="bdg">🏅 Нишонҳо <b>${nb}/${BD.length}</b></button><button data-g="snd" aria-pressed="${!!S.snd}" aria-label="Садо">${S.snd?'🔊':'🔇'}</button></div>`};
const CHEST='<svg viewBox="0 0 48 48" aria-hidden="true"><g class="lid"><path d="M6 20v-5a9 9 0 0 1 9-9h18a9 9 0 0 1 9 9v5Z" fill="#b5651d" stroke="#6b3a10" stroke-width="2.5"/><path d="M6 20h36" stroke="#e3ab1b" stroke-width="3"/></g><rect x="6" y="20" width="36" height="22" rx="3" fill="#c97a2b" stroke="#6b3a10" stroke-width="2.5"/><path d="M6 28h36" stroke="#e3ab1b" stroke-width="3"/><rect x="20" y="22" width="8" height="10" rx="2" fill="#e3ab1b" stroke="#6b3a10" stroke-width="2"/></svg>';
const chest=()=>{if(!S.q.ids.every(id=>S.q.got[id])){gtoast('<span class="gb">🎁</span><span><small>Сандуқ</small><b>Аввал ҳар 3 вазифаро иҷро кунед</b></span>');return}if(S.q.chest)return;
 const n=15+Math.floor(Math.random()*16);S.q.chest=1;S.st.chest=(S.st.chest||0)+1;addCoins(n);save();
 const m=document.createElement('div');m.className='lmod';m.innerHTML=`<div class="lmb chestm" role="dialog" aria-modal="true">${confetti()}<div class="bigchest">${CHEST}</div><h3>Сандуқи рӯз!</h3><p class="won">${COIN} +${n} тилло</p><button class="lbtn" data-a="x">Гирифтан</button></div>`;document.body.appendChild(m);
 sfx('win');setTimeout(()=>sfx('coin'),450);buzz([20,30,20,30,60]);
 m.addEventListener('click',e=>{if(e.target===m||e.target.closest('[data-a]')){m.remove();badges();save();drawPath()}})};
const panel=(cls,render,act)=>{const m=document.createElement('div');m.className='lmod';const draw=()=>{m.innerHTML=`<div class="lmb wide ${cls}" role="dialog" aria-modal="true"><button class="px" data-a="x" aria-label="Пӯшидан">${ICON.x}</button>${render()}</div>`};draw();document.body.appendChild(m);
 m.addEventListener('click',e=>{const a=e.target.closest('[data-a]');if(e.target===m||a?.dataset.a==='x'){m.remove();drawPath();return}if(a&&!a.disabled){act(a.dataset.a,a);draw()}})};
const SHOP=[{id:'frz',ic:'🧊',t:'Ҳифзи силсила',d:'Агар як рӯз дарс накунед, силсилаи рӯзҳо нигоҳ дошта мешавад. То 2 дона.',p:50},
 {id:'hp',ic:'❤️',t:'Пур кардани ҷон',d:'Ҳамаи 10 ҷон фавран пур мешаванд.',p:30},
 {id:'toqi',w:1,t:'Тоқӣ',d:'Тоқии сиёҳ бо нақши қаламфур.',p:80},{id:'chapon',w:1,t:'Чапон',d:'Чапони рахдори тоҷикӣ.',p:150},{id:'salla',w:1,t:'Саллаи шоир',d:'Саллаи сафед, мисли шоирони қадим.',p:250}];
const shopP=()=>panel('shop',()=>`<div class="shead">${pal('',S.wear)}<div><h3>Мағоза</h3><p class="bal">${COIN}<b>${S.coins}</b> тилло</p></div></div><p class="small">Тиллоро бо дарсҳо, бозиҳо ва вазифаҳои рӯз ба даст оред.</p>
 <div class="items">${SHOP.map(it=>{const own=it.w&&S.own[it.id],worn=S.wear===it.id,full=it.id==='frz'?S.frz>=2:it.id==='hp'?S.hearts>=MAXH:false,poor=S.coins<it.p;
  const btn=own?`<button class="ib ${worn?'on':''}" data-a="w:${it.id}">${worn?'Кашидан':'Пӯшидан'}</button>`:full?`<button class="ib" disabled>${it.id==='frz'?'Пур':'Пур аст'}</button>`:`<button class="ib buy${poor?' poor':''}" data-a="b:${it.id}">${COIN}${it.p}</button>`;
  return `<div class="it${worn?' worn':''}"><span class="iic">${it.w?pal('',it.id):it.ic}</span><span class="itx"><b>${esc(it.t)}${it.id==='frz'&&S.frz?` <em>(${S.frz}/2)</em>`:''}</b><small>${esc(it.d)}</small></span>${btn}</div>`}).join('')}</div>`,
 (a,el)=>{const[k,id]=a.split(':'),it=SHOP.find(x=>x.id===id);if(!it)return;
  if(k==='w'){S.wear=S.wear===id?'':id;save();sfx('pop');return}
  if(S.coins<it.p){sfx('no');buzz(60);gtoast(`${COIN}<span><small>Мағоза</small><b>Тилло кам аст: боз ${it.p-S.coins} лозим</b></span>`);return}
  S.coins-=it.p;S.st.buy=(S.st.buy||0)+1;if(id==='frz')S.frz++;else if(id==='hp')S.hearts=MAXH;else{S.own[id]=1;S.wear=id}
  sfx('coin');buzz(25);badges();save()});
const badgeP=()=>panel('bdgp',()=>{const lv=lvlOf(S.xp),a=lvlXp(lv),b=lvlXp(lv+1);return `<div class="lvh"><div class="lvb">${ICON.star}<b>${lv}</b></div><div><h3>Сатҳи ${lv}</h3><div class="lvbar"><i style="width:${100*(S.xp-a)/(b-a)}%"></i></div><p class="small">${S.xp-a} / ${b-a} хол то сатҳи ${lv+1} · ҳамагӣ ${S.xp} хол</p></div></div>
 <div class="bgrid">${BD.map(x=>{const g=S.bdg[x[0]];return `<div class="bd${g?' got':''}" title="${esc(x[3])}"><span>${x[1]}</span><b>${esc(x[2])}</b><small>${esc(x[3])}</small></div>`}).join('')}</div>`},()=>{});
// ---------- exercises ----------
const forms=l=>NJ.has(l)?[['Танҳо',l],['Охир','ـ'+l]]:[['Танҳо',l],['Оғоз',l+'ـ'],['Мобайн','ـ'+l+'ـ'],['Охир','ـ'+l]];
const known=i=>{const L=[],W=[];for(let k=0;k<=i;k++){L.push(...LS[k].L);W.push(...LS[k].w)}return{L,W}};
const opts=(ans,pool,key)=>{const o=[ans];for(const p of shuf(pool)){if(o.length>=4)break;if(!o.some(x=>key(x)===key(p)))o.push(p)}return shuf(o)};
const mkLesson=i=>{const L=LS[i],K=known(i),Q=[],ex=[];
 for(const l of L.L)Q.push({k:'intro',l});
 for(const l of L.L){ex.push({k:'mc',p:'Ин ҳарф чӣ садо дорад?',big:l,fa:1,ans:LT[l][0],o:opts(l,K.L.length>=4?K.L:Object.keys(LT),x=>LT[x][0]).map(x=>LT[x][0])})}
 const jn=L.L.filter(l=>!NJ.has(l));for(const l of pickN(jn,Math.min(2,jn.length))){const fs=forms(l),f=fs[1+Math.floor(Math.random()*(fs.length-1))];ex.push({k:'mc',p:`Шакли «${f[0].toLowerCase()}»-и ҳарфи ${l}-ро ёбед`,ans:f[1],o:shuf(fs.map(x=>x[1])),ofa:1})}
 const ws=shuf(L.w);
 ws.slice(0,2).forEach(w=>ex.push({k:'mc',p:'Ин калима чӣ хел хонда мешавад?',big:w[0],fa:1,ans:w[1],o:opts(w,K.W,x=>x[1]).map(x=>x[1])}));
 ws.slice(2,4).forEach(w=>ex.push({k:'mc',p:`«${w[1]}»-ро бо хати форсӣ ёбед`,ans:w[0],o:opts(w,K.W,x=>x[0]).map(x=>x[0]),ofa:1}));
 if(L.rule)Q.push({k:'intro',rule:L.rule,t:L.t});
 ex.push({k:'match',pairs:pickN(L.w,4)});
 if(L.u===3)return mkPoem(i,L,Q);
 if(L.u===2){
  ws.slice(4,6).forEach(w=>ex.push({k:'type',w}));
  pickN(L.sp,2).forEach(([a,b])=>{const w=L.w.find(x=>x[0]===a)||K.W.find(x=>x[0]===a);ex.push({k:'mc',p:`Кадомаш дуруст навишта шудааст${w?': «'+w[1]+'»':''}?`,ans:a,o:shuf([a,b]),ofa:1})});
  if(L.dg)pickN(L.dg,3).forEach(d=>ex.push({k:'mc',p:'Ин рақам чанд аст?',big:d[0],fa:1,ans:d[1],o:opts(d,L.dg,x=>x[1]).map(x=>x[1])}));
  pickN(L.s,Math.min(3,L.s.length)).forEach(s=>ex.push({k:'order',s,sent:1}));
  return Q.concat(shuf(ex))}
 ws.filter(w=>[...w[0]].length<=6).slice(4,6).forEach(w=>ex.push({k:'build',w,ex:pickN(K.L.filter(l=>!w[0].includes(l)),3)}));
 if(L.s){ex.push({k:'match',pairs:pickN(L.w.filter(w=>!ex.some(e=>e.pairs?.includes(w))),4)});L.s.forEach(s=>ex.push({k:'order',s}))}
 return Q.concat(shuf(ex))};
const mkPoem=(i,L,Q)=>{const all=U3C(),cs=L.exam?shuf(all).slice(0,6):L.c,ex=[];
 Q.unshift({k:'intro',poet:L});
 if(!L.exam)cs.forEach(c=>Q.push({k:'intro',tap:c}));
 const words=L.exam?U3.flatMap(x=>x.w):L.w,others=all.flatMap(c=>[c[0],c[2]]).flatMap(m=>m.split(' ')).filter(t=>[...t].length>2&&!t.includes(NB));
 cs.forEach((c,n)=>{
  const mi=n%2?2:0,toks=c[mi].split(' '),tj=c[mi+1].split(' ');let g=toks.map((t,j)=>j).filter(j=>[...toks[j]].length>2&&!toks[j].includes(NB));const j=g[Math.floor(Math.random()*g.length)]??0;
  ex.push({k:'mc',p:'Ҷои холиро пур кунед',bigh:toks.map((t,k)=>k===j?'<span class="gap">؟</span>':esc(t)).join(' '),hint:tj.map((t,k)=>toks.length===tj.length&&k===j?'___':t).join(' '),ans:toks[j],o:opts(toks[j],others,x=>x),ofa:1});
  ex.push({k:'mc',p:'Мисраи дуюмро ёбед',big:c[0],fa:1,ans:c[2],o:opts(c,all,x=>x[2]).map(x=>x[2]),ofa:1,long:1});
  ex.push({k:'order',s:[c[n%2?0:2],c[n%2?1:3]]});
 });
 if(words.length>=4)ex.push({k:'match',pairs:pickN(words,4)});
 pickN(words,L.exam?2:1).forEach(w=>ex.push({k:'type',w}));
 return Q.concat(shuf(L.exam?ex.slice(0,16):ex))};
const mkPractice=()=>{let ids=Object.keys(S.done).map(Number);if(!ids.length)ids=[0];let all=[];for(const i of ids)all.push(...mkLesson(i).filter(q=>q.k!=='intro'));return pickN(all,10)};
// ---------- lesson runner ----------
let R=null;
const lx=()=>$('#lx');
const start=i=>{norm();if(i>=0&&S.hearts<=0){modal(`${pal('sad')}<h3>Ҷонҳо тамом шуданд</h3><p>Як «Такрор» кунед, то ҷонҳо пур шаванд, ё фардо баргардед.</p><button class="lbtn" data-a="prac">Такрор</button><button class="lbtn ghost" data-a="close">Баъдтар</button>`);return}
 R={i,q:i<0?mkPractice():mkLesson(i),n:0,err:0,total:0,retry:new Set(),prac:i<0};R.total=R.q.filter(q=>q.k!=='intro').length;
 const el=document.createElement('div');el.id='lx';el.className='lx';el.setAttribute('role','dialog');el.setAttribute('aria-modal','true');el.setAttribute('aria-label','Дарс');
 el.innerHTML=`<div class="lx-top"><button class="lx-x" aria-label="Пӯшидан">${ICON.x}</button><div class="bar"><i></i></div><span class="st hp">${ICON.heart}<b></b></span></div><div class="lx-body"></div><div class="lx-foot"><div class="fb"></div><button class="lbtn" id="lChk" disabled>Санҷидан</button></div>`;
 document.body.appendChild(el);document.documentElement.classList.add('lx-on');
 el.querySelector('.lx-x').addEventListener('click',()=>{if(R.n>0&&!confirm('Аз дарс бароед? Пешрафти ин дарс нигоҳ дошта намешавад.'))return;close()});
 el.querySelector('#lChk').addEventListener('click',onBtn);el.addEventListener('pointerdown',e=>{if(e.target.closest('.opt:not(:disabled),.tile,.tw'))sfx('tap')});
 addEventListener('keydown',onKey);show()};
const close=()=>{lx()?.remove();document.documentElement.classList.remove('lx-on');removeEventListener('keydown',onKey);R=null;drawPath()};
const onKey=e=>{if(e.key==='Escape')lx()?.querySelector('.lx-x').click();else if(e.key==='Enter'&&!$('#lChk')?.disabled)onBtn()};
let state='ask',answer=null;
const setBtn=(t,on=true)=>{const b=$('#lChk');b.textContent=t;b.disabled=!on};
const prog=()=>{const done=R.q.slice(0,R.n).filter(q=>q.k!=='intro').length;lx().querySelector('.bar i').style.width=Math.min(100,100*done/Math.max(1,R.q.filter(q=>q.k!=='intro').length))+'%';lx().querySelector('.lx-top .hp b').textContent=R.prac?'∞':S.hearts};
const show=()=>{const q=R.q[R.n],B=lx().querySelector('.lx-body'),F=lx().querySelector('.lx-foot');F.className='lx-foot';F.querySelector('.fb').innerHTML='';state='ask';answer=null;prog();
 B.classList.remove('in');void B.offsetWidth;B.classList.add('in');
 if(q.k==='intro'&&q.poet){const P=q.poet;B.innerHTML=`<p class="lq">${P.exam?'Имтиҳон':'Шоири дарс'}</p><div class="rule poet">${pal()}<div><h4>${esc(P.t)} <span lang="fa" class="fa">${P.exam?'':esc(P.g)}</span></h4><p>${esc(P.bio)}</p>${P.h?`<a class="plink" href="#${P.h}">Шеърҳои ӯро хонед →</a>`:''}</div></div>`;setBtn('Идома');state='intro';return}
 if(q.k==='intro'&&q.tap){const c=q.tap,row=(f,t)=>{const F=f.split(' '),T=t.split(' '),al=F.length===T.length;return `<p class="tapl">${F.map((w,k)=>`<button class="tw" data-g="${esc(al?T[k].replace(/[,.!?]/g,''):'')}"><i>${al?'':''}</i><span lang="fa">${esc(w)}</span></button>`).join(' ')}</p>`};
  B.innerHTML=`<p class="lq">Байтро хонед</p><p class="small" style="margin:-10px 0 14px">Ба калимае, ки намедонед, пахш кунед.</p><div class="tap" dir="rtl">${row(c[0],c[1])}${row(c[2],c[3])}</div><button class="tshow" type="button">Пурра бо кириллӣ</button><div class="ttj" hidden><p>${esc(c[1])}</p><p>${esc(c[3])}</p></div>`;
  B.querySelectorAll('.tw').forEach(b=>b.addEventListener('click',()=>{b.querySelector('i').textContent=b.dataset.g;b.classList.add('on')}));
  B.querySelector('.tshow').addEventListener('click',e=>{B.querySelector('.ttj').hidden=false;e.target.remove()});setBtn('Идома');state='intro';return}
 if(q.k==='intro'&&q.rule){B.innerHTML=`<p class="lq">Қоидаи дарс</p><div class="rule">${pal()}<div><h4>${esc(q.t)}</h4><p>${esc(q.rule).replace(/([\u0600-\u06ff\u200c\u064b-\u065f]+(?: [\u0600-\u06ff\u200c]+)*)/g,'<span lang="fa" class="fa">$1</span>')}</p></div></div>`;setBtn('Идома');state='intro';return}
 if(q.k==='type'){B.innerHTML=`<p class="lq">Бо кириллӣ нависед</p><div class="qbig fa" lang="fa">${esc(q.w[0])}</div><input class="tin" id="tIn" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Ҷавобро нависед…" aria-label="Ҷавоб">`;
  const I=B.querySelector('#tIn');I.addEventListener('input',()=>{answer=I.value.trim()||null;setBtn('Санҷидан',!!answer)});setTimeout(()=>I.focus(),50);setBtn('Санҷидан',false);return}
 if(q.k==='intro'){const l=q.l,t=LT[l];B.innerHTML=`<p class="lq">Ҳарфи нав</p><div class="intro"><div class="ibig" lang="fa">${l}</div><div class="icyr">${esc(t[0])}</div>${t[1]?`<p class="small">${esc(t[1])}</p>`:''}<div class="forms">${forms(l).map(f=>`<div><span lang="fa">${f[1]}</span><small>${f[0]}</small></div>`).join('')}</div><div class="iex"><span lang="fa">${t[2]}</span><span>${esc(t[3])}</span></div></div>`;setBtn('Идома');state='intro';return}
 if(q.k==='mc'){B.innerHTML=`<p class="lq">${esc(q.p)}</p>${q.bigh?`<div class="qbig fa mis" lang="fa">${q.bigh}</div><p class="small hint">${esc(q.hint)}</p>`:''}${q.big?`<div class="qbig${q.fa?' fa':''}${q.long?' mis':''}" lang="${q.fa?'fa':'tg'}">${esc(q.big)}</div>`:''}<div class="opts${q.long?' one':''}">${q.o.map((o,j)=>`<button class="opt${q.ofa?' fa':''}" data-j="${j}"${q.ofa?' lang="fa"':''}><kbd>${j+1}</kbd>${esc(o)}</button>`).join('')}</div>`;
  B.querySelectorAll('.opt').forEach(b=>b.addEventListener('click',()=>{if(state!=='ask')return;B.querySelectorAll('.opt').forEach(x=>x.classList.remove('sel'));b.classList.add('sel');answer=q.o[+b.dataset.j];setBtn('Санҷидан')}));setBtn('Санҷидан',false);return}
 if(q.k==='match'){const L=shuf(q.pairs),Rr=shuf(q.pairs);B.innerHTML=`<p class="lq">Ҷуфтҳоро ёбед</p><div class="match"><div>${L.map(p=>`<button class="opt fa" lang="fa" data-v="${esc(p[0])}">${esc(p[0])}</button>`).join('')}</div><div>${Rr.map(p=>`<button class="opt" data-v="${esc(p[0])}">${esc(p[1])}</button>`).join('')}</div></div>`;
  let a=null,left=q.pairs.length;const cols=B.querySelectorAll('.match>div');
  B.querySelectorAll('.opt').forEach(b=>b.addEventListener('click',()=>{if(b.disabled)return;const side=b.parentNode===cols[0]?0:1;
   if(!a||a.side===side){a&&a.b.classList.remove('sel');a={b,side};b.classList.add('sel');return}
   if(a.b.dataset.v===b.dataset.v){[a.b,b].forEach(x=>{x.classList.remove('sel');x.classList.add('ok');x.disabled=true});a=null;if(--left===0){state='matched';good(true)}}
   else{const o=a.b;[o,b].forEach(x=>{x.classList.add('bad');setTimeout(()=>x.classList.remove('bad','sel'),450)});a=null}}));setBtn('Санҷидан',false);return}
 if(q.k==='build'||q.k==='order'){const toks=q.k==='build'?shuf([...q.w[0]].concat(q.ex)):shuf(q.s[0].split(' ')),fa=q.k==='build';
  B.innerHTML=`<p class="lq">${q.k==='build'?`«${esc(q.w[1])}»-ро аз ҳарфҳо созед`:(q.sent?'Ҷумларо бо тартиби дуруст ҷамъ кунед':'Мисраъро бо тартиби дуруст ҷамъ кунед')}</p>${q.k==='order'?`<p class="small" style="text-align:center">${esc(q.s[1])}</p>`:''}<div class="slot" dir="rtl" lang="fa"><span class="prev"></span><div class="chips"></div></div><div class="tiles" dir="rtl">${toks.map((t,j)=>`<button class="tile" lang="fa" data-j="${j}">${esc(t)}</button>`).join('')}</div>`;
  const pick=[],upd=()=>{B.querySelector('.chips').innerHTML=pick.map((j,n)=>`<button class="tile on" lang="fa" data-n="${n}">${esc(toks[j])}</button>`).join('');B.querySelector('.prev').textContent=fa?pick.map(j=>toks[j]).join(''):'';
   B.querySelectorAll('.tiles .tile').forEach(t=>t.classList.toggle('used',pick.includes(+t.dataset.j)));answer=pick.map(j=>toks[j]).join(fa?'':' ');setBtn('Санҷидан',pick.length>0)};
  B.querySelector('.tiles').addEventListener('click',e=>{const t=e.target.closest('.tile');if(!t||state!=='ask'||pick.includes(+t.dataset.j))return;pick.push(+t.dataset.j);upd()});
  B.querySelector('.chips').addEventListener('click',e=>{const t=e.target.closest('.tile');if(!t||state!=='ask')return;pick.splice(+t.dataset.n,1);upd()});upd();setBtn('Санҷидан',false)}};
const correct=q=>q.k==='mc'?q.ans:q.k==='build'?q.w[0]:q.k==='type'?q.w[1]:q.s[0];
const good=ok=>{const q=R.q[R.n],F=lx().querySelector('.lx-foot');state='fb';F.classList.add(ok?'ok':'no');
 if(ok){R.cmb=(R.cmb||0)+1;sfx('ok');buzz(12);ev('cor');ev('cmb',R.cmb)}else{R.cmb=0;sfx('no');buzz([50,40,50])}
 const cheers=['Офарин!','Аъло!','Хеле хуб!','Дуруст!','Баракалло!'];
 F.querySelector('.fb').innerHTML=ok?`<b>${ICON.check} ${cheers[Math.floor(Math.random()*cheers.length)]}</b>${R.cmb>=3?`<small class="cmb">🔥 ${R.cmb} пай дар пай</small>`:''}`:`<b>${ICON.x} Ҷавоби дуруст:</b><span${/[؀-ۿ]/.test(correct(q))?' lang="fa" class="fa"':''}>${esc(correct(q))}${q.k==='build'?' · '+esc(q.w[1]):''}</span>`;
 if(!ok){R.err++;if(!R.prac){S.hearts=Math.max(0,S.hearts-1);save()}if(!R.retry.has(R.n)){R.retry.add(R.n);R.q.push(q)}prog();lx().querySelector('.lx-top .hp').classList.remove('hit');void lx().offsetWidth;lx().querySelector('.lx-top .hp').classList.add('hit')}
 setBtn('Идома')};
const onBtn=()=>{if(!R)return;const q=R.q[R.n];
 if(state==='ask'){if(answer==null)return;const ok=q.k==='type'?nz(answer)===nz(correct(q)):answer===correct(q);if(q.k==='type')lx().querySelector('#tIn').disabled=true,lx().querySelector('#tIn').classList.add(ok?'ok':'bad');
  lx().querySelectorAll('.opt.sel').forEach(b=>b.classList.add(ok?'ok':'bad'));if(!ok)lx().querySelectorAll('.opt').forEach(b=>{if(q.o&&q.o[+b.dataset.j]===q.ans)b.classList.add('ok')});
  lx().querySelector('.slot')?.classList.add(ok?'ok':'bad');good(ok);return}
 if(!R.prac&&S.hearts<=0){return fail()}
 R.n++;if(R.n>=R.q.length)return finish();show()};
const fail=()=>{lx().querySelector('.lx-body').innerHTML=`<div class="end">${pal('sad')}<h3>Ҷонҳо тамом шуданд</h3><p>Ҳеҷ гап не! Хатоҳо роҳи омӯзиш аст. «Такрор» кунед, то ҷонҳо пур шаванд.</p></div>`;
 const F=lx().querySelector('.lx-foot');F.className='lx-foot';F.querySelector('.fb').innerHTML='';const b=$('#lChk');b.textContent='Ба харита';b.disabled=false;b.onclick=e=>{e.stopImmediatePropagation();close()};b.removeEventListener('click',onBtn)};
const finish=()=>{const perfect=R.err===0,first=!R.prac&&!S.done[R.i],xp=R.prac?5:(first?10:5)+(perfect?5:0),co=R.prac?2:(first?5:2)+(perfect?3:0);
 if(R.prac)S.hearts=MAXH;else S.done[R.i]=1;const up=reward(xp,co);if(R.prac)ev('prac');else{ev('les');if(perfect)ev('perf')}
 sfx(up?'lvl':'win');buzz([30,40,30]);
 const acc=Math.round(100*R.total/Math.max(1,R.total+R.err));
 lx().querySelector('.bar i').style.width='100%';
 lx().querySelector('.lx-body').innerHTML=`<div class="end">${confetti()}${pal('happy')}<h3>${R.prac?'Такрор тамом шуд!':LS[R.i]?.exam?'Табрик!':perfect?'Бехато! Офарин!':'Дарс тамом шуд!'}</h3>${!R.prac&&LS[R.i]?.exam?'<p class="grad">Шумо акнун хати ниёгонро мехонед!</p><p class="grad fa" lang="fa">شما اکنون خط نیاکان را می‌خوانید</p>':''}${R.prac?'<p>Ҷонҳо пур шуданд ❤ (10)</p>':''}<div class="cards"><div class="sc gold"><small>Хол</small><b>${ICON.star} +${xp}</b></div><div class="sc grn"><small>Дақиқӣ</small><b>${acc}%</b></div><div class="sc red"><small>Пай дар пай</small><b>${ICON.fire} ${S.streak}</b></div><div class="sc tl"><small>Тилло</small><b>${COIN} +${co}</b></div></div>${up?`<p class="lvup">${ICON.star} Сатҳи нав: ${lvlOf(S.xp)}! <span>+10 тилло</span></p>`:''}</div>`;
 const F=lx().querySelector('.lx-foot');F.className='lx-foot';F.querySelector('.fb').innerHTML='';const b=$('#lChk');b.removeEventListener('click',onBtn);b.textContent='Идома';b.disabled=false;b.onclick=()=>close()};
const confetti=()=>{if(matchMedia('(prefers-reduced-motion: reduce)').matches)return'';const c=['#e3ab1b','#b3121c','#0a7a3c','#f2b8c0','#9fd3c7'];let h='<div class="conf" aria-hidden="true">';for(let i=0;i<40;i++)h+=`<i style="left:${Math.random()*100}%;background:${c[i%5]};animation-delay:${(Math.random()*.6).toFixed(2)}s;animation-duration:${(1.6+Math.random()*1.4).toFixed(2)}s;transform:rotate(${Math.random()*360|0}deg)"></i>`;return h+'</div>'};
const modal=html=>{const m=document.createElement('div');m.className='lmod';m.innerHTML=`<div class="lmb" role="dialog" aria-modal="true">${html}</div>`;document.body.appendChild(m);
 m.addEventListener('click',e=>{const a=e.target.closest('[data-a]');if(e.target===m||a){m.remove();if(a?.dataset.a==='prac')start(-1)}})};
// number keys for options
addEventListener('keydown',e=>{if(!R||state!=='ask')return;const n=+e.key;if(n>=1&&n<=4)lx().querySelectorAll('.opt')[n-1]?.click()});
addEventListener('hashchange',()=>{if(R){lx()?.remove();document.documentElement.classList.remove('lx-on');removeEventListener('keydown',onKey);R=null}});
const pool=()=>{const md=Math.max(-1,...Object.keys(S.done).map(Number)),K=known(Math.min(LS.length-1,Math.max(2,md+1)));
 const seen=new Set(),Lt=[];for(const l of K.L){const c=LT[l]?.[0];if(c&&!seen.has(c)){seen.add(c);Lt.push([l,c])}}
 const sw=new Set(),W=[];for(const w of K.W){if(!sw.has(w[1])&&!w[0].includes(' ')&&!w[0].includes('_')){sw.add(w[1]);W.push([w[0],w[1]])}}return{L:Lt,W}};
window.KLearn={show:drawPath,get _r(){return R},G:{get S(){return S},save,sfx,buzz,reward,ev,pal,ICON,COIN,esc,shuf,confetti,pool,lvlOf,draw:drawPath,toast:gtoast}};
drawPath();
})();
