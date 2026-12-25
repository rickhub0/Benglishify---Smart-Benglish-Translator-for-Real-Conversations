export type TranslationDirection = 'benglish-to-english' | 'english-to-benglish' | 'bengali-to-english' | 'english-to-bengali' | 'voice-input';
export interface TranslationResult { benglish: string; english: string; bengali: string }
export interface ConversationContext { input:string; output:string }
export interface AIResult { translatedText:string; source:'ai'|'offline'; fullResult?:TranslationResult }
export async function requestAI<T>(path:string,body:object):Promise<T>{
  const response=await fetch(path,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body),signal:AbortSignal.timeout(45000)});
  let data:any;try{data=await response.json();}catch{throw new Error('Translation service is temporarily unavailable.');}
  if(!response.ok)throw new Error(typeof data?.error==='string'?data.error:'Translation service is temporarily unavailable.');
  return data as T;
}
export async function translateWithAI(text:string,direction:TranslationDirection,history:ConversationContext[]=[]):Promise<AIResult>{
  const data=await requestAI<AIResult>('/api/translate',{text,direction,history:history.slice(-3)});
  if(typeof data.translatedText!=='string'||!data.translatedText.trim()||!['ai','offline'].includes(data.source))throw new Error('No valid translation was returned.');
  if(direction==='voice-input'&&(!data.fullResult||!['benglish','english','bengali'].every(key=>typeof data.fullResult![key as keyof TranslationResult]==='string'&&data.fullResult![key as keyof TranslationResult].trim())))throw new Error('Voice translation was incomplete.');
  return data;
}
