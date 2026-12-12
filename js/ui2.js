'use strict';
/* Part two's hands-on scenes: the world map, the ringed city, the oath, the three lists, the sages, the coat, the tower,
   the words, the hands, the serpent, the war map, the peel, the giant in the mist, the march, the armour, the stones. */
const rich=(tag,c,x)=>{const e=document.createElement(tag);if(c)e.className=c;e.innerHTML=x.replace(/“([^”]*)”/g,'<q>$1</q>');return e};
const card=(h,p,c)=>{const li=el('li');if(h)li.append(el('h3','',h));li.append(rich('p','',p));if(c)li.append(el('cite','',c));return li};
const fill=(id,rows)=>rows.map(r=>{const li=card(...r);Q(id).append(li);return li});
const show=(box,...kids)=>{box.textContent='';box.append(...kids)};
const put=(e,x,y)=>{e.style.transform=`translate(${x.toFixed(1)}px,${y.toFixed(1)}px)`};
/* pictures stay put while a pinned page slides on or off: keep the overlay with the picture */
const glue=(q,a)=>{const e=Q(q),n=e._n||(e._n=parseFloat(getComputedStyle(e.closest('.pin')).getPropertyValue('--h2'))-1),d=a<0?a:Math.max(0,a-n);e.style.transform=d?`translateY(${(d*U).toFixed(1)}px)`:''};
const svgat=(e,a)=>{for(const k in a)e.setAttribute(k,a[k])};
const btn=(c,t,f)=>{const b=el('button',c,t);b.type='button';b.addEventListener('click',f);return b};

/* 1. the same water: a button on every shore --------------------------------------------------------------------- */
const SHL=fill('#shorelist',SHORES),SHE=card('All sixteen','Touch a picture to hear it again.','');Q('#shorelist').append(SHE);
const PINB=SHORES.map((p,i)=>{const b=btn('','',()=>{SH.pick=SH.pick===i?-1:i});b.append(el('i'),el('span','',p[0]));Q('#pins').append(b);return b});
ON.scenes.push(at=>{const a=at('same',4.7);if(a<-1||a>18.4)return;glue('#pins',a);const q=SH.q,N=SHORES.length,all=SH.all>.6,i=SH.pick>=0?SH.pick:all?N:q>-.35?cl(Math.round(q),0,N-1):-1;SH.i=i;pick([...SHL,SHE],a<16.3?i:-1);Q('#shores').classList.toggle('all',all);
  const op=ss(-.9,-.3,q)*(1-ss(16.2,16.9,a));Q('#pins').style.opacity=op;PINB.forEach((b,k)=>{const p=SHORES[k];let x=-999,y=SH.Y+p[5]*SH.h;for(const n of[-1,0,1]){const X=SH.X+(p[4]+n)*SH.w;if(X>-60&&X<E.W+60&&Math.abs(X-E.W*.6)<Math.abs(x-E.W*.6))x=X}put(b,x,y);b.className=(k===i?'on ':'')+(SH.k[k]>.3?'seen':'')+(/^(Persia|The Maya|Iceland|Lithuania|Ararat)$/.test(p[0])?' up':'');b.tabIndex=all?0:-1})});
ON.blanks.push(add=>{if(!here('same',4,22))return;add('#shorelist li.on',1,.95)});
ON.live.push(()=>here('same',3.8,23.3)||here('atlantis',8.4,25.4)||here('atlantis',30,33.5)||here('sages',10.1,17.6)||here('war',15.3,26.8)||here('war',44,50)||here('after',4.2,8.3));

/* 2. Atlantis ------------------------------------------------------------------------------------------------------ */
const RGL=fill('#ringlist',RINGS);
ON.scenes.push(at=>{const a=at('atlantis',8.8);if(a<-1||a>9.6)return;const q=SH.ring||0;pick(RGL,q>-.45&&q<7.05&&a<7.75?cl(Math.round(q-.1),0,6):-1)});
const KB=TENKINGS.flatMap((p,i)=>p.map((n,j)=>{const b=el('span','',n);Q('#kings').append(b);return{b,i,j}})),OL=OATH2.map(o=>{const li=card('',o[0],o[1]);Q('#oath2').append(li);return li});
ON.scenes.push(at=>{const a=at('atlantis',19.05);if(a<-1||a>6.8)return;glue('#kings',a);const sm=E.small,cx=E.W/2,cy=U*.5,rx=sm?E.W*.36:Math.min(E.W*.39,U*.95),ry=U*(sm?.385:.39);KB.forEach(({b,i,j},k)=>{const t=-Math.PI/2+(i+.5)/5*Math.PI*2+(j?.5:-.5)*(sm?.46:.36)-Math.PI/5,p=ss(0,1,(a+.7-k*.05)/.7);b.style.opacity=p*(1-ss(4.8,5.15,a));sm?put(b,cx+(j?.23:-.23)*E.W*(1.5-.5*p),U*[.14,.2,.26,.76,.82][i]):put(b,cx+Math.cos(t)*rx*(1.5-.5*p),cy+Math.sin(t)*ry*(1.5-.5*p))});pick(OL,a>.15&&a<4.85?cl(Math.floor((a-.15)/.9),0,4):-1)});
ON.blanks.push(add=>{if(here('atlantis',8.6,18.2))add('#ringlist li.on',1,.95);if(here('atlantis',18.9,25.5))add('#oath2 li.on',0,.8)});

