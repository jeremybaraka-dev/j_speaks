// Talks to the Upstash Redis database Vercel connects to this project (Storage tab). No packages needed.
const URL_=process.env.KV_REST_API_URL||process.env.UPSTASH_REDIS_REST_URL,TOKEN=process.env.KV_REST_API_TOKEN||process.env.UPSTASH_REDIS_REST_TOKEN;
async function pipe(cmds){if(!URL_||!TOKEN)throw new Error('no-db');const r=await fetch(URL_+'/pipeline',{method:'POST',headers:{Authorization:'Bearer '+TOKEN,'content-type':'application/json'},body:JSON.stringify(cmds)});if(!r.ok)throw new Error('db '+r.status);return (await r.json()).map(x=>x.result)}
module.exports={pipe};
