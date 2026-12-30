import {animationPlugins} from '../src/animation-registry.mjs';
import {thermalParams} from '../src/physics/thermal-compression.mjs';
import {loadContent} from '../src/content.mjs';
import {validate,formatStats} from '../src/schema.mjs';
import {fromMeasurements} from '../src/physics/shm.mjs';
const {problems,formulas}=loadContent();
validate(problems,formulas);
for(const p of problems){
  const plugin=animationPlugins.get(p.animation.kind);
  if(plugin){if(plugin.validate)plugin.validate(p);else plugin.render(p.animation);}
}
for(const p of problems)if(p.animation.kind==='shm-gates')fromMeasurements(p.animation.params);
for(const p of problems)if(p.animation.kind==='thermal-compression')thermalParams(p.animation.params);
console.log('PASS: problem/formula schema and reciprocal links');
console.log(JSON.stringify(formatStats(problems),null,2));


























