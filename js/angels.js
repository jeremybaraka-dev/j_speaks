'use strict';
/* the nine ranks, drawn so you can tell them apart: what each one looks like in the old texts, what it does, how near the light it stands */
{const NS='http://www.w3.org/2000/svg',P=(d,o={})=>{const e=document.createElementNS(NS,o.t||'path');if(!o.t)e.setAttribute('d',d);for(const k in o)if(k!=='t')e.setAttribute(k,o[k]);return e};
 const rad=a=>a*Math.PI/180,pt=(x,y,a,r)=>[x+Math.cos(rad(a))*r,y+Math.sin(rad(a))*r].map(v=>v.toFixed(1));
 /* a wing: a fan of feathers from one root, with a soft outer edge */
 const wing=(x,y,a,len,spread=34,n=5)=>{let d='',tips=[];for(let k=0;k<n;k++){const b=a+(k/(n-1)-.5)*spread,l=len*(1-.1*Math.abs(k-(n-1)/2)),[tx,ty]=pt(x,y,b,l),[cx,cy]=pt(x,y,b-8,l*.55);d+=`M${x} ${y}Q${cx} ${cy} ${tx} ${ty}`;tips.push([tx,ty])}d+='M'+tips.map(t=>t.join(' ')).join('L');return P(d)};
 const head=(x,y,r=7)=>P('',{t:'circle',cx:x,cy:y,r}),txt=(x,y,s,f=8.5)=>{const e=P('',{t:'text',x,y,'text-anchor':'middle','font-size':f,fill:'currentColor',stroke:'none'});e.textContent=s;return e};
 const flame=(x,y,h)=>P(`M${x} ${y}q-5 -${h*.5} 0 -${h}q5 ${h*.5} 0 ${h}`);
 const DRAW=[
  /* seraphim: six wings, two over the face, two over the feet, two to fly, in fire */
  g=>{[[-118,26],[-62,26],[-172,46],[-8,46],[150,30],[30,30]].forEach(([a,l])=>g.append(wing(80,52,a,l)));g.append(head(80,52,6));[46,62,98,114].forEach((x,i)=>g.append(flame(x,i%3?14:20,10)))},
  /* cherubim: four faces, four wings, and the turning sword */
  g=>{g.append(wing(80,50,-140,40),wing(80,50,-40,40),wing(80,56,120,26),wing(80,56,60,26));[['man',80,24],['lion',48,52],['ox',112,52],['eagle',80,84]].forEach(([s,x,y])=>{g.append(head(x,y-3,6),txt(x,y+12,s,8))});g.append(P('M136 14l0 74M131 20l10 0',{class:'red'}))},
  /* thrones: a wheel inside a wheel, eyes all round the rims */
  g=>{g.append(P('',{t:'ellipse',cx:80,cy:50,rx:40,ry:40}),P('',{t:'ellipse',cx:80,cy:50,rx:16,ry:40}));for(let k=0;k<14;k++){const[x,y]=pt(80,50,k*360/14,40);g.append(P('',{t:'circle',cx:x,cy:y,r:3.2,class:'eye'}))}g.append(P('',{t:'circle',cx:80,cy:50,r:4}))},
  /* dominions: the crown and the orb, the ones who give the orders */
  g=>{g.append(P('M54 40l8-20 9 12 9-16 9 16 9-12 8 20z'),P('',{t:'circle',cx:80,cy:66,r:16}),P('M80 50v-6M64 66h32M80 50v32'))},
  /* virtues: light passing through, the turning sky */
  g=>{for(let k=0;k<12;k++){const[a,b]=pt(80,50,k*30,12),[c,d]=pt(80,50,k*30,k%2?26:40);g.append(P(`M${a} ${b}L${c} ${d}`))}g.append(P('',{t:'ellipse',cx:80,cy:50,rx:52,ry:14,class:'red'}),P('',{t:'circle',cx:80,cy:50,r:8}))},
  /* powers: the shield and the sword at the border */
  g=>{g.append(P('M60 26h40v26q0 22-20 34q-20-12-20-34z'),P('M80 36v38M70 48h20'),P('M118 14v70M110 70h16M118 84v6',{class:'red'}),P('M20 92h120',{'stroke-dasharray':'3 4'}))},
  /* principalities: a crown over a city, one prince for every nation */
  g=>{g.append(P('M62 30l6-14 6 8 6-12 6 12 6-8 6 14z'),P('M30 90V70h12v20M42 90V60h14v30M56 90V66h10v24M66 90V54h16v36M82 90V64h12v26M94 90V58h14v32M108 90V72h12v18M30 90h90'),P('M80 34v14',{'stroke-dasharray':'2 3'}))},
  /* archangels: four, each with a name and an order */
  g=>{[['Michael',28],['Gabriel',62],['Raphael',98],['Uriel',132]].forEach(([n,x])=>{g.append(wing(x,40,-150,18,30,4),wing(x,40,-30,18,30,4),head(x,40,5),P(`M${x} 46v22`),txt(x,84,n,8))})},
  /* angels: the nearest, standing beside a person */
  g=>{g.append(wing(96,40,-160,26),wing(96,40,-110,22),head(96,34,6),P('M96 40v30M88 50l8 6 8-6'));g.append(head(60,40,6,),P('M60 46v26M60 72l-8 18M60 72l8 18M50 56h20'));g.append(P('M70 50q12-10 18-4',{'stroke-dasharray':'2 3',class:'red'}))}],
  JOB=['Worship','Guard','Judgement','Command','Wonders','Defence','Nations','Messages','People'];
 [...QA('#ranklist li')].slice(0,9).forEach((li,i)=>{const s=document.createElementNS(NS,'svg');s.setAttribute('viewBox','0 0 160 100');s.setAttribute('class','angel');s.setAttribute('aria-hidden','true');const g=P('',{t:'g'});DRAW[i](g);s.append(g);
   const chips=el('div','achips');chips.append(el('span','job',JOB[i]),el('span','near','Nearness '+'●'.repeat(9-i)+'○'.repeat(i)));li.prepend(s);li.querySelector('h3').after(chips)})}
