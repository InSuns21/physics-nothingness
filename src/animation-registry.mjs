import assert from 'node:assert/strict';
import {readdirSync,statSync} from 'node:fs';

export const legacyAnimationKinds=new Set(['shm-gates','thermal-compression']);
const validKind=/^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$/;
const validModule=/^[a-z][a-z0-9-]*-player\.mjs$/;
const validExport=/^[A-Za-z_$][\w$]*$/;

// Only checked-in local modules are discovered; no runtime network or manual aggregate index.
export function registerAnimationPlugins(entries,{playerExists=name=>statSync(new URL('./web/'+name,import.meta.url),{throwIfNoEntry:false})?.isFile()}={}){
  const result=new Map();
  for(const [filename,plugin] of entries){
    const kind=filename.slice(0,-4);
    assert.ok(filename===kind+'.mjs'&&validKind.test(kind)&&plugin?.kind===kind,'Invalid animation plugin name: '+filename);
    assert.ok(!legacyAnimationKinds.has(kind)&&!result.has(kind),'Duplicate or reserved animation kind: '+kind);
    assert.equal(typeof plugin.render,'function',kind+': missing renderer');
    assert.ok(plugin.validate===undefined||typeof plugin.validate==='function',kind+': invalid validator');
    assert.ok(typeof plugin.playerModule==='string'&&validModule.test(plugin.playerModule)&&playerExists(plugin.playerModule),kind+': missing/invalid player module');
    assert.ok(typeof plugin.playerExport==='string'&&validExport.test(plugin.playerExport),kind+': invalid player export');
    result.set(kind,Object.freeze({...plugin}));
  }
  return result;
}

const files=readdirSync(new URL('./animations/',import.meta.url),{withFileTypes:true}).sort((a,b)=>a.name<b.name?-1:a.name>b.name?1:0);
const loaded=[];
for(const entry of files){
  assert.ok(entry.isFile()&&entry.name.endsWith('.mjs'),'Unexpected animation plugin entry: '+entry.name);
  loaded.push([entry.name,(await import(new URL('./animations/'+entry.name,import.meta.url))).default]);
}
export const animationPlugins=registerAnimationPlugins(loaded);

export function browserRegistrySource(plugins=animationPlugins){
  const entries=[...plugins];
  return entries.map(([,p],i)=>'import { '+p.playerExport+' as player'+i+' } from '+JSON.stringify('./'+p.playerModule)+';').join('\n')
    +'\nexport const animationPlayers=new Map(['+entries.map(([kind],i)=>'['+JSON.stringify(kind)+',player'+i+']').join(',')+']);\n'
    +'for(const [kind,attach] of animationPlayers)if(typeof attach!==\'function\')throw Error(kind+\': invalid player export\');\n';
}
