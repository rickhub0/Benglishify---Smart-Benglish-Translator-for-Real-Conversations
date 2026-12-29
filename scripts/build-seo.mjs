import {readFileSync,writeFileSync} from 'node:fs';
import {origin,pages} from '../shared/seo.mjs';
import {editorial} from '../shared/editorial.mjs';
import {privacyHtml} from '../shared/privacy-html.mjs';
const file = new URL('../dist/index.html', import.meta.url);
const template = readFileSync(file,'utf8');
const escape = s => s.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
function editorialHtml(path) {
 if(path==='/privacy')return '<p>Benglishify.in • Updated December 25, 2026</p>'+privacyHtml;
 return (editorial[path]||[]).map(s=>'<section><h2>'+escape(s.heading)+'</h2>'+s.paragraphs.map(t=>'<p>'+escape(t)+'</p>').join('')+(s.examples||[]).map(([roman,bn,en])=>'<dl><dt>Benglish:</dt><dd>'+escape(roman)+'</dd><dt>Bengali:</dt><dd lang="bn">'+escape(bn)+'</dd><dt>English:</dt><dd>'+escape(en)+'</dd></dl>').join('')+'</section>').join('');
}
for(const [path,p] of Object.entries(pages)){
 const canonical=origin+path;
 const base=template.replace(/<title>.*?<\/title>/s,`<title>${escape(p.title)}</title>`)
  .replace(/<meta name="description"[^>]*>/,`<meta name="description" content="${escape(p.description)}" />`)
  .replace(/<meta property="og:title"[^>]*>/,`<meta property="og:title" content="${escape(p.title)}" />`)
  .replace(/<meta property="og:description"[^>]*>/,`<meta property="og:description" content="${escape(p.description)}" />`)
  .replace(/<meta property="og:url"[^>]*>/,`<meta property="og:url" content="${canonical}" />`)
  .replace(/<meta name="twitter:title"[^>]*>/,`<meta name="twitter:title" content="${escape(p.title)}" />`)
  .replace(/<meta name="twitter:description"[^>]*>/,`<meta name="twitter:description" content="${escape(p.description)}" />`)
  .replace(/<link rel="canonical"[^>]*>/,`<link rel="canonical" href="${canonical}" />`)
  .replace('<div id="root"></div>',`<div id="root"><main><h1>${escape(p.heading)}</h1><p>${escape(p.summary)}</p>${editorialHtml(path)}<p>Enable JavaScript to use the interactive translator.</p><nav><a href="/">Translator</a> | <a href="/about">About</a> | <a href="/install">Install guide</a> | <a href="/privacy">Privacy</a></nav></main></div>`);
 const structured=path==='/'?JSON.stringify({"@context":"https://schema.org","@type":"WebSite",name:"Benglishify",alternateName:"Benglishify.in",url:origin+"/"}):JSON.stringify({"@context":"https://schema.org","@type":"WebPage",name:p.heading,url:canonical,description:p.description,isPartOf:{"@type":"WebSite",name:"Benglishify",url:origin+"/"}});
 const html=base.replace('</head>',`<script type="application/ld+json" id="page-schema">${structured}</script></head>`);
 writeFileSync(new URL(path==='/'?'../dist/index.html':'../dist'+path+'.html',import.meta.url),html);
}
writeFileSync(new URL('../dist/404.html',import.meta.url),'<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"><meta name="robots" content="noindex"><title>Page not found | Benglishify</title></head><body><h1>Page not found</h1><p><a href="/">Return to Benglishify translator</a></p></body></html>');