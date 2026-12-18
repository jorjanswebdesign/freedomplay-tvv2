const{ok}=require('./_auth');
const owner=process.env.GITHUB_OWNER||'Smile-Wifi',repo=process.env.GITHUB_REPO||'freedom-auto',branch=process.env.GITHUB_BRANCH||'main',path='content.json';
const gh=async(m,b)=>fetch(`https://api.github.com/repos/${owner}/${repo}/contents/${path}`,{method:m,headers:{Authorization:`Bearer ${process.env.GITHUB_TOKEN}`,Accept:'application/vnd.github+json','User-Agent':'freedom-auto'},body:b?JSON.stringify(b):undefined});
module.exports=async(req,res)=>{
 if(req.method==='GET'){try{const r=await gh('GET');if(!r.ok)throw 0;const j=await r.json();return res.json(JSON.parse(Buffer.from(j.content,'base64').toString()))}catch{return res.json({videos:[{title:'Freedom Auto Video',url:''}]})}}
 if(req.method!=='POST')return res.status(405).json({error:'Method not allowed'});
 if(!ok(req))return res.status(401).json({error:'Unauthorized'});
 let videos=req.body?.videos; if(!Array.isArray(videos)||!videos.length||videos.length>50||videos.some(v=>!v.title||!/^https:\/\/(www\.)?facebook\.com\//.test(v.url||'')))return res.status(400).json({error:'Valid Facebook URLs required (max 50)'}); videos=videos.map(v=>({title:String(v.title).slice(0,120),url:v.url}));
 if(!process.env.GITHUB_TOKEN)return res.status(500).json({error:'GITHUB_TOKEN not set in Vercel'});
 let sha;const cur=await gh('GET');if(cur.ok)sha=(await cur.json()).sha;
 const content=Buffer.from(JSON.stringify({videos,updatedAt:new Date().toISOString()},null,2)).toString('base64');
 const r=await gh('PUT',{message:'Update playlist via CMS',content,branch,sha});
 if(!r.ok)return res.status(502).json({error:'GitHub publish failed: '+r.status});
 res.json({ok:true})};