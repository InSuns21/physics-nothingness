import {readdirSync,readFileSync,existsSync} from 'node:fs';
import {resolve,dirname,join} from 'node:path';
import assert from 'node:assert/strict';
const files=readdirSync('dist',{recursive:true}).filter(f=>f.endsWith('.html')&&!f.startsWith('assets/'));
assert.ok(files.length>0,'no generated pages');
for(const file of files){
  const path=join('dist',file),html=readFileSync(path,'utf8');
  for(const m of html.matchAll(/href="([^"]+)"/g)){
    const href=m[1];if(/^(https?:|mailto:)/.test(href))continue;
    const [target,hash]=href.split('#');const dest=target?resolve(dirname(path),target):resolve(path);
    assert.ok(existsSync(dest),file+' -> '+href);
    if(hash)assert.ok(readFileSync(dest,'utf8').includes('id="'+hash+'"'),file+' -> '+href);
  }
}
const landing=readFileSync('dist/formulas.html','utf8');
const manifest=JSON.parse(readFileSync('dist/manifest.json','utf8'));
const cards=JSON.parse(readFileSync('dist/formula-cards.json','utf8'));
assert.deepEqual(cards.map(f=>f.id),manifest.formulas,'card manifest');
for(const id of manifest.formulas){
  const path='formula-details/'+id+'.json';
  assert.ok(landing.includes('id="'+id+'" data-formula-source="'+path+'"'),'missing lazy formula '+id);
  const fragment=JSON.parse(readFileSync(join('dist',path),'utf8'));
  assert.ok(fragment.startsWith('<article id="'+id+'" class="formula">'),'bad lazy detail '+id);
  for(const m of fragment.matchAll(/href="([^"]+)"/g)){
    const href=m[1];if(/^(https?:|mailto:)/.test(href))continue;
    const [target,hash]=href.split('#');const dest=resolve('dist',target);
    assert.ok(existsSync(dest),path+' -> '+href);
    if(hash)assert.ok(readFileSync(dest,'utf8').includes('id="'+hash+'"'),path+' -> '+href);
  }
}
console.log('PASS: local links and anchors in '+files.length+' pages and '+manifest.formulas.length+' lazy formula fragments');
