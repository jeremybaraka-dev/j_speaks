'use strict';
/* A small WebGL2 printing press. It draws old engravings as ink on paper: each plate is a grey picture that the
   shader prints in two colours, inks in darkest line first, and dissolves into the next. Stars, rain and water are
   drawn as engraved lines too. */
const Q=s=>document.querySelector(s),QA=s=>[...document.querySelectorAll(s)];
const cl=(v,a=0,b=1)=>v<a?a:v>b?b:v,mix=(a,b,t)=>a+(b-a)*t,ss=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)};
const hex=h=>[1,3,5].map(i=>parseInt(h.substr(i,2),16)/255);
/* keyframes: a number, or [[s,v],...]; lin keeps straight lines between keys */
function kf(k,s,lin){if(typeof k==='number')return k;const n=k.length;if(s<=k[0][0])return k[0][1];if(s>=k[n-1][0])return k[n-1][1];for(let i=1;i<n;i++)if(s<k[i][0]){let t=(s-k[i-1][0])/(k[i][0]-k[i-1][0]);if(!lin)t=t*t*(3-2*t);return mix(k[i-1][1],k[i][1],t)}}

/* pictures small enough to need only one size */
const ONE=new Set('afterr ascend earth earthm anima arkrain ataegg atlmap azazel bankrun bear behem belsh bigfish bosses brains castles chchoir chcut chryso coco conjur daumab deadsea deluge dendfac deuc fallbab flam flask1 flask2 flask3 flask4 flask5 fleet frankst frog geheim2 goya43 hands1 hands2 hands3 heavenpl hunefer idyl3 isis jamshid jerus khunlab lastj lawyers levi luxint marion matsya maya maze miller mutus napol nebuch nimhead ninurta northw oannes peek pome portico pressr prison proc1 proc2 proc3 proc4 proc5 proc6 ptolem pyrs pythag ragna rospil ruin saba sabbz salmon scape seal smokef southsea stone1 stone2 stone3 stone4 stone5 sunstone switchb tablet tauroc templej tiwan tonkin typhon vlad voyage vulture walnut weis wrath ymir yu zwheel'.split(' '));
const E={W:1,H:1,D:1,t:0,gl:null,ok:false,small:false,quiet:matchMedia('(prefers-reduced-motion: reduce)').matches,base:'img/'};
const cv=Q('#gl');

