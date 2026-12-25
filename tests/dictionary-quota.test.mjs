import test from 'node:test';import assert from 'node:assert/strict';import fs from 'node:fs';
const app=fs.readFileSync('src/App.tsx','utf8'),service=fs.readFileSync('src/services/translationService.ts','utf8');
test('login does not fetch and discard up to 500 dictionary entries',()=>{
 assert.doesNotMatch(app,/syncMasterDictionary/);assert.doesNotMatch(service,/syncMasterDictionary|limit\(500\)/);
});
test('exact curated phrase and targeted dictionary lookup remain before free AI fallback',()=>{
 assert.match(service,/offlineTranslate\(text,direction\)/);assert.match(service,/const known=offline\(\);if\(known\)return remember/);
 assert.match(service,/getDocs\(query\(translationsRef,where\(field,'==',.+?\),limit\(1\)\)\)/);
 assert.ok(service.indexOf('const known=offline()')<service.indexOf('getDocs(query(translationsRef'));assert.ok(service.indexOf('getDocs(query(translationsRef')<service.indexOf('const result=await translateWithAI'));
});
