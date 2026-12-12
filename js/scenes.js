'use strict';
/* Where every plate sits in the fall. Positions are in screens, counted from the top of each chapter.
   L(chapter, plate, from, to, options). cam: [[s, focusX, focusY, zoom], ...] with zoom 1 = the plate covers the window. */
const PAL={
  cover:['#0C0D12','#D9D2C1'],bone:['#1A1712','#E5DECE'],heaven:['#23262F','#EDE7D8'],rose:['#0B0D15','#F3EBD6'],
  watch:['#0D1017','#C9CDCB'],pride:['#100E12','#D6CBBE'],war:['#0C0A0D','#CFC7BF'],drop:['#0B0D14','#BFC5CC'],
  hermon:['#141A22','#D3DBDC'],cliff:['#0E131A','#C2CCCF'],night:['#07090E','#38434F'],dusk:['#12141C','#D2C6BC'],
  lamp:['#0A0604','#EDC68C'],gift:['#140D08','#DDBF94'],dust:['#1A120A','#DDC499'],dustp:['#1C140C','#E6D3AE'],dream:['#0E0D10','#C6BBA8'],
  blood:['#140C0A','#DBCDB9'],paper:['#1C1612','#E8DFCD'],stone:['#0B0F0C','#AFBBA3'],deep:['#060907','#8FA08A'],
  sea:['#07110F','#AFC3BD'],sea2:['#061010','#9FB8B4'],pit:['#050405','#A58D7C'],storm:['#05090A','#8DA3A4'],dawn:['#13161A','#DADCD3']
};
for(const k in PAL)PAL[k]=PAL[k].map(hex);
/* extra effects, filled in by each part */
const FX=[];
const LAY=[],L=(c,k,a,b,o)=>{const l=Object.assign({c,k,a,b,i:.7,o:0,con:1.24,bri:-.03,pal:PAL.cover,cam:[[a,.5,.2,1],[b,.5,.8,1.05]],seed:LAY.length*1.7},o);if(l.sh){l.a+=l.sh;l.b+=l.sh;for(const q of['cam','m'])if(l[q])l[q]=l[q].map(v=>[v[0]+l.sh,...v.slice(1)])}LAY.push(l)};

/* cover and opening */
L('top','fly',-2,2.3,{i:0,o:.95,con:1.4,bri:-.1,cam:[[0,.52,.17,1.0],[2.3,.5,.8,1.08]],m:[[0,.5,.3,1.02],[2.3,.5,.75,1.2]]});
L('before','light',-0.45,0.6,{i:.3,o:.3,pal:['#0B0A0A','#F2E6C8'].map(hex),con:1.1,at:0.68,f:[.05,.03,.02,.03],cam:[[-0.45,.5,.5,.8],[0.6,.5,.5,.86]],m:[[-0.45,0.62,.25,1.0],[0.6,0.62,.5,1.05]]});L('before','earth',0.5,1.55,{km:'earthm',i:.3,o:.3,pal:['#0B0A0A','#F2E6C8'].map(hex),con:1.25,at:.64,f:[.06,.04,.03,.04],cam:[[0.5,.56,.5,1.0],[1.55,.56,.5,1.04]],m:[[0.5,.5,.5,1.0],[1.55,.5,.5,1.03]]});L('before','bosses',1.45,2.5,{i:.3,o:.3,pal:PAL.bone,con:1.1,at:0.68,f:[.05,.03,.02,.03],cam:[[1.45,.5,.5,.8],[2.5,.5,.5,.86]],m:[[1.45,0.62,.25,1.0],[2.5,0.62,.5,1.05]]});L('before','brains',2.4,3.45,{i:.3,o:.3,pal:PAL.bone,con:1.1,at:0.68,f:[.05,.03,.02,.03],cam:[[2.4,.5,.5,.8],[3.45,.5,.5,.86]],m:[[2.4,0.62,.25,1.0],[3.45,0.62,.5,1.05]]});L('before','peer',3.35,4.4,{i:.3,o:.3,pal:PAL.bone,con:1.1,at:0.68,f:[.05,.03,.02,.03],cam:[[3.35,.5,.5,.8],[4.4,.5,.5,.86]],m:[[3.35,0.62,.25,1.0],[4.4,0.62,.5,1.05]]});L('before','fall',4.3,5.35,{i:.3,o:.3,pal:PAL.bone,con:1.1,at:0.68,f:[.05,.03,.02,.03],cam:[[4.3,.5,.5,.8],[5.35,.5,.5,.86]],m:[[4.3,0.62,.25,1.0],[5.35,0.62,.5,1.05]]});L('before','witch',5.25,6.3,{i:.3,o:.3,pal:PAL.bone,con:1.1,at:0.68,f:[.05,.03,.02,.03],cam:[[5.25,.5,.5,.8],[6.3,.5,.5,.86]],m:[[5.25,0.62,.25,1.0],[6.3,0.62,.5,1.05]]});L('before','dove',6.15,7.2,{i:.3,o:.3,pal:PAL.bone,con:1.1,at:0.68,f:[.05,.03,.02,.03],cam:[[6.15,.5,.5,.8],[7.2,.5,.5,.86]],m:[[6.15,0.62,.25,1.0],[7.2,0.62,.5,1.05]]});L('before','sunrays',8.5,10.0,{i:.3,o:.3,pal:PAL.bone,con:1.1,at:0.3,f:[.05,.03,.02,.03],cam:[[8.5,.5,.5,.8],[10.0,.5,.5,.86]],m:[[8.5,0.38,.25,1.0],[10.0,0.38,.5,1.05]]});L('before','flam',12.1,16.8,{i:1.1,o:1.2,pal:PAL.bone,f:[.05,.05,.05,.05],cam:[[12.2,.5,.5,.52],[13.4,.46,.52,.9],[15.2,.2,.5,2.5],[16.8,.12,.36,4.2]],m:[[12.2,.5,.5,.4],[13.4,.5,.5,.5],[15.2,.2,.5,1.4],[16.8,.12,.36,2.6]]});

