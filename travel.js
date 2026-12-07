// «Хат» — Сафар бо Роҳи Абрешим: a story map. Each city is a short episode read in the Persian script.
(()=>{'use strict';
const $=s=>document.querySelector(s);
const G=()=>window.KLearn.G;
const RM=matchMedia('(prefers-reduced-motion: reduce)');
const NPC={kor:['🐫','Корвонсолор'],non:['🧑‍🍳','Нонвой'],sav:['🧔','Савдогар'],kht:['✍️','Хаттот'],qis:['👴','Қиссагӯ']};

// ---------- cities ----------
// say: {w:'pal'|npc key, t}; text may hold {форсӣ|кириллӣ} words the reader can tap
// q: {p, big, a, o, ofa(options in Persian), cy(big is Cyrillic)}; fact: {t}
const C=[
{id:'pk',n:'Панҷакент',fa:'پنجکنت',need:2,col:'#b5651d',sym:'🏔️',sv:['🖼️','Нақши суғдӣ'],
 d:'Шаҳри қадимаи Суғд, назди зодгоҳи Рӯдакӣ. Сафар аз ин ҷо оғоз мешавад.',
 steps:[
 {k:'fact',t:'Панҷакент яке аз шаҳрҳои қадимаи Суғд аст. Дар харобаҳои Панҷакенти қадим деворнигораҳои зебои суғдӣ ёфт шудаанд.'},
 {k:'say',w:'kor',t:'Хуш омадед ба Панҷакент! Корвони мо ба Самарқанд ва Бухоро меравад. Дар роҳ ҳама чиз бо хати форсӣ навишта шудааст, бояд хонда тавонед!'},
 {k:'say',w:'pal',t:'Ман тайёрам! Аз куҷо оғоз кунем?'},
 {k:'say',w:'kor',t:'Аввал тӯшаи роҳ лозим. Ба дӯкони нонвой равед. Болои дари дӯкон чӣ навишта шудааст?'},
 {k:'q',p:'Лавҳаи дӯкон чӣ мегӯяд?',big:'نان',a:'нон',o:['нон','нур','дор']},
 {k:'say',w:'non',t:'Нони гарм барои роҳ! Ва {آب|об} ҳам гиред, роҳ дароз аст.'},
 {k:'q',p:'Кадомаш «об» аст?',big:'об',cy:1,a:'آب',o:['آب','باد','تب'],ofa:1},
 {k:'say',w:'kor',t:'Акнун бори шутурҳоро мебандем. Болои халтаҳо нависед, ки ин {بار|бор} аст.'},
 {k:'q',p:'Калимаи «бор»-ро ёбед',big:'бор',cy:1,a:'بار',o:['بار','دار','یار'],ofa:1},
 {k:'fact',t:'Устод Рӯдакӣ, падари шеъри форсӣ-тоҷикӣ, дар деҳаи Панҷрӯд, наздикии Панҷакент, ба дунё омадааст.'},
 {k:'say',w:'kor',t:'Биёед ба канори {رود|рӯд} равем. Дарёи Зарафшон аз Панҷакент то Самарқанд ва Бухоро ҷорӣ мешавад. Мо ҳам бо ӯ меравем!'},
 {k:'q',p:'Ин калимаро хонед',big:'رود',a:'рӯд',o:['рӯд','дур','нур']},
 {k:'say',w:'pal',t:'Дар ин {دیوار|девор}-и кӯҳна нақшҳои аҷиб ҳаст!'},
 {k:'q',p:'Палангак ба чӣ нигоҳ мекунад?',big:'دیوار',a:'девор',o:['девор','бародар','борон']},
 {k:'say',w:'kor',t:'Офарин! Шумо омодаед. Фардо субҳ ба сӯи Самарқанд!'}],
 card:{poet:'Рӯдакӣ',fa:['زمانه پندی آزادوار داد مرا','زمانه را چو نکو بنگری همه پند است'],tj:['Замона пандӣ озодавор дод маро,','Замонаро чу накӯ бингарӣ, ҳама панд аст.']}},
{id:'sm',n:'Самарқанд',fa:'سمرقند',need:6,col:'#1f6fb0',sym:'🕌',sv:['📜','Коғази самарқандӣ'],
 d:'Бозори бузурги Роҳи Абрешим, шаҳри коғаз ва хаттотон.',
 steps:[
 {k:'fact',t:'Самарқанд яке аз шаҳрҳои машҳури Роҳи Абрешим аст. Корвонҳо аз Чин то Эрон аз ин ҷо мегузаштанд.'},
 {k:'say',w:'kor',t:'Ана, дарвозаи шаҳр! Лавҳаи болои онро хонед.'},
 {k:'q',p:'Дар дарвоза чӣ навишта шудааст?',big:'سمرقند',a:'Самарқанд',o:['Самарқанд','Бухоро','Хуҷанд']},
 {k:'say',w:'sav',t:'Хуш омадед ба {بازار|бозор}! Чой, қанд, себ, ҳама чиз ҳаст!'},
 {k:'say',w:'kor',t:'Барои роҳ чой лозим. Лавҳаи чойро ёбед.'},
 {k:'q',p:'Кадом лавҳа «чой» аст?',big:'чой',cy:1,a:'چای',o:['چای','جان','خاک'],ofa:1},
 {k:'say',w:'sav',t:'Ин меваи ширинро бинед. Аз боғҳои Самарқанд аст!'},
 {k:'q',p:'Ин мева чист?',big:'سیب',a:'себ',o:['себ','сабз','шер']},
 {k:'say',w:'sav',t:'Ва барои чой {قند|қанд} ҳам гиред!'},
 {k:'fact',t:'Коғази Самарқанд дар ҷаҳон машҳур буд. Дар асрҳои миёна устоҳои ин шаҳр коғази беҳтарин месохтанд.'},
 {k:'say',w:'kht',t:'Ман хаттотам. Бо {قلم|қалам} бар коғази самарқандӣ менависам. Ин калимаро хонда метавонед?'},
 {k:'q',p:'Хаттот чӣ навишт?',big:'کتاب',a:'китоб',o:['китоб','калид','кор']},
 {k:'q',p:'Ва ин калимаро?',big:'شعر',a:'шеър',o:['шеър','шер','шаб']},
 {k:'fact',t:'Умари Хайём муддате дар Самарқанд зиндагӣ кардааст ва дар ҳамин ҷо китоби машҳури худро дар бораи алгебра навиштааст.'},
 {k:'say',w:'pal',t:'Хайём! Ӯ дар бораи корвони умр шеър гуфтааст, дуруст?'},
 {k:'say',w:'kor',t:'Дуруст. Хуб харид кардем. Акнун ба Бухоро!'}],
 card:{poet:'Умари Хайём',fa:['این قافله عمر عجب می‌گذرد','دریاب دمی که با طرب می‌گذرد'],tj:['Ин қофилаи умр аҷаб мегузарад,','Дарёб даме, ки бо тараб мегузарад.']}},
{id:'bx',n:'Бухоро',fa:'بخارا',need:9,col:'#0a7a3c',sym:'🏛️',sv:['🎵','Чанги Рӯдакӣ'],
 d:'Пойтахти Сомониён ва ривояти «Бӯи Ҷӯи Мӯлиён».',
 steps:[
 {k:'fact',t:'Бухоро пойтахти давлати Сомониён буд. Мақбараи Исмоили Сомонӣ, ки зиёда аз ҳазор сол пеш сохта шудааст, то имрӯз дар ин шаҳр истодааст.'},
 {k:'say',w:'kor',t:'Расидем! Ин Бухорои шариф аст.'},
 {k:'q',p:'Дар дарвоза чӣ навишта шудааст?',big:'بخارا',a:'Бухоро',o:['Бухоро','Хуҷанд','Душанбе']},
 {k:'say',w:'qis',t:'Мусофирон, биёед! Ба шумо ривояти Рӯдакӣ ва амирро нақл кунам.'},
 {k:'say',w:'qis',t:'Ривоят мекунанд, ки амири сомонӣ Наср ибни Аҳмад ба Ҳирот рафт ва солҳо дар он ҷо монд. Дарбориён барои {خانه|хона}-ҳои худ дар Бухоро сахт дилтанг шуданд.'},
 {k:'q',p:'Дарбориён барои чӣ дилтанг буданд?',big:'خانه',a:'хона',o:['хона','нома','моҳ']},
 {k:'say',w:'qis',t:'Онҳо аз Рӯдакӣ хоҳиш карданд, ки амирро ба {راه|роҳ}-и Бухоро барорад.'},
 {k:'q',p:'Ин калимаро хонед',big:'راه',a:'роҳ',o:['роҳ','шоҳ','моҳ']},
 {k:'say',w:'qis',t:'Субҳ Рӯдакӣ {چنگ|чанг} ба даст гирифт ва пеши амир шеъре хонд: «Бӯи Ҷӯи Мӯлиён ояд ҳаме…»'},
 {k:'q',p:'Рӯдакӣ бо кадом соз шеър хонд?',big:'чанг',cy:1,a:'چنگ',o:['چنگ','جنگ','سنگ'],ofa:1},
 {k:'say',w:'pal',t:'Чанг ва ҷанг танҳо бо нуқтаҳо фарқ мекунанд! Се нуқта: чанг, як нуқта: ҷанг.'},
 {k:'say',w:'qis',t:'Амир чунон ба ҳаяҷон омад, ки бе мӯза савори {اسب|асп} шуд ва рост ба сӯи Бухоро рафт!'},
 {k:'q',p:'Амир савори чӣ шуд?',big:'اسب',a:'асп',o:['асп','сабз','сол']},
 {k:'fact',t:'Ҷӯи Мӯлиён номи ҷӯй ва боғҳои зебои Бухоро буд.'},
 {k:'q',p:'Мисраъро хонед',big:'بوی جوی مولیان آید همی',a:'Бӯи Ҷӯи Мӯлиён ояд ҳаме',o:['Бӯи Ҷӯи Мӯлиён ояд ҳаме','Ёди ёри меҳрубон ояд ҳаме','Замонаро чу накӯ бингарӣ']},
 {k:'say',w:'pal',t:'Чӣ қиссаи зебо! Як шеър метавонад шоҳро ба хона баргардонад!'},
 {k:'say',w:'kor',t:'Офарин, мусофир! Сафари мо идома дорад: Балх, Тус, Нишопур ва Шероз интизори моанд.'}],
 card:{poet:'Рӯдакӣ',fa:['بوی جوی مولیان آید همی','یاد یار مهربان آید همی'],tj:['Бӯи Ҷӯи Мӯлиён ояд ҳаме,','Ёди ёри меҳрубон ояд ҳаме.']}},
{id:'bl',n:'Балх',fa:'بلخ',soon:1,col:'#7a2e8e',sym:'🌹',d:'Зодгоҳи Мавлоно.'},
{id:'ts',n:'Тус',fa:'طوس',soon:1,col:'#8e0d15',sym:'🛡️',d:'Шаҳри Фирдавсӣ ва «Шоҳнома».'},
{id:'ns',n:'Нишопур',fa:'نیشابور',soon:1,col:'#138a8a',sym:'💎',d:'Шаҳри Хайём ва фирӯза.'},
{id:'sh',n:'Шероз',fa:'شیراز',soon:1,col:'#c2410c',sym:'🌷',d:'Боғҳои Саъдӣ ва Ҳофиз.'}];
const POS={pk:[366,82],sm:[300,62],bx:[232,78],bl:[330,160],ts:[178,150],ns:[126,182],sh:[72,282]};

// ---------- state ----------
const T=()=>{const S=G().S;S.trip=S.trip||{done:{},err:{}};return S.trip};
const opened=c=>!c.soon&&!!G().S.done[c.need]&&(c.id==='pk'||!!T().done[C[C.indexOf(c)-1].id]);
const status=c=>c.soon?'soon':T().done[c.id]?'done':opened(c)?'open':'lock';
const lessonN=c=>c.need+1;

// ---------- art ----------
const sky={pk:`<path d="M0 120V70l40-38 30 26 45-50 40 44 30-22 45 40 40-34 50 46 40-24 40 30v52Z" fill="#6b7d8c"/><path d="M115 8l-16 18 10-4 6 8 8-10 9 4ZM235 30l-12 14 8-3 4 6 6-7 8 3Z" fill="#fff"/><path d="M0 120V96c60-12 120 4 200-6s140 10 200 0v30Z" fill="#c9a36b"/><path d="M0 112c80-10 160 6 240-2s120 6 160 0" stroke="#4a90c8" stroke-width="5" fill="none"/>`,
 sm:`<rect x="70" y="40" width="70" height="80" fill="#d9b98a"/><path d="M88 120V66a17 17 0 0 1 34 0v54Z" fill="#1f6fb0"/><rect x="165" y="20" width="90" height="100" fill="#e2c597"/><path d="M186 120V54a24 24 0 0 1 48 0v66Z" fill="#1f6fb0"/><ellipse cx="210" cy="20" rx="26" ry="20" fill="#2a9bd6"/><rect x="280" y="40" width="70" height="80" fill="#d9b98a"/><path d="M298 120V66a17 17 0 0 1 34 0v54Z" fill="#1f6fb0"/><rect x="58" y="22" width="10" height="98" fill="#c9a36b"/><rect x="352" y="22" width="10" height="98" fill="#c9a36b"/><path d="M0 120v-6h400v6Z" fill="#a8875a"/>`,
 bx:`<rect x="60" y="62" width="64" height="58" fill="#c08a4a"/><path d="M60 62a32 26 0 0 1 64 0Z" fill="#a36f35"/><g fill="#9a6a33"><rect x="68" y="72" width="8" height="8"/><rect x="88" y="72" width="8" height="8"/><rect x="108" y="72" width="8" height="8"/></g><path d="M196 120l6-110h16l6 110Z" fill="#d1a86c"/><rect x="194" y="4" width="32" height="12" rx="3" fill="#b88a4e"/><rect x="250" y="56" width="110" height="64" fill="#d9b98a"/><path d="M273 56a32 30 0 0 1 64 0Z" fill="#0a7a3c"/><rect x="302" y="18" width="4" height="10" fill="#e3ab1b"/><path d="M0 120v-6h400v6Z" fill="#a8875a"/>`};
const scene=c=>`<svg class="tvsky" viewBox="0 0 400 120" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><defs><linearGradient id="tvg-${c.id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffd9a0"/><stop offset="1" stop-color="#fff3dc"/></linearGradient></defs><rect width="400" height="120" fill="url(#tvg-${c.id})"/><circle cx="340" cy="30" r="16" fill="#ffb347" opacity=".8"/>${sky[c.id]||''}</svg>`;
const stamp=(c,big)=>`<svg class="stamp${big?' big':''}" viewBox="0 0 100 100" aria-hidden="true" style="--c:${c.col}"><circle cx="50" cy="50" r="45" fill="none" stroke="var(--c)" stroke-width="4"/><circle cx="50" cy="50" r="37" fill="none" stroke="var(--c)" stroke-width="1.6" stroke-dasharray="3 3"/><text x="50" y="47" text-anchor="middle" font-size="22" fill="var(--c)" font-family="Amiri,serif" font-weight="700">${c.fa}</text><text x="50" y="68" text-anchor="middle" font-size="10" fill="var(--c)" font-weight="800" letter-spacing=".5">${c.n.toUpperCase()}</text></svg>`;
const mapSVG=()=>{const pts=C.map(c=>POS[c.id]);let d=`M${pts[0]}`;for(let i=1;i<pts.length;i++){const[a,b]=pts[i-1],[x,y]=pts[i];d+=` Q${(a+x)/2+(i%2?10:-10)},${(b+y)/2+(i%2?-18:18)} ${x},${y}`}
 const cur=C.find(c=>status(c)==='open')||[...C].reverse().find(c=>status(c)==='done')||C[0],[cx,cy]=POS[cur.id];
 return `<svg class="tvmap" viewBox="0 0 400 320" role="img" aria-label="Харитаи Роҳи Абрешим">
 <rect width="400" height="320" rx="20" fill="#f3e3c3"/><path d="M0 0h70c10 30-8 60 6 90s-10 50-26 60H0Z" fill="#9cc7e0"/><text x="14" y="70" font-size="10" fill="#4d7f9c" font-style="italic">Каспий</text>
 <path d="M150 320c10-22 40-30 70-24s50-6 70 24Z" fill="#9cc7e0"/><text x="200" y="314" font-size="9" fill="#4d7f9c" font-style="italic" text-anchor="middle">Халиҷи Форс</text>
 <g fill="#c7ad86">${[[384,128],[396,142],[370,146],[112,250],[94,232],[130,240]].map(([x,y])=>`<path d="M${x-12} ${y+10}l12-20 12 20Z"/>`).join('')}</g>
 <g fill="#d8bf93">${Array.from({length:26},(_,i)=>`<circle cx="${190+((i*37)%120)}" cy="${100+((i*23)%40)}" r="1.6"/>`).join('')}</g><text x="220" y="128" font-size="9" fill="#a8875a" font-style="italic">Қароқум</text>
 <path d="M398 66c-14 2-22 10-36 8s-30-14-56-14-46 14-74 18-30 6-40 10" fill="none" stroke="#6aa9d3" stroke-width="3" stroke-linecap="round"/><text x="236" y="58" font-size="8.5" fill="#4d7f9c" font-style="italic">Зарафшон</text>
 <path d="M396 150c-20-6-40 2-62-6s-34-24-52-40-30-40-58-70" fill="none" stroke="#6aa9d3" stroke-width="3.5" stroke-linecap="round"/><text x="262" y="122" font-size="8.5" fill="#4d7f9c" font-style="italic" transform="rotate(-38 262 122)">Ому</text>
 <path d="${d}" fill="none" stroke="#a36f35" stroke-width="3" stroke-dasharray="2 7" stroke-linecap="round"/>
 ${C.map(c=>{const[x,y]=POS[c.id],s=status(c);return `<g class="tvc ${s}" data-c="${c.id}" tabindex="0" role="button" aria-label="${c.n}"><circle cx="${x}" cy="${y}" r="${s==='open'?16:13}" fill="${s==='done'?c.col:s==='open'?'#fff':'#e9dcc2'}" stroke="${s==='soon'||s==='lock'?'#b8a27e':c.col}" stroke-width="3"${s==='soon'?' stroke-dasharray="4 3"':''}/>${s==='open'?`<circle class="ring" cx="${x}" cy="${y}" r="16" fill="none" stroke="${c.col}" stroke-width="3"/>`:''}<text x="${x}" y="${y+5}" text-anchor="middle" font-size="${s==='done'?13:12}">${s==='done'?'✓':s==='lock'||s==='soon'?'🔒':c.sym}</text><text x="${x}" y="${y+(y>250?-22:30)}" text-anchor="middle" class="tvl">${c.n}</text></g>`}).join('')}
 <text class="tvcar" x="${cx}" y="${cy-21}" font-size="22" text-anchor="middle">🐫</text>
 <g transform="translate(360 280)" fill="#a36f35"><circle r="14" fill="none" stroke="#a36f35" stroke-width="1.5"/><path d="M0-12 4 0 0 12-4 0Z"/><text y="-17" text-anchor="middle" font-size="9" font-weight="800">Ш</text></g></svg>`};

// ---------- overlay ----------
let X=null;
const close=()=>{const el=$('#tv');if(el){el.remove();document.documentElement.classList.remove('lx-on');X=null;G().draw()}};
addEventListener('hashchange',()=>{if($('#tv'))close()});
addEventListener('keydown',e=>{if(!$('#tv'))return;if(e.key==='Escape'){if(X)map();else close()}else X?.key?.(e)});
const shell=()=>{let el=$('#tv');if(!el){el=document.createElement('div');el.id='tv';el.className='lx tv';el.setAttribute('role','dialog');el.setAttribute('aria-modal','true');el.setAttribute('aria-label','Сафар бо Роҳи Абрешим');document.body.appendChild(el);document.documentElement.classList.add('lx-on')}return el};

const map=(sel)=>{X=null;const g=G(),el=shell(),n=C.filter(c=>T().done[c.id]).length;
 const pick=sel||C.find(c=>status(c)==='open')?.id||C.filter(c=>status(c)==='done').pop()?.id||'pk';
 el.innerHTML=`<div class="lx-top"><button class="lx-x" aria-label="Пӯшидан">${g.ICON.x}</button><div class="gtop"><b class="tvh">Роҳи Абрешим</b><button class="tvpass" type="button">📘 Роҳнома <b>${n}/${C.length}</b></button></div></div><div class="gbody tvbody"><div class="tvmapw">${mapSVG()}</div><div class="tvinfo" aria-live="polite"></div></div>`;
 el.querySelector('.lx-x').addEventListener('click',close);el.querySelector('.tvpass').addEventListener('click',()=>{g.sfx('tap');pass()});
 const info=id=>{const c=C.find(x=>x.id===id),s=status(c);el.querySelectorAll('.tvc').forEach(x=>x.classList.toggle('sel',x.dataset.c===id));
  el.querySelector('.tvinfo').innerHTML=`<div class="tvcard" style="--c:${c.col}"><div class="tvct"><span class="tvsym">${c.sym}</span><div><h3>${c.n} <span lang="fa">${c.fa}</span></h3><p>${c.d}</p></div></div>
   ${s==='soon'?'<p class="tvst">Ба зудӣ…</p>':s==='lock'?`<p class="tvst">🔒 ${c.id==='pk'||T().done[C[C.indexOf(c)-1].id]?`Дарси ${lessonN(c)}-ро тамом кунед`:`Аввал ${C[C.indexOf(c)-1].n}-ро тамом кунед`}</p>`:
   `<button class="lbtn" data-go="${c.id}">${s==='done'?'Боз сафар':'Ба сафар!'}</button>${s==='done'?`<button class="lbtn ghost" data-pc="${c.id}">Корти шаҳр</button>`:''}`}</div>`;
  el.querySelector('[data-go]')?.addEventListener('click',()=>{g.sfx('tap');play(c)});el.querySelector('[data-pc]')?.addEventListener('click',()=>{g.sfx('tap');postcard(c)})};
 el.querySelectorAll('.tvc').forEach(x=>{const f=()=>{G().sfx('tap');info(x.dataset.c)};x.addEventListener('click',f);x.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();f()}})});
 info(pick)};

