import type { VercelRequest,VercelResponse } from '@vercel/node';
export default async function handler(req:VercelRequest,res:VercelResponse){
 res.setHeader('Cache-Control','no-store');
 if(!['GET','HEAD'].includes(req.method||''))return res.status(405).json({error:'Method not allowed'});
 try{const base=process.env.BENGLISH_AI_URL||'https://benglishify-free-ai.royrk3369.workers.dev';const r=await fetch(new URL('/api/health',base),{signal:AbortSignal.timeout(10000),redirect:'error'});return res.status(r.status).json(await r.json());}catch{return res.status(503).json({status:'unavailable'});}
}
