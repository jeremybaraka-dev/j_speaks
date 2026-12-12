'use strict';
/* Who shared the link, and how many people opened it. Each member shares their own link (…/?from=Name).
   The first link a person arrives through is remembered on their device, and one small anonymous note is sent per visit:
   a random device number, whose link it was, and the page. Nothing else about the person is collected. */
{try{const P=new URLSearchParams(location.search),clean=s=>(s||'').replace(/[^\w \-]/g,'').trim().slice(0,30);
 const f=clean(P.get('from')||P.get('r'));if(f&&!localStorage.getItem('wo_from'))localStorage.setItem('wo_from',f);
 let v=localStorage.getItem('wo_v');if(!v){v=(crypto.randomUUID?crypto.randomUUID():Math.random().toString(36).slice(2)+Date.now().toString(36));localStorage.setItem('wo_v',v)}
 const live=location.protocol==='https:'&&/vercel\.app$|^[^.]+\.[a-z]{2,}$/.test(location.hostname)&&!/claude|anthropic/.test(location.hostname);
 if(live&&!sessionStorage.getItem('wo_sent')){sessionStorage.setItem('wo_sent','1');const body=JSON.stringify({v,from:localStorage.getItem('wo_from')||'',link:f||'',path:location.hash||'/'});
  if(!(navigator.sendBeacon&&navigator.sendBeacon('/api/hit',new Blob([body],{type:'application/json'}))))fetch('/api/hit',{method:'POST',headers:{'content-type':'application/json'},body,keepalive:true}).catch(()=>{})}}catch(e){}}
