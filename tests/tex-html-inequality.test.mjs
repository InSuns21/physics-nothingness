import {test} from 'node:test';
import assert from 'node:assert/strict';
import {loadContent} from '../src/content.mjs';
import {renderProblem} from '../src/render.mjs';

test('HTML math comparisons survive rendering in every problem text section',()=>{
  const {problems,formulas}=loadContent();
  const p=structuredClone(problems.find(p=>p.id==='MEC-007'));
  const math='\\(0<d<M\\) / \\[a<b>c\\] / \\(x&lt;y\\)';
  const expected='\\(0&lt;d&lt;M\\) / \\[a&lt;b&gt;c\\] / \\(x&lt;y\\)';
  const fragment='<p>'+math+'<strong>後続文章</strong></p>';
  p.problem=fragment;
  p.questions[0].html=fragment;
  p.solution[0].html=fragment;
  p.lecture.html=fragment;
  p.column.html=fragment;
  const html=renderProblem(p,problems,formulas);
  assert.equal(html.split('<p>'+expected+'<strong>後続文章</strong></p>').length-1,5);
  assert.ok(!html.includes('&amp;lt;'));
  assert.ok(!html.includes('\\(0<d<M\\)'));
});

test('MEC-007 retains the mass restriction and its following conditions',()=>{
  const {problems,formulas}=loadContent();
  const p=problems.find(p=>p.id==='MEC-007');
  const html=renderProblem(p,problems,formulas);
  assert.ok(html.includes('\\(0&lt;d&lt;M\\)）の水を噴出した直後'));
  assert.ok(html.includes('\\(0&lt;d&lt;M\\) なので正であり'));
  assert.ok(html.includes('噴出した水はこの直後の台車に対して後方へ速さ'));
});