/* 3. three lists of ten --------------------------------------------------------------------------------------------- */
const TR=TENS.map((r,i)=>{const tr=el('tr');tr.append(el('td','num',String(i+1)),...r.map(n=>el('td','',n)));Q('#tentable tbody').append(tr);const on=()=>TR.forEach(x=>x.classList.toggle('over',x===tr));tr.addEventListener('pointerenter',on);tr.addEventListener('click',on);return tr});
const TN=[['Three peoples, one number','Read across. These are the men who ruled, or fathered everyone, before the water.','Cory, Ancient Fragments. Genesis 5. Critias 114'],['The seventh is let in on the secret','The gods of Babylon sat their seventh king on a golden throne and taught him to read the signs. God walked with Enoch, and took him.','The tablet of Enmeduranki. Genesis 5:24'],['The tenth builds a boat','Xisuthrus and Noah. Plato does not say what became of Diaprepes.','Berossus. Genesis 6:14']];let tnI=-1;
ON.scenes.push(at=>{const a=at('sages',2.4);if(a<-1||a>5.3)return;TR.forEach((r,i)=>{r.classList.toggle('in',a>-.25+i*.075);r.classList.toggle('mark',(a>1.35&&i===6)||(a>2.35&&i===9))});const k=a<-.2?-1:a<1.35?0:a<2.35?1:2;if(k!==tnI){tnI=k;const t=TN[k];k<0?Q('#tennote').textContent='':show(Q('#tennote'),el('h3','',t[0]),el('p','',t[1]),el('cite','',t[2]))}});

/* 4. the seven, who become stars ------------------------------------------------------------------------------------- */
const SVL=SAGES.map((g,i)=>{const b=btn('',g[0],()=>sage(i,1));const li=el('li');li.append(b);Q('#sevenlist').append(li);if(fine)b.addEventListener('pointerenter',()=>sage(i,1));return li}),ST7=Q('#stars7'),SP=svg('path',{fill:'none',stroke:'#f3ecdc','stroke-opacity':.5,'stroke-width':1.2}),S7=SAGES.map((g,i)=>{const c=svg('path',{fill:'#f6f0df'}),t=svg('text',{'text-anchor':'middle'});t.textContent=RISHIS[6-i];ST7.append(c,t);return{c,t}});ST7.prepend(SP);let svI=-2,svU=0;
function sage(i,u){if(i===svI&&!u)return;svI=i;if(u)svU=E.t+4;SVL.forEach((l,k)=>l.classList.toggle('on',k===i));const b=Q('#sevennote');if(i<0){b.textContent='';return}if(i<7)show(b,rich('p','',SAGES[i][1]),el('cite','','Bit meseri, a Babylonian spell against evil'));else if(i===7)show(b,rich('p','','India has seven as well. They were in the boat with Manu, and they carried the Vedas through the water in their heads.'),el('cite','','Mahabharata, Vana Parva. Wayne, chapter 20'));else show(b,rich('p','','They are up there on any clear night. India calls them the Saptarishi. We call them the Great Bear.'),el('cite','','Bayer, Uranometria'))}
const star=(x,y,r)=>{let d='';for(let k=0;k<16;k++){const a=k*Math.PI/8-Math.PI/2,R=k%2?r*.34:k%4?r*.62:r;d+=(k?'L':'M')+(x+Math.cos(a)*R).toFixed(1)+' '+(y+Math.sin(a)*R).toFixed(1)}return d+'Z'};
ON.scenes.push(at=>{const a=at('sages',10.45);if(a<-1||a>7.4||SV.bot==null)return;glue('#sevenlist',a);glue('#stars7',a);const q=SV.q,p=SV.p,k=q<-.35||a>6.1?-1:q<6.6?cl(Math.round(q),0,6):p<.6?7:8;if(E.t>svU||k>6||k<0)sage(k);const fw=SV.fw,b=SV.b;if(!E.small)Object.assign(Q('#sevennote').style,{top:(SV.bot+U*.062)+'px',bottom:'auto'});else Q('#sevennote').style.cssText='';SVL.forEach((l,i)=>{put(l,SV.f[i]?SV.f[i][0]:0,SV.bot);l.style.width=fw+'px';l.style.opacity=ss(i-.4,i,q)*(1-ss(0,.35,p))});
  let d='';const vis=ss(6.9,7.5,q)*(1-ss(6.1,6.6,a));ST7.style.opacity=vis;if(vis>0)S7.forEach((o,i)=>{const f=SV.f[i]||[0,0],e=ss(0,1,cl(p*1.25-i*.035)),x=mix(f[0],b[0]+DIP[i][0]*b[2],e),y=mix(f[1],b[1]+DIP[i][1]*b[3],e),r=(E.small?7:11)*(1+.16*Math.sin(E.t*2+i*1.7));o.c.setAttribute('d',star(x,y,r));svgat(o.t,{x:x+(i===2?8:0),y:y+(i===1||i===3||i===6?-18:i===2?-20:30),opacity:ss(.8,1,p)});d+=(i?'L':'M')+x.toFixed(1)+' '+y.toFixed(1);if(i===6)d+='L'+(b[0]+DIP[3][0]*b[2]).toFixed(1)+' '+(b[1]+DIP[3][1]*b[3]).toFixed(1)});SP.setAttribute('d',d||'M0 0');SP.style.opacity=ss(.85,1,p)});