/* heaven */
L('heaven','choir',-.75,3.1,{i:.9,pal:PAL.heaven,con:1.3,bri:.06,cam:[[-.7,.5,.1,1.0],[2.9,.5,.82,1.04]]});
L('heaven','rosa',2.15,13.3,{i:.8,pal:PAL.rose,con:1.2,f:[.12,.1,.12,.1],fn:'rings'});
L('heaven','peer',12.5,19.2,{i:.9,pal:PAL.watch,cam:[[12.5,.45,.3,1.1],[15.2,.4,.46,1.0],[19.2,.42,.64,1.12]]});

/* rebellion */
L('rebellion','host',-.65,4.7,{i:.8,pal:PAL.pride,cam:[[-.6,.6,.1,1.04],[2.2,.55,.42,1.0],[4.7,.5,.9,1.1]]});
L('rebellion','rise',3.9,9.2,{i:.7,pal:PAL.pride,cam:[[3.9,.6,.9,1.25],[8.2,.4,.2,1.12],[9.2,.38,.1,1.1]]});
L('rebellion','fight',8.5,10.5,{sh:-0.6,i:.6,pal:PAL.heaven,con:1.1,cam:[[8.5,.5,.25,1.0],[10.5,.5,.8,1.05]]});
L('rebellion','cast',9.9,12.6,{sh:-0.6,i:.6,pal:PAL.war,cam:[[9.9,.5,.1,1.0],[12.6,.5,.86,1.06]]});
L('rebellion','star',12.0,14.6,{sh:-0.7,i:.7,pal:PAL.drop,cam:[[12,.6,.18,1.1],[14.6,.5,.86,1.0]]});
L('rebellion','fall',14.0,16.2,{sh:-0.6,i:.6,pal:PAL.war,cam:[[14,.5,.12,1.0],[16.2,.5,.88,1.05]]});
L('rebellion','heap',15.5,17.3,{sh:-0.6,i:.5,pal:PAL.war,cam:[[15.5,.45,.2,1.0],[17.3,.5,.85,1.04]]});
L('rebellion','low',16.7,19.1,{sh:-0.7,i:.6,pal:PAL.war,cam:[[16.6,.55,.2,1.0],[19,.55,.75,1.06]]});

