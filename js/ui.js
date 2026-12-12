'use strict';
/* The page itself: layout, scroll, part one's hands-on scenes, menu, recap and questions. */
const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
const svg=(t,a)=>{const e=document.createElementNS('http://www.w3.org/2000/svg',t);for(const k in a)e.setAttribute(k,a[k]);return e};
const store={get(k){try{return localStorage.getItem('twcd-'+k)}catch(e){return null}},set(k,v){try{localStorage.setItem('twcd-'+k,v)}catch(e){}}};
const fine=matchMedia('(hover:hover) and (pointer:fine)').matches;
const CH=QA('.ch'),NAMED=CH.filter(c=>c.dataset.name);
let U=innerHeight,TXT=[],S=0,lastW=0,lastH=0,total=1;
/* part two hangs its own work on these */
const ON={layout:[],scenes:[],blanks:[],live:[]},PARTS=[{n:1,from:0,to:0},{n:2,from:0,to:0},{n:3,from:0,to:0},{n:4,from:0,to:0},{n:5,from:0,to:0},{n:6,from:0,to:0}];
const here=(c,a,b)=>S>=START[c]+a&&S<=START[c]+b;

/* build the parts that come from data */
RANKS.forEach(r=>{const li=el('li');li.append(el('h3','',r[0]),el('p','',r[1]),el('cite','',r[2]));Q('#ranklist').append(li)});
{const li=el('li');li.append(el('h3','','All nine'),el('p','','Read it from the light outward. We live just past the edge.'));Q('#ranklist').append(li)}
const RS=Q('#rings'),RN=RANKS.map((r,i)=>{const c=svg('circle',{}),p=svg('path',{id:'rp'+i,fill:'none'}),t=svg('text',{}),tp=svg('textPath',{href:'#rp'+i,startOffset:'50%','text-anchor':'middle'});tp.textContent=r[0];t.append(tp);RS.append(c,p,t);return{c,p,t}});

const RB=CHIEFS.map((c,i)=>{const b=el('button');b.type='button';b.setAttribute('aria-label',c[0]);const g=svg('svg',{viewBox:'-28 -28 56 56','aria-hidden':'true'});for(let k=0;k<10;k++){const a=k*2.4+i,r=k?4.2*Math.sqrt(k)+1:0;g.append(svg('circle',{cx:(Math.cos(a)*r).toFixed(1),cy:(Math.sin(a)*r).toFixed(1),r:k?1.5:3.1}))}b.append(g,el('span','',c[0]));Q('#ring').append(b);const show=()=>{RB.forEach(x=>x.classList.remove('on'));b.classList.add('on','seen');const d=Q('#chief');d.textContent='';d.append(el('h3','',c[0]),el('i','',c[1]),el('p','',c[2]))};b.addEventListener('click',show);b.addEventListener('focus',show);if(fine)b.addEventListener('pointerenter',show);return b});

const GB=GIFTS.map((g,i)=>{const b=el('button');b.type='button';b.setAttribute('aria-label','Light this picture: '+g.what);b.append(el('span','',g.who));Q('#wall').append(b);b.addEventListener('click',()=>find(i));b.addEventListener('focus',()=>{const r=b.getBoundingClientRect();LP.tx=r.left+r.width/2;LP.ty=r.top+r.height/2;LP.user=1;find(i)});return b});