ON.blanks.push(add=>{if(here('atlantis',29.5,31.5))add('#misfortune',0,.8);if(here('war',25.8,27.6))add('#flat',0,.7);if(here('war',17,25)&&Q('#day').textContent)add('#dayside',1,.95);if(here('sages',10.1,17.3))add('#sevennote',0,.7)});

/* 5. the coat ---------------------------------------------------------------------------------------------------------- */
const CTL=COAT.map(c=>{const li=el('li');li.append(el('b','',c[0]),el('span','',c[1]));Q('#coatlist').append(li);return li}),CTM=el('i');Q('#coatlist').append(CTM);
ON.scenes.push(at=>{const a=at('nimrod',7.95);if(a<-1||a>4.4)return;const q=cl((a+.05)/.42,0,6),i=Math.floor(q),A=CTL[i],B=CTL[Math.min(6,i+1)];CTL.forEach((l,k)=>{l.classList.toggle('on',k===Math.round(q));l.classList.toggle('past',k<Math.round(q))});const y=mix(A.offsetTop+A.offsetHeight/2,B.offsetTop+B.offsetHeight/2,ss(.2,.9,q-i));CTM.style.top=y+'px';Q('#coatlist').style.setProperty('--run',y+'px')});
ON.blanks.push((add,out,D)=>{if(!here('nimrod',7.2,12.3))return;const r=Q('#coatlist').getBoundingClientRect();out.push({r:[r.left-20,r.top-10,r.width+40,r.height+20],dk:1,a:.94,d:D*1.2})});

/* 6. the tower, and the arrows ------------------------------------------------------------------------------------------- */
const CBL=fill('#climblist',CLIMB.map(c=>c.slice(1))),AR=Q('#arrows'),SL2=Q('#slain');let shot=0,auto3=0;
function arrow(x){const W=E.W,H=U,g=svg('g',{}),big=E.small?.8:1;g.append(svg('path',{d:'M0-64V64M0-82-7-62H7ZM0 40-9 52V74L0 62 9 74V52Z',stroke:'#15131a','stroke-width':2.4,fill:'#15131a'}));AR.append(g);const X=x==null?W*(E.small?.5:.69)+(Math.random()-.5)*W*.16:x,X2=X+(Math.random()-.5)*W*.22,lean=(Math.random()-.5)*10,T=E.quiet?10:1000,t0=performance.now();shot++;SND.twang&&SND.twang();
  const step=n=>{const t=(n-t0)/T;if(t<1.1){g.setAttribute('transform',`translate(${X} ${H*.82-t*t*H*1.6-t*H*.3}) rotate(${lean*.4}) scale(${big})`);requestAnimationFrame(step)}else if(t<1.9)requestAnimationFrame(step);else{const u=Math.min(1,(t-1.9)/.75),y=-120+u*u*(H*(E.small?.6:.8)+120);g.firstChild.setAttribute('stroke','#d4301c');g.firstChild.setAttribute('fill','#d4301c');g.setAttribute('transform',`translate(${X2} ${y}) rotate(${180+lean*2}) scale(${big})`);if(u<1)requestAnimationFrame(step);else{if(AR.children.length>9)AR.firstChild.remove();if(shot>=3&&!SL2.textContent)show(SL2,el('q','','We have slain all who are in heaven.'));else if(shot<3)show(SL2)}}};requestAnimationFrame(step)}
