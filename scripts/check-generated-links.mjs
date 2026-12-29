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
console.log('PASS: local links and anchors in '+files.length+' pages');
