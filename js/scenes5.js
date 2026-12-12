'use strict';
/* Part five: where every plate sits, and the scenes that change pictures as you go. */
Object.assign(PAL,Object.fromEntries(Object.entries({
  end5:['#0B0A0C','#958C84'],feast5:['#160D08','#E6C08E'],plain5:['#15130F','#DFD6C0'],water5:['#070B10','#A9BAC2'],bind5:['#0D0806','#C9A084'],fam5:['#1A1710','#E4DABD'],gate5:['#0A090C','#A59C98'],
  king5:['#150F0A','#E2C79B'],four5:['#0E1113','#BFCAC6'],chair5:['#0B0B10','#C6C2CC'],crowd5:['#171008','#E9CF9C'],wolf5:['#100C0A','#DECBB0'],port5:['#14110E','#DCD2BE'],
  isle5:['#060A10','#93A8B6'],purple5:['#170A14','#DDBBC4'],rome5:['#17120C','#E3D1AC'],burn5:['#140604','#E8995F'],oath5:['#1A120C','#E9D6B2'],
  heav5:['#191A22','#EFEAE0'],horse5:['#14110E','#E3DACA'],pit5:['#0A0807','#C4AE98'],calm5:['#13161A','#DADCD3'],wakes:['#0A0E16','#A9B8C6'],
  green5:['#10160F','#D3DDC0'],field5:['#14160F','#DDD9B8'],gold5:['#1C1609','#F4E4B6'],dawn5:['#20190E','#F8EDD2']
}).map(([k,v])=>[k,v.map(hex)])));
/* a tall print standing on the right, panned slowly from top to bottom */
const side5=(c,k,a,b,pal,y0=.1,y1=.9,o={})=>L(c,k,a,b,Object.assign({i:.5,pal:PAL[pal],con:1.15,at:.72,f:[.04,.02,.04,.02],cam:[[a,.5,y0,.46],[b,.5,y1,.46]],m:[[a,.5,y0,1.0],[b,.5,y1,1.0]]},o));