Q('#loose').addEventListener('click',()=>arrow());
ON.scenes.push(at=>{const a=at('babel',6.8);if(a<-1||a>13.6)return;const q=CB.q,i=q>-.4&&a<11.75?cl(Math.round(q-.05),0,6):-1;pick(CBL,i);const n=Math.round(5433*CB.hp);Q('#cubits b').textContent=n.toLocaleString('en');Q('#cubits').style.opacity=ss(.35,.7,q)*(1-ss(5.6,5.95,q));const top=q>5.62&&a<11.85;Q('#archers').classList.toggle('on',top);if(q<5){shot=auto3=0;AR.textContent='';SL2.textContent=''}if(top)for(let k=0;k<3;k++)if(auto3===k&&q>5.8+k*.22){auto3=k+1;if(shot<=k)arrow()}});
ON.blanks.push(add=>{if(!here('babel',6,19.5))return;add('#climblist li.on',0,.86);if(+Q('#cubits').style.opacity>.05)add('#cubits',1,.95*Q('#cubits').style.opacity);if(SL2.textContent&&Q('#archers').classList.contains('on'))add('#slain',1,.95)});

/* 7. the words break ------------------------------------------------------------------------------------------------------ */
const TG=TONGUES.map((t,i)=>{const s=el('span',t[1],t[0]);s.lang=t[2];if(t[3])s.dir='rtl';Q('#tongues').append(s);const a=i*2.39996+.4;return{s,a,d:.62+(i%4)*.17,r:((i*37)%40-20)*.6,at:.1+i*.024}}),OW=[...QA('#oneword span')];
ON.scenes.push(at=>{const a=at('babel',21.6);if(a<-1||a>6.4)return;const p=cl((a-.35)/4.05),W=E.W,H=U,sm=E.small;Q('#words').style.setProperty('--v',ss(-.6,0,a)*(1-ss(4.75,5.15,a)));
  OW.forEach((w,i)=>{const b=ss(.1+i*.035,.44+i*.035,p),c=ss(.44,1,p);w.style.transform=`translate(${((i-3.5)*b*W*(sm?.02:.035)).toFixed(1)}px,${(((i*53)%7-3)*b*H*.05+c*c*H*(.5+.1*((i*31)%5))).toFixed(1)}px) rotate(${(((i*47)%9-4)*b*7).toFixed(1)}deg)`;w.style.opacity=1-.35*b-ss(.6,.95,p)*.65});
  TG.forEach(o=>{const v=ss(o.at,o.at+.22,p),e=Math.pow(cl((p-o.at)/(1-o.at)),.75);const R=(sm?.5:.62)*e*o.d,x=W/2+Math.cos(o.a)*W*R*(sm?.8:.78),y=H*.48+Math.sin(o.a)*H*R*(sm?1.05:.92);o.s.style.transform=`translate(-50%,-50%) translate(${x.toFixed(1)}px,${y.toFixed(1)}px) rotate(${(o.r*e).toFixed(1)}deg) scale(${(.5+.5*v).toFixed(3)})`;o.s.style.opacity=v*(1-ss(.9,1,p)*.6)});
  if(a>1&&a<1.6&&!ON.brk){ON.brk=1;SND.strike(.9)}else if(a<.6)ON.brk=0});
{const p=Q('#forget p'),t=p.textContent;p.textContent='';p.setAttribute('aria-label',t);t.split(' ').forEach((w,i)=>{if(i)p.append(' ');const o=el('span','w');o.ariaHidden='true';[...w].forEach(c=>o.append(el('span','',c)));p.append(o)})}
const FG=QA('#forget p .w span');ON.scenes.push(at=>{const a=at('babel',29.92);if(a<-1||a>1.6)return;FG.forEach((c,i)=>{c.style.opacity=1-ss(0,.12,a-.12-((i*71)%FG.length)/FG.length*.55)})});