const VS=`#version 300 es
in vec2 p;uniform vec4 R;uniform vec2 V;uniform float Ro;out vec2 uv;out vec2 px;
void main(){uv=p;vec2 q=(p-.5)*R.zw;px=R.xy+R.zw*.5+vec2(q.x*cos(Ro)-q.y*sin(Ro),q.x*sin(Ro)+q.y*cos(Ro));gl_Position=vec4(px.x/V.x*2.-1.,1.-px.y/V.y*2.,0.,1.);}`;
const NOISE=`
float h1(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){return vn(p)*.55+vn(p*2.13+7.)*.3+vn(p*4.31+3.)*.15;}`;
const FS={
/* a plate */
plate:`#version 300 es
precision highp float;in vec2 uv;in vec2 px;out vec4 o;uniform sampler2D T;uniform vec3 I,P;uniform float A,X,K,B,t,S;uniform int M;uniform vec4 F;uniform vec2 Z;uniform vec4 L;uniform float N;${NOISE}
void main(){
 vec2 u=uv;float bt=floor(t*6.);u+=vec2(sin(uv.y*211.+bt*2.1+uv.x*37.),cos(uv.x*187.+bt*1.7+uv.y*41.))*Z*.5;
 float l=texture(T,u).r;l=cl(l);l=clamp((l-.5)*K+.5+B,0.,1.);
 float n=.5,r=1.;if(X<1.||F.x+F.y>0.){n=fb(uv*vec2(7.,8.)+S)*.62+l*.38;r=X<1.?smoothstep(n-.07,n+.07,X*1.16-.08):1.;}
 float f=1.;if(F.x>0.)f*=smoothstep(0.,F.x,uv.x+(n-.5)*F.x*.8);if(F.z>0.)f*=smoothstep(0.,F.z,1.-uv.x+(n-.5)*F.z*.8);if(F.y>0.)f*=smoothstep(0.,F.y,uv.y+(n-.5)*F.y*.8);if(F.w>0.)f*=smoothstep(0.,F.w,1.-uv.y+(n-.5)*F.w*.8);
 float a=A*r*f;vec3 c;
 if(M==1){c=I;a*=1.-l;}else if(M==2){c=P;a*=l;}else c=mix(I,P,l);
 if(L.z>0.){float d=length(px-L.xy)/L.z;float g=max(N,(1.-smoothstep(.15,1.,d+(vn(px*.013+t*.7)-.5)*.12))*L.w);c*=g;a*=smoothstep(0.,.02,g);}
 o=vec4(c*a,a);}`.replace('l=cl(l);',''),
/* flat paper with fibre, so the ground is never a flat screen colour */
paper:`#version 300 es
precision highp float;in vec2 uv;in vec2 px;out vec4 o;uniform vec3 C;uniform float t;uniform float G;${NOISE}
void main(){float f=vn(px*vec2(.9,.06))*.5+vn(px*vec2(.05,.8)+9.)*.5;float b=fb(px*.0035);vec3 c=C*(1.-G*(.028*f+.07*b));vec2 q=uv-.5;c*=1.-dot(q,q)*.34*(.4+G);o=vec4(c,1.);}`,
/* the blank left for words: engraved lines thin out toward the edge */
wash:`#version 300 es
precision highp float;in vec2 uv;in vec2 px;out vec4 o;uniform vec3 C;uniform float A,D;uniform vec4 R;${NOISE}
void main(){vec2 q=uv*R.zw;float pad=D;vec2 e=max(max(pad-q,q-(R.zw-pad)),0.);float d=length(e)/pad;
 float hl=.5+.5*sin((px.y+vn(px*.02)*9.+px.x*.18)*1.15);float n=fb(px*.011);
 float m=1.-smoothstep(.35,1.,d*1.06+(hl-.5)*.5*smoothstep(.1,.7,d)+(n-.5)*.3);o=vec4(C*m*A,m*A);}`,
/* water: engraved waves that fill the page from below */
water:`#version 300 es
precision highp float;in vec2 uv;in vec2 px;out vec4 o;uniform vec3 I,P;uniform float Y,t,A,Dp;uniform vec2 V;${NOISE}
void main(){float sw=sin(px.x*.006+t*.5)*9.+sin(px.x*.017-t*.8)*5.+sin(px.x*.041+t*1.3)*2.2;float y=px.y-(Y+sw);if(y<0.)discard;
 float dep=clamp(y/V.y,0.,1.);float w=sin(px.x*.009+y*.02+t*.6)*7.+sin(px.x*.023-y*.011-t*.9)*4.+vn(px*.012+vec2(t*.15,0.))*10.;
 float sp=mix(7.,13.,dep);float ln=abs(fract((y+w)/sp)-.5)*2.;float th=mix(.34,.62,vn(vec2(px.x*.01+t*.1,y*.02)));float k=smoothstep(th-.16,th+.16,ln);
 float foam=1.-smoothstep(0.,10.,y+(vn(px*.06+t)-.5)*10.);vec3 c=mix(I,P,k*mix(.62,.3,dep));c=mix(c,P,foam*.95);
 float a=mix(A,1.,max(foam,smoothstep(.5,1.4,dep+Dp)));o=vec4(c*a,a);}`,
/* a city from above, cut in rings. 0 Atlantis, with its water. 1 Jericho, with its seven walls */
plan:`#version 300 es
precision highp float;in vec2 uv;in vec2 px;out vec4 o;uniform vec3 I,P;uniform vec2 C;uniform float Z,t,A,X,Sw,Sk,Cr;uniform int M;uniform vec4 G;${NOISE}
float st(float d,float s,float w){float f=abs(fract(d/s)-.5)*2.,a=1.5/s;return smoothstep(1.-w-a,1.-w+a,f);}
float ln(float d,float w){return 1.-smoothstep(w-.6,w+.9,abs(d));}
float roofs(float r,float th,float c,float sd){float n=floor(r/c),rr=fract(r/c),ct=max(6.,floor(6.2832*(n+.5))),a=fract(th/6.28318+h1(vec2(n,sd))*.9+1.)*ct,id=h1(vec2(n+sd,floor(a)+.5)),aa=fract(a),e=1.1/(c*Z);vec2 q=abs(vec2(rr,aa)-.5);float z=.29+.11*id,b=max(q.x,q.y),m=1.-smoothstep(z-e,z+e,b);return step(.2,id)*max(m*smoothstep(z-.08-e,z-.08+e,b),m*step(rr,.5)*(.35+.5*st((rr+aa)*c*Z,3.6,.5)));}
float town(float r,float th,float sd){float l=log2(15./Z),c=exp2(floor(l)),f=fract(l);return mix(roofs(r,th,c,sd),roofs(r,th,c*2.,sd+7.),smoothstep(.2,.9,f));}
void main(){vec2 q=(px-C)/Z;float r0=length(q),th=atan(q.y,q.x),r=r0+(vn(vec2(th*5.+9.,r0*1.3))-.5)*.06+(vn(q*1.7+3.)-.5)*.05,k=0.,tn=0.;vec3 tc=vec3(0.);
 if(M==0){float w=0.,d=99.;
  if(r<2.5)d=2.5-r;else if(r<3.5){w=1.;d=min(r-2.5,3.5-r);}else if(r<5.5)d=min(r-3.5,5.5-r);else if(r<7.5){w=1.;d=min(r-5.5,7.5-r);}else if(r<10.5)d=min(r-7.5,10.5-r);else if(r<13.5){w=1.;d=min(r-10.5,13.5-r);}else d=r-13.5;
  float cx=abs(q.x+(vn(vec2(q.y*.6,1.))-.5)*.16),cw=r>13.5?.62:.26,sea=q.y-63.+(vn(vec2(q.x*.09,2.))-.5)*6.;
  if(q.y>0.&&r>3.&&cx<cw&&sea<0.){float dc=cw-cx;d=w>.5?max(d,dc):dc;w=1.;}if(sea>0.){w=1.;d=sea;}
  float an=fract(atan(q.x,-q.y)/6.28318+1.),cut=Sw>=1.?1.:step(an,Sw);if(r>2.55&&cut<.5){w=0.;d=99.;}
  if(w>.5){float D=d*Z+vn(q*2.4+vec2(0.,t*.3))*4.;k=st(D,mix(4.4,7.,smoothstep(6.,80.,D)),mix(.6,.2,smoothstep(0.,55.,D)));k=max(k,ln(d*Z,1.1));}
  else{float p=vn(q*vec2(.9,.7)+4.);k=st(q.y*Z+vn(q*1.4)*9.+q.x*Z*.2,6.5,.16+.2*p)*smoothstep(.42,.62,p)*.8;
   if(cut>.5||r<2.55){if(r<2.36&&r>.75||(r>3.6&&r<5.1)||(r>7.6&&r<10.1))k=town(r,th,floor(r));if(r>13.7&&r<19.)k=max(k*.4,town(r,th,3.)*smoothstep(.35,.6,vn(q*.8+11.)+(1.-(r-13.7)/5.3)*.35));
    if(abs(q.x)<.17&&q.y<0.&&r>1.1&&r<22.){k=ln((abs(q.x)-.15)*Z,.8);}
    for(int i=0;i<3;i++){float R=i==0?10.28:i==1?5.32:2.42,hw=max(3.2,.11*Z),dw=(r-R)*Z;if(abs(dw)<hw+2.&&cut>.5){float cr=step(.5,fract(th*R*Z/mix(8.,16.,smoothstep(20.,120.,Z))));k=max(max(ln(abs(dw)-hw,1.),ln(abs(dw)-hw*.35,.5)*.6),cr*step(0.,dw)*.55);float g=i==0?G.x:i==1?G.y:G.z;tc=i==0?vec3(.70,.50,.16):i==1?vec3(.62,.70,.72):vec3(.86,.17,.08)*(i==2?1.+.14*sin(t*5.+th*3.):1.);tn=g*step(abs(dw),hw+1.);}}}
   if(r<.95){vec2 b=abs(q)-vec2(.27,.52);float m=max(b.x,b.y);k=max(ln(m*Z,1.2),ln((m+.07)*Z,.8));if(m<0.&&m>-.07)k=max(k,step(.5,fract((b.x>b.y?q.y:q.x)*18.))*.8);if(m<-.07)k=max(k,st(q.x*Z,5.,.25)*.6);if(m>0.){k=max(k,st(r*Z,7.,.12)*.5);}if(m<0.){tc=vec3(.86,.62,.16);tn=G.w;}}
   if(Sw<1.&&Sw>0.){float e=abs(an-Sw)*6.28318*r0*Z;if(r>2.55&&r<13.5){float g=1.-smoothstep(0.,2.5,min(e,9.));k=max(k,g);}}}
  if(Sk>0.){float rs=mix(17.,-1.4,Sk)+(vn(vec2(th*2.5,t*.25))-.5)*1.3,e=(r0-rs)*Z;if(e>0.){float y=px.y+sin(px.x*.011+t*.5)*8.+sin(px.x*.027-t*.8)*4.+vn(px*.014+vec2(t*.1,0.))*12.;float s=st(y,mix(6.,9.,smoothstep(0.,160.,e)),mix(.12,.5,smoothstep(4.,60.,e)));k=mix(k*.25,s,smoothstep(0.,9.,e));tn*=1.-smoothstep(0.,9.,e);}}
 }else{float i=clamp(floor(r+.5),1.,7.),dw=(r-i)*Z,hw=max(3.4,.15*Z),n=fb(vec2(th*i*.8+i*3.1,i*2.3)),gn=smoothstep(n-.05,n+.05,Cr*1.3-.12);
  float p=vn(q*vec2(1.3,1.)+4.);k=st(q.y*Z+vn(q*1.3)*10.,7.,.14+.16*p)*smoothstep(.45,.65,p)*.7;
  if(r<7.&&r>.5){k=town(r,th,i+2.)*smoothstep(hw+2.,hw+6.,abs(dw));if(Cr>0.)k*=1.-smoothstep(.3,.9,Cr)*step(.35,h1(floor(q*6.)));}
  if(r<.5)k=st(r*Z,5.,.3);
  if(abs(dw)<hw+1.5&&r>.5){float cs=floor((dw+hw)/max(3.4,hw*.5)),b=st(th*i*Z+cs*6.,13.,.16),w=max(max(ln(abs(dw)-hw,1.1),b),ln(fract((dw+hw)/max(3.4,hw*.5))*max(3.4,hw*.5),.55)*.8);float rb=step(.62,h1(floor(px/3.)))*.75*step(.3,vn(px*.06));k=mix(w,rb,gn);}}
 k=clamp(k,0.,1.);vec3 c=mix(P,I,k);c=mix(c,mix(tc,I,k*.8),tn);float a=A;if(X<1.){float n=fb(uv*vec2(7.,8.)+5.)*.62+(1.-k)*.38;a*=smoothstep(n-.07,n+.07,X*1.16-.08);}o=vec4(c*a,a);}`,
/* last pass: grain */
grain:`#version 300 es
precision highp float;in vec2 uv;in vec2 px;out vec4 o;uniform float t;${NOISE}
void main(){float g=h1(floor(px)+floor(t*7.)*17.);float a=abs(g-.5)*.13;o=vec4(vec3(step(.5,g))*a,a);}`
};
/* instanced slivers: stars, rain, embers */
const VP=`#version 300 es
in vec2 p;in vec4 a;uniform vec2 V;uniform float t,X,D;uniform int M;out vec2 uv;out float al;
void main(){vec2 c,s;float an=0.;al=1.;
 if(M==0){/* stars; the marked third falls */
  c=a.xy*V;s=vec2(1.+a.z*a.z*2.2)*D;al=.35+.65*a.z;float f=step(a.w,.3333);float k=clamp((X-a.z*.45)/.55,0.,1.)*f;k=k*k;
  c+=vec2(-.22,1.)*k*V.y*1.6;s.y+=k*(60.+160.*a.z)*D*step(.0001,k);an=-.216*step(.0001,k);al*=.6+.4*sin(t*1.7+a.z*40.);al=mix(al,1.,f*step(.0001,k));}
 else if(M==1){/* rain */
  float sp=.9+a.z*.9;float y=fract(a.y+t*sp*.9);c=vec2(a.x*1.3-.15-y*.12,y*1.2-.1)*V;s=vec2((.55+a.z*.7)*D,(26.+a.w*70.)*D);an=.1;al=X*(.25+.6*a.z);}
 else{/* embers and silt */
  float y=fract(a.y-t*(.012+a.z*.02)*(M==3?-1.:1.));c=vec2(a.x+sin(t*.3+a.w*20.)*.02,y)*V;s=vec2(1.+a.z*2.4)*D;al=X*(.2+.7*a.w)*sin(y*3.1416);}
 vec2 q=(p-.5)*s;float ca=cos(an),sa=sin(an);q=vec2(q.x*ca-q.y*sa,q.x*sa+q.y*ca);vec2 g=c+q;uv=p;gl_Position=vec4(g.x/V.x*2.-1.,1.-g.y/V.y*2.,0.,1.);}`;