const GLY={a:'\u{1313F}',b:'\u{130C0}',c:'\u{133A1}',d:'\u{130A7}',e:'\u{131CB}',f:'\u{13191}',g:'\u{133BC}',h:'\u{13254}',i:'\u{131CB}',j:'\u{13193}',k:'\u{133A1}',l:'\u{130ED}',m:'\u{13153}',n:'\u{13216}',o:'\u{13171}',p:'\u{132AA}',q:'\u{1320E}',r:'\u{1308B}',s:'\u{132F4}',t:'\u{133CF}',u:'\u{13171}',v:'\u{13191}',w:'\u{13171}',x:'\u{133A1}',y:'\u{131CC}',z:'\u{13283}'};
const SB=SCIENCES.map(s=>{const li=el('li'),b=el('button'),n=el('b','g',[...s[0].toLowerCase()].map(c=>GLY[c]||c).join('')),t=el('span','',s[1]);b.type='button';b.setAttribute('aria-label',s[0]+': '+s[1]);b.append(n,t);li.append(b);Q('#sciences').append(li);const o={li,n,w:s[0],read:false};o.go=()=>{if(o.read)return;o.read=true;const L=[...o.w],G=L.map(c=>GLY[c.toLowerCase()]||c);let k=0;const step=()=>{k++;n.textContent='';const a=document.createTextNode(L.slice(0,k).join(''));const r=el('b','g',G.slice(k).join(''));r.style.fontSize='.8em';n.className='';n.append(a,r);if(k<L.length)setTimeout(step,E.quiet?0:55);else{n.textContent=o.w;li.classList.add('read')}};step()};b.addEventListener('click',o.go);b.addEventListener('focus',o.go);if(fine)b.addEventListener('pointerenter',o.go);return o});

const t4=svg('text',{x:0,y:12});t4.textContent='יהוה';Q('#name4').append(t4);

/* family tree */
const KX={};KIN.forEach(([id,name,side,row,twin,txt])=>{const b=el('button',side,name);b.type='button';Q('#kin').append(b);KX[id]={b,id,name,side,row,twin,txt};b.addEventListener('click',()=>kin(id));b.addEventListener('focus',()=>kin(id));if(fine)b.addEventListener('pointerenter',()=>kin(id))});
const VE=Q('#veins'),vc=svg('path',{stroke:'#a81d12','stroke-width':4,pathLength:1,'stroke-dasharray':'1 1'}),vs=svg('path',{stroke:'#17130e','stroke-width':4,pathLength:1,'stroke-dasharray':'1 1'}),vt=svg('g',{});VE.append(vt,vc,vs);
function kin(id){const k=KX[id];for(const j in KX)KX[j].b.classList.remove('on','twin');k.b.classList.add('on');if(k.twin)KX[k.twin].b.classList.add('twin');const d=Q('#kininfo');d.textContent='';d.append(el('h3','',k.name),el('p','',k.txt));[...vt.children].forEach(p=>p.setAttribute('stroke-opacity',p.dataset.k.split(' ').includes(id)?1:.28))}

/* layout ---------------------------------------------------------------------------------------------------- */
function spotOf(v){let c=CH[0];for(const n of CH)if(START[n.id]<=v)c=n;return[c.id,v-START[c.id]]}
function layout(force){const w=innerWidth,h=innerHeight;if(!force&&w===lastW&&Math.abs(h-lastH)<(fine?1:140))return;const keep=START.top!=null&&S>.5?spotOf(S):null;lastW=w;lastH=h;U=h;document.documentElement.style.setProperty('--h',h+'px');if(E.gl)E.resize();E.W=w;E.small=w<=800;
  const y=scrollY;CH.forEach(c=>START[c.id]=(c.getBoundingClientRect().top+y)/U);total=(document.documentElement.scrollHeight-h)/U;PARTS[0].to=START.flood+31;PARTS[1].from=START.two;PARTS[1].to=START.war+55.2;PARTS[2].from=START.three;PARTS[2].to=START.work+31.6;PARTS[3].from=START.four;PARTS[3].to=START.rung+18.1;PARTS[4].from=START.five;PARTS[4].to=START.circle5+8.8;PARTS[5].from=START.truth;PARTS[5].to=START.yours+11.2;
  TXT=QA('.t').map(e=>{const r=e.getBoundingClientRect(),c=e.closest('.ch');return{e,x:r.left,y:r.top+y,w:r.width,h:r.height,dk:e.classList.contains('dk')||(c.classList.contains('dk')&&!e.classList.contains('lt')),wide:e.classList.contains('wide')}});
  treeLayout();wallLayout();for(const f of ON.layout)f();if(keep&&!document.body.classList.contains('boot')){const n=START[keep[0]]+keep[1];if(force!==1||Math.abs(n-S)>.01){S=n;scrollTo(0,n*U)}}}
