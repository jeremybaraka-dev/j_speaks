'use strict';
/* the opening explainer: nine traditions, tap one to read it, then go to where it appears */
{const W9=[
 ['Hermeticism','emerald','Teachings said to come from Hermes Thrice-Great, the Greek god Hermes joined with Egypt’s Thoth, god of writing. Its famous rule is as above, so below: what happens in the heavens shows up on earth.','sky','Part three'],
 ['Gnosticism','ouro','Early sects who taught that this world was made by a lesser, flawed power, and that people are freed by secret knowledge, gnosis. Knowledge as a gift, or a trap, runs through the whole story, starting with the Watchers.','gifts','Part one'],
 ['Alchemy','alchem','The art of turning lead into gold, and a rough soul into a pure one. Its followers called it the Great Work, and hid its steps in strange pictures.','khem','Part three'],
 ['Astrology','zodiac','Reading the sky as a message. Twelve signs and seven planets, each said to rule a day of the week, a metal and a part of the body.','sky','Part three'],
 ['Sacred geometry','plan','The belief that certain shapes and proportions hold divine meaning: the circle, the square, the golden ratio. Builders worked them into temples and cathedrals.','temple','Part four'],
 ['Numerology','pythag','Numbers that carry meaning beyond counting: seven, twelve, thirteen, thirty-three, six hundred and sixty-six. Pythagoras said everything is number.','sevenyr','Part five'],
 ['Freemasonry','lod1','The best-known brotherhood in the world, with lodges, oaths and thirty-three degrees. It says it keeps the oldest secrets of the builders.','lodge','Part four'],
 ['Metaphysics','fludd','The study of what is real beyond what we can see or measure: soul, spirit, time and being. It is the question under every part of this story.','heaven','Part one'],
 ['Occult science','rosetem','Occult only means hidden. It is the old name for all of these together: knowledge kept for the few, and passed on in symbols.','veil','Part three']];
 const box=Q('#wheel9');if(box){const g=el('div','w9g'),d=el('div','w9d'),h=el('h4'),p=el('p'),go=el('button','w9go');go.type='button';d.append(h,p,go);let on=-1;
  const pick=i=>{on=i;const w=W9[i];h.textContent=w[0];p.textContent=w[2];go.textContent='Where it appears: '+w[4]+' →';go.onclick=()=>jump(w[3]);[...g.children].forEach((b,k)=>b.setAttribute('aria-pressed',k===i))};
  W9.forEach((w,i)=>{const b=el('button','w9t');b.type='button';b.style.backgroundImage=`url(img/${w[1]}.jpg)`;b.append(el('span','',w[0]));b.addEventListener('click',()=>{pick(i);SND.tone([[293.66,329.63,349.23,392,440,493.88,523.25,587.33,659.25][i]],.012,2.6,.09)});g.append(b)});
  box.append(g,d);pick(0)}}

/* each passage of the opening comes up out of a soft blur, once, with a quiet note under it */
{const T=[...document.querySelectorAll('#before .t')].filter(t=>parseFloat(t.style.getPropertyValue('--y'))<10),N=[[146.83,220,261.63],null,null,null,null,[174.61,261.63,329.63],null,[130.81,196,246.94],null,[110,164.81,246.94,329.63]];
 if(T.length&&'IntersectionObserver'in window){T.forEach(t=>t.classList.add('soft'));const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;const t=e.target,i=T.indexOf(t);t.classList.add('seen');io.unobserve(t);const n=N[i];if(n)SND.tone(n,i===9?1.6:.9,i===9?7:4.5,.04)}),{rootMargin:'-30% 0px -30% 0px'});T.forEach(t=>io.observe(t))}}