L('five','wrath',-1.2,3.0,{i:1.2,pal:PAL.end5,con:1.25,cam:[[-1.2,.5,.2,1.04],[3,.5,.7,1.14]]});
L('days','jerus',-.5,2.05,{i:.8,pal:PAL.plain5,con:1.2,cam:[[-.5,.5,.3,1.04],[2,.45,.5,1.14]]});
L('days','belsh',1.7,5.8,{i:.5,o:.4,pal:PAL.feast5,con:1.2,cam:[[1.7,.4,.5,1.04],[5.8,.62,.75,1.5]]});
L('days','scribe',12.5,14.1,{i:.5,pal:PAL.plain5,con:1.15,cam:[[12.5,.5,.3,1.0],[14.1,.5,.7,1.04]]});
L('days','azazel',13.7,15.3,{i:.5,pal:PAL.bind5,con:1.15,at:.3,f:[.04,.03,.04,.03],cam:[[13.7,.5,.1,.5],[15.3,.5,.6,.5]],m:[[13.7,.5,.2,1.0],[15.3,.5,.5,1.0]]});
L('days','noahtree',14.9,16.45,{i:.5,pal:PAL.fam5,con:1.15,cam:[[14.9,.5,.15,1.0],[16.4,.5,.5,1.03]]});
L('days','prison',16.1,20,{i:.5,pal:PAL.gate5,con:1.15,cam:[[16.1,.4,.4,1.04],[20,.55,.55,1.2]]});
L('idol','prison',-1.5,.85,{i:0,pal:PAL.gate5,con:1.15,cam:[[-1.5,.52,.52,1.16],[1.1,.6,.6,1.26]]});
side5('idol','idol1',.3,2.35,'king5',.12,.5);
L('idol','wallwr',1.75,4.7,{i:.5,o:.5,pal:PAL.king5,con:1.15,cam:[[2,.5,.2,1.0],[4.7,.5,.7,1.04]]});
L('idol','fourbe',11.95,14.8,{i:.6,pal:PAL.four5,con:1.15,cam:[[11.9,.35,.4,1.04],[14.8,.65,.6,1.2]]});
side5('idol','miller',14.1,19,'king5',.02,.62);
L('heir','council',-1.5,3.7,{i:0,o:.5,pal:PAL.chair5,con:1.15,cam:[[-1.5,.5,.2,1.0],[3.7,.5,.75,1.05]]});
L('heir','sunrays',11.65,13.5,{i:.5,pal:PAL.crowd5,con:1.15,cam:[[11.6,.4,.4,1.04],[13.5,.6,.6,1.16]]});
L('heir','beasts',12.95,14.75,{i:.5,pal:PAL.wolf5,con:1.15,cam:[[13.1,.5,.55,1.0],[14.7,.5,.85,1.03]]});
L('heir','works',14.15,16.1,{i:.5,pal:PAL.fam5,con:1.15,cam:[[14.3,.5,.4,1.0],[16.1,.5,.85,1.05]]});
L('heir','carc3',15.45,17.4,{i:.5,pal:PAL.gate5,con:1.15,cam:[[15.7,.5,.3,1.0],[17.4,.5,.6,1.04]]});
L('heir','city',16.7,21.5,{i:.5,pal:PAL.rome5,cam:[[16.9,.5,.9,1.0],[21.5,.5,.5,1.03]]});
L('harlot','calm',-.5,2.05,{i:.5,pal:PAL.isle5,cam:[[-.5,.5,.2,1.0],[2,.5,.6,1.04]]});
side5('harlot','harlot',1.65,3.3,'purple5',.35,.75);
L('harlot','vacci',2.95,4.55,{i:.5,pal:PAL.rome5,con:1.15,cam:[[2.9,.4,.45,1.04],[4.5,.6,.6,1.18]]});
L('harlot','grand',4.2,5.75,{i:.5,pal:PAL.fam5,con:1.15,cam:[[4.2,.6,.4,1.04],[5.7,.5,.5,1.2]]});
L('harlot','belsh',5.4,7.2,{i:.5,o:.5,pal:PAL.purple5,con:1.2,cam:[[5.4,.6,.6,1.5],[7.2,.4,.7,1.7]]});
L('harlot','fallbab',12.0,13.6,{i:.6,pal:PAL.burn5,con:1.2,cam:[[12,.5,.35,1.04],[13.6,.55,.5,1.16]]});
L('harlot','isbab',13.2,18.6,{i:.5,pal:PAL.burn5,con:1.15,cam:[[13.2,.4,.5,1.04],[18.6,.6,.5,1.3]]});
L('sevenyr','scribe',-.5,2.5,{i:.6,o:.5,pal:PAL.plain5,con:1.15,cam:[[-.5,.5,.7,1.0],[2.5,.6,.3,1.1]]});
L('sevenyr','beasts',10.25,11.95,{i:.6,pal:PAL.wolf5,con:1.15,cam:[[10.2,.5,.95,1.0],[12,.5,.6,1.04]]});
L('sevenyr','emerald',12.7,14.5,{i:.5,o:.5,pal:PAL.rome5,con:1.15,cam:[[12.7,.5,.4,1.0],[14.5,.5,.5,1.1]]});
L('sevenyr','lod2',19.4,23.8,{i:.6,pal:PAL.oath5,con:1.15,cam:[[19.4,.4,.5,1.04],[23.8,.65,.5,1.3]]});
L('seals','crowns',-.5,2.05,{i:.5,pal:PAL.heav5,cam:[[-.5,.5,.2,1.0],[2,.5,.6,1.04]]});
L('seals','choir',1.7,3.7,{i:.5,o:.5,pal:PAL.heav5,cam:[[1.7,.5,.8,1.0],[3.7,.5,.3,1.03]]});
side5('seals','trumps',12.3,13.95,'horse5',.1,.75);
side5('seals','pitkey',13.5,15.15,'pit5',.95,.6);
L('seals','rise',14.85,16.3,{i:.5,pal:PAL.pit5,cam:[[14.8,.5,.5,1.0],[16.3,.5,.2,1.04]]});
L('seals','light',15.9,20,{i:.5,pal:PAL.calm5,cam:[[15.9,.5,.7,1.0],[20,.5,.3,1.04]]});
L('everend','light',-1.5,1.85,{i:0,pal:PAL.calm5,cam:[[-1.5,.5,.4,1.02],[1.8,.5,.25,1.06]]});
side5('everend','miller',1.5,3.4,'fam5',.1,.5,{o:.4});
L('everend','scribe',10.75,12.2,{i:.5,pal:PAL.plain5,con:1.15,cam:[[10.7,.5,.5,1.0],[12.2,.6,.8,1.08]]});
L('everend','crowns',11.85,13.35,{i:.5,pal:PAL.heav5,cam:[[11.8,.5,.1,1.0],[13.3,.5,.4,1.03]]});
L('everend','peer',13.0,18.2,{i:.5,pal:PAL.wakes,cam:[[13,.5,.7,1.0],[18.2,.5,.35,1.05]]});
L('embers','dove',-.5,2.4,{i:.6,o:.5,pal:PAL.water5,cam:[[-.5,.5,.2,1.0],[2.4,.5,.6,1.04]]});
L('embers','afterr',10.45,17,{i:.6,pal:PAL.green5,con:1.15,cam:[[10.4,.1,.35,1.0],[17,.5,.75,1.04]]});
L('arma','hebron',-.5,2.1,{i:.6,pal:PAL.field5,con:1.15,cam:[[-.5,.45,.4,1.04],[2.1,.55,.6,1.16]]});
L('arma','battle',1.75,3.3,{i:.5,pal:PAL.burn5,cam:[[1.7,.4,.4,1.06],[3.3,.6,.6,1.2]]});
L('arma','lastj',2.95,6.0,{i:.5,o:.5,pal:PAL.gold5,con:1.15,cam:[[2.9,.5,.2,1.04],[6,.5,.6,1.3]]});
L('arma','cast',12.0,13.5,{i:.5,pal:PAL.chair5,cam:[[12,.5,.2,1.0],[13.5,.5,.7,1.04]]});
L('arma','tongues',13.15,14.6,{i:.5,pal:PAL.plain5,cam:[[13.1,.5,.3,1.0],[14.6,.5,.7,1.04]]});
side5('arma','behem',14.25,15.75,'plain5',.35,.8);
L('arma','light',15.4,20,{i:.5,pal:PAL.dawn5,cam:[[15.4,.5,.6,1.0],[20,.5,.25,1.04]]});
L('open5','light',-1.5,2.0,{i:0,pal:PAL.dawn5,cam:[[-1.5,.5,.45,1.01],[2,.5,.2,1.05]]});
L('open5','heavenpl',1.65,7.0,{i:.6,pal:PAL.gold5,con:1.15,cam:[[1.6,.15,.4,1.7],[4.2,.5,.5,1.35],[7,.85,.55,1.6]]});
L('open5','adamcalls',6.5,8.2,{i:.5,pal:PAL.fam5,con:1.15,cam:[[6.5,.5,.2,1.0],[8.2,.5,.6,1.04]]});
L('open5','heavenpl',7.8,9.6,{i:.5,o:.5,pal:PAL.dawn5,con:1.1,cam:[[7.8,.6,.5,1.3],[9.6,.5,.45,1.02]]});
L('open5','rosa',9.0,15.2,{i:.7,pal:PAL.heav,con:1.2,f:[.1,.08,.1,.08],at:.66,cam:[[9.4,.5,.45,.6],[15.2,.5,.45,.74]],m:[[9.4,.5,.45,1.0],[15.2,.5,.45,1.15]]});

