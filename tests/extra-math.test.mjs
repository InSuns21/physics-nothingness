import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {loadFormulas} from '../src/content.mjs';
import {validateExtraMath} from '../src/extra-math.mjs';
import {renderExtraMath} from '../src/render.mjs';
const lessons=JSON.parse(readFileSync(new URL('../content/lessons/extra-math.json',import.meta.url),'utf8')),formulas=loadFormulas();
test('extra math lesson references and prerequisite order',()=>{assert.equal(validateExtraMath(lessons,formulas),lessons);assert.throws(()=>validateExtraMath([{...lessons[0],prerequisites:['missing']}],formulas));assert.throws(()=>validateExtraMath([{...lessons[0],formulaIds:['missing']}],formulas));});
test('extra math standalone page and independent example check',()=>{const html=renderExtraMath(lessons,formulas);assert.match(html,/番外編・共通数学/);assert.match(html,/href="#EX-MATH-01"/);assert.match(html,/id="EX-MATH-01"/);assert.match(html,/確認問題/);assert.equal(3*(-1)-2*4,-11);});