/* the oath */
L('oath','hermon2',-.7,3.5,{i:.8,pal:PAL.hermon,cam:[[-.7,.47,.3,1.02],[1.4,.46,.42,1.12],[3.5,.6,.9,1.35]]});
L('oath','rocks',2.9,7.5,{sh:-0.5,i:.7,pal:PAL.cliff,cam:[[2.9,.45,.14,1.0],[7.5,.45,.86,1.05]]});
L('oath','hermon2',7.0,11.7,{i:.8,pal:PAL.night,cam:[[7,.46,.3,1.05],[11.7,.46,.5,1.25]]});
L('oath','crowns',11.1,13.0,{sh:-0.6,i:.7,pal:PAL.rose,cam:[[11.1,.5,.12,1.0],[13,.5,.85,1.0]]});
L('oath','hermon2',12.5,14.0,{sh:-0.65,i:.6,pal:PAL.hermon,cam:[[12.5,.42,.28,1.5],[14,.46,.34,1.9]]});
L('oath','light',13.6,15.5,{sh:-0.75,i:.6,pal:PAL.watch,cam:[[13.6,.5,.62,1.05],[15.5,.5,.1,1.0]]});
L('oath','glide',15.1,17.3,{sh:-0.75,i:.6,pal:PAL.dusk,cam:[[15.1,.55,.2,1.0],[17.3,.5,.85,1.05]]});

/* the gifts */
L('gifts','serp',-.7,3.6,{i:.8,pal:PAL.gift,cam:[[-.7,.55,.16,1.0],[3.6,.5,.88,1.04]]});
L('gifts','council',7.3,12.0,{i:.8,pal:PAL.gift,cam:[[7.3,.35,.14,1.0],[12,.5,.86,1.05]]});

/* giants */
L('giants','antaeus',-.7,3.0,{i:.8,o:.75,pal:PAL.dust,cam:[[-.7,.5,.3,1.0],[3.5,.52,.82,1.05]]});
L('giants','giant',4.2,12.6,{i:.6,o:.8,pal:PAL.dustp,mode:1,fn:'scale'});
L('giants','chained',12.0,15.2,{sh:-0.3,i:.8,pal:PAL.dust,cam:[[12,.2,.35,1.1],[13.8,.36,.42,1.05],[15.2,.62,.7,1.3]]});
L('giants','titans',14.8,17.4,{sh:-0.5,i:.7,pal:PAL.dustp,con:1.15,cam:[[14.8,.5,.2,1.0],[17.4,.5,.75,1.05]]});
L('giants','brink',17.0,20.6,{sh:-0.5,i:.8,pal:PAL.dream,cam:[[17,.42,.14,1.0],[20.6,.45,.85,1.05]]});
L('giants','ark',20.1,24,{sh:-0.5,i:.7,pal:PAL.dust,cam:[[20.1,.55,.66,1.5],[24,.5,.84,1.25]]});

/* two bloods */
L('bloods','abel',-.7,3.5,{i:.8,o:.7,pal:PAL.blood,cam:[[-.7,.5,.16,1.0],[3.5,.45,.88,1.04]]});
L('bloods','caincity',3.0,6.7,{sh:-0.45,i:.8,o:.7,pal:PAL.paper,cam:[[3,.2,.4,1.12],[6.7,.66,.55,1.3]],m:[[3,.16,.45,1.0],[6.7,.5,.55,1.15]]});
L('bloods','forge',12.0,14.2,{sh:-0.4,i:.8,pal:PAL.paper,cam:[[12,.3,.35,1.1],[14.2,.6,.6,1.25]],m:[[12,.3,.5,1.0],[14.2,.6,.5,1.12]]});
L('bloods','enoch',13.8,15.5,{sh:-0.5,i:.7,pal:PAL.paper,con:1.1,cam:[[13.8,.5,.62,1.05],[15.5,.5,.16,1.05]]});
L('bloods','sun',15.0,16.7,{sh:-0.5,i:.6,o:.5,pal:PAL.paper,f:[.12,.1,.12,.1],cam:[[15,.5,.42,.92],[16.7,.5,.5,1.05]]});
L('bloods','rocks',16.2,20.2,{sh:-0.6,i:.7,o:.7,pal:PAL.cliff,cam:[[16.2,.36,.6,1.5],[20.2,.42,.82,1.75]]});

