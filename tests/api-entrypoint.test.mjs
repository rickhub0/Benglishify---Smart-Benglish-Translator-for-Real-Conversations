import test from 'node:test';import assert from 'node:assert/strict';
test('Vercel Node ESM translation and grammar entrypoints load without a bundler',async()=>{for(const p of ['../api/translate.ts','../api/grammar.ts']){const mod=await import(p);assert.equal(typeof mod.default,'function');}});