/* full screen, for anyone who wants it, where the browser allows it */
{const b=Q('#mFull'),d=document.documentElement;if(b&&(document.fullscreenEnabled||document.webkitFullscreenEnabled)){b.hidden=false;const lab=()=>b.textContent=(document.fullscreenElement||document.webkitFullscreenElement)?'Exit full screen':'Full screen';b.addEventListener('click',()=>{const f=document.fullscreenElement||document.webkitFullscreenElement;if(f)(document.exitFullscreen||document.webkitExitFullscreen).call(document);else(d.requestFullscreen||d.webkitRequestFullscreen).call(d).catch?.(()=>{b.hidden=true})});document.addEventListener('fullscreenchange',lab);document.addEventListener('webkitfullscreenchange',lab)}}
/* the opening pictures start loading straight away, so they are ready when you get there */
setTimeout(()=>['light',E.small?'earthm':'earth','bosses','brains'].forEach(k=>E.tex(k)),1200);

/* the closing name writes itself, letter by letter, the first time you reach it */
{const B=Q('#byline');if(B){let d=0;const split=(e,step,wait)=>{const txt=e.textContent;e.textContent='';e.setAttribute('aria-label',txt);d+=wait;[...txt].forEach(c=>{const s=el('span','wch'+(c===' '?' sp':''),c===' '?'\u00a0':c);s.setAttribute('aria-hidden','true');s.style.transitionDelay=d.toFixed(2)+'s';s.style.animationDelay=d.toFixed(2)+'s';e.append(s);d+=c===' '?step*2:step})};
  split(B.querySelector('.by1'),.045,0);split(B.querySelector('.by2'),.11,.35);B.style.setProperty('--done',(d+.2).toFixed(2)+'s');
  const go=()=>{B.classList.add('write');B.querySelectorAll('.by2 .wch').forEach(c=>c.classList.add('lit'));SND.tone([196,293.66,392],.6,5,.05)};
  if('IntersectionObserver'in window){const io=new IntersectionObserver(es=>{if(es.some(e=>e.isIntersecting)){go();io.disconnect()}},{rootMargin:'-25% 0px -25% 0px'});io.observe(B)}else go()}}

/* inside a long scene, a small button lets you move on, so nobody gets stuck */
{const PINS=[...QA('.pin')].map(p=>({p,c:p.closest('.ch')})).filter(o=>o.c),b=el('button','',"Skip this scene ↓");b.id='skip';b.type='button';document.body.append(b);let cur=null;
 const span=o=>{const y=parseFloat(getComputedStyle(o.p).getPropertyValue('--y')),h=parseFloat(getComputedStyle(o.p).getPropertyValue('--h2'));return[START[o.c.id]+y,START[o.c.id]+y+h]};
 b.addEventListener('click',()=>{if(!cur)return;const[,e]=span(cur);stopAuto();tween((e+.15)*U,E.quiet?.1:1.4)});
 ON.scenes.push(()=>{let f=null;for(const o of PINS){const[a,e]=span(o);if(e-a>=4&&S>a+.6&&S<e-1.2){f=o;break}}cur=f;b.classList.toggle('on',!!f)})}

/* the twenty chiefs: a count of how many you have heard, and the whole list for anyone who wants it */
{const box=Q('#chiefs .stick');if(box&&typeof CHIEFS!=='undefined'){const bar=el('div','chiefbar'),n=el('span','',''),all=el('button','','See all twenty');all.type='button';bar.append(n,all);box.append(bar);
  const dlg=el('dialog','chiefdlg'),h=el('h3','','The twenty chiefs'),ol=el('ol'),x=el('button','','Close');x.type='button';CHIEFS.forEach(c=>{const li=el('li');li.append(el('b','',c[0]),el('i','',c[1]),el('span','',c[2]));ol.append(li)});dlg.append(h,ol,x);document.body.append(dlg);
  const count=()=>{const k=QA('#ring button.seen').length;n.textContent=k?`Heard ${k} of 20`:'Touch the lights'};count();Q('#ring').addEventListener('click',()=>setTimeout(count,30));
  all.addEventListener('click',()=>{dlg.showModal?dlg.showModal():dlg.setAttribute('open','')});x.addEventListener('click',()=>dlg.close?dlg.close():dlg.removeAttribute('open'));dlg.addEventListener('click',e=>{if(e.target===dlg)dlg.close()})}}
