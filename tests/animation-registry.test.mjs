import {test} from 'node:test';
import assert from 'node:assert/strict';
import {animationPlugins,legacyAnimationKinds,registerAnimationPlugins,browserRegistrySource} from '../src/animation-registry.mjs';
import {loadContent} from '../src/content.mjs';
import {validate} from '../src/schema.mjs';
import {renderProblem} from '../src/render.mjs';

test('independent plugin registration is strict and produces deterministic static player imports',()=>{
  const p={kind:'example',render:()=>'<section></section>',playerModule:'example-player.mjs',playerExport:'attachExample'};
  const options={playerExists:n=>n==='example-player.mjs'};
  const entries=[['example.mjs',p]];
  assert.equal(registerAnimationPlugins(entries,options).get('example').render,p.render);
  assert.match(browserRegistrySource(registerAnimationPlugins(entries,options)),/import \{ attachExample as player0 \} from "\.\/example-player\.mjs"/);
  for(const invalid of [
    [entries[0],entries[0]],
    [['wrong.mjs',p]],
    [['shm-gates.mjs',{...p,kind:'shm-gates'}]],
    [['example.mjs',{...p,render:null}]],
    [['example.mjs',{...p,validate:1}]],
    [['example.mjs',{...p,playerModule:'../example-player.mjs'}]],
    [['example.mjs',{...p,playerModule:'missing-player.mjs'}]],
    [['example.mjs',{...p,playerExport:'bad;code'}]]
  ])assert.throws(()=>registerAnimationPlugins(invalid,options));
});

test('every content animation has exactly one registered or explicit legacy player; unknown kinds fail',()=>{
  const {problems,formulas}=loadContent();validate(problems,formulas);
  for(const p of problems){
    const kind=p.animation.kind;
    if(kind==='none'||legacyAnimationKinds.has(kind))continue;
    const plugin=animationPlugins.get(kind);assert.ok(plugin,p.id+' '+kind);
    if(plugin.validate)plugin.validate(p);
    const html=renderProblem(p,problems,formulas);
    assert.ok(html.includes('data-animation-kind="'+kind+'"'),p.id+' renderer kind mismatch');
  }
  const bad=structuredClone(problems);bad[0].animation={kind:'missing-kind',omissionReason:'test',staticAlternative:'test'};
  assert.throws(()=>validate(bad,formulas),/animation/);
});
