'use strict';
/* Part six's hands-on scenes: the two piles, how a want is made, the doubt, the drawers, the list, the map of owners, six tricks, four questions. */

/* 1. did it happen? you can answer, or just scroll */
const CLM={i:-1,open:false,ans:CLAIMS.map(()=>null)},CBX=Q('#claim'),PIL=[Q('#pileA'),Q('#pileB')];PIL[0].dataset.h='On the record';PIL[1].dataset.h='Not proven';
CLAIMS.forEach((c,i)=>{const li=el('li','',c[4]);PIL[c[1]?0:1].append(li);c.li=li});
function claimDraw(i,open){if(CLM.i===i&&CLM.open===open)return;CLM.i=i;CLM.open=open;if(i<0){CBX.textContent='';return}const c=CLAIMS[i],a=CLM.ans[i],kids=[el('p','n6',`${i+1} of ${CLAIMS.length}`),el('p','q6',c[0])];
  if(open){const v=el('p','v6 '+(c[1]?'yes':'no'),c[1]?'It happened':'Not proven');kids.push(v,el('p','w6',(a==null?'':a===c[1]?'You were right. ':'Not this time. ')+c[2]),el('cite','',c[3]))}
  else{const g=el('div','g6');g.append(btn('','It happened',()=>claimAns(i,1)),btn('','Not proven',()=>claimAns(i,0)));kids.push(g)}show(CBX,...kids)}
function claimAns(i,v){CLM.ans[i]=v;claimDraw(i,true)}
ON.scenes.push(at=>{const a=at('piles',7);if(a<-1||a>6.4)return;const n=CLAIMS.length,q=(a+.12)/.76,i=a<-.35||a>5.45?-1:cl(Math.floor(q),0,n-1),op=i>=0&&(CLM.ans[i]!=null||q-i>.5||q>=n);claimDraw(i,op);CLAIMS.forEach((c,k)=>c.li.classList.toggle('in',a>5.3||k<i||(k===i&&op)));Q('#piles2').style.opacity=CBX.style.opacity=ss(-.45,-.1,a)*(1-ss(5.35,5.6,a))});

/* 2 and 3. the reels */
const SGL=fill('#stringlist',STRINGS6.map(s=>s.slice(1))),DBL=fill('#doubtlist',DOUBT6.map(s=>s.slice(1)));
ON.scenes.push(at=>{let a=at('wanting',7.2);if(a>-1&&a<5.6)pick(SGL,a<-.3||a>4.6?-1:seg(a,1.12,STRINGS6.length));a=at('paidfor',1.3);if(a>-1&&a<7)pick(DBL,a<-.3||a>6?-1:seg(a,1.42,DOUBT6.length))});
ON.blanks.push(add=>{if(here('wanting',7,12.6))add('#stringlist li.on',0,.9);if(here('paidfor',1,8.2))add('#doubtlist li.on',0,.9);if(here('yours',2.2,10)&&EB.o<.5)add('#fourlist li.on:not(.day6)',0,.92)});

/* 4. the drawers */
const DRW=DRAWERS.map((d,i)=>{const b=btn('','',()=>{drawerOpen(i);DRU=E.t+8});b.append(el('span','',d[0]),el('b','',d[1]),el('i'));Q('#drawerset').append(b);return b});let DRU=0,DRI=-2;
function drawerOpen(i){if(i===DRI)return;DRI=i;DRW.forEach((b,k)=>b.classList.toggle('on',k===i));const n=Q('#drawernote');i<0?n.textContent='':show(n,el('p','y6',DRAWERS[i][0]),el('h3','',DRAWERS[i][1][0].toUpperCase()+DRAWERS[i][1].slice(1)),el('p','',DRAWERS[i][2]),el('cite','',DRAWERS[i][3]))}
ON.scenes.push(at=>{const a=at('drawers',2.4);if(a<-1||a>7.4)return;if(E.t>DRU)drawerOpen(a<-.3||a>6.5?-1:seg(a,1.08,DRAWERS.length,.08));Q('#drawerset').style.opacity=Q('#drawernote').style.opacity=ss(-.45,0,a)*(1-ss(6.35,6.65,a))});

/* 5. nine hundred and sixty-two */
const LSL=fill('#listlist',LIST962.map(l=>l.slice(1))),D9=Q('#dots962'),d9a=G(D9,'path',{class:'d0'}),d9b=G(D9,'path',{class:'d1'}),d9o=Array.from({length:962},(_,i)=>(i*367+11)%962);let d9k='',d9n=-1,d9p=[];
ON.scenes.push(at=>{const a=at('reallodge',3.7);if(a<-1||a>7.2)return;hold('#dots962',a,6.1);const q=a/1.24-.1,n=LIST962.length,s=a<-.3||a>6.1?-1:cl(Math.round(q),0,n-1);pick(LSL,s);const W=E.W,H=U,sm=E.small,key=W+'x'+H;if(d9k!==key){d9k=key;d9n=-1;const[cx,cy]=mid(),col=37,row=26,g=sm?W*.9/col:Math.min(W*.46/col,H*.78/row);d9p=Array.from({length:962},(_,i)=>[cx+(i%col-(col-1)/2)*g,cy+(Math.floor(i/col)-(row-1)/2)*g,g*.3]);d9a.setAttribute('d',d9p.map(([x,y,r])=>`M${px(x-r)} ${px(y)}a${px(r)} ${px(r)} 0 1 0 ${px(r*2)} 0a${px(r)} ${px(r)} 0 1 0 ${px(-r*2)} 0`).join(''))}
  const want=s<0?0:LIST962[s][0];if(want!==d9n){d9n=want;const big=want<100?1.9:1;d9b.setAttribute('d',d9o.slice(0,want).map(i=>{const[x,y,r0]=d9p[i],r=r0*big;return`M${px(x-r)} ${px(y)}a${px(r)} ${px(r)} 0 1 0 ${px(r*2)} 0a${px(r)} ${px(r)} 0 1 0 ${px(-r*2)} 0`}).join(''))}d9b.classList.toggle('plan',s===3);D9.classList.toggle('gone',s===n-1)});

