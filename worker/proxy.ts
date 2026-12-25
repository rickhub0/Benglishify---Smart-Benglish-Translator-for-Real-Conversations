// Public inference endpoint exposes no API credential and accepts only bounded translation/grammar inputs.
const workerBase=process.env.BENGLISH_AI_URL || "https://benglishify-free-ai.royrk3369.workers.dev";
type ProxyReq={method?:string;body?:unknown;headers:Record<string,string|string[]|undefined>};
type ProxyRes={setHeader(name:string,value:string):unknown;status(code:number):ProxyRes;json(body:unknown):unknown;end():unknown};
const directions=new Set(['benglish-to-english','english-to-benglish','bengali-to-english','english-to-bengali','voice-input']);
export function proxyAI(path:'/api/translate'|'/api/grammar'){
 return async(req:ProxyReq,res:ProxyRes)=>{
  res.setHeader('Cache-Control','no-store');
  res.setHeader('X-Content-Type-Options','nosniff');
  const origin=typeof req.headers.origin==='string'?req.headers.origin:'';
  const extension=/^chrome-extension:\/\/[a-p]{32}$/.test(origin);
  const own=origin==='https://benglishify.in'||origin==='https://www.benglishify.in';
  if(own||extension){res.setHeader('Access-Control-Allow-Origin',origin);res.setHeader('Vary','Origin');res.setHeader('Access-Control-Allow-Headers','Content-Type');res.setHeader('Access-Control-Allow-Methods','POST, OPTIONS');}
  if(req.method==='OPTIONS')return (own||extension?res.status(204):res.status(403)).end();
  if(req.method!=='POST')return res.status(405).json({error:'Method not allowed.'});
  const raw=req.body as {text?:unknown;direction?:unknown;language?:unknown;history?:unknown}|null;
  const grammar=path==='/api/grammar', text=raw?.text;
  if(typeof text!=='string'||!text.trim()||text.length>2000||
    (grammar?!['english','benglish'].includes(String(raw?.language)):!directions.has(String(raw?.direction))))
    return res.status(400).json({error:'Provide 1–2000 characters and a supported language.'});
  const history=Array.isArray(raw?.history)?raw.history.slice(-3).filter((h:any)=>typeof h?.input==='string'&&typeof h?.output==='string').map((h:any)=>({input:h.input.slice(0,200),output:h.output.slice(0,200)})):[];
  if(!workerBase.startsWith('https://'))return res.status(503).json({error:'Free AI service is not configured.'});
  try{
   const upstream=await fetch(new URL(path,workerBase),{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(grammar?{text,language:raw?.language}:{text,direction:raw?.direction,history}),signal:AbortSignal.timeout(45000),redirect:'error'});
   const response=await upstream.json();return res.status(upstream.status).json(response);
  }catch{return res.status(503).json({error:'Free AI service is temporarily unavailable. Please try again later.'});}
 };
}