/* 8. seventy roads --------------------------------------------------------------------------------------------------------- */
const RAY=svg('svg',{id:'rays','aria-hidden':'true'}),RG=svg('g',{});RAY.append(RG);document.body.append(RAY);const RP=LANDS.map(()=>{const p=svg('path',{pathLength:1,'stroke-dasharray':'1 1'}),c=svg('circle',{r:2.6});RG.append(p,c);return{p,c}});
ON.scenes.push(()=>{const v=here('babel',31,34.6)?1:0;RAY.style.display=v?'':'none';if(!v)return;const s=S-START.babel,x0=SC.X+.725*SC.w,y0=SC.Y+.325*SC.h;RAY.style.opacity=ss(31.2,31.5,s)*(1-ss(33.9,34.5,s));LANDS.forEach((l,i)=>{const x=SC.X+l[0]*SC.w,y=SC.Y+l[1]*SC.h,d=Math.hypot(x-x0,y-y0),e=cl(SC.p*1.5-d/(SC.w*.75)*.5);svgat(RP[i].p,{d:`M${x0.toFixed(1)} ${y0.toFixed(1)}Q${((x+x0)/2).toFixed(1)} ${((y+y0)/2-d*.22).toFixed(1)} ${x.toFixed(1)} ${y.toFixed(1)}`,'stroke-dashoffset':1-ss(0,1,e)});svgat(RP[i].c,{cx:x,cy:y,opacity:e>=.97?1:0})})});

/* 9. the hands -------------------------------------------------------------------------------------------------------------- */
const HI=card('','In 1644 a London doctor, John Bulwer, set out to write that language down. The hand, he says, “had the happiness to escape the curse at the confusion of Babel”.','Bulwer, Chirologia'),HL=[HI,...HANDS.map(h=>{const li=card(h[4].replace(/\.$/,''),h[3],'');li.className='sign';return li})];Q('#handlist').append(...HL);
ON.scenes.push(at=>{const a=at('brothers',3.5);if(a<-1||a>8)return;const q=HD.q;pick(HL,a>6.4?-1:q<-.35?(a>-.35?0:-1):1+cl(Math.round(q),0,HANDS.length-1))});
ON.blanks.push(add=>{if(here('brothers',3,11))add('#handlist li.on',1,.95)});

/* 10. round the serpent ------------------------------------------------------------------------------------------------------ */
const CL=Q('#coil'),CLN=SNAKE.map((n,i)=>{const b=svg('g',{class:'node',tabindex:0,role:'button','aria-label':n[0]}),t=svg('text',{}),d=svg('path',{d:'M0-6 6 0 0 6-6 0Z'}),h=svg('rect',{width:150,height:44,fill:'transparent'});t.textContent=n[0];b.append(h,d,t);CL.append(b);const f=()=>snake(i,1);b.addEventListener('click',f);b.addEventListener('focus',f);if(fine)b.addEventListener('pointerenter',f);return{b,t,h}});let snI=-1,snU=0;
function snake(i,u){if(u)snU=E.t+5;if(i===snI)return;snI=i;CLN.forEach((n,k)=>n.b.classList.toggle('on',k===i));const b=Q('#snakenote');i<0?b.textContent='':show(b,el('h3','',SNAKE[i][0]),el('p','',SNAKE[i][1]),el('cite','',SNAKE[i][2]))}
ON.scenes.push(at=>{const a=at('brothers',13.3);if(a<-1||a>6.6)return;glue('#coil',a);const q=(a-.05)/.5,N=SNAKE.length,sm=E.small;if(E.t>snU)snake(a<-.35||a>4.95?-1:cl(Math.floor(q),0,N-1));CL.style.opacity=ss(-.4,.1,a)*(1-ss(5,5.5,a));const cx=CO.X+.525*CO.w,cy=CO.Y+.655*CO.h,rx=CO.w*.318,ry=CO.h*.232;CLN.forEach((n,i)=>{const t=Math.PI*.63+i/N*Math.PI*2,R=sm?1.12:1.1,x=cx+Math.cos(t)*rx,y=cy+Math.sin(t)*ry,c=Math.cos(t);const X=cx+Math.cos(t)*rx*R,Y=cy+Math.sin(t)*ry*(R+(sm?.14:.1));n.b.setAttribute('transform',`translate(${x.toFixed(1)} ${y.toFixed(1)})`);const an=sm?(Math.abs(c)<.4?'middle':c>0?'end':'start'):(Math.abs(c)<.3?'middle':c>0?'start':'end');n.w=n.w||n.t.getComputedTextLength();const lx=(X-x)+(sm?(c>.4?30:c<-.4?-30:0):0);svgat(n.t,{x:an==='start'?cl(lx,12-x,E.W-26-n.w-x):an==='end'?cl(lx,(sm?12:26)+n.w-x,E.W-12-x):lx,y:(Y-y)+(Math.sin(t)>0?14:-4),'text-anchor':an});svgat(n.h,{x:an==='middle'?-75:an==='end'?-140:-10,y:Math.sin(t)>0?-10:-36});n.b.classList.toggle('in',i<=q+.15)})});
ON.blanks.push(add=>{if(here('brothers',13,19.2))add('#snakenote',0,.72)});

