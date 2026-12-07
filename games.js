// «Хат» mini-games: Ҳарфборон (falling letters) and Хотира (memory pairs).
(()=>{'use strict';
const $=s=>document.querySelector(s);
const G=()=>window.KLearn.G;
let X=null; // running game
const RM=matchMedia('(prefers-reduced-motion: reduce)');

const open=(title,top)=>{close();const g=G(),el=document.createElement('div');el.id='gx';el.className='lx gx';el.setAttribute('role','dialog');el.setAttribute('aria-modal','true');el.setAttribute('aria-label',title);
 el.innerHTML=`<div class="lx-top"><button class="lx-x" aria-label="Пӯшидан">${g.ICON.x}</button><div class="gtop">${top}</div></div><div class="gbody"></div>`;
 document.body.appendChild(el);document.documentElement.classList.add('lx-on');
 el.querySelector('.lx-x').addEventListener('click',close);return el};
const close=()=>{if(X){X.stop?.();X=null}const el=$('#gx');if(el){el.remove();document.documentElement.classList.remove('lx-on');G().draw()}};
addEventListener('hashchange',()=>{if($('#gx'))close()});
addEventListener('keydown',e=>{if(!$('#gx'))return;if(e.key==='Escape')close();else X?.key?.(e)});

const intro=(B,html,go)=>{B.innerHTML=`<div class="gintro">${html}<button class="lbtn" id="gGo">Оғоз</button></div>`;B.querySelector('#gGo').addEventListener('click',()=>{G().sfx('tap');go()})};
const endScr=(B,o,again)=>{const g=G();B.innerHTML=`<div class="end gend">${o.rec?g.confetti():''}${g.pal(o.rec?'happy':'')}<h3>${o.h}</h3>${o.rec?'<p class="rec">Рекорди нав!</p>':''}
 <div class="cards">${o.cards.join('')}<div class="sc gold"><small>Хол</small><b>${g.ICON.star} +${o.xp}</b></div><div class="sc tl"><small>Тилло</small><b>${g.COIN} +${o.co}</b></div></div>${o.up?`<p class="lvup">${g.ICON.star} Сатҳи нав: ${g.lvlOf(g.S.xp)}! <span>+10 тилло</span></p>`:''}
 <div class="gbtns"><button class="lbtn" id="gAgain">Боз бозӣ</button><button class="lbtn ghost" id="gOut">Баромадан</button></div></div>`;
 B.querySelector('#gAgain').addEventListener('click',()=>{g.sfx('tap');again()});B.querySelector('#gOut').addEventListener('click',close);
 g.sfx(o.up?'lvl':o.rec?'win':'coin')};

// ---------- Ҳарфборон ----------
const harf=()=>{const g=G(),P=g.pool();const el=open('Ҳарфборон',`<b class="gsc" id="hbS">0</b><span class="glives" id="hbL"></span>`),B=el.querySelector('.gbody');
 intro(B,`<div class="gico hb" aria-hidden="true"><i lang="fa">ب</i><i lang="fa">ش</i><i lang="fa">ر</i></div><h3>Ҳарфборон</h3><p>Ҳарфу калимаҳо аз осмон меафтанд. Пеш аз он ки ба замин расанд, хониши дурусташро пахш кунед!</p><p class="small">3 ҷон доред. Ҳар қадар зиёд гиред, ҳамон қадар тезтар меборад.${g.S.best.hb?` Беҳтарин: <b>${g.S.best.hb}</b>`:''}</p>`,()=>play());
 const play=()=>{let score=0,lives=3,cmb=0,it=null,y=0,T=5.5,last=0,raf=0,busy=false,dead=false;
  B.innerHTML=`<div class="sky"><div class="fall" lang="fa"></div><div class="ground"></div></div><div class="hopts"></div>`;
  const sky=B.querySelector('.sky'),F=B.querySelector('.fall'),O=B.querySelector('.hopts');
  const hud=()=>{el.querySelector('#hbS').textContent=score;el.querySelector('#hbL').innerHTML=[0,1,2].map(i=>`<i class="${i<lives?'':'off'}">${g.ICON.heart}</i>`).join('')};
  const next=()=>{if(dead)return;const words=score>=6&&P.W.length>=4&&Math.random()<.55,src=words?P.W:P.L;
   it=src[Math.floor(Math.random()*src.length)];const n=score>=12?4:3,o=[it];for(const p of g.shuf(src)){if(o.length>=n)break;if(!o.some(x=>x[1]===p[1]))o.push(p)}
   F.textContent=it[0];F.className='fall'+(words?' w':'');F.style.left=(22+Math.random()*56)+'%';F.style.transform='translate(-50%,0)';y=0;T=Math.max(1.7,5.5-score*.16);busy=false;
   O.className='hopts'+(n>3?' n4':'');O.innerHTML=g.shuf(o).map((p,j)=>`<button class="hopt" data-v="${g.esc(p[1])}"><kbd>${j+1}</kbd>${g.esc(p[1])}</button>`).join('');last=0;raf=requestAnimationFrame(tick)};
  const tick=t=>{if(dead||busy)return;if(!last)last=t;const dt=Math.min(.05,(t-last)/1000);last=t;y+=dt/T;
   F.style.transform=`translate(-50%,${y*(sky.clientHeight-F.offsetHeight-14)}px)`;if(y>=1){miss(true);return}raf=requestAnimationFrame(tick)};
  const miss=land=>{busy=true;cancelAnimationFrame(raf);lives--;cmb=0;hud();g.sfx(land?'land':'no');g.buzz([50,40,50]);F.classList.add('bad');
   O.querySelectorAll('.hopt').forEach(b=>{b.disabled=true;if(b.dataset.v===it[1])b.classList.add('ok')});sky.classList.remove('shake');void sky.offsetWidth;sky.classList.add('shake');
   setTimeout(()=>lives<=0?over():next(),900)};
  const hit=b=>{if(busy||dead)return;if(b.dataset.v!==it[1]){b.classList.add('bad');miss(false);return}
   busy=true;cancelAnimationFrame(raf);cmb++;score+=cmb>=5?2:1;hud();g.sfx('pop');g.buzz(10);b.classList.add('ok');F.classList.add('pop');
   if(cmb>=5&&cmb%5===0)g.toast(`<span class="gb">⚡</span><span><small>Ҳарфборон</small><b>${cmb} пай дар пай · хол ×2</b></span>`);setTimeout(next,RM.matches?120:280)};
  const over=()=>{dead=true;cancelAnimationFrame(raf);const S=g.S,rec=score>(S.best.hb||0);if(rec)S.best.hb=score;
   const xp=Math.min(20,3+Math.floor(score/2)),co=Math.min(15,Math.floor(score/2)),up=g.reward(xp,co);g.ev('game');g.ev('hb',score);g.save();
   endScr(B,{h:score>=20?'Аҷоиб!':score>=10?'Офарин!':'Бозии хуб!',rec,xp,co,up,cards:[`<div class="sc grn"><small>Натиҷа</small><b>${score}</b></div><div class="sc red"><small>Беҳтарин</small><b>${S.best.hb}</b></div>`]},play)};
  O.addEventListener('click',e=>{const b=e.target.closest('.hopt');if(b&&!b.disabled)hit(b)});
  X={stop:()=>{dead=true;cancelAnimationFrame(raf)},key:e=>{const n=+e.key;if(n>=1&&n<=4){const b=O.querySelectorAll('.hopt')[n-1];if(b&&!b.disabled)hit(b)}}};
  hud();next()}};

// ---------- Хотира ----------
const mem=()=>{const g=G(),P=g.pool();const el=open('Хотира',`<span class="gm" id="mvM">0 ҳаракат</span><span class="gm" id="mvT">0:00</span>`),B=el.querySelector('.gbody');
 intro(B,`<div class="gico mem" aria-hidden="true"><i></i><i lang="fa">خ</i></div><h3>Хотира</h3><p>Кортҳоро гардонед ва ҳар навиштаи форсиро бо хониши кириллиаш ҷуфт кунед.</p><p class="small">Бо ҳаракатҳои камтар — тиллои бештар.${g.S.best.mem?` Беҳтарин: <b>${g.S.best.mem}</b> ҳаракат`:''}</p>`,()=>play());
 const play=()=>{const src=P.W.length>=6?P.W:P.L,pairs=g.shuf(src).slice(0,6);let cards=[];pairs.forEach((p,i)=>{cards.push({i,t:p[0],fa:1},{i,t:p[1]})});cards=g.shuf(cards);
  let a=null,lock=false,moves=0,got=0,t0=0,tm=0;
  B.innerHTML=`<div class="mgrid">${cards.map((c,k)=>`<button class="mc" data-k="${k}" aria-label="Корт ${k+1}"><span class="mb" aria-hidden="true">خط</span><span class="mf${c.fa?' fa':''}"${c.fa?' lang="fa"':''}>${g.esc(c.t)}</span></button>`).join('')}</div>`;
  const hud=()=>{el.querySelector('#mvM').textContent=moves+' ҳаракат';const s=t0?Math.floor((Date.now()-t0)/1000):0;el.querySelector('#mvT').textContent=Math.floor(s/60)+':'+String(s%60).padStart(2,'0')};hud();
  const bs=B.querySelectorAll('.mc');
  const flip=b=>{if(lock||b.classList.contains('up'))return;if(!t0){t0=Date.now();tm=setInterval(hud,1000)}g.sfx('flip');b.classList.add('up');b.setAttribute('aria-label',cards[+b.dataset.k].t);
   if(!a){a=b;return}moves++;hud();const c1=cards[+a.dataset.k],c2=cards[+b.dataset.k];
   if(c1.i===c2.i){[a,b].forEach(x=>{x.classList.add('ok');x.disabled=true});a=null;got++;g.sfx('ok');g.buzz(12);if(got===pairs.length)setTimeout(done,500);return}
   lock=true;const o=a;a=null;[o,b].forEach(x=>x.classList.add('bad'));setTimeout(()=>{[o,b].forEach(x=>{x.classList.remove('up','bad');x.setAttribute('aria-label','Корт '+(+x.dataset.k+1))});lock=false},800)};
  B.querySelector('.mgrid').addEventListener('click',e=>{const b=e.target.closest('.mc');if(b&&!b.disabled)flip(b)});
  const done=()=>{clearInterval(tm);const S=g.S,secs=Math.round((Date.now()-t0)/1000),rec=!S.best.mem||moves<S.best.mem;if(rec)S.best.mem=moves;
   const co=moves<=8?10:moves<=12?6:3,up=g.reward(10,co);g.ev('game');g.ev('mem');g.save();
   endScr(B,{h:moves<=8?'Хотираи аҷиб!':moves<=12?'Офарин!':'Тамом шуд!',rec,xp:10,co,up,cards:[`<div class="sc grn"><small>Ҳаракат</small><b>${moves}</b></div><div class="sc red"><small>Вақт</small><b>${Math.floor(secs/60)}:${String(secs%60).padStart(2,'0')}</b></div>`]},play)};
  X={stop:()=>clearInterval(tm)}}};

window.KGames={harf,mem};
})();
