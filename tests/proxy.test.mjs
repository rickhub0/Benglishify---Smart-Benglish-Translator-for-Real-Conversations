import test from 'node:test';
import assert from 'node:assert/strict';
import {proxyAI} from '../worker/proxy.mjs';
function reply(){return {statusCode:200,headers:{},body:undefined,setHeader(n,v){this.headers[n.toLowerCase()]=v;return this},status(s){this.statusCode=s;return this},json(v){this.body=v;return this},end(){return this}};}
test('public API rejects non-POST requests before inference',async()=>{const r=reply();await proxyAI('/api/translate')({method:'GET',headers:{},body:null},r);assert.equal(r.statusCode,405);assert.equal(r.headers['cache-control'],'no-store');});
test('public API rejects oversized input without inference',async()=>{const r=reply();await proxyAI('/api/translate')({method:'POST',headers:{},body:{text:'x'.repeat(2001),direction:'benglish-to-english'}},r);assert.equal(r.statusCode,400);});
test('authorized extension client can preflight without inference',async()=>{const r=reply();await proxyAI('/api/translate')({method:'OPTIONS',headers:{origin:'chrome-extension://aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa'},body:null},r);assert.equal(r.statusCode,204);assert.equal(r.headers['access-control-allow-origin'],'chrome-extension://aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa');});
test('valid POST reaches the verified worker and preserves response status',async()=>{const old=globalThis.fetch;try{globalThis.fetch=async(url,init)=>{assert.equal(String(url),'https://benglishify-free-ai.royrk3369.workers.dev/api/translate');assert.equal(init.method,'POST');assert.equal(JSON.parse(init.body).text,'ami jabo');return Response.json({translatedText:'I will go.',source:'ai'});};const r=reply();await proxyAI('/api/translate')({method:'POST',headers:{origin:'https://benglishify.in'},body:{text:'ami jabo',direction:'benglish-to-english'}},r);assert.equal(r.statusCode,200);assert.equal(r.body.translatedText,'I will go.');}finally{globalThis.fetch=old}});
test('explicit foreign, null, empty or malformed POST origins never consume inference',async()=>{
 const old=globalThis.fetch;let forwarded=0;try{
  globalThis.fetch=async()=>{forwarded++;throw Error('Must not reach inference')};
  for(const path of ['/api/translate','/api/grammar'])for(const origin of ['https://foreign.example','https://benglishify.in.foreign.example','null','','chrome-extension://short',['https://benglishify.in','https://foreign.example']]){
   const r=reply(),body=path.endsWith('grammar')?{text:'I goes home',language:'english'}:{text:'ami jabo',direction:'benglish-to-english'};
   await proxyAI(path)({method:'POST',headers:{origin},body},r);assert.equal(r.statusCode,403);assert.equal(r.body.error,'Origin not allowed.');
  }
  assert.equal(forwarded,0);
 }finally{globalThis.fetch=old}
});
test('web, www, extension and absent Origin clients keep translation and grammar routing',async()=>{
 const old=globalThis.fetch;let forwarded=0;try{
  globalThis.fetch=async(url,init)=>{forwarded++;const body=JSON.parse(init.body);assert.equal(init.method,'POST');if(String(url).endsWith('/api/grammar')){assert.equal(body.language,'english');return Response.json({correctedText:'I go home',originalText:body.text,explanation:'Subject-verb agreement',isCorrect:false})}return Response.json({translatedText:'I will go.',source:'ai'})};
  const origins=['https://benglishify.in','https://www.benglishify.in','chrome-extension://aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa',undefined];
  for(const origin of origins)for(const path of ['/api/translate','/api/grammar']){
   const r=reply(),headers=origin===undefined?{}:{origin},body=path.endsWith('grammar')?{text:'I goes home',language:'english'}:{text:'ami jabo',direction:'benglish-to-english'};
   await proxyAI(path)({method:'POST',headers,body},r);assert.equal(r.statusCode,200);assert.equal(r.headers['access-control-allow-origin'],origin);
  }
  assert.equal(forwarded,origins.length*2);
 }finally{globalThis.fetch=old}
});