/* nine vaults */
L('vaults','pillar',-.7,3.4,{i:.8,o:.6,pal:PAL.stone,cam:[[-.7,.42,.2,1.0],[3.4,.42,.6,1.12]]});
L('vaults','tower',2.9,7.9,{i:.7,o:.5,pal:PAL.night,cam:[[2.9,.5,.2,1.0],[7.9,.5,.85,1.05]]});
L('vaults','chart',7.5,10.2,{sh:-0.5,i:.7,pal:PAL.stone,cam:[[7.5,.4,.3,1.35],[10.2,.6,.6,1.5]]});
L('vaults','pillar',9.8,11.9,{sh:-0.45,i:.7,o:.5,pal:PAL.stone,cam:[[9.8,.36,.34,1.7],[11.9,.4,.5,1.3]]});
L('vaults','prison',11.2,21.6,{fn:'fall9',i:.5,o:.5,pal:PAL.deep});

/* the flood */
L('flood','sea',-.7,4.6,{i:.8,pal:PAL.sea,cam:[[-.7,.5,.1,1.0],[4.6,.5,.88,1.05]]});
L('flood','lamech',1.55,4.9,{i:.7,pal:PAL.sea,con:1.15,bri:0,cam:[[1.55,.25,.45,1.25],[4.9,.55,.6,1.1]],m:[[1.55,.2,.5,1.0],[4.9,.5,.5,1.08]]});
L('flood','glide',4.2,6.2,{i:.6,pal:PAL.sea,cam:[[4.2,.5,.2,1.05],[6.2,.55,.5,1.2]]});
L('flood','low',5.9,7.2,{sh:-0.4,i:.4,pal:PAL.sea,cam:[[5.9,.5,.4,1.1],[7.2,.5,.62,1.2]]});
L('flood','titans',6.8,8.1,{sh:-0.4,i:.4,pal:PAL.sea,con:1.1,cam:[[6.8,.5,.35,1.2],[8.1,.5,.55,1.3]]});
L('flood','heap',7.7,9.3,{sh:-0.4,i:.4,pal:PAL.sea,cam:[[7.7,.5,.45,1.1],[9.3,.5,.75,1.2]]});
L('flood','ark',8.9,12.7,{sh:-0.5,i:.7,pal:PAL.sea,cam:[[8.9,.5,.16,1.0],[12.7,.5,.88,1.05]]});
L('flood','calm',12.2,14.0,{sh:-0.4,i:.7,pal:PAL.storm,cam:[[12.2,.55,.2,1.0],[14,.5,.7,1.05]]});
L('flood','city',13.6,16.2,{sh:-0.5,i:.5,pal:PAL.storm,cam:[[13.6,.5,.2,1.0],[16.2,.5,.85,1.05]]});
L('flood','world',15.7,18.4,{sh:-0.4,i:.6,pal:PAL.sea2,cam:[[15.7,.45,.14,1.0],[18.4,.45,.7,1.04]]});
L('flood','flood',17.9,22.6,{i:.6,pal:PAL.sea2,cam:[[17.9,.5,.2,1.0],[22.6,.5,.62,1.04]]});
L('flood','ice',22.4,25.6,{sh:-0.5,i:.9,o:.7,pal:PAL.pit,cam:[[22.4,.5,.2,1.5],[25.6,.45,.42,1.08]]});
L('flood','azazel',23.6,25.5,{sh:-0.45,i:.5,o:.5,pal:[hex('#0A0504'),hex('#96704F')],cam:[[23.6,.46,.5,.5],[25.5,.46,.52,.6]],m:[[23.6,.42,.4,1.02],[25.5,.5,.5,1.06]],f:[.06,.05,.06,.05],at:.7});
L('flood','orion',24.9,26.7,{sh:-0.4,i:.8,o:.6,pal:[hex('#E7DFC9'),hex('#000000')],mode:1,con:1.35,bri:-.14,at:.33,up:1,f:[.14,.1,.14,.1],cam:[[24.9,.46,.35,.52],[26.7,.46,.45,.66]],m:[[24.9,.42,.4,.95],[26.7,.42,.46,1.05]]});
L('flood','nightsea',26.0,28.6,{sh:-0.5,i:.7,pal:PAL.storm,cam:[[26,.5,.2,1.0],[28.6,.5,.85,1.05]]});
L('flood','dove',28.1,30.2,{sh:-0.4,i:.7,o:.9,pal:PAL.dawn,cam:[[28.1,.5,.16,1.0],[30.2,.5,.7,1.04]]});