[['five',-.9,'#E5DECE'],['five',.1,'#120605'],['days',5.5,'#160D08'],['days',6,'#E8DFCB'],['days',12.6,'#E8DFCB'],['days',13.1,'#15130F'],['days',13.9,'#0D0806'],['idol',-.5,'#150F0A'],['idol',4.4,'#150F0A'],['idol',13.6,'#150F0A'],['idol',4.9,'#0C0A09'],['heir',3.5,'#0B0B10'],['harlot',1.8,'#170A14'],['harlot',7,'#170A14'],['harlot',7.5,'#EBDDCB'],['harlot',12,'#EBDDCB'],['harlot',12.5,'#140604'],
 ['sevenyr',2.4,'#0B0D14'],['sevenyr',14.3,'#17120C'],['sevenyr',14.8,'#EADFC8'],['sevenyr',19.4,'#EADFC8'],['sevenyr',19.9,'#1A120C'],['seals',3.6,'#0B0A0A'],['seals',13.5,'#0A0807'],['everend',1.7,'#13120E'],['everend',3.4,'#0E0D0B'],['embers',2.4,'#0B0A0C'],['arma',5.9,'#0C0E10'],['arma',14.5,'#15130F'],['open5',8.6,'#20190E'],['open5',9.2,'#0B0D15'],['circle5',0,'#0B0D15'],['circle5',9.2,'#0B0D15'],['circle5',9.9,'#E5DECE']
].forEach(([c,s,h])=>BG.push({c,s,h:hex(h)}));
PALE2.push(['days',5.7,12.8],['harlot',7.2,12.2],['sevenyr',14.5,19.6],['circle5',9.5,99]);
light('days','#E8DFCB',5.45,12.85);dark('idol','#0C0A09',4.35,12.3);light('harlot','#EBDDCB',6.85,12.3);dark('sevenyr','#0B0D14',2.15,10.6);dark('sevenyr','#100C0A',11.35,13.15);light('sevenyr','#EADFC8',14.15,19.8);dark('arma','#0C0E10',5.6,12.35);dark('circle5','#0B0D15',-.4,9.75);