/* 11. the argument ------------------------------------------------------------------------------------------------------------- */
QA('.argue p').forEach((p,i)=>p.style.setProperty('--k',i));
ON.blanks.push((add,out,D)=>{if(here('brothers',20.8,26.4))QA('.argue p').forEach(p=>{const r=p.getBoundingClientRect();if(r.bottom>-30&&r.top<E.H+30)out.push({r:[r.left,r.top+2,r.width,r.height-4],dk:0,a:.72,d:D})})});

/* 12. the war of the kings ------------------------------------------------------------------------------------------------------- */
const TBL=fill('#tribelist',TRIBES),RD=Q('#road'),R1=svg('path',{class:'r1',pathLength:1,'stroke-dasharray':'1 1'}),R2=svg('path',{class:'r2',pathLength:1,'stroke-dasharray':'1 1'});RD.append(R1,R2);
const WAY=[[.91,0,0],[.755,.055,0],[.67,.25],[.585,.455,1],[.64,.47],[.71,.5,2],[.66,.57],[.59,.64,3],[.66,.78],[.655,.975,4],[.52,.995],[.385,.965,5],[.45,.93],[.462,.875,6],[.505,.81,7]],WAY2=[[.385,.915],[.42,.8],[.44,.62],[.5,.4],[.515,.115],[.6,.085],[.69,.078]];
const TMK=TRIBES.map((t,i)=>{const g=svg('path',{class:'mk',d:'M0-9 9 0 0 9-9 0Z'});RD.append(g);return g});
const run=(pts,X,Y,w,h)=>{let d='',p=null;pts.forEach((q,i)=>{const x=X+q[0]*w,y=Y+q[1]*h;d+=i?`Q${(p[0]+(i%2?.12:-.12)*(y-p[1])).toFixed(1)} ${((p[1]+y)/2).toFixed(1)} ${x.toFixed(1)} ${y.toFixed(1)}`:`M${x.toFixed(1)} ${y.toFixed(1)}`;p=[x,y]});return d};
const cum=(()=>{let L=[0];for(let i=1;i<WAY.length;i++)L.push(L[i-1]+Math.hypot((WAY[i][0]-WAY[i-1][0])*1.14,WAY[i][1]-WAY[i-1][1]));const T=L[L.length-1],m={};WAY.forEach((w,i)=>{if(w[2]!=null&&m[w[2]]==null||w[2]===0)m[w[2]]=L[i]/T});return m})();
ON.scenes.push(at=>{const a=at('nations',3.4);if(a<-1||a>11.8)return;glue('#road',a);const q=LD.q,{X,Y,w,h}=LD;pick(TBL,q>-.4&&a<10.4?cl(Math.round(q),0,TRIBES.length-1):-1);RD.style.opacity=ss(-.7,-.2,q)*(1-ss(10.2,10.55,a));R1.setAttribute('d',run(WAY,X,Y,w,h));R2.setAttribute('d',run(WAY2,X,Y,w,h));const i=cl(Math.floor(q+.0001),0,7),f=q<0?0:mix(cum[Math.min(7,i)],cum[Math.min(7,i+1)]||1,ss(.35,1,q-i));R1.setAttribute('stroke-dashoffset',1-(q>=7?1:f));R2.setAttribute('stroke-dashoffset',1-ss(9.4,10.1,q));TRIBES.forEach((t,k)=>{const x=k===10?.69:t[3],y=k===10?.078:t[4];svgat(TMK[k],{transform:`translate(${(X+x*w).toFixed(1)} ${(Y+y*h).toFixed(1)})`,class:'mk'+(q>k-.3?' in':'')+(Math.round(q)===k?' on':'')})})});
ON.blanks.push(add=>{if(here('nations',3,14.6))add('#tribelist li.on',1,.95)});