/* ground colour, chapter by chapter */
const BG=[['top',0,'#0C0D12'],['top',1.3,'#0C0D12'],['top',1.95,'#E5DECE'],['before',15.2,'#E5DECE'],['heaven',0,'#EDE7D8'],['heaven',1.9,'#EDE7D8'],['heaven',2.5,'#0B0D15'],['rebellion',0,'#0D0B0F'],['rebellion',18,'#0C0A0D'],['oath',0,'#10151C'],['gifts',3,'#140D08'],['gifts',3.5,'#050302'],['gifts',7.2,'#050302'],['gifts',8,'#140D08'],['giants',2.2,'#1A120A'],['giants',2.85,'#E6D3AE'],['giants',12,'#E6D3AE'],['giants',12.6,'#1A120A'],['bloods',2.8,'#140C0A'],['bloods',3.4,'#E8DFCD'],['bloods',15.6,'#E8DFCD'],['bloods',16.3,'#0E131A'],['bloods',18.5,'#0E131A'],['bloods',19.1,'#050505'],['bloods',20.6,'#050505'],['vaults',0,'#0B0F0C'],['vaults',20,'#030403'],['flood',0,'#07110F'],['flood',22,'#050607'],['flood',28.4,'#0B0E10'],['flood',29.5,'#E5DECE'],['flood',33,'#E5DECE']].map(([c,s,h])=>({c,s,h:hex(h)}));

const START={};/* chapter starts, in screens, filled by layout */
function ground(S){let p=BG[0],n=null;for(const b of BG){const g=START[b.c]+b.s;if(g<=S)p=b;else{n=b;break}}if(!n)return p.h;const a=START[p.c]+p.s,t=cl((S-a)/(START[n.c]+n.s-a));return p.h.map((v,i)=>mix(v,n.h[i],t))}

/* special cameras ------------------------------------------------------------------------------------------- */
const RC=[.472,.445],RR=i=>.078+i*.038;/* centre and ring radii of the heavenly rose, as fractions of the plate width */
const RING={x:0,y:0,w:0,i:0,on:false};
const CAM={
  rings(l,s,x){const W=E.W,H=E.H,m=Math.min(W*(E.small?1:.62),H*(E.small?.6:1)),at=q=>m*.37/RR(cl(q,0,8));
    const q=(s-2.6)/1.06-.35;let w=Math.exp(mix(Math.log(at(Math.floor(q))),Math.log(at(Math.floor(q)+1)),ss(.25,1,q-Math.floor(q))));
    const last=ss(8.6,9.4,q);w=mix(w,m*.94/(RR(8)*2.05),last);const cx=E.small?W*.5:W*mix(.64,.6,last),cy=E.small?H*.36:H*.5;
    RING.x=cx;RING.y=cy;RING.w=w;RING.i=cl(Math.floor(q+.3),0,9);RING.on=s>2.35&&s<13;const h=w*x.h/x.w;return[cx-RC[0]*w,cy-RC[1]*h,w,h]},
  scale(l,s,x){const W=E.W,H=E.H,T=[[.5703,.8473,.036,.4],[.6345,.8136,.118,.5],[.727,.787,.177,.56],[.8436,.7504,.273,.64],[.43,.49,.93,.94],[.43,.49,.93,.118]];
    const q=cl((s-4.75)/1.1,0,5),i=Math.min(4,Math.floor(q)),t=ss(.35,1,q-i),a=T[i],b=T[i+1],u=E.small?.56:1;const hh=k=>H*k[3]*u/k[2];const h=Math.exp(mix(Math.log(hh(a)),Math.log(hh(b)),t)),w=h*x.w/x.h;
    const cx=mix(a[0],b[0],t),cy=mix(a[1],b[1],t),last=i===4?t:0;const X=E.small?W*.5:W*mix(i===3||i===4?mix(.64,.66,t):.66,.72,last),Y=E.small?mix(H*.36,H*.6,last):mix(H*.52,H*.955,last);
    return[X-cx*w,Y-cy*h,w,h,last,q]}
};
const NINE=['prison','well','tower','saw','bridge','prison','well','tower','saw'],NF=[[.5,.56],[.5,.5],[.5,.45],[.52,.48],[.5,.5]];

