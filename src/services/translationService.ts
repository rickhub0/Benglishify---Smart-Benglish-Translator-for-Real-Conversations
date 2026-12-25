import { db } from "../firebase";
import { collection, query, where, getDocs, DocumentData, limit } from "firebase/firestore";
import { translateWithAI, TranslationDirection, ConversationContext } from "./aiService";
import { offlineTranslate,targetText } from "../../shared/offline.mjs";
export interface TranslationResult {
  translatedText:string; confidence:number; source:'rule-based'|'ai'|'offline';
  fullResult?:{benglish:string;english:string;bengali:string};
}
export enum OperationType {CREATE='create',UPDATE='update',DELETE='delete',LIST='list',GET='get',WRITE='write'}
export function handleFirestoreError(error:unknown,operationType:OperationType,path:string|null){
  // Do not dump user identifiers or input text into logs.
  throw new Error('Could not '+operationType+' '+(path||'data')+'. Please try again.',{cause:error});
}
export async function syncMasterDictionary(){
  try{await getDocs(query(collection(db,"translations"),limit(500)));}catch{/* Offline is supported for known local phrases. */}
}
const translationCache=new Map<string,TranslationResult>();
function remember(key:string,result:TranslationResult){
  if(translationCache.size>=100){const first=translationCache.keys().next().value;if(first)translationCache.delete(first);}
  translationCache.set(key,result);return result;
}
export async function translate(text:string,direction:TranslationDirection,history:ConversationContext[]=[]):Promise<TranslationResult>{
  if(!text.trim()||text.length>2000)throw new Error('Enter 1–2000 characters.');
  const key=JSON.stringify([direction,text.trim(),history.slice(-3)]);
  const cached=translationCache.get(key); if(cached)return cached;
  const offline=()=>{const phrase=offlineTranslate(text,direction);if(!phrase)return null;return {translatedText:targetText(phrase,direction),confidence:1,source:'offline' as const,...(direction==='voice-input'?{fullResult:phrase}:{})};};
  // Exact local phrases require no API or Firebase call and are visibly labelled offline.
  const known=offline();if(known)return remember(key,known);
  if(typeof navigator!=='undefined'&&!navigator.onLine)throw new Error('Offline: only common phrase translations are available. Connect to the internet for more.');
  try{
    const translationsRef=collection(db,'translations');
    const field=direction==='benglish-to-english'?'benglish':direction==='bengali-to-english'?'bengali':direction.startsWith('english')?'english':null;
    if(field){
      const snapshot=await Promise.race([getDocs(query(translationsRef,where(field,'==',field==='benglish'?text.toLowerCase():text),limit(1))),new Promise<null>(resolve=>setTimeout(()=>resolve(null),1200))]);
      if(snapshot&&!snapshot.empty){
        const docData=snapshot.docs[0].data() as DocumentData;
        const translatedText=docData[direction.split('-to-')[1]];
        if(typeof translatedText==='string'&&translatedText.trim())return remember(key,{translatedText,confidence:docData.confidence||1,source:'rule-based'});
      }
    }
  }catch{/* Provider fallback; raw text is not logged. */}
  const result=await translateWithAI(text,direction,history);
  return remember(key,{...result,confidence:result.source==='offline'?1:0.8});
}
