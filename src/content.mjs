import assert from 'node:assert/strict';
import {existsSync,readdirSync,readFileSync} from 'node:fs';
import {join,relative,sep} from 'node:path';
import {fileURLToPath} from 'node:url';
import {categories,formulaCategories} from './schema.mjs';

const rootDefault=fileURLToPath(new URL('../',import.meta.url));
export const formulaOrder=Object.keys(formulaCategories);
export const isContentPath=p=>/^(?:content\/(?:formulas|problems)\.json|content\/formulas\/[a-z]+\.json|content\/problems\/(?:[a-z]+|extra\/[a-z0-9-]+)\/[A-Z0-9-]+\.json)$/.test(p);
const legacy=['content/problems.json','content/formulas.json'];
const compare=(a,b)=>a<b?-1:a>b?1:0;
function readJson(read,path){try{return JSON.parse(read(path));}catch(e){throw Error(path+': '+e.message);}}
// Problem formulaIds are the only editable relationship source. Returned backlinks
// are a derived view used by renderers and ID-level CI selection.
export function deriveFormulaBacklinks(problems,formulas){
  const links=new Map(formulas.map(f=>[f.id,[]]));
  for(const p of problems){
    assert.ok(Array.isArray(p.formulaIds)&&new Set(p.formulaIds).size===p.formulaIds.length,p.id+': duplicate/invalid formula links');
    for(const id of p.formulaIds){
      assert.ok(links.has(id),p.id+': unknown formula '+id);
      links.get(id).push(p.id);
    }
  }
  return formulas.map(({relatedProblemIds:legacy,...f})=>({...f,relatedProblemIds:links.get(f.id).sort(compare)}));
}

export function collectContent(paths,read,{allowLegacy=false,allowStoredBacklinks=false}={}){
  const names=new Set(paths);
  if(legacy.some(p=>names.has(p))){
    assert.ok(allowLegacy&&legacy.every(p=>names.has(p))&&!paths.some(p=>/^content\/(?:formulas|problems)\//.test(p)),'obsolete aggregate JSON: migrate to partitioned canonical files');
    const problems=readJson(read,legacy[0]),formulas=readJson(read,legacy[1]);
    return {problems,formulas:deriveFormulaBacklinks(problems,formulas)};
  }
  const formulas=[],problems=[],seenF=new Set(),seenP=new Set();
  const fpaths=paths.filter(p=>p.startsWith('content/formulas/')).sort((a,b)=>formulaOrder.indexOf(a.split('/').at(-1).slice(0,-5).toUpperCase())-formulaOrder.indexOf(b.split('/').at(-1).slice(0,-5).toUpperCase()));
  const ppaths=paths.filter(p=>p.startsWith('content/problems/')).sort(compare);
  assert.ok(fpaths.length&&ppaths.length,'missing partitioned content');
  for(const path of fpaths){
    const match=path.match(/^content\/formulas\/([a-z]+)\.json$/);
    assert.ok(match&&Object.hasOwn(formulaCategories,match[1].toUpperCase()),'invalid formula path: '+path);
    const rows=readJson(read,path);assert.ok(Array.isArray(rows)&&rows.length,'empty/invalid formula group: '+path);
    for(const f of rows){assert.ok(f&&f.category===match[1].toUpperCase()&&typeof f.id==='string'&&!seenF.has(f.id),'invalid category or duplicate formula: '+path+' '+f?.id);assert.ok(allowStoredBacklinks||!Object.hasOwn(f,'relatedProblemIds'),'obsolete stored formula backlinks: '+path+' '+f.id);seenF.add(f.id);formulas.push(f);}
  }
  for(const path of ppaths){
    const match=path.match(/^content\/problems\/(?:([a-z]+)|extra\/([a-z0-9-]+))\/([A-Z0-9-]+)\.json$/);
    assert.ok(match,'invalid problem path: '+path);
    const p=readJson(read,path);
    assert.ok(p&&p.id===match[3]&&!seenP.has(p.id),'filename mismatch or duplicate problem: '+path);
    if(match[2]){assert.equal(p.track,'extra',path);assert.ok(p.id.startsWith('EX-'),path);}
    else {assert.equal(p.track,'normal',path);assert.ok(Object.hasOwn(categories,match[1].toUpperCase())&&p.category===match[1].toUpperCase(),'problem category mismatch: '+path);}
    seenP.add(p.id);problems.push(p);
  }
  problems.sort((a,b)=>compare(a.id,b.id));
  return {problems,formulas:deriveFormulaBacklinks(problems,formulas)};
}
function pathsFor(root){
  const paths=legacy.filter(p=>existsSync(join(root,p)));
  for(const dir of ['content/formulas','content/problems']){
    const start=join(root,dir);
    if(!existsSync(start))continue;
    function walk(folder){for(const e of readdirSync(folder,{withFileTypes:true})){const path=join(folder,e.name);if(e.isDirectory())walk(path);else{assert.ok(e.isFile(),'unexpected content entry: '+path);paths.push(relative(root,path).split(sep).join('/'));}}}
    walk(start);
  }
  return paths;
}
export function loadContent(root=rootDefault){return collectContent(pathsFor(root),p=>readFileSync(join(root,p),'utf8'));}
export const loadProblems=(root)=>loadContent(root).problems;
export const loadFormulas=(root)=>loadContent(root).formulas;