/* 6. who owns whom */
const NTL=fill('#netlist',NET6.map(l=>l.slice(1))),NT6=Q('#net6'),nt6=['cl','ln2','md','ln1','co'].map(c=>G(NT6,'path',{class:c}));let nt6k='';
ON.scenes.push(at=>{const a=at('money6',4.9);if(a<-1||a>6.6)return;hold('#net6',a,5.5);const q=a/1.34-.1,s=a<-.3||a>5.5?-1:cl(Math.round(q),0,3);pick(NTL,s);const W=E.W,H=U,sm=E.small;if(nt6k!==W+'x'+H){nt6k=W+'x'+H;const[cx,cy]=mid(),R=sm?W*.46:H*.46,rn=i=>{const v=Math.sin(i*127.1+311.7)*43758.5453;return v-Math.floor(v)},ring=(n,a0,a1,k)=>Array.from({length:n},(_,i)=>{const t=i*2.39996+k,r=R*Math.sqrt(mix(a0*a0,a1*a1,rn(i+k*999)));return[cx+Math.cos(t)*r,cy+Math.sin(t)*r]}),D=(p,r)=>p.map(([x,y])=>`M${px(x-r)} ${px(y)}a${px(r)} ${px(r)} 0 1 0 ${px(r*2)} 0a${px(r)} ${px(r)} 0 1 0 ${px(-r*2)} 0`).join(''),C=ring(1196,.56,1,1),M=ring(737,.27,.53,2),K=ring(147,0,.22,3);
    nt6[0].setAttribute('d',D(C,sm?.9:1.3));nt6[1].setAttribute('d',C.filter((_,i)=>i%5===0).map((p,i)=>{const m=M[(i*7)%737];return`M${px(p[0])} ${px(p[1])}L${px(m[0])} ${px(m[1])}`}).join(''));nt6[2].setAttribute('d',D(M,sm?1.1:1.9));nt6[3].setAttribute('d',K.map((p,i)=>[3,17,41].map(d=>{const o=K[(i+d)%147];return`M${px(p[0])} ${px(p[1])}L${px(o[0])} ${px(o[1])}`}).join('')).join('')+M.filter((_,i)=>i%6===0).map((p,i)=>{const k=K[(i*5)%147];return`M${px(p[0])} ${px(p[1])}L${px(k[0])} ${px(k[1])}`}).join(''));nt6[4].setAttribute('d',D(K,sm?1.7:3))}
  nt6[1].style.opacity=.16*ss(.55,.95,q);nt6[2].style.opacity=mix(.25,1,ss(.55,.95,q));nt6[3].style.opacity=.34*ss(1.55,1.95,q);nt6[4].style.opacity=mix(.25,1,ss(1.55,1.95,q));nt6[0].style.opacity=mix(1,.4,ss(.55,1.95,q))});

/* 7. six tricks */
const TXL=TRICKS6.map(t=>{const li=el('li');const d=el('div');d.append(el('b','',t[0]),el('span','',t[1]));li.append(d);Q('#six6').append(li);return li});ON.scenes.push(at=>{const a=at('howto',2.4);if(a<-1||a>6.2)return;TXL.forEach((l,i)=>{l.classList.toggle('in',a>-.2+i*.74);l.classList.toggle('now',a>-.2+i*.74&&(a<-.2+(i+1)*.74))});Q('#six6').style.opacity=1-ss(5.1,5.4,a)});

/* 8. four questions, and the way back out */
const FRL=fill('#fourlist',FOUR6.map(f=>f.slice(1))),EYB=Q('#eyeback'),EYI=EYB.firstElementChild;FRL[FRL.length-1].classList.add('day6');
ON.scenes.push(at=>{const a=at('yours',2.4);if(a<-1||a>10)return;const q=a/1.36-.12;pick(FRL,a<-.3||a>7?-1:cl(Math.round(q),0,FOUR6.length-1));glue('#eyeback',a);const o=a<-.5?0:ss(.25,.95,EB.o);EYB.style.opacity=(o*(1-ss(7.9,8.6,a))).toFixed(3);if(o>0&&EB.k)EYI.style.transform=`translate(${EB.x.toFixed(1)}px,${EB.y.toFixed(1)}px) scale(${EB.k.toFixed(4)})`});
ON.live.push(()=>here('reallodge',3.5,11)||here('money6',4.6,11.5)||here('yours',2,12)||here('truth',-1,0));

closing(Q('#end6'),RECAP6,QUIZ6,CREDITS6,'All nine. Nobody is going to fool you easily.');
go();
