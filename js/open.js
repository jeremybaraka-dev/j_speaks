'use strict';
/* The opening. He is looking at you through the clouds. Scroll, or press a button, and you go past the clouds and into his eye:
   the painting turns to ink on the way, and the light in his pupil opens out into the first page. */
const PK={w:1672,h:941,lx:838.9,ly:346.9,/* the light */px:831.9,py:348.9,/* the pupil */ix:832.2,iy:350.6,t0:0,mx:0,my:0,ux:0,uy:0};
{const c=Q('.cover'),sky=el('div','');sky.id='clouds';sky.setAttribute('aria-hidden','true');const im=el('img','base');im.src='img/peek.webp';im.alt='';im.decoding='async';sky.append(im);
  PK.puffs=[['cloud3',.50,.03,.86,1.35,0,-1.1,.0],['cloud1',.20,.36,.62,1.75,-1.15,.1,.35],['cloud2',.82,.34,.60,1.8,1.15,.05,.55],['cloud1',.96,.80,.58,2.3,1.2,.7,.15],['cloud2',.03,.86,.56,2.2,-1.2,.7,.75],['cloud4',.5,.93,1.3,1.5,0,1.1,.5]].map(p=>{const e=el('img','puff');e.src='img/'+p[0]+'.webp';e.alt='';e.decoding='async';sky.append(e);return{e,x:p[1],y:p[2],w:p[3],z:p[4],dx:p[5],dy:p[6],ph:p[7]}});
  const g=svg('svg',{id:'iris','aria-hidden':'true'}),q=svg('g',{});let d='';for(let i=0;i<380;i++){const a=i/380*Math.PI*2,r0=6.8+((i*7)%11)*.22,r1=11+((i*13)%17)*.5,w=((i*5)%7-3)*.01;d+=`M${(Math.cos(a)*r0).toFixed(2)} ${(Math.sin(a)*r0).toFixed(2)}L${(Math.cos(a+w)*r1).toFixed(2)} ${(Math.sin(a+w)*r1).toFixed(2)}`}
  q.append(svg('path',{d,stroke:'#0C0D12','stroke-width':.085,fill:'none','stroke-linecap':'round'}),svg('circle',{r:6.7,fill:'#0C0D12'}));const lt=svg('circle',{cx:PK.lx-PK.px,cy:PK.ly-PK.py,r:2.15,fill:'#E5DECE'});q.append(lt);g.append(q);c.prepend(sky,g);Object.assign(PK,{sky,im,svg:g,iris:q,lines:q.firstChild,shown:0});
  addEventListener('pointermove',e=>{PK.mx=e.clientX/innerWidth-.5;PK.my=e.clientY/innerHeight-.5},{passive:true})}
/* where the picture is, for a given place on the page */
function peekAt(s){const W=E.W,H=U,sm=E.small,f=PK,p=cl(s/1.42),ex=W*.5,fx=f.lx/f.w,fy=f.ly/f.h;
  /* his hand rests just above the title, whatever the window */
  if(f.W!==W||f.H!==H){f.W=W;f.H=H;f.top=Q('.cover h1').offsetTop||H*.64}const fit=y=>Math.max(ex/(fx*f.w),(W-ex)/((1-fx)*f.w),y/(fy*f.h),sm?0:(H-y)/((1-fy)*f.h))*1.025;let ey=H*.3,k0=fit(ey);for(let i=0;i<3;i++){ey=cl(f.top-236*k0+(sm?14:10),H*.17,H*.42);k0=fit(ey)}
  const breathe=E.quiet?0:.006*Math.sin(E.t*.5),z=Math.exp(6.35*Math.pow(p,1.18))*(1+breathe*(1-p)),k=k0*z,t=ss(0,.55,p),far=1-ss(0,.3,p),cx=mix(ex,W/2,t)+PK.ux*-10*far,cy=mix(ey,H/2,t)+PK.uy*-7*far;return{p,z,k,k0,cx,cy,x:cx-f.lx*k,y:cy-f.ly*k}}