function treeLayout(){const W=E.W,H=U,sm=E.small,x0=sm?W*.455:W*.385,x1=sm?W*.545:W*.565,top=sm?.17:.205,st=sm?.063:.088,Y=r=>H*(top+(r-1)*st);const ax=(x0+x1)/2,ay=H*(sm?.105:.1);
  for(const id in KX){const k=KX[id];if(k.side==='o'){k.x=ax;k.y=ay;k.b.style.left=ax+'px';k.b.style.top=ay+'px'}else{k.x=k.side==='c'?x0:x1;k.y=Y(k.row);k.b.style.left=(k.x+(k.side==='c'?-12:12))+'px';k.b.style.top=k.y+'px'}}
  KX.four.b.style.whiteSpace=sm?'normal':'';KX.four.b.style.width=sm?'8em':'';KX.four.b.style.textAlign='right';if(sm)KX.four.b.style.top=(KX.four.y+14)+'px';
  const run=(x,n,d)=>{let p=`M${ax} ${ay+16}C${ax} ${ay+46} ${x} ${Y(1)-44} ${x} ${Y(1)-6}`;for(let r=1;r<n;r++){const w=(r%2?1:-1)*7*d;p+=`C${x+w} ${Y(r)+H*st*.35} ${x-w} ${Y(r)+H*st*.7} ${x} ${Y(r+1)}`}return p};vc.setAttribute('d',run(x0,7,1));vs.setAttribute('d',run(x1,9,-1));
  vt.textContent='';const seen=new Set();for(const id in KX){const k=KX[id],j=k.twin&&KX[k.twin];if(!j||k.side!=='c')continue;const key=id+k.twin;if(seen.has(key))continue;seen.add(key);const p=svg('path',{d:`M${k.x+6} ${k.y}C${ax} ${k.y} ${ax} ${j.y} ${j.x-6} ${j.y}`,stroke:'#17130e','stroke-width':1.4,'stroke-dasharray':'3 4','stroke-opacity':.28});p.dataset.k=id+' '+k.twin;vt.append(p)}}

/* the lamp --------------------------------------------------------------------------------------------------- */
const LP={x:0,y:0,tx:0,ty:0,user:0,found:new Set(),lit:GIFTS.map(()=>0),r:GIFTS.map(()=>[0,0,0,0]),cur:-1,over:-1,since:0,s:-9};
function wallLayout(){const W=E.W,H=U,sm=E.small;GIFTS.forEach((g,i)=>{const b=sm?g.m:g.d,oy=sm?.09:.02,sh=sm?.8:.94;const r=LP.r[i]=[b[0]*W,(oy+b[1]*sh)*H,b[2]*W,b[3]*sh*H];Object.assign(GB[i].style,{left:r[0]+'px',top:r[1]+'px',width:r[2]+'px',height:r[3]+'px'})});if(!LP.user){LP.x=LP.tx=W*.3;LP.y=LP.ty=H*.4}}
function find(i){LP.cur=i;const g=GIFTS[i],d=Q('#lesson'),r=LP.r[i];if(!LP.found.has(i)){LP.found.add(i);GB[i].classList.add('on')}d.textContent='';d.append(el('h3','',g.who+'. '+g.what),el('p','',g.t),el('cite','',g.c));d.className='on '+((r[1]+r[3]/2)>U*.5?'high':'low');const n=LP.found.size;Q('#found').textContent=n<10?`Found ${n} of 10`:'You have found all ten.';if(n===10)Q('#lightall').hidden=true}
const wall=Q('#wall');const aim=e=>{const r=wall.getBoundingClientRect();LP.tx=e.clientX-r.left;LP.ty=e.clientY-r.top;LP.user=1};
wall.addEventListener('pointermove',aim);wall.addEventListener('pointerdown',aim);
Q('#lightall').addEventListener('click',()=>{GIFTS.forEach((g,i)=>{LP.found.add(i);GB[i].classList.add('on')});LP.cur=-1;Q('#lesson').className='';Q('#found').textContent='Touch a picture to read it.';Q('#lightall').hidden=true});
ST.lamp={draw(){const s=S-START.gifts-3.3;if(s<-1.15||s>4.5)return;const top=Math.max(0,-s)*U-Math.max(0,s-3.4)*U;const vis=ss(-.9,-.1,s)*(1-ss(3.9,4.4,s));if(vis<=0)return;const fl=1+(E.quiet?0:.05*Math.sin(E.t*9)+.04*Math.sin(E.t*23.7));
  GIFTS.forEach((g,i)=>{const x=E.tex(g.k);if(!x)return;const b=LP.r[i],k=Math.min(b[2]/x.w,b[3]/x.h)*(E.small?1.04:1.1),w=x.w*k,h=x.h*k;const t=LP.found.has(i)?(LP.cur===i?1:.66):.07;LP.lit[i]+=(t-LP.lit[i])*.07;E.plate(x,[b[0]+(b[2]-w)/2,b[1]+(b[3]-h)/2+top,w,h],{ink:PAL.lamp[0],paper:PAL.lamp[1],a:vis,r:1,k:1.1,seed:i,f:[.09,.07,.09,.07],lamp:[LP.x,LP.y+top,(E.small?135:230)*fl,1],lit:LP.lit[i]})})}};