function cover(l,s,x){const cam=E.small&&l.m?l.m:l.cam;const a=[0,1,2,3].map(j=>j?kf(cam.map(c=>[c[0],c[j]]),s,1):0);const z=a[3]*(E.small&&!l.m?1.16:1);
  const k=Math.max(E.W/x.w,E.H/x.h)*z,w=x.w*k,h=x.h*k;let X=E.W/2-a[1]*w,Y=E.H/2-a[2]*h;X=w>=E.W?cl(X,E.W-w,0):(l.at&&!E.small?E.W*l.at-w/2:(E.W-w)/2);Y=h>=E.H?cl(Y,E.H-h,0):(E.H-h)/2;return[X,Y,w,h]}

const ST={};/* live state shared with the page: lamp, flood level, tones */
ST.tone={ink:PAL.cover[0],paper:PAL.cover[1],on:0};ST.lamp=null;ST.level=2;

function draw(S,list){E.begin();const bg=ground(S),go=[];ST.tone.on=0;ST.tone.any=0;let from=-1;
  /* work out what shows first, so a plate hidden behind another is never printed */
  for(const l of LAY){const s=S-START[l.c];if(s<l.a-2.4||s>l.b+.7)continue;
    if(l.fn==='fall9'){go.push({l,s});if(s>l.a+.8&&s<l.a+8)from=go.length-1;continue}
    if(l.paint){if(l.need)l.need.forEach(k=>E.tex(k));if(s<l.a||s>l.b)continue;let X=l.i?ss(l.a,l.a+l.i,s):1;if(l.o)X=Math.min(X,1-ss(l.b-l.o,l.b,s));if(X<=0)continue;go.push({l,s,X});if(X>=1&&l.solid)from=go.length-1;continue}
    const x=E.tex(E.small&&l.km?l.km:l.k);if(!x||s<l.a||s>l.b)continue;let X=l.i?ss(l.a,l.a+l.i,s):1;if(l.o)X=Math.min(X,1-ss(l.b-l.o,l.b,s));X=Math.min(X,ss(0,.7,E.t-x.born)||0);if(X<=0)continue;
    const r=l.fn?CAM[l.fn](l,s,x):cover(l,s,x);go.push({l,s,x,X,r});
    if(X>=1&&!l.mode&&!l.f&&r[0]<=0&&r[1]<=0&&r[0]+r[2]>=E.W&&r[1]+r[3]>=E.H)from=go.length-1}
  if(from<0)E.paper(bg,1);
  for(let i=Math.max(0,from);i<go.length;i++){const {l,s,x,X,r}=go[i];if(l.fn==='fall9'){fall9(l,s);continue}
    if(l.paint){l.paint(s,X,l);ST.tone.any=Math.max(ST.tone.any,X);if(X>.45){ST.tone.ink=l.pal[0];ST.tone.paper=l.pal[1];ST.tone.on=1}continue}
    const o={ink:l.pal[0],paper:l.pal[1],a:1,r:X,k:l.con||1,b:l.bri||0,seed:l.seed,mode:l.mode,f:l.f};
    if(l.fn==='scale'){const mag=r[3]/x.h*E.D;o.k=mag>1.4?Math.min(4,1+mag*.7):1.2;if(r[4]>0){const lh=r[3];for(let i=14;i>0;i--){const a=ss(0,1,r[4]*1.9-i*.055);if(a>0&&r[1]-lh*i+lh>0)E.plate(x,[r[0],r[1]-lh*i,r[2],lh],Object.assign({},o,{a:.85*a}))}}}
    if(l.up)E.plate(x,[r[0]+r[2],r[1]+r[3],-r[2],-r[3]],o);else E.plate(x,r,o);ST.tone.any=Math.max(ST.tone.any,X);if(!l.mode&&X>.45){ST.tone.ink=l.pal[0];ST.tone.paper=l.pal[1];ST.tone.on=1}}
  /* stars, rain, silt */
  const R=S-START.rebellion,F=S-START.flood,O=S-START.oath,V=S-START.vaults;
  if(R>10.6&&R<14.4)E.slivers(0,E.small?420:900,cl((R-11.5)/2.2),[.95,.93,.86]);
  if(O>13.4&&O<15.6)E.slivers(0,500,0,[.95,.94,.88]);if(F>24.3&&F<26.4)E.slivers(0,E.small?350:700,0,[.95,.93,.86]);
  if(F>12.9&&F<21.3){const a=ss(13,14.2,F)*(1-ss(20.6,21.5,F));E.slivers(1,E.small?360:820,a*.75,[.82,.9,.9])}
  if(F>14.8&&F<22.9){const y=kf([[15.1,1.08],[15.7,.94],[16.5,.8],[17.5,.58],[18.5,.36],[19.4,.12],[20.3,.04],[21.1,-.25],[22.9,-.4]],F,1);ST.level=y;const d=ss(20.7,21.9,F)*1.2,up=1-ss(21.9,22.7,F);if(up>.01)E.water(y*E.H,PAL.sea2[0],PAL.sea2[1].map(v=>v*mix(.86,.2,ss(20.5,22,F))),.55*up,d*up);if(F>20.8)E.slivers(2,220,ss(20.8,21.6,F)*(1-ss(22.5,22.9,F))*.7,[.6,.75,.74])}else ST.level=F>22.5?-1:2;
  if(F>22.1&&F<25.2)E.slivers(2,160,ss(22.3,23.1,F)*(1-ss(24.5,25.1,F)),[.9,.42,.2]);if(V>11.6&&V<21.4)E.slivers(3,180,.5,[.7,.78,.66]);
  for(const f of FX)f(S,bg);
  if(ST.lamp)ST.lamp.draw();
  /* the blank left for words */
  if(ST.level<1.2&&F>15&&F<23)ST.tone.any=1;for(const w of list){const a=w.a*ST.tone.any;if(a>.02)E.wash(w.r,(w.dk?(ST.tone.on?ST.tone.paper:bg):(ST.tone.on?ST.tone.ink:bg)).map(v=>v*(w.dk?.95:1)),a,w.d)}
  E.grain()}

