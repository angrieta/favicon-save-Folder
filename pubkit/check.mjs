// Run with Node.js 24. All checks use local files only.
import assert from 'node:assert/strict';
import {readFileSync, existsSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import {featured} from './featured.js';
import {examples} from './examples.js';
import {handbook} from './handbook.js';
import {documentFor, source, standaloneFile} from './editor.js';
import {Script} from 'node:vm';
const dir = fileURLToPath(new URL('.',import.meta.url));
const demos = [...featured,...examples];
assert.equal(demos.length,18);
assert.equal(handbook.length,36);
const ids = new Set();
for(const item of [...demos, ...handbook]) {
  assert.match(item.id,/^[a-z0-9-]+$/);
  assert(!ids.has(item.id)); ids.add(item.id);
  assert(item.title && item.tags.length && item.category);
  if(item.lang) {
    assert(item.cause && item.fix && item.code);
    if(item.lang==='JS') new Script(item.code);
    continue;
  }
  assert(item.html && item.css && item.tip);
  new Script(item.js);
  const preview = documentFor(item,source(item),{long:true});
  assert(preview.includes('Content-Security-Policy'));
  assert(preview.includes('줄바꿈과 레이아웃'));
}
for(const [,file] of readFileSync(dir+'index.html','utf8').matchAll(/(?:src|href)="((?:vendor\/|[a-z]+\.)[^"]+)"/g))
  assert(existsSync(dir+file),file);
const realFetch = globalThis.fetch;
const realReader = globalThis.FileReader;
globalThis.FileReader = class {
  async readAsDataURL(blob) {
    this.result = 'data:'+blob.type+';base64,'+Buffer.from(await blob.arrayBuffer()).toString('base64');
    this.onload();
  }
};
try {
  globalThis.fetch = async path => {
    assert.match(path,/^media\/[a-z]+\.webp$/);
    const data = readFileSync(dir+path);
    assert.equal(data.toString('ascii',8,12),'WEBP');
    return new Response(data,{headers:{'Content-Type':'image/webp'}});
  };
  for(const item of demos) {
    const file = await standaloneFile(item,source(item));
    assert(!file.includes('media/'));
    assert(!file.includes('parent.postMessage'));
    assert(!file.includes('줄바꿈과 레이아웃'));
    if(item.id==='slides') assert.equal(file.match(/data:image\/webp;base64,/g)?.length,3);
    for(const [,script] of file.matchAll(/<script>([\s\S]*?)<\/script>/g)) new Script(script);
  }
} finally {globalThis.fetch=realFetch;globalThis.FileReader=realReader;}
console.log('Verified',demos.length,'examples and HTML exports,',handbook.length,'handbook entries');
