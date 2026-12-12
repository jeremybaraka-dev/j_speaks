// One anonymous note per visit: a random device number, whose share link brought them, the page, and the rough place Vercel reports.
const {pipe}=require('./_redis');
const clean=s=>String(s||'').replace(/[^\w \-#/]/g,'').trim().slice(0,40);
module.exports=async(req,res)=>{
  if(req.method!=='POST'){res.status(405).end();return}
  try{let b=req.body;if(typeof b==='string')b=JSON.parse(b||'{}');if(!b||typeof b!=='object')b={};
    const v=clean(b.v),from=clean(b.from).replace(/[#/]/g,'')||'direct',h=req.headers,ua=String(h['user-agent']||'');
    if(!v){res.status(400).end();return}
    const note={t:Date.now(),from,link:clean(b.link),country:clean(h['x-vercel-ip-country']),city:clean((()=>{try{return decodeURIComponent(h['x-vercel-ip-city']||'')}catch(e){return ''}})()),device:/mobile|iphone|android/i.test(ua)?'phone':'computer',v:v.slice(0,8)};
    await pipe([['INCR','wo:views'],['SADD','wo:visitors',v],['SADD','wo:sharers',from],['SADD','wo:from:'+from,v],['INCR','wo:views:'+from],['LPUSH','wo:recent',JSON.stringify(note)],['LTRIM','wo:recent','0','499']]);
    res.status(204).end()}catch(e){res.status(e.message==='no-db'?503:500).end()}};