const FP=`#version 300 es
precision highp float;in vec2 uv;in float al;out vec4 o;uniform vec3 C;void main(){float a=al*smoothstep(0.,.3,uv.y)*smoothstep(0.,.3,1.-uv.y);o=vec4(C*a,a);}`;

const PR={};let quad,inst;
function prog(gl,v,f){const p=gl.createProgram();for(const[t,s]of[[gl.VERTEX_SHADER,v],[gl.FRAGMENT_SHADER,f]]){const h=gl.createShader(t);gl.shaderSource(h,s);gl.compileShader(h);if(!gl.getShaderParameter(h,gl.COMPILE_STATUS))console.error(gl.getShaderInfoLog(h),s.slice(0,90));gl.attachShader(p,h)}gl.bindAttribLocation(p,0,'p');gl.bindAttribLocation(p,1,'a');gl.linkProgram(p);const u={};const n=gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);for(let i=0;i<n;i++){const a=gl.getActiveUniform(p,i);u[a.name]=gl.getUniformLocation(p,a.name)}return{p,u}}
E.init=function(){const gl=E.gl=cv.getContext('webgl2',{alpha:false,antialias:false,powerPreference:'high-performance'});if(!gl)return false;
  quad=gl.createVertexArray();gl.bindVertexArray(quad);const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([0,0,1,0,0,1,1,1]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);
  inst=gl.createVertexArray();gl.bindVertexArray(inst);gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);const a=new Float32Array(4*1200);let sd=7;const rn=()=>(sd=sd*16807%2147483647)/2147483647;for(let i=0;i<a.length;i++)a[i]=rn();const ib=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,ib);gl.bufferData(gl.ARRAY_BUFFER,a,gl.STATIC_DRAW);gl.enableVertexAttribArray(1);gl.vertexAttribPointer(1,4,gl.FLOAT,false,0,0);gl.vertexAttribDivisor(1,1);
  for(const k in FS)PR[k]=prog(gl,VS,FS[k]);PR.slv=prog(gl,VP,FP);gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);gl.pixelStorei(gl.UNPACK_ALIGNMENT,1);E.aniso=gl.getExtension('EXT_texture_filter_anisotropic');
  cv.addEventListener('webglcontextlost',e=>{e.preventDefault();E.ok=false});cv.addEventListener('webglcontextrestored',()=>location.reload());return E.ok=true};