const words=t=>G().esc(t).replace(/\{([^|}]+)\|([^}]+)\}/g,(_,f,c)=>`<button class="tvw" type="button"><span lang="fa">${f}</span><i>${c}</i></button>`);
const who=w=>w==='pal'?`<span class="tvav pal-av">${G().pal()}</span><b>Палангак</b>`:`<span class="tvav">${NPC[w][0]}</span><b>${NPC[w][1]}</b>`;

const play=c=>{const g=G(),el=shell(),Q=c.steps;let n=0,err=0,st='',sel=null;
 el.innerHTML=`<div class="lx-top"><button class="lx-x" aria-label="Ба харита">${g.ICON.x}</button><div class="bar"><i></i></div></div><div class="tvscene">${scene(c)}<span class="tvname">${c.n}</span></div><div class="lx-body tvb"></div><div class="lx-foot"><div class="fb"></div><button class="lbtn" id="tvBtn">Идома</button></div>`;
 const B=el.querySelector('.tvb'),F=el.querySelector('.lx-foot'),btn=el.querySelector('#tvBtn');
 el.querySelector('.lx-x').addEventListener('click',()=>{if(n>0&&n<Q.length&&!confirm('Ба харита баргардед? Ин сафар аз нав оғоз мешавад.'))return;map(c.id)});
 const show=()=>{const s=Q[n];F.className='lx-foot';F.querySelector('.fb').innerHTML='';el.querySelector('.bar i').style.width=(100*n/Q.length)+'%';B.classList.remove('in');void B.offsetWidth;B.classList.add('in');st='go';btn.textContent='Идома';btn.disabled=false;
  if(s.k==='say'){B.innerHTML=`<div class="tvsay${s.w==='pal'?' me':''}"><div class="tvwho">${who(s.w)}</div><p class="tvbub">${words(s.t)}</p></div>${/\{/.test(s.t)?'<p class="small tvhint">Ба калимаи форсӣ пахш кунед, то хониши онро бинед.</p>':''}`;
   B.querySelectorAll('.tvw').forEach(b=>b.addEventListener('click',()=>{b.classList.toggle('on');g.sfx('tap')}))}
  else if(s.k==='fact'){B.innerHTML=`<div class="tvfact"><span>💡</span><div><b>Медонед?</b><p>${g.esc(s.t)}</p></div></div>`}
  else{st='q';sel=null;btn.textContent='Санҷидан';btn.disabled=true;
   B.innerHTML=`<p class="lq">${g.esc(s.p)}</p><div class="qbig${s.cy?'':' fa'}${s.big.length>12?' mis':''}"${s.cy?'':' lang="fa"'}>${g.esc(s.big)}</div><div class="opts${s.a.length>12?' one':''}">${g.shuf(s.o).map((o,j)=>`<button class="opt${s.ofa?' fa':''}"${s.ofa?' lang="fa"':''} data-v="${g.esc(o)}"><kbd>${j+1}</kbd>${g.esc(o)}</button>`).join('')}</div>`;
   B.querySelectorAll('.opt').forEach(b=>b.addEventListener('click',()=>{if(st!=='q')return;g.sfx('tap');B.querySelectorAll('.opt').forEach(x=>x.classList.remove('sel'));b.classList.add('sel');sel=b.dataset.v;btn.disabled=false}))}};
 const check=()=>{const s=Q[n],ok=sel===s.a;st='fb';F.classList.add(ok?'ok':'no');
  B.querySelectorAll('.opt').forEach(b=>{if(b.dataset.v===s.a)b.classList.add('ok');else if(b.classList.contains('sel'))b.classList.add('bad');b.disabled=true});
  F.querySelector('.fb').innerHTML=ok?`<b>${g.ICON.check} ${['Офарин!','Дуруст!','Аъло!'][Math.floor(Math.random()*3)]}</b>`:`<b>${g.ICON.x} Ҷавоби дуруст:</b><span${s.ofa?' lang="fa" class="fa"':''}>${g.esc(s.a)}</span>`;
  if(ok){g.sfx('ok');g.buzz(12);g.ev('cor')}else{err++;g.sfx('no');g.buzz([50,40,50])}btn.textContent='Идома'};
 const next=()=>{if(st==='q'){if(sel!=null)check();return}n++;if(n>=Q.length)return end();show()};
 btn.addEventListener('click',next);
 X={key:e=>{if(e.key==='Enter'&&!btn.disabled){e.preventDefault();next()}else if(st==='q'){const k=+e.key;if(k>=1&&k<=4)B.querySelectorAll('.opt')[k-1]?.click()}}};
 const end=()=>{const t=T(),first=!t.done[c.id],perfect=err===0,xp=first?15:5,co=first?20+(perfect?5:0):3;t.done[c.id]=1;
  const up=g.reward(xp,co);g.ev('trip');g.save();el.querySelector('.bar i').style.width='100%';
  B.innerHTML=`<div class="end tvend">${first?g.confetti():''}<div class="stampin">${stamp(c,1)}</div><h3>${first?c.n+' дар роҳномаи шумо!':'Сафари хуб!'}</h3>${first?`<p class="tvsv"><span>${c.sv[0]}</span> Ёдгорӣ: <b>${c.sv[1]}</b></p>`:''}
   <div class="cards"><div class="sc gold"><small>Хол</small><b>${g.ICON.star} +${xp}</b></div><div class="sc tl"><small>Тилло</small><b>${g.COIN} +${co}</b></div><div class="sc grn"><small>Хатоҳо</small><b>${err}</b></div></div>${up?`<p class="lvup">${g.ICON.star} Сатҳи нав: ${g.lvlOf(g.S.xp)}! <span>+10 тилло</span></p>`:''}</div>`;
  F.className='lx-foot';F.querySelector('.fb').innerHTML='';btn.textContent='Корти шаҳр';btn.onclick=e=>{e.stopImmediatePropagation();postcard(c,true)};btn.removeEventListener('click',next);
  g.sfx(up?'lvl':'win');setTimeout(()=>g.sfx('land'),RM.matches?0:700);g.buzz([20,40,80])};
 show()};

