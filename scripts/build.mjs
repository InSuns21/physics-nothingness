import {browserRegistrySource} from '../src/animation-registry.mjs';
import {writeFileSync,mkdirSync,rmSync,cpSync,readFileSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import {join,dirname} from 'node:path';
import {createRequire} from 'node:module';
import {loadContent} from '../src/content.mjs';
import {validate,categories,formulaCategories,formatStats} from '../src/schema.mjs';
import {renderExtraMath,renderProblem,renderListing,renderFormulaPage,renderHome,renderListingRedirect,renderAbout,renderFormulaFragment,formulaCardData} from '../src/render.mjs';
const root=fileURLToPath(new URL('../',import.meta.url)),out=join(root,'dist');
const {problems,formulas}=loadContent(root);
validate(problems,formulas);
const formal=problems.filter(p=>p.status==='formal').sort((a,b)=>a.id.localeCompare(b.id));
const require=createRequire(import.meta.url),mathjax=dirname(require.resolve('mathjax-full/package.json'));
rmSync(out,{recursive:true,force:true});mkdirSync(out,{recursive:true});
function write(path,content){const dst=join(out,path);mkdirSync(dirname(dst),{recursive:true});writeFileSync(dst,content);}
write('index.html',renderHome(formal,formulas));write('about.html',renderAbout());write('problems.html',renderListingRedirect());
write('extra.html',renderListing(formal,{extra:true}));
write('extra-math.html',renderExtraMath(JSON.parse(readFileSync(join(root,'content/lessons/extra-math.json'),'utf8')),formulas));
write('formulas.html',renderFormulaPage(formulas,formal,{indexPage:true}));
write('formulas-all.html',renderFormulaPage(formulas,formal,{title:'全公式・印刷用'}));
write('formula-cards.json',JSON.stringify(formulaCardData(formulas)));
for(const f of formulas)write('formula-details/'+f.id+'.json',JSON.stringify(renderFormulaFragment(f,formal)));
for(const [id,label] of Object.entries(formulaCategories)){
  const group=formulas.filter(f=>f.category===id);
  if(group.length)write('formulas-'+id.toLowerCase()+'.html',renderFormulaPage(group,formal,{title:(id==='EM'?'電磁気':label)+'の公式集',mathPage:id==='MATH',subjectPage:id!=='MATH'}));
}
for(const id of Object.keys(categories))write('categories/'+id.toLowerCase()+'.html',renderListing(formal,{base:'../',category:id}));
for(const p of formal)write('problems/'+p.id+'.html',renderProblem(p,formal,formulas));
write('.nojekyll','');write('manifest.json',JSON.stringify({problems:formal.map(p=>p.id),formulas:formulas.map(f=>f.id),formats:formatStats(formal)},null,2)+'\n');
cpSync(join(root,'src/web'),join(out,'assets'),{recursive:true});cpSync(join(root,'src/physics'),join(out,'assets/physics'),{recursive:true});
write('assets/animation-players.mjs',browserRegistrySource());
// Static imports resolve every exported player before publication, including unused kinds.
await import(new URL('../dist/assets/animation-players.mjs',import.meta.url));
cpSync(join(mathjax,'es5'),join(out,'assets/mathjax'),{recursive:true});
console.log('Built '+formal.length+' problems, '+formulas.length+' formulas in dist/');
