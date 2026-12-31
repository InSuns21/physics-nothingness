import {test} from 'node:test';
import assert from 'node:assert/strict';
import {scanSvgMath,scanProblem} from '../scripts/audit-svg-math.mjs';
test('candidate inventory distinguishes markup attributes, plain scripts and opt-in classes',()=>{
 const result=scanSvgMath('<p>outside_x</p><svg><text data-x="x_y">装置</text><text>v_0</text><text>x²</text><text>\\frac{1}{2}</text><text>x</text><text class="svg-math-label">v<tspan baseline-shift="sub" class="svg-math-script" font-style="normal">0</tspan></text></svg>');
 assert.equal(result.figures,1);assert.equal(result.labels,6);
 assert.deepEqual(result.candidates.map(c=>c.text),['v_0','x²','\\frac{1}{2}','x']);
 assert.ok(result.candidates[0].reasons.includes('ascii-script-or-identifier'));
 assert.ok(result.candidates[1].reasons.includes('unicode-script'));
 assert.ok(result.candidates[2].reasons.includes('tex-residue'));
});
test('source fields and dynamic kind remain distinguishable',()=>{
 const svg='<svg><text>v_1</text></svg>';
 const row=scanProblem({id:'EM-001',track:'normal',category:'EM',diagram:{svg},questions:[{id:1,html:svg}],solution:[{id:1,html:svg}],animation:{kind:'example'},lecture:{html:svg}});
 assert.equal(row.kind,'example');
 assert.deepEqual(row.fields.map(f=>f.place),['diagram','q1','answer1','lecture']);
 assert.equal(row.fields.reduce((n,f)=>n+f.figures,0),4);
});
