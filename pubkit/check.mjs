// Run with Node.js 24. All checks use local files only.
import assert from 'node:assert/strict';
import {readFileSync, existsSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import {demos,handbook,projects,isNew} from './library.js';
import {qaItems} from './qa-items.js';
import {defs,defaults} from './tools.js';
import {documentFor, source, standaloneFile} from './editor.js';
import {Script} from 'node:vm';
const dir = fileURLToPath(new URL('.',import.meta.url));
assert.equal(demos.length,120);
assert.equal(demos.filter(i=>!i.js).length,30);
assert.equal(new Set(demos.map(i=>i.title)).size,demos.length);
assert.equal(new Set(handbook.map(i=>i.title)).size,handbook.length);
assert.equal(demos.filter(isNew).length,102);
assert.equal(handbook.length,120);
assert.equal(handbook.filter(isNew).length,84);
assert.equal(qaItems.length,72);
assert.equal(new Set(qaItems.map(q=>q.title)).size,72);
assert.equal(new Set(qaItems.map(q=>q.group)).size,8);
assert(qaItems.every(q=>q.how && q.group && q.title));
assert.equal(new Set(defs.map(t=>t.id)).size,20);
const icons = readFileSync(dir+'vendor/icons.css','utf8');
for (const tool of defs) {
  assert(icons.includes('.ph-'+tool.icon+':'),tool.icon);
  const result=tool.calculate(defaults(tool));
  assert(result.preview && Object.keys(result.css).length && result.metric,tool.id);
  assert(!/NaN|undefined|Infinity/.test(JSON.stringify(result)),tool.id);
}
assert.equal(new Set(projects.map(p=>p.id)).size,12);
for (const project of projects) {
  assert(existsSync(dir+'media/'+project.image+'.webp'));
  for(const [set,source] of [[project.examples,demos],[project.reading,handbook],[project.tools,defs]]) {
    assert(set.length>=3 && new Set(set).size===set.length,project.id);
    for(const id of set) assert(source.some(item=>item.id===id),project.id+'/'+id);
  }
}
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
  assert(existsSync(dir+file.split('?')[0]),file);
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
console.log('Verified',demos.length,'examples and HTML exports,',handbook.length,'handbook entries,',defs.length,'tools,',qaItems.length,'QA checks,',projects.length,'collections');