E.resize=function(){const w=innerWidth,h=Math.max(innerHeight,document.documentElement.clientHeight),d=Math.min(devicePixelRatio||1,w<800?1.35:1.3)*(E.scale||1);E.W=w;E.H=h;E.D=d;E.small=w<800;const a=Math.round(w*d),b=Math.round(h*d);if(cv.width!==a||cv.height!==b){cv.width=a;cv.height=b}};

/* plates load as they come near and are let go when they are far */
const TX={};
E.tex=function(k){let x=TX[k];if(x){x.used=E.t;return x.ready?x:null}
  x=TX[k]={ready:false,used:E.t};const src=E.base+(E.small&&!ONE.has(k)?'s/':'')+k+'.jpg',im=new Image();im.decoding='async';
  const put=(m,w,h)=>{const gl=E.gl;if(TX[k]!==x||!gl)return;x.w=w;x.h=h;x.t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,x.t);gl.texImage2D(gl.TEXTURE_2D,0,gl.R8,gl.RED,gl.UNSIGNED_BYTE,m);gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);if(E.aniso)gl.texParameterf(gl.TEXTURE_2D,E.aniso.TEXTURE_MAX_ANISOTROPY_EXT,4);x.ready=true;x.born=E.t};
  /* some frames refuse to hand an <img> to WebGL: fetch the file and try again */
  const again=()=>fetch(src).then(r=>r.blob()).then(b=>createImageBitmap(b)).then(m=>put(m,m.width,m.height)).catch(()=>{x.err=true;E.blocked=true});
  im.onload=async()=>{try{await im.decode()}catch(e){}try{if(E.viaFetch)throw 0;put(im,im.naturalWidth,im.naturalHeight)}catch(e){again()}};im.onerror=again;im.src=src;return null};