/* a reel: one picture after another on the right, each with its own framing. frame: plate, centre x, centre y, height in screens, palette */
const reel5=(st,step,bg,F,o={})=>(s,X)=>{const W=E.W,H=E.H,sm=E.small,q=(s-st)/step-(o.off||.1),Q5=cl(q,0,F.length-1),i=Math.min(F.length-2,Math.floor(Q5)),j=i+1,t=ss(.28,.72,Q5-i);veil(hex(bg),X);
  const at=(f,a,g)=>{if(!f[0]||a<=0)return;const x=E.tex(f[0]);if(!x)return;const wide=x.w>x.h,h=sm?(wide?Math.max(W*1.02*x.h/x.w,H*.4):H*.6)*f[3]:H*f[3]*(wide?.86:1.02),w=h*x.w/x.h,cx=sm?W*.5:W*(wide?.71:.73),cy=sm?H*.32:H*.5,p=PAL[f[4]||'port5'];
    E.plate(x,[cx-f[1]*w,cy-f[2]*h,w,h],{ink:p[0],paper:p[1],a:X*a,r:1,k:1.14,f:sm?[.02,.03,.02,.16]:wide?[.2,.03,.02,.03]:[.05,.03,.04,.03],seed:g})};
  const A=F[i],B=F[j];E.tex((F[Math.min(F.length-1,j+1)]||[])[0]||A[0]||B[0]);
  if(A[0]&&A[0]===B[0])at([A[0],mix(A[1],B[1],t),mix(A[2],B[2],t),lmix(A[3],B[3],t),A[4]],1,i);else{at(A,1-ss(0,.7,t),i);at(B,ss(.3,1,t),j)}};
const addreel=(c,a,b,st,step,bg,F,o)=>L(c,null,a,b,{paint:reel5(st,step,bg,F,o),need:[...new Set(F.map(f=>f[0]).filter(Boolean))],i:.6,o:.5,pal:[hex(bg),PAL.port5[1]],solid:1});
addreel('heir',3.25,12.1,3.7,1.28,'#0B0B10',[['nimrod',.5,.42,1.1,'fam5'],['nebuch',.5,.5,1.12,'bind5'],['alexan',.5,.5,1.02,'port5'],['caesar',.5,.45,1.06,'port5'],['napol',.5,.45,1.06,'port5'],[null]]);
addreel('seals',3.3,12.75,3.7,1.17,'#0B0A0A',[['horse4',.76,.31,1.9,'horse5'],['horse4',.62,.34,1.9,'horse5'],['horse4',.46,.46,1.9,'horse5'],['pale',.5,.5,1.06,'pit5'],['seal6',.5,.22,1.7,'horse5'],['seal6',.5,.74,1.7,'horse5'],[null]]);
addreel('everend',2.9,11.2,3.3,1.18,'#0E0D0B',DATES5.map(d=>[({bigflood:'deluge',sabbsky:'flam'})[d[1]]||d[1],.5,d[1]==='miller'?.32:.5,d[1]==='miller'?1.5:1.06,({drybon:'pit5',bigflood:'water5',sabbz:'port5',miller:'fam5',sabbsky:'fam5',sunstone:'fam5'})[d[1]]]));
addreel('embers',2.0,10.9,2.4,1.27,'#0B0A0C',OTHERS.map(d=>[d[0],.5,.5,1.06,({ragna:'four5',wrath:'burn5',kalki:'crowd5',jerus:'rome5',sunstone:'fam5',zodiac:'port5'})[d[0]]]));

FX.push(S=>{const I=S-START.idol,Y=S-START.sevenyr,A=S-START.arma,R=S-START.circle5,n=E.small?220:460;if((I>4.7&&I<12)||(Y>2.5&&Y<10.3)||(A>6&&A<12)||(R>0&&R<9.2))E.slivers(0,n,0,[.92,.9,.84])});

{const o=[...document.querySelectorAll('.ch')].map(c=>c.id);LAY.sort((p,q)=>o.indexOf(p.c)-o.indexOf(q.c)||p.a-q.a)}
