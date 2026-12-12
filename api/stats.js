// The numbers, for the stats page. Only answers when the secret key matches STATS_KEY.
const {pipe}=require('./_redis');
module.exports=async(req,res)=>{
  const key=String(req.query.key||'');if(!process.env.STATS_KEY||key!==process.env.STATS_KEY){res.status(401).json({error:'wrong key'});return}
  try{const [views,uniq,sharers,recent]=await pipe([['GET','wo:views'],['SCARD','wo:visitors'],['SMEMBERS','wo:sharers'],['LRANGE','wo:recent','0','99']]);
    const list=sharers||[],counts=list.length?await pipe(list.flatMap(s=>[['SCARD','wo:from:'+s],['GET','wo:views:'+s]])):[];
    const by=list.map((s,i)=>({from:s,people:+counts[i*2]||0,visits:+counts[i*2+1]||0})).sort((a,b)=>b.people-a.people);
    res.setHeader('cache-control','no-store');res.json({views:+views||0,people:+uniq||0,by,recent:(recent||[]).map(x=>{try{return JSON.parse(x)}catch(e){return null}}).filter(Boolean)})}
  catch(e){res.status(e.message==='no-db'?503:500).json({error:e.message==='no-db'?'Database not connected yet':'Something went wrong'})}};
