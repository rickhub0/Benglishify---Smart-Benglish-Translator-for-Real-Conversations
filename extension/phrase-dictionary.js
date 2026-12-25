// Generated from shared/offline.mjs; packaged local dictionary.
// Small, deliberately conservative offline phrase dictionary. No guessing or network.
const phrases = [
 ['ami bhalo achi','I am well.','আমি ভালো আছি'],
 ['tumi kemon acho','How are you?','তুমি কেমন আছো'],
 ['ami thik achi','I am fine.','আমি ঠিক আছি'],
 ['dhonnobad','Thank you.','ধন্যবাদ'],
 ['onek dhonnobad','Thank you very much.','অনেক ধন্যবাদ'],
 ['shuvo shokal','Good morning.','শুভ সকাল'],
 ['shuvo ratri','Good night.','শুভ রাত্রি'],
 ['abar dekha hobe','See you again.','আবার দেখা হবে'],
 ['ami bujhte perechi','I understand.','আমি বুঝতে পেরেছি'],
 ['ami bujhte parchi na','I do not understand.','আমি বুঝতে পারছি না'],
 ['ekto opekkha koro','Please wait a moment.','একটু অপেক্ষা করো'],
 ['ami ekhane achi','I am here.','আমি এখানে আছি'],
 ['ami bari jachhi','I am going home.','আমি বাড়ি যাচ্ছি'],
 ['ami office e jachhi','I am going to the office.','আমি অফিসে যাচ্ছি'],
 ['ami kal office e jabo','I will go to the office tomorrow.','আমি কাল অফিসে যাব'],
 ['ami kal office e gechhilam','I went to the office yesterday.','আমি কাল অফিসে গিয়েছিলাম'],
 ['tumi ki korcho','What are you doing?','তুমি কী করছো'],
 ['kothay acho','Where are you?','কোথায় আছো'],
 ['tomar naam ki','What is your name?','তোমার নাম কী'],
 ['amar naam ki','What is my name?','আমার নাম কী'],
 ['ki hoyeche','What happened?','কী হয়েছে'],
 ['ami aschi','I am coming.','আমি আসছি'],
 ['ami jacchi','I am going.','আমি যাচ্ছি'],
 ['amar khide peyechhe','I am hungry.','আমার খিদে পেয়েছে'],
 ['bhat kheyecho','Have you eaten?','ভাত খেয়েছো'],
 ['ami chai','I want it.','আমি চাই'],
 ['ami chai na','I do not want it.','আমি চাই না'],
 ['thik ache','Okay.','ঠিক আছে'],
 ['konno shomossha nei','No problem.','কোনো সমস্যা নেই'],
 ['amake help koro','Help me.','আমাকে সাহায্য করো'],
 ['amar help lagbe','I need help.','আমার সাহায্য লাগবে'],
 ['ami dukkhito','I am sorry.','আমি দুঃখিত'],
 ['amay phone koro','Call me.','আমায় ফোন করো'],
 ['pore kotha hobe','We will talk later.','পরে কথা হবে'],
 ['ami jani na','I do not know.','আমি জানি না'],
 ['tomake bhalobashi','I love you.','তোমাকে ভালোবাসি'],
 ['bhalo theko','Take care.','ভালো থেকো'],
 ['ajke ki korbe','What will you do today?','আজকে কী করবে'],
 ['ami kaj korchi','I am working.','আমি কাজ করছি'],
 ['kaj ta sesh hoyeche','The work is finished.','কাজটা শেষ হয়েছে'],
 ['eta koto taka','How much does this cost?','এটা কত টাকা'],
 ['ami raji','I agree.','আমি রাজি']
].map(([benglish,english,bengali])=>({benglish,english,bengali}));
const normalize = value => value.normalize('NFC').toLowerCase().trim().replace(/[\s]+/gu,' ').replace(/[.!?।]+$/gu,'').trim();
function offlineTranslate(text,direction) {
 if(typeof text!=='string')return null;
 const lang=direction==='voice-input'?null:direction.split('-to-')[0];
 const normalized=normalize(text);
 if(!normalized)return null;
 return phrases.find(p=>lang ? typeof p[lang]==='string'&&normalize(p[lang])===normalized : Object.values(p).some(v=>normalize(v)===normalized)) || null;
}
function targetText(phrase,direction) { return phrase[direction==='voice-input'?'english':direction.split('-to-')[1]]; }