function lampTick(dt){const s=S-START.gifts-3.3;if(s<-1||s>4.4)return;if(!LP.user){LP.tx=E.W*(.5+.4*Math.sin(E.t*.31));LP.ty=U*(.46+.3*Math.sin(E.t*.47+1))}const k=1-Math.exp(-dt*9);LP.x+=(LP.tx-LP.x)*k;LP.y+=(LP.ty-LP.y)*k;
  if(LP.user&&s>-.2&&s<3.6){const i=LP.r.findIndex(r=>LP.tx>r[0]&&LP.tx<r[0]+r[2]&&LP.ty>r[1]&&LP.ty<r[1]+r[3]);if(i!==LP.over){LP.over=i;LP.since=E.t}else if(i>=0&&i!==LP.cur&&E.t-LP.since>.28)find(i)}}

/* every frame: the hands-on scenes follow the scroll --------------------------------------------------------- */
const RL=[...Q('#ranklist').children],IW=[...QA('#iwill li')],FS4=[...QA('.fallen span')],SL=[...Q('#scalelist').children],NL=[...Q('#ninelist').children],MK=QA('#marks li');
const pick=(list,i)=>list.forEach((l,j)=>l.classList.toggle('on',j===i));
function scenes(){const at=(c,y)=>S-START[c]-y;let a;
  a=at('heaven',2.6);if(a>-1&&a<10.8){const {x,y,w,i}=RING;RN.forEach((r,k)=>{const R=RR(k)*w,f=E.small?12.5:Math.max(15,Math.min(34,R*.11));r.c.setAttribute('cx',x);r.c.setAttribute('cy',y);r.c.setAttribute('r',R);r.c.setAttribute('class',k===i?'on':'');r.p.setAttribute('d',`M${x-R} ${y}A${R} ${R} 0 0 1 ${x+R} ${y}`);r.t.setAttribute('font-size',k===i?f*1.25:f);r.t.setAttribute('class',k===i?'on':'');r.t.setAttribute('dy',-5);const v=k<=i&&R>38;r.t.style.opacity=v?1:0;r.c.style.opacity=k<=i?1:0});RS.style.opacity=RING.on?1-ss(10,10.5,a):0;pick(RL,a>.1&&a<10.15?i:-1)}
  a=at('rebellion',4.3);if(a>-1&&a<5)IW.forEach((l,k)=>l.classList.toggle('on',a>.1+k*.58));
  a=at('rebellion',12.2);if(a>-1.2&&a<3)FS4.forEach((f,k)=>{const v=cl((a+.75-k*.28)/1.5,0,1.4);f.style.transform=`translateY(${(v*v*(34+k*9)).toFixed(1)}vh) rotate(${(v*[-4,7,-9,13][k]).toFixed(1)}deg)`});
  a=at('oath',7.7);if(a>-1&&a<3.8){const cx=E.W/2,cy=U*.5,rx=E.small?E.W*.39:Math.min(E.W*.4,U*.8),ry=U*(E.small?.365:.365);RB.forEach((b,k)=>{const t=-Math.PI/2+k/20*Math.PI*2,p=ss(0,1,(a+.85-k*.022)/.75),dx=Math.sin(k*9.1)*60*(1-p);b.style.transform=`translate(${(cx+Math.cos(t)*rx+dx).toFixed(1)}px,${(cy+Math.sin(t)*ry-(1-p)*U*1.2).toFixed(1)}px)`})}
  a=at('giants',4.9);if(a>-1&&a<7.8){const q=cl((a+.15)/1.1,0,5);pick(SL,a>-.35&&a<6.75?Math.round(q-.12):-1)}
  a=at('bloods',6.4);if(a>-1&&a<5.8){const p=cl((a+.35)/2.7);vc.setAttribute('stroke-dashoffset',1-cl(p*1.3));vs.setAttribute('stroke-dashoffset',1-p);for(const id in KX){const k=KX[id];k.b.classList.toggle('in',p>=(k.side==='c'?k.row/9.4:k.row/9.2)*.96-.02)}vt.style.opacity=ss(.96,1,p)}
  a=at('vaults',3.4);if(a>-1&&a<4.8)SB.forEach((o,k)=>{if(a>.75+k*.34)o.go()});
  a=at('vaults',11.5);if(a>-1&&a<10){const q=ST.vault||0;pick(NL,q>-.3&&a<8.9?cl(Math.floor(q+.1),0,8):-1);Q('#delta').style.opacity=ss(7.95,8.5,q)}
  a=at('flood',13.3);if(a>0&&a<.7&&!scenes.hit){scenes.hit=1;SND.strike(1.3)}else if(a<-1)scenes.hit=0;
  a=at('flood',0);if(a>14&&a<21.5)MK.forEach((m,k)=>m.classList.toggle('under',[.8,.58,.36,.18][k]>ST.level));
  for(const f of ON.scenes)f(at)}

