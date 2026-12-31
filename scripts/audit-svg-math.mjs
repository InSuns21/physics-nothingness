import {readFileSync,existsSync} from 'node:fs';
import {resolve} from 'node:path';
import {fileURLToPath} from 'node:url';
import {loadProblems} from '../src/content.mjs';

// Heuristic inventory, not a validator: labels must be reviewed in context.
export function scanSvgMath(html){
 const svgs=[...String(html??'').matchAll(/<svg\b[^>]*>[\s\S]*?<\/svg>/gi)];
 const labels=[];
 for(const [i,m] of svgs.entries()){
  for(const t of m[0].matchAll(/<text\b([^>]*)>([\s\S]*?)<\/text>/gi)){
   const attrs=t[1],body=t[2],plain=body.replace(/<[^>]*>/g,'').trim();
   const reasons=[];
   if(/[_^]/.test(plain))reasons.push('ascii-script-or-identifier');
   if(/[²³¹\u2070-\u209f]/u.test(plain))reasons.push('unicode-script');
   if(/\\(?:\(|\[|frac|sqrt|mathrm|text|alpha|beta|theta|lambda)/.test(plain))reasons.push('tex-residue');
   const mathLike=/^[\sA-Za-z0-9\u0370-\u03ff\u2100-\u214f+\-−×·*/=<>≤≥≈±().,:;[\]{}%Ω°√²³¹\u2070-\u209f]+$/u.test(plain)&&/[A-Za-z0-9\u0370-\u03ff]/u.test(plain);
   if(mathLike&&!/svg-math-(?:label|upright)|Times New Roman/.test(attrs+body))reasons.push('unclassified-math-like-label');
   labels.push({svg:i+1,text:plain,reasons});
  }
 }
 return {figures:svgs.length,labels:labels.length,candidates:labels.filter(l=>l.reasons.length)};
}
export function scanProblem(p){
 const fields=[['problem',p.problem],['diagram',p.diagram?.svg],...(p.questions??[]).map(q=>['q'+q.id,q.html]),...(p.solution??[]).map(q=>['answer'+q.id,q.html]),['lecture',p.lecture?.html],['column',p.column?.html],['staticAlternative',p.animation?.staticAlternative]];
 return {id:p.id,category:p.category,track:p.track,kind:p.animation?.kind,fields:fields.map(([place,html])=>({place,...scanSvgMath(html)})).filter(f=>f.figures)};
}
if(process.argv[1]&&resolve(process.argv[1])===fileURLToPath(import.meta.url)){
 const problems=loadProblems().filter(p=>p.status==='formal');
 const report=problems.map(p=>{
  const row=scanProblem(p);
  if(process.argv.includes('--dist')){
   const file=resolve('dist','problems',p.id+'.html');
   row.generated=existsSync(file)?scanSvgMath(readFileSync(file,'utf8')):{missing:true};
  }
  return row;
 });
 console.log(JSON.stringify({total:report.length,problems:report},null,2));
}