/* falling through nine vaults: each prison opens inside the last */
function fall9(l,s){const q=(s-11.35)/1.02;ST.vault=q;if(s<l.a||s>l.b){if(s>l.a-2)E.tex(NINE[0]);return}const i=cl(Math.floor(q),0,8),u=q-i;
  for(let j=i;j<=Math.min(8,i+1);j++){const x=E.tex(NINE[j]);if(!x)continue;const v=u-(j-i),z=Math.exp(v*1.15+.22);const X=j===i?(j===0?ss(-.15,.4,q):1):ss(-.42,-.02,v);if(X<=0)continue;ST.tone.any=1;
    const k=Math.max(E.W/x.w,E.H/x.h)*z,w=x.w*k,h=x.h*k,f=NF[j%5],fl=j>4;const dim=1.12-j*.075,fade=1-ss(8.1,8.75,q);
    const ink=PAL.deep[0],pa=PAL.deep[1].map((c,n)=>c*dim*(n===0?1-j*.03:1));E.plate(x,[E.W/2-(fl?1-f[0]:f[0])*w+(fl?w:0),E.H/2-f[1]*h,fl?-w:w,h],{ink,paper:pa,a:fade,r:X,k:1.32,b:.02,seed:j*3,f:j>i?[.3,.3,.3,.3]:null});ST.tone.ink=ink;ST.tone.paper=pa;ST.tone.on=fade>.4?1:0}}
