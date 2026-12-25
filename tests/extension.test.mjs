import test from 'node:test';import assert from 'node:assert/strict';import fs from 'node:fs';import vm from 'node:vm';import {offlineTranslate} from '../shared/offline.mjs';
const read=p=>fs.readFileSync(p,'utf8');
test('popup language swap saves the selected direction without undefined text',()=>{assert.match(read('extension/popup.js'),/chrome\.storage\.local\.set\(\{ direction: currentDirection \}\)/);});
test('tooltip renders AI output as text, never interpolated HTML',()=>{const s=read('extension/content.js');assert.doesNotMatch(s,/\$\{response\.translatedText\}|\$\{error\.message\}/);assert.match(s,/textContent\s*=\s*response\.translatedText/);});
test('extension shares the verified local phrase dictionary',()=>{const ctx=vm.createContext({});vm.runInContext(read('extension/phrase-dictionary.js'),ctx);const actual=vm.runInContext('offlineTranslate("ami bhalo achi","benglish-to-english").english',ctx);assert.equal(actual,offlineTranslate('ami bhalo achi','benglish-to-english').english);assert.match(read('extension/background.js'),/importScripts\("phrase-dictionary.js"\)/);assert.match(read('extension/popup.html'),/phrase-dictionary\.js/);});
test('extension manifest icons and new API endpoint exist',()=>{const m=JSON.parse(read('extension/manifest.json'));Object.values(m.icons).forEach(v=>assert.ok(fs.existsSync('extension/'+v)));for(const p of ['extension/background.js','extension/popup.js']){assert.match(read(p),/https:\/\/benglishify\.in\/api\/translate/);assert.doesNotMatch(read(p),/run\.app|GEMINI_API_KEY/);}});
test('fresh extension settings are off and saved opt-ins are respected',()=>{
 for(const saved of [undefined,{}, {autoTranslate:false,tooltipEnabled:false},{autoTranslate:true,tooltipEnabled:true}]) {
  const fields=new Map(),savedWrites=[];
  function field(k){if(!fields.has(k))fields.set(k,{checked:false,value:'',addEventListener(event,fn){this[event]=fn;}});return fields.get(k)}
  const ctx=vm.createContext({document:{getElementById:field},chrome:{storage:{local:{get(keys,cb){cb({settings:saved})},set(v){savedWrites.push(v)}}}},window:{location:{}}});
  vm.runInContext(read('extension/settings.js'),ctx);
  assert.equal(field('auto-translate').checked,saved?.autoTranslate===true);
  assert.equal(field('tooltip-enabled').checked,saved?.tooltipEnabled===true);
  assert.equal(savedWrites.length,0,'do not silently overwrite saved preferences');
  field('tooltip-enabled').checked=true;field('tooltip-enabled').change();assert.equal(savedWrites[0].settings.tooltipEnabled,true);
 }
});
test('content script sends no hover-triggered work for a fresh profile, preserves explicit opt-ins',()=>{
 for(const saved of [undefined,{}, {autoTranslate:false,tooltipEnabled:false},{autoTranslate:true,tooltipEnabled:true}]){
  const handlers={},loads=[],runtime=[],timers=[];
  const ctx=vm.createContext({document:{readyState:'loading',addEventListener(n,cb){handlers[n]=cb}},window:{addEventListener(n,cb){loads.push(n)}},chrome:{storage:{local:{get(keys,cb){cb({settings:saved})}}},runtime:{onMessage:{addListener(cb){runtime.push(cb)}}}},setTimeout(cb,ms){timers.push(ms);return 1},clearTimeout(){}});
  vm.runInContext(read('extension/content.js'),ctx);
  assert.equal(vm.runInContext('settings.tooltipEnabled',ctx),saved?.tooltipEnabled===true);
  assert.equal(vm.runInContext('settings.autoTranslate',ctx),saved?.autoTranslate===true);
  assert.equal(loads.includes('load'),saved?.autoTranslate===true);
  handlers.mouseover({target:{nodeType:1,innerText:'ami bhalo achi'}});
  assert.equal(timers.length,saved?.tooltipEnabled===true?1:0);
  assert.equal(runtime.length,1,'user-selected context menu remains available');
 }
});
test('privacy and install copy describe unpacked extension, opt-ins and persistent storage',()=>{
 const privacy=read('src/pages/Privacy.tsx'),install=read('src/pages/InstallGuide.tsx');
 assert.match(privacy,/off by default on new installs/);assert.match(privacy,/500 cached page translations/);assert.match(privacy,/Chrome Web Store listing/);assert.match(install,/Unpacked preview/);assert.match(install,/Load unpacked/);
 assert.doesNotMatch(install,/name:\s*"Chrome Extension"[^}]+status:\s*"Live"/);
});
