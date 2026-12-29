import {readFileSync,writeFileSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
import {resolve} from 'node:path';
import {fileURLToPath} from 'node:url';
const sha=s=>typeof s==='string'&&/^[a-f0-9]{40}$/.test(s);
export function canReuse(proof,{head,pr,tree,baseTree}){
  return !!(proof&&proof.version===1&&sha(head)&&sha(tree)&&proof.head===head&&String(proof.pr)===String(pr)&&proof.tree===tree&&
    (proof.mode==='full'||(['selected','smoke'].includes(proof.mode)&&sha(baseTree)&&proof.baseTree===baseTree)));
}
const gitTree=ref=>execFileSync('git',['rev-parse',ref+'^{tree}'],{encoding:'utf8'}).trim();
if(process.argv[1]&&resolve(process.argv[1])===fileURLToPath(import.meta.url)){
  const [action,file,head,pr,base]=process.argv.slice(2);
  if(action==='write'){
    const mode=JSON.parse(readFileSync('.ci-scope.json','utf8')).mode;
    if(!['full','selected','smoke'].includes(mode)||!sha(head)||!sha(base))throw Error('unverified proof inputs');
    writeFileSync(file,JSON.stringify({version:1,head,pr,tree:gitTree('HEAD'),baseTree:gitTree(base),mode})+'\n');
  }else if(action==='verify'){
    let baseTree='';
    try{if(sha(base))baseTree=gitTree(base);}catch{}
    const valid=canReuse(JSON.parse(readFileSync(file,'utf8')),{head,pr,tree:gitTree('HEAD'),baseTree});
    if(!valid)process.exitCode=1;
    else console.log('Verified matching PR tree and recorded browser coverage');
  }else throw Error('unknown action');
}
