import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, writeFileSync, mkdirSync, mkdtempSync, cpSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { execFileSync } from 'node:child_process';
import { editorial } from '../shared/editorial.mjs';
import { privacyHtml } from '../shared/privacy-html.mjs';
import { offlineTranslate, targetText } from '../shared/offline.mjs';
const root = new URL('../', import.meta.url);
const read = p => readFileSync(new URL(p,root),'utf8');
test('all teaching examples match actual offline translation',()=>{
 for(const path of ['/','/about'])for(const section of editorial[path])for(const [roman,bn,en] of section.examples||[]){
  assert.equal(targetText(offlineTranslate(roman,'benglish-to-english'),'benglish-to-english'),en);
  assert.equal(targetText(offlineTranslate(bn,'bengali-to-english'),'bengali-to-english'),en);
 }
});
test('privacy fallback is exactly the existing visible policy text and links',()=>{
 const source=read('src/pages/Privacy.tsx');
 const actual=source.slice(source.indexOf('   <section>'),source.indexOf('   <Link ')).replaceAll('className=','class=').replaceAll('\r\n','\n');
 assert.equal(privacyHtml,actual);
});
test('SEO generator renders shared editorial and entire privacy policy in all four route HTML files',()=>{
 const fixture=mkdtempSync(join(tmpdir(),'benglishify-seo-'));
 try {
  for(const dir of ['shared','scripts']) cpSync(new URL(dir,root),join(fixture,dir),{recursive:true});
  mkdirSync(join(fixture,'dist'));
  writeFileSync(join(fixture,'dist/index.html'),read('index.html'));
  execFileSync(process.execPath,[join(fixture,'scripts/build-seo.mjs')]);
  for(const [route,sections] of Object.entries(editorial)){
   const html=readFileSync(join(fixture,'dist',route==='/'?'index.html':route.slice(1)+'.html'),'utf8');
   for(const section of sections){assert.ok(html.includes('<h2>'+section.heading+'</h2>'));for(const example of section.examples||[])assert.ok(html.includes(example[1]));}
   assert.ok(html.includes('href="https://benglishify.in'+route+'"'));
  }
  const privacy=readFileSync(join(fixture,'dist/privacy.html'),'utf8');
  assert.ok(privacy.includes(privacyHtml));
  assert.ok(privacy.includes('Chrome extension preview'));
 }finally{rmSync(fixture,{recursive:true,force:true});}
});