/* blanks for the words, in window coordinates */
function blanks(){const y=scrollY,out=[],D=E.small?30:62;for(const t of TXT){const yy=t.y-y;if(yy>E.H+40||yy+t.h<-40)continue;if(t.wide||t.e.dataset.bare)continue;out.push({r:[t.x-6,yy-4,t.w+12,t.h+10],dk:t.dk,a:.9,d:D})}
  const add=(q,dk,a)=>{const e=Q(q);if(!e)return;const r=e.getBoundingClientRect();if(r.bottom<-30||r.top>E.H+30||!r.width)return;out.push({r:[r.left-6,r.top-4,r.width+12,r.height+10],dk,a:a||.9,d:D})};
  const s=S-START.heaven;if(s>2&&s<13)add('#ranklist li.on',0,.82);if(S-START.vaults>10.8&&S-START.vaults<21)add('#ninelist li.on',0,.86);if(S-START.oath>6.9&&S-START.oath<11.6)add('#chief',0,.7);if(S-START.vaults>2.5&&S-START.vaults<8.2)add('#sciences',0,.82);if(S-START.giants>4&&S-START.giants<12.6)add('#scalelist li.on',1,.94);
  if(S-START.rebellion>3.8&&S-START.rebellion<8.9)QA('#iwill li.on').forEach((e,i)=>{const r=e.getBoundingClientRect();out.push({r:[r.left,r.top+6,r.width,r.height-12],dk:0,a:.62,d:D*.8})});for(const f of ON.blanks)f(add,out,D);return out}