E.prune=function(){const ks=Object.keys(TX);for(const k of ks){const x=TX[k];if(x.ready&&E.t-x.used>14&&ks.length>7){E.gl.deleteTexture(x.t);delete TX[k]}}};

/* drawing calls; sizes are in CSS pixels */
function use(n){const p=PR[n],gl=E.gl;gl.useProgram(p.p);gl.bindVertexArray(n==='slv'?inst:quad);if(p.u.V)gl.uniform2f(p.u.V,n==='slv'?cv.width:E.W,n==='slv'?cv.height:E.H);if(p.u.t)gl.uniform1f(p.u.t,E.quiet?1:E.t);return p.u}
E.paper=(c,g)=>{const gl=E.gl,u=use('paper');gl.uniform4f(u.R,0,0,E.W,E.H);gl.uniform3fv(u.C,c);gl.uniform1f(u.G,g==null?1:g);gl.drawArrays(gl.TRIANGLE_STRIP,0,4)};
E.plate=(x,r,o)=>{const gl=E.gl,u=use('plate');gl.bindTexture(gl.TEXTURE_2D,x.t);gl.uniform1i(u.T,0);gl.uniform4f(u.R,r[0],r[1],r[2],r[3]);gl.uniform3fv(u.I,o.ink);gl.uniform3fv(u.P,o.paper);gl.uniform1f(u.A,o.a);gl.uniform1f(u.X,o.r);gl.uniform1f(u.K,o.k||1);gl.uniform1f(u.B,o.b||0);gl.uniform1f(u.S,o.seed||0);gl.uniform1i(u.M,o.mode||0);const f=o.f||[0,0,0,0];gl.uniform4f(u.F,f[0],f[1],f[2],f[3]);gl.uniform2f(u.Z,1/r[2],1/r[3]);const l=o.lamp;gl.uniform4f(u.L,l?l[0]:0,l?l[1]:0,l?l[2]:0,l?l[3]:0);gl.uniform1f(u.N,o.lit||0);gl.uniform1f(u.Ro,o.rot||0);gl.drawArrays(gl.TRIANGLE_STRIP,0,4)};
E.wash=(r,c,a,d)=>{const gl=E.gl,u=use('wash');gl.uniform4f(u.R,r[0]-d,r[1]-d,r[2]+2*d,r[3]+2*d);gl.uniform3fv(u.C,c);gl.uniform1f(u.A,a);gl.uniform1f(u.D,d);gl.drawArrays(gl.TRIANGLE_STRIP,0,4)};
E.water=(y,i,p,a,dp)=>{const gl=E.gl,u=use('water');gl.uniform4f(u.R,0,0,E.W,E.H);gl.uniform1f(u.Y,y);gl.uniform3fv(u.I,i);gl.uniform3fv(u.P,p);gl.uniform1f(u.A,a);gl.uniform1f(u.Dp,dp||0);gl.drawArrays(gl.TRIANGLE_STRIP,0,4)};
E.plan=o=>{const gl=E.gl,u=use('plan'),g=o.g||[0,0,0,0];gl.uniform4f(u.R,0,0,E.W,E.H);gl.uniform3fv(u.I,o.ink);gl.uniform3fv(u.P,o.paper);gl.uniform2f(u.C,o.c[0],o.c[1]);gl.uniform1f(u.Z,o.z);gl.uniform1f(u.A,o.a==null?1:o.a);gl.uniform1f(u.X,o.r==null?1:o.r);gl.uniform1f(u.Sw,o.sw==null?1:o.sw);gl.uniform1f(u.Sk,o.sk||0);gl.uniform1f(u.Cr,o.cr||0);gl.uniform1i(u.M,o.m||0);gl.uniform4f(u.G,g[0],g[1],g[2],g[3]);gl.drawArrays(gl.TRIANGLE_STRIP,0,4)};
E.slivers=(m,n,x,c)=>{const gl=E.gl,u=use('slv');gl.uniform1i(u.M,m);gl.uniform1f(u.X,x);gl.uniform1f(u.D,E.D);gl.uniform3fv(u.C,c);gl.drawArraysInstanced(gl.TRIANGLE_STRIP,0,4,n)};
E.grain=()=>{const gl=E.gl,u=use('grain');gl.uniform4f(u.R,0,0,E.W,E.H);gl.drawArrays(gl.TRIANGLE_STRIP,0,4)};
E.begin=()=>{E.gl.viewport(0,0,cv.width,cv.height)};