const postcard=(c,fromEnd)=>{const g=G(),k=c.card,m=document.createElement('div');m.className='lmod';
 m.innerHTML=`<div class="lmb wide tvpc" role="dialog" aria-modal="true" aria-label="Корти ${c.n}"><button class="px" data-a="x" aria-label="Пӯшидан">${g.ICON.x}</button><div class="pcard" style="--c:${c.col}">${scene(c)}<div class="pcin"><small>Салом аз ${c.n}!</small><p class="pfa" lang="fa">${k.fa[0]}<br>${k.fa[1]}</p><p class="ptj">${k.tj[0]}<br>${k.tj[1]}</p><span class="ppoet">— ${k.poet}</span>${stamp(c)}</div></div>
  <div class="gbtns"><button class="lbtn" data-a="share">Фиристодан</button><button class="lbtn ghost" data-a="x">${fromEnd?'Ба харита':'Пӯшидан'}</button></div></div>`;
 document.body.appendChild(m);
 m.addEventListener('click',async e=>{const a=e.target.closest('[data-a]');if(e.target===m||a?.dataset.a==='x'){m.remove();if(fromEnd)map(c.id);return}
  if(a?.dataset.a==='share'){const txt=`${k.fa[0]}\n${k.fa[1]}\n\n${k.tj[0]}\n${k.tj[1]}\n— ${k.poet}\n\nСалом аз ${c.n}! · «Хат»`,url=location.origin+location.pathname+'#omuzish';
   try{if(navigator.share){await navigator.share({title:'Салом аз '+c.n,text:txt,url});return}await navigator.clipboard.writeText(txt+'\n'+url);g.toast('<span class="gb">📋</span><span><small>Корт</small><b>Нусха бардошта шуд</b></span>')}catch(err){}}})};