/* scroll ----------------------------------------------------------------------------------------------------- */
/* the narrator, if he is here: js/voice.js */
let VO=null;
let goal=null,tw=null,auto=false,ay=0,idleT=0,lastY=-1,lastDraw=0,now0=performance.now(),cur=null;
function tween(y,d){goal=null;tw={a:scrollY,b:y,t:0,d}}
function stopAuto(){if(VO)VO.loose();if(!auto)return;auto=false;const b=Q('#mAuto');b.setAttribute('aria-pressed','false')}
addEventListener('wheel',e=>{if(e.ctrlKey||!Q('#menu').hidden||document.body.classList.contains('boot'))return;tw=null;stopAuto();if(!fine||E.quiet)return;e.preventDefault();const d=e.deltaY*(e.deltaMode===1?34:e.deltaMode===2?U:1);goal=cl((goal==null?scrollY:goal)+d,0,document.documentElement.scrollHeight-innerHeight)},{passive:false});
addEventListener('touchstart',e=>{tw=null;if(!e.target.closest('#bar'))stopAuto()},{passive:true});
addEventListener('keydown',e=>{const k=e.key;if(k==='Escape'&&!Q('#menu').hidden){menu(false);return}if(e.target.closest('input,button,summary')&&k!=='ArrowDown'&&k!=='ArrowUp')return;if(document.body.classList.contains('boot')||!Q('#menu').hidden)return;const st={ArrowDown:.45,ArrowUp:-.45,PageDown:.9,PageUp:-.9,' ':e.shiftKey?-.9:.9}[k];if(!st)return;e.preventDefault();stopAuto();tw=null;goal=cl((goal==null?scrollY:goal)+st*U,0,document.documentElement.scrollHeight-innerHeight)});

function frame(now){requestAnimationFrame(frame);const dt=Math.min(.06,(now-now0)/1000);now0=now;E.t+=dt;layout();
  if(tw){tw.t+=dt;const t=ss(0,1,tw.t/tw.d);scrollTo(0,mix(tw.a,tw.b,t));if(tw.t>=tw.d)tw=null}
  else if(goal!=null){const y=scrollY,n=y+(goal-y)*(1-Math.exp(-dt*8.5));if(Math.abs(goal-n)<.6){scrollTo(0,goal);goal=null}else scrollTo(0,Math.abs(n-y)<1?y+Math.sign(goal-y):n)}
  else if(VO&&VO.track)scrollTo(0,VO.step(dt)*U);
  else if(auto){ay+=dt*U*.118;scrollTo(0,ay);const P=[...PARTS].reverse().find(p=>ay/U>=p.from-.5)||PARTS[0];if(ay>=P.to*U)stopAuto()}
  const y=scrollY,T=y/U;if(Math.abs(T-S)>4||E.quiet)S=T;else S+=(T-S)*(1-Math.exp(-dt*11));if(Math.abs(T-S)<.0006)S=T;
  const moved=y!==lastY||S!==T;if(y!==lastY){idleT=0;document.body.classList.remove('idle')}else if((idleT+=dt)>2.6&&!document.body.classList.contains('boot'))document.body.classList.add('idle');lastY=y;
  const live=ON.live.some(f=>f())||ST.level<1.2||(S-START.gifts>2.2&&S-START.gifts<7.9)||(S-START.flood>13&&S-START.flood<23.4);
  if(moved||live||E.t-lastDraw>.12||document.body.classList.contains('boot')){scenes();if(E.ok){draw(S,blanks());lastDraw=E.t}pace(dt,moved||live)}
  lampTick(dt);SND.follow(S);hud();if(now-pr>2500){pr=now;if(E.ok)E.prune();if(S>1.5&&!document.body.classList.contains('boot'))store.set('pos',spotOf(S).map((v,i)=>i?v.toFixed(2):v).join(':'))}}