function peekPaint(s,X){const o=PK.o||peekAt(s),x=E.tex('peek'),P=PAL.open;E.paper(P[1],1);if(!x||o.z>170)return;E.plate(x,[o.x,o.y,PK.w*o.k,PK.h*o.k],{ink:P[0],paper:P[1],a:1-ss(60,150,o.z),r:1,k:1.2,b:.04})}
PAL.open=['#0C0D12','#E5DECE'].map(hex);
{const i=LAY.findIndex(l=>l.c==='top');if(i>=0)LAY.splice(i,1);LAY.unshift({c:'top',k:null,a:-2,b:2.6,i:0,o:0,pal:PAL.open,seed:0,solid:1,paint:peekPaint,need:['peek']})}
ON.live.push(()=>S<1.7);
ON.scenes.push(()=>{const a=S;if(a>3){if(PK.sky.style.display!=='none')PK.sky.style.display=PK.svg.style.display='none';return}PK.sky.style.display=PK.svg.style.display='';
  PK.ux+=(PK.mx-PK.ux)*.05;PK.uy+=(PK.my-PK.uy)*.05;const o=PK.o=peekAt(a),W=E.W,H=U,sm=E.small,ready=PK.im.complete;if(ready&&!PK.t0){PK.t0=E.t;document.body.classList.add('skyon')}
  /* the clouds draw back when the page opens */
  const r=E.quiet?1:PK.t0?1-Math.pow(1-cl((E.t-PK.t0-.35)/3.6),3):0,ink=ss(1.9,5.2,o.z);PK.im.style.transform=`translate(${o.x.toFixed(2)}px,${o.y.toFixed(2)}px) scale(${o.k.toFixed(4)})`;
  PK.sky.style.opacity=(1-ink).toFixed(3);PK.sky.style.visibility=ink>=1?'hidden':'';
  if(ink<1)PK.puffs.forEach((c,i)=>{const zz=Math.pow(o.z,c.z),base=Math.max(W,H*1.5),w=base*c.w*(sm?1.1:1),ox=(c.x-.5)*base*(sm?.62:1),oy=c.y*H-o.cy*(1-o.p)-H*.5*o.p,shut=1-r,side=c.dx,dr=E.quiet?0:Math.sin(E.t*.16+c.ph*9)*14;
    /* closed: they sit over his face. open: at their own place. entering: they go past you */
    const x=o.cx+(mix(ox,ox*.16,shut)+dr-PK.ux*26*c.z)*zz,y=o.cy+(mix(oy,i===5?oy:oy*.3+H*.03*(i-2),shut)-PK.uy*16*c.z)*zz,q=w/ (c.e.naturalWidth||900)*zz*(1+shut*.25);c.e.style.transform=`translate(${x.toFixed(1)}px,${y.toFixed(1)}px) scale(${q.toFixed(4)}) translate(-50%,-50%)`;c.e.style.opacity=(mix(i===5?1:i===0?.0:i<3?.0:.96,1,shut)*(1-ss(2.4,4.2,zz))).toFixed(3)});
  /* close to, the iris is drawn line by line, and the light is a clean circle */
  const v=ss(13,30,o.z)*(1-ss(1.36,1.5,a));PK.svg.style.opacity=v;if(v>0)PK.iris.setAttribute('transform',`translate(${(o.x+PK.px*o.k).toFixed(2)} ${(o.y+PK.py*o.k).toFixed(2)}) scale(${o.k.toFixed(3)})`);
  const t=1-ss(.03,.2,o.p);for(const e of PK.words||(PK.words=[Q('.cover h1'),Q('.coverfoot')])){e.style.opacity=t;e.style.transform=o.p>0?`translateY(${(o.p*H*.9).toFixed(1)}px)`:'';e.style.visibility=t<=0?'hidden':''}});
Q('#goPart').addEventListener('click',()=>menu(true));
