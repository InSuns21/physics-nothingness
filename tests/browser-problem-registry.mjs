import {readdirSync} from 'node:fs';

const moduleName=/^([A-Z][A-Z0-9-]+)\.mjs$/;
export function registerProblemChecks(entries,problems){
  const known=new Set(problems.map(p=>p.id)),checks=new Map();
  for(const [name,check] of entries){
    const id=moduleName.exec(name)?.[1];
    if(!id||!known.has(id))throw Error('unknown browser check: '+name);
    if(checks.has(id))throw Error('duplicate browser check: '+id);
    if(typeof check!=='function')throw Error('missing default check function: '+name);
    checks.set(id,check);
  }
  return checks;
}
export async function loadProblemChecks(problems,directory=new URL('./browser-problems/',import.meta.url)){
  const entries=[];
  for(const entry of readdirSync(directory,{withFileTypes:true}).sort((a,b)=>a.name.localeCompare(b.name))){
    if(!entry.isFile()||!moduleName.test(entry.name))throw Error('invalid browser check entry: '+entry.name);
    const mod=await import(new URL(entry.name,directory).href);
    entries.push([entry.name,mod.default]);
  }
  return registerProblemChecks(entries,problems);
}
const sample=(rows,max)=>max<=0?[]:rows.length<=max?rows:max===1?[rows[0]]:[rows[0],rows.at(-1)];
export function chooseProblemTargets(problems,scope,checks=new Map()){
  const rows=[...problems].sort((a,b)=>a.id.localeCompare(b.id));
  if(scope?.selection!=='selected')return rows.slice(0,1);
  const affected=new Set(scope.problems||[]),direct=new Set(scope.changedProblems||[]);
  const primary=sample(rows.filter(p=>affected.has(p.id)&&direct.has(p.id)),2);
  const used=new Set(primary.map(p=>p.id));
  const rest=rows.filter(p=>affected.has(p.id)&&!used.has(p.id));
  const ranked=[...rest.filter(p=>checks.has(p.id)),...rest.filter(p=>!checks.has(p.id))];
  const result=[...primary,...sample(ranked,2-primary.length)].slice(0,2);
  if(scope.shared&&!result.length&&rows.length)result.push(rows[0]);
  return result;
}