/* 13 and 14. the peel, and the new wall ------------------------------------------------------------------------------------------- */
const RNL=fill('#rindlist',RIND),LGL=fill('#leglist',LEG);
ON.scenes.push(at=>{let a=at('nations',20.5);if(a>-1&&a<5.4){const q=(a-.1)/1.15;pick(RNL,a>-.3&&a<3.75?(q<.75?0:q<1.75?1:2):-1)}a=at('war',2.5);if(a>-1&&a<5.8){const q=ST.leg||0;pick(LGL,a>-.25&&a<4.2?(q<.72?0:q<1.6?1:2):-1)}});
ON.blanks.push(add=>{if(here('nations',20,25))add('#rindlist li.on',0,.86);if(here('war',2.2,7.6))add('#leglist li.on',1,.9)});

/* 15. the bed, to scale --------------------------------------------------------------------------------------------------------------- */
const BD=Q('#bedplan');function bedDraw(){const W=E.W,H=U,sm=E.small,k=sm?W*.82/4.4:Math.min(W*.5/4.4,H*.3),x0=sm?W*.08:W*.93-4.2*k,y0=sm?H*.17:H*.5-k*1.05,L=4.12*k,B=1.83*k;BD.textContent='';const g=svg('g',{fill:'none',stroke:'#2a2e30','stroke-width':2});const add=(d,w,o)=>g.append(svg('path',{d,'stroke-width':w||1.6,...(o||{})}));
  add(`M${x0} ${y0}h${L}v${B}h${-L}Z`,5);add(`M${x0+9} ${y0+9}h${L-18}v${B-18}h${-(L-18)}Z`,1.4);for(let i=1;i<26;i++)add(`M${x0+L*i/26} ${y0+9}v${B-18}`,1);for(let i=1;i<11;i++)add(`M${x0+9} ${y0+B*i/11}h${L-18}`,.8);for(const[a,b]of[[0,0],[L,0],[0,B],[L,B]])g.append(svg('circle',{cx:x0+a,cy:y0+b,r:k*.09,fill:'#2a2e30'}));
  const py=y0+B+k*.62,h=1.7*k;const man=svg('g',{transform:`translate(${x0+k*.1} ${py})`,stroke:'#a81d12',fill:'#a81d12'});const u=h/17;man.append(svg('circle',{cx:u*1.1,cy:0,r:u*1.05}),svg('path',{d:`M${u*2.4} ${-u*1.5}Q${u*4} ${-u*2} ${u*8.6} ${-u*1.1}L${u*16.6} ${-u*.9}V${-u*.2}L${u*9} 0 ${u*16.6} ${u*.3}V${u}L${u*8.6} ${u*1.2}Q${u*4} ${u*2} ${u*2.4} ${u*1.5}Z`,'stroke-width':.6}));g.append(man);
  const lab=(x,y,t,a)=>{const e=svg('text',{x,y,'text-anchor':a||'middle'});e.textContent=t;BD.append(e)};BD.append(g);lab(x0+L/2,y0-k*.16,'4.1 metres');lab(x0+h+k*.3,py+6,'you','start')}
ON.layout.push(bedDraw);ON.scenes.push(at=>{const a=at('war',7.6);if(a<-1||a>3.8)return;BD.style.opacity=ss(-.35,.1,a)*(1-ss(2.3,2.6,a));Q('#bednote').style.opacity=ss(-.2,.2,a)*(1-ss(2.3,2.6,a))});