const pass=()=>{const g=G(),m=document.createElement('div');m.className='lmod';
 m.innerHTML=`<div class="lmb wide tvpassm" role="dialog" aria-modal="true" aria-label="Роҳнома"><button class="px" data-a="x" aria-label="Пӯшидан">${g.ICON.x}</button><div class="pph"><span>📘</span><div><h3>Роҳнома</h3><p class="small">Ҳар шаҳре, ки сафар кунед, мӯҳри худро мегузорад.</p></div></div>
  <div class="ppg">${C.map(c=>{const d=T().done[c.id];return `<button class="pps${d?' got':''}" ${d?`data-pc="${c.id}"`:'disabled'} aria-label="${c.n}">${d?stamp(c):`<span class="ppe">${c.soon?'…':'?'}</span>`}<small>${c.n}</small></button>`}).join('')}</div>
  <h4 class="ppsv">Ёдгориҳо</h4><div class="ppsvl">${C.filter(c=>c.sv).map(c=>`<div class="${T().done[c.id]?'got':''}"><span>${c.sv[0]}</span><small>${T().done[c.id]?c.sv[1]:'???'}</small></div>`).join('')}</div></div>`;
 document.body.appendChild(m);
 m.addEventListener('click',e=>{const a=e.target.closest('[data-a],[data-pc]');if(e.target===m||a?.dataset.a==='x'){m.remove();return}if(a?.dataset.pc){m.remove();postcard(C.find(c=>c.id===a.dataset.pc))}})};

const open=()=>{G().sfx('tap');map()};
window.KGames=Object.assign(window.KGames||{},{trip:open});
window.KTravel={open,C,status};
})();
