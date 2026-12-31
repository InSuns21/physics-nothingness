import {loadProblems,loadFormulas} from '../src/content.mjs';
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {isProblemTitle,validate} from '../src/schema.mjs';
const problems=loadProblems();
const formulas=loadFormulas();

test('problem title must describe an action followed by the character',()=>{
  for(const title of ['光を遮る時刻だけ記録するおばさん','液滴を消すためにもう一方を冷やすおじさん','反射板を往復させてうなりを測るおじさん','円盤を回すおばさん','球を運ぶおじさん','傾いたレールの運動を調べるおにいさん','電圧を読まないおにいさん','一定間隔でしか電圧を読まないおじさん'])assert.ok(isProblemTitle(title),title);
  for(const title of ['',null,'単振動','振動おじさん','振動おにいさん','おにいさん','光を測るおにいさん。','光を測るおにいさん（補足）','おじさん','測る人','光を測るおじさん（波動）','光を測るおじさん。',' 光を測るおじさん','光を測るおじさん\n','光を\n測るおじさん','<b>光を測るおじさん'])assert.ok(!isProblemTitle(title),String(title));
});

test('schema rejects nonconforming titles for normal and extra problems and person mismatches',()=>{
  validate(problems,formulas);
  for(const track of ['normal','extra']){
    const bad=structuredClone(problems);bad[0].track=track;bad[0].title='単振動の周期';
    assert.throws(()=>validate(bad,formulas),/title must end/);
  }
  const mismatch=structuredClone(problems);const p=mismatch[0];
  p.title='光を測る'+(p.column.person==='おじさん'?'おばさん':'おじさん');
  assert.throws(()=>validate(mismatch,formulas),/title\/column person mismatch/);
});

test('schema accepts おにいさん and still requires a matching column person',()=>{
  const sample=structuredClone(problems); const p=sample[0];
  p.title='光を測るおにいさん';p.column.person='おにいさん';validate(sample,formulas);
  p.column.person='おじさん';assert.throws(()=>validate(sample,formulas),/title\/column person mismatch/);
});