/* 16. round and round Jericho ----------------------------------------------------------------------------------------------------------- */
const WK=Q('#walk'),WR=Array.from({length:13},()=>{const c=svg('circle',{pathLength:1,'stroke-dasharray':'1 1',fill:'none'});WK.append(c);return c}),HN=Array.from({length:3},()=>{const c=svg('circle',{class:'horn',fill:'none'});WK.append(c);return c}),PRC=svg('g',{class:'line'});WK.append(PRC);
for(let i=0;i<22;i++)PRC.append(i===7?svg('path',{d:'M-9-6H9V6H-9ZM-14 0H14',class:'arkbox'}):svg('circle',{r:i<7?3.6:2.4}));
const CNT=['Once round.','Twice.','Three times.','Four times.','Five times.','Six times.','Seven times.'];
Q('#shout').addEventListener('click',()=>{MA.sh=.001;SND.shout&&SND.shout();setTimeout(()=>{if(here('war',23.3,26.4))tween((START.war+26.55)*U,2.4)},E.quiet?0:1300)});
ON.scenes.push(at=>{const a=at('war',17.8);if(a<-1||a>9.2)return;glue('#walk',a);const sm=E.small,[cx,cy]=MA.c,z=MA.z,T=MA.turn,r0=i=>(7.5+i*.125)*z,cr=MA.cr;WK.style.opacity=ss(-.4,0,a)*(1-ss(.35,.9,cr));
  WR.forEach((c,i)=>svgat(c,{cx,cy,r:r0(i),transform:`rotate(-90 ${cx} ${cy})`,'stroke-dashoffset':1-cl(T-i)}));const R=r0(Math.min(12,T))+z*.22;[...PRC.children].forEach((p,i)=>{const t=(T%1)*Math.PI*2-Math.PI/2-i*(sm?.075:.048)-(i>7?.05:0),o=(T>0&&T<13)||T===0?1:1;p.setAttribute('transform',`translate(${(cx+Math.cos(t)*R).toFixed(1)} ${(cy+Math.sin(t)*R).toFixed(1)}) rotate(${(t*57.3+90).toFixed(1)})`);p.style.opacity=o});
  const blow=T%1>.02&&T<13;HN.forEach((h,i)=>{const t=(T%1)*Math.PI*2-Math.PI/2,f=(E.t*.8+i/3)%1;svgat(h,{cx:cx+Math.cos(t)*R,cy:cy+Math.sin(t)*R,r:8+f*z*2.2});h.style.opacity=blow?(1-f)*.6:0});
  const day=a<-.15?'':a<6.35?DAYS[MA.day]:a<7.6?'The seventh day':'';if(Q('#day').textContent!==day)Q('#day').textContent=day;Q('#rounds').textContent=a>6.35&&cr<.5?'Now.':MA.day===6&&a>3.9&&a<=6.35?CNT[cl(Math.ceil(T-6)-1,0,6)]:a>-.1&&a<3.8?'Nobody speaks.':'';Q('#shout').classList.toggle('on',a>6.3&&cr<.4);
  if(cr>.05&&!ON.fell){ON.fell=1;SND.strike(1.4);if(!MA.sh&&SND.shout)SND.shout()}else if(a<6)ON.fell=0});

/* 17. the armour -------------------------------------------------------------------------------------------------------------------------- */
const AML=fill('#armourlist',ARMOUR.map((a,i)=>[a[0],a[1],['1 Samuel 17:4','1 Samuel 17:5','1 Samuel 17:7','1 Samuel 17:16'][i]]));
ON.scenes.push(at=>{const a=at('war',38.8);if(a>-1&&a<6)pick(AML,a>.15&&a<4.5?cl(Math.floor((a-.15)/1.03),0,3):-1)});
ON.blanks.push(add=>{if(here('war',38,44.3))add('#armourlist li.on',0,.86)});

/* 18. five stones ------------------------------------------------------------------------------------------------------------------------- */
let stI=-1,stU=0;const STB=STONES.map((s,i)=>{const b=btn('','',()=>stone(i,1));b.setAttribute('aria-label','Stone '+(i+1)+': '+s[0]);b.append(el('span','',s[0]));Q('#stones').append(b);b.addEventListener('focus',()=>stone(i,1));if(fine)b.addEventListener('pointerenter',()=>stone(i,1));return b});
function stone(i,u){if(u)stU=E.t+4;if(i===stI)return;stI=BR.on=i;STB.forEach((b,k)=>b.classList.toggle('on',k===i));const b=Q('#stonenote');i<0?b.textContent='':show(b,el('h3','',STONES[i][0]),el('p','',STONES[i][1]),el('cite','',STONES[i][2]))}
ON.scenes.push(at=>{const a=at('war',44.3);if(a<-1||a>6)return;glue('#stones',a);if(E.t>stU)stone(a<.55||a>4.45?-1:cl(Math.floor((a-.55)/.74),0,4));BR.r.forEach((r,i)=>{Object.assign(STB[i].style,{left:r[0]+'px',top:r[1]+'px',width:r[2]+'px',height:r[3]+'px'});STB[i].classList.toggle('seen',a>.55+i*.74)});const v=ss(-.2,.25,a)*(1-ss(4.5,4.9,a));Q('#brookhead').style.opacity=v;Q('#stones').style.opacity=v});

closing(Q('#end2'),RECAP2,QUIZ2,CREDITS2,'All nine. You could teach this part too.');
