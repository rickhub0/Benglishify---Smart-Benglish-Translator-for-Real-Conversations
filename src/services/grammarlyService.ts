import { requestAI } from "./aiService";
export interface GrammarCheckResult { originalText:string; correctedText:string; explanation:string; isCorrect:boolean }
export async function checkGrammar(text:string,language:'benglish'|'english'):Promise<GrammarCheckResult>{
  const result=await requestAI<GrammarCheckResult>('/api/grammar',{text,language});
  if(typeof result.correctedText!=='string'||typeof result.explanation!=='string'||typeof result.isCorrect!=='boolean')throw new Error('Grammar check was incomplete.');
  return {...result,originalText:text};
}
