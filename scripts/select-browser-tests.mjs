import {execFileSync} from 'node:child_process';
import {readFileSync,writeFileSync,appendFileSync,existsSync} from 'node:fs';
import {isDeepStrictEqual} from 'node:util';
import {fileURLToPath} from 'node:url';
import {resolve} from 'node:path';

import {isContentPath,collectContent,loadContent} from '../src/content.mjs';
const docsOnly=p=>/^(?:plan(?:_progress|_done)?\/|docs\/|drafts\/|prompts\/)/.test(p)||/^(?:AGENTS|DESIGN|PLAN|README)\.md$/.test(p);
// These files contain content-only Node tests, not browser fixtures or site code.
// New names must be explicitly reviewed here. npm test runs every *.test.mjs regardless of scope.
const contentUnitOnly=p=>['tests/thermal-formulas.test.mjs','tests/atomic-formulas.test.mjs','tests/mechanical-formulas.test.mjs'].includes(p);
const browserNeutral=p=>docsOnly(p)||contentUnitOnly(p);
const browserProblemId=p=>/^tests\/browser-problems\/([A-Z][A-Z0-9-]+)\.mjs$/.exec(p)?.[1];
const scopedPath=p=>isContentPath(p)||!!browserProblemId(p);
const full=reason=>({mode:'full',reason,problems:[],formulas:[],categories:[],listings:[]});
const none=reason=>({...full(reason),mode:'none'});
function index(rows){
  if(!Array.isArray(rows)||rows.some(x=>!x||typeof x.id!=='string'||!/^[A-Z][A-Z0-9-]+$/.test(x.id)))throw Error('invalid rows');
  const map=new Map(rows.map(x=>[x.id,x]));
  if(map.size!==rows.length)throw Error('duplicate ID');
  return map;
}
function changed(oldRows,newRows){
  const a=index(oldRows),b=index(newRows);
  if([...a.keys()].some(id=>!b.has(id)))throw Error('deletion or rename');
  if(!isDeepStrictEqual([...a.keys()],[...b.keys()].filter(id=>a.has(id))))throw Error('reordered IDs');
  return new Set([...b].filter(([id,row])=>!isDeepStrictEqual(a.get(id),row)).map(([id])=>id));
}
const formal=rows=>rows.filter(p=>p.status==='formal').sort((a,b)=>a.id.localeCompare(b.id));
function nav(rows){
  const out=new Map();
  for(const track of ['normal','extra']){
    const list=formal(rows).filter(p=>p.track===track);
    list.forEach((p,i)=>out.set(p.id,[list[i-1]?.id,list[i+1]?.id]));
  }
  return out;
}
export function selectScope({paths,oldProblems,newProblems,oldFormulas,newFormulas,force=false}){
  if(force)return full('manual or scheduled / no verified base');
  if(!Array.isArray(paths))return full('unknown diff');
  if(paths.every(browserNeutral))return none(paths.some(contentUnitOnly)?'documentation / content unit tests only':'documentation only');
  if(paths.some(p=>!browserNeutral(p)&&!scopedPath(p)))return full('shared or unknown path');
  try{
    const p=index(newProblems),f=index(newFormulas),oldP=index(oldProblems),oldF=index(oldFormulas);
    const ps=changed([...oldProblems].sort((a,b)=>a.id.localeCompare(b.id)),[...newProblems].sort((a,b)=>a.id.localeCompare(b.id))),fs=changed(oldFormulas,newFormulas);
    if([...ps].some(id=>oldP.has(id)&&['track','status','category'].some(k=>oldP.get(id)[k]!==p.get(id)[k]))||
       [...fs].some(id=>oldF.has(id)&&oldF.get(id).category!==f.get(id).category))return full('changed classification');
    for(const path of paths){
      const id=browserProblemId(path);
      if(id){if(p.get(id)?.status!=='formal')throw Error('unknown browser check problem: '+id);ps.add(id);}
    }
    const direct=[...ps].filter(id=>p.get(id).status==='formal').sort();
    if(!ps.size&&!fs.size)return none('no semantic data changes');
    const listings=new Set(['index.html']);
    // Content dependencies are one hop: formula references and reciprocal links.
    for(const id of fs){
      const row=f.get(id), before=oldF.get(id);
      const {relatedProblemIds:afterLinks,...afterBody}=row;
      const {relatedProblemIds:beforeLinks,...beforeBody}=before||{};
      if(!Array.isArray(afterLinks)||(before&&!Array.isArray(beforeLinks)))throw Error('unknown formula links');
      const linksChanged=new Set([...afterLinks,...(beforeLinks||[])]);
      const bodyChanged=!before||!isDeepStrictEqual(beforeBody,afterBody);
      // Adding a problem's reciprocal link to a popular formula must not select all its existing users.
      for(const pid of linksChanged){
        if(!p.has(pid))throw Error('unknown related problem');
        if(bodyChanged||afterLinks.includes(pid)!==(beforeLinks||[]).includes(pid))ps.add(pid);
      }
      if(bodyChanged)for(const problem of p.values())if(problem.formulaIds?.includes(id))ps.add(problem.id);
    }
    // Only navigation neighbours whose actual prev/next changed.
    const oldNav=nav(oldProblems),newNav=nav(newProblems);
    for(const [id,pair] of newNav)if(!isDeepStrictEqual(oldNav.get(id),pair))ps.add(id);
    for(const id of ps){
      const row=p.get(id);
      if(!row||!Array.isArray(row.formulaIds))throw Error('unknown problem dependency');
      for(const fid of row.formulaIds){if(!f.has(fid))throw Error('unknown formula dependency');fs.add(fid);}
      for(const fid of oldP.get(id)?.formulaIds||[]){if(!f.has(fid))throw Error('unknown old formula dependency');fs.add(fid);}
      if(row.status==='formal'){
        if(row.track==='extra')listings.add('extra.html');
        else{listings.add('problems.html');listings.add('categories/'+row.category.toLowerCase()+'.html');}
      }
    }
    const categories=[...new Set([...fs].map(id=>f.get(id).category))].sort();
    return {mode:'selected',reason:'ID-level data diff',...(direct.length?{changedProblems:direct}:{}),problems:[...ps].filter(id=>p.get(id).status==='formal').sort(),formulas:[...fs].sort(),categories,listings:[...listings].sort()};
  }catch(error){return full(error.message);}
}
function git(args){return execFileSync('git',args,{encoding:'utf8',maxBuffer:32*1024*1024});}
export function fromGit(base,{includeSharedData=false}={}){
  if(!base||!(/^[0-9a-f]{40}$/.test(base)))return full('missing base');
  try{
    git(['merge-base','--is-ancestor',base,'HEAD']);
    const paths=git(['diff','--name-only','--no-renames','-z',base,'HEAD']).split('\0').filter(Boolean);
    if(paths.some(p=>contentUnitOnly(p)&&!existsSync(p)))return full('deleted content unit test');
    if(paths.some(p=>browserProblemId(p)&&!existsSync(p)))return full('deleted browser problem check');
    if(paths.every(browserNeutral))return none(paths.some(contentUnitOnly)?'documentation / content unit tests only':'documentation only');
    const shared=paths.some(p=>!browserNeutral(p)&&!scopedPath(p));
    if(shared&&(!includeSharedData||!paths.some(scopedPath)))return full('shared or unknown path');
    const basePaths=git(['ls-tree','-r','--name-only','-z',base,'content']).split('\0').filter(Boolean);
    if(basePaths.includes('content/formulas.json'))return full('content storage migration');
    const old=collectContent(basePaths,path=>git(['show',base+':'+path]),{allowStoredBacklinks:true});
    const now=loadContent();
    const result=selectScope({paths:shared?paths.filter(p=>browserNeutral(p)||scopedPath(p)):paths,oldProblems:old.problems,oldFormulas:old.formulas,newProblems:now.problems,newFormulas:now.formulas});
    if(shared)return result.mode==='selected'?{...result,shared:true}:full('shared or unknown path');
    return result;
  }catch(error){return full('comparison failed: '+error.message.split('\n')[0]);}
}
// A diff fallback is not permission to run the daily suite on a PR.
export function scopeForEvent(event,diff){
  if(event==='schedule'||event==='workflow_dispatch')return full('daily or explicitly requested full browser regression');
  if(event!=='pull_request'&&event!=='push')throw Error('unsupported CI event: '+event);
  if(diff.mode==='none')return diff;
  return {...diff,mode:'smoke',selection:diff.mode==='selected'?'selected':'representative'};
}
if(process.argv[1]&&resolve(process.argv[1])===fileURLToPath(import.meta.url)){
  const event=process.env.CI_EVENT||'pull_request';
  const scope=scopeForEvent(event,event==='schedule'||event==='workflow_dispatch'?full('full requested'):fromGit(process.env.CI_BASE_SHA,{includeSharedData:true}));
  writeFileSync('.ci-scope.json',JSON.stringify(scope,null,2)+'\n');
  console.log(JSON.stringify(scope));
  if(process.env.GITHUB_OUTPUT)appendFileSync(process.env.GITHUB_OUTPUT,'mode='+scope.mode+'\n');
}