let pr=0;
/* if a machine cannot keep up, print at a lower resolution rather than stutter */
let slow=0,seen=0;function pace(dt,busy){if(!busy||E.scale===.6)return;seen++;if(dt>.03)slow++;if(seen>=70){if(slow>34){E.scale=(E.scale||1)*.8;if(E.scale<.62)E.scale=.6;E.resize()}seen=slow=0}}
function hud(){let c=null;for(const n of NAMED)if(START[n.id]<=S+.5)c=n;if((S>PARTS[0].to+1&&S<START.after-.5)||(S>PARTS[1].to+1&&S<START.khem-.5)||(S>PARTS[2].to+1&&S<START.essene-.5)||(S>PARTS[3].to+1&&S<START.days-.5)||(S>PARTS[4].to+1&&S<START.piles-.5)||S>PARTS[5].to+1)c=null;const k=c?c.id:'';if(k!==cur){cur=k;const w=Q('#where');w.textContent=c?c.dataset.name:'';w.classList.toggle('on',!!c);clearTimeout(hud.t);hud.t=setTimeout(()=>w.classList.remove('on'),2600);QA('#mchap button').forEach(b=>b.classList.toggle('on',b.dataset.k===k))}
  Q('#line i').style.top=(cl(S/PARTS[5].to)*100).toFixed(2)+'%';document.body.classList.toggle('pale',(S>START.before-.4&&S<START.heaven+2)||(S>START.giants+3&&S<START.giants+12)||(S>START.bloods+3&&S<START.bloods+16)||(S>START.flood+28.7&&S<START.two-.4)||PALE2.some(p=>here(...p)))}

/* start ------------------------------------------------------------------------------------------------------ */
function begin(sound,to){document.body.classList.remove('boot');if(sound)setSound(true);layout(1);if(to!=null){scrollTo(0,to*U);S=to}else tween(START.before*U,E.quiet?.1:5.6)}
function setSound(v){SND.set(v);const b=Q('#mSound');b.setAttribute('aria-pressed',v);b.textContent=v?'Music on':'Music off'}
Q('#goSound').addEventListener('click',()=>begin(true));
Q('#mSound').addEventListener('click',()=>setSound(!SND.on));
Q('#mAuto').addEventListener('click',()=>{if(auto)return stopAuto();if(VO)VO.loose();auto=true;tw=goal=null;ay=scrollY;Q('#mAuto').setAttribute('aria-pressed','true')});
QA('.again').forEach(b=>b.addEventListener('click',()=>{stopAuto();scrollTo(0,0);S=0}));
QA('.goon').forEach(b=>b.addEventListener('click',()=>{stopAuto();tween(START[{end:'two',end2:'three',end3:'four',end4:'five',end5:'truth'}[b.closest('.end').id]]*U,E.quiet?.1:2.4)}));

/* menu */
const M=Q('#menu');function menu(v){M.hidden=!v;Q('#mMenu').setAttribute('aria-expanded',v);document.documentElement.style.overflow=v?'hidden':'';if(v){stopAuto();Q('#mClose').focus()}else Q('#mMenu').focus({preventScroll:true})}
Q('#mMenu').addEventListener('click',()=>menu(true));Q('#mClose').addEventListener('click',()=>menu(false));
[1,2,3,4,5,6].forEach(p=>[...NAMED.filter(c=>(c.closest('#story6')?6:c.closest('#story5')?5:c.closest('#story4')?4:c.closest('#story3')?3:c.closest('#story2')?2:1)===p).map(c=>[c.id,c.dataset.name]),[['end','end2','end3','end4','end5','end6'][p-1],'Recap and questions']].forEach(([id,n])=>{const b=el('button','',n);b.type='button';b.dataset.k=id;b.addEventListener('click',()=>{menu(false);jump(id)});Q(`.mlist[data-part="${p}"]`).append(b)}));
function jump(id){document.body.classList.remove('boot');const y=Q('#'+id).getBoundingClientRect().top+scrollY;goal=tw=null;scrollTo(0,y+(/^(end[23456]?|before|two|three|four|five|truth)$/.test(id)?0:2));S=y/U;if(VO)VO.jump(id);try{history.replaceState(null,'','#'+id)}catch(e){}}
const WHO=[...NAMES,...NAMES2,...NAMES3,...NAMES4,...NAMES5,...NAMES6].sort((a,b)=>a[0].localeCompare(b[0]));
function names(f){const d=Q('#namelist');d.textContent='';const q=f.trim().toLowerCase(),r=WHO.filter(n=>!q||(n[0]+' '+n[1]).toLowerCase().includes(q));r.forEach(n=>{const v=el('div');v.append(el('dt','',n[0]),el('dd','',n[1]));d.append(v)});if(!r.length)d.append(el('div','','No one by that name yet.'))}
names('');Q('#find').addEventListener('input',e=>names(e.target.value));

/* recap and questions, one set for each part */
function closing(root,recap,quiz,credits,last){const $=q=>root.querySelector(q);recap.forEach(r=>{const li=el('li');li.append(el('b','',r[0]),el('span','',r[1]));$('.recap').append(li)});$('.creditbody').innerHTML=credits;const N=quiz.length;let qi=0,right=0;
  const ask=()=>{const b=$('.q');b.textContent='';if(qi>=N){const m=right===N?last:right>N*.65?`${right} of ${N}. Nearly all of it stayed with you.`:`${right} of ${N}. Go through it once more and try again.`;b.append(el('p','ask',m));const r=el('button','nextq','Start again');r.type='button';r.addEventListener('click',()=>{qi=right=0;ask()});b.append(r);return}
    const [q,o,a,w]=quiz[qi];b.append(el('p','count',`Question ${qi+1} of ${N}`),el('p','ask',q));const g=el('div','opts');o.forEach((t,i)=>{const n=el('button','',t);n.type='button';n.addEventListener('click',()=>{[...g.children].forEach((c,j)=>{c.disabled=true;if(j===a)c.classList.add('yes');else if(j===i)c.classList.add('no')});if(i===a)right++;const y=el('p','why',(i===a?'Yes. ':'No. ')+w),x=el('button','nextq',qi<N-1?'Next question':'See how you did');x.type='button';x.addEventListener('click',()=>{qi++;ask()});b.append(y,x);x.focus({preventScroll:true})});g.append(n)});b.append(g)};ask();
  if(window.ResizeObserver)new ResizeObserver(()=>{if(S>.5||!document.body.classList.contains('boot'))layout(1)}).observe(root)}
closing(Q('#end'),RECAP,QUIZ,CREDITS,'All eight. You could teach this part.');

/* go: called once part two has built its pieces */
function go(){if('scrollRestoration' in history)history.scrollRestoration='manual';
E.init();if(!E.ok)document.body.classList.add('nogl');E.resize();layout(1);
addEventListener('resize',()=>layout());if(document.fonts&&document.fonts.ready)document.fonts.ready.then(()=>layout(1));addEventListener('load',()=>layout(1));
{const note=Q('#loadnote'),iv=setInterval(()=>{const x=TX.peek;if((x&&(x.ready||x.err))||!E.ok){clearInterval(iv);note.textContent=E.blocked?'The pictures cannot load from a file on your computer. Open the web link instead.':''}},120);
  const h=location.hash.slice(1),sp=(store.get('pos')||'').split(':'),p=sp.length===2&&START[sp[0]]!=null?START[sp[0]]+parseFloat(sp[1]):0;
  if(h&&document.getElementById(h)&&(NAMED.some(n=>n.id===h)||/^(end[23456]?|two|three|four|five|truth)$/.test(h))){document.body.classList.remove('boot');setTimeout(()=>jump(h),60)}
  else if(p>3&&p<PARTS[5].to){let c=NAMED[0];for(const n of NAMED)if(START[n.id]<=p+.3)c=n;const b=el('button','','Pick up where you left off');b.type='button';b.addEventListener('click',()=>begin(false,p));Q('.more').prepend(b)}}
requestAnimationFrame(frame);}
