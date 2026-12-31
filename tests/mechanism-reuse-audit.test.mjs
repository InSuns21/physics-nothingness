import assert from 'node:assert/strict';
import test from 'node:test';
import {classifyCandidate,scanMechanismRecords} from '../scripts/audit-mechanism-reuse.mjs';

test('mechanism triage: separate explicit replacement from limitation context',()=>{
  assert.deepEqual(classifyCandidate('原典の装置は権利のため保留。別候補として独立設計。'),['replacement-language','mechanism-and-limitation']);
  assert.deepEqual(classifyCandidate('装置機構を維持。原典本文と図は転載しない。'),[]);
  assert.deepEqual(classifyCandidate('原典の機構を独立資料で確認。原本未取得の部分は保留。'),['mechanism-and-limitation']);
  assert.deepEqual(classifyCandidate('原問の固定抵抗比・一つの可動接点・スイッチ放電を用いず、別の観測を設計。'),['component-omission']);
  assert.deepEqual(classifyCandidate('原文、図、数値は使用しない。'),[]);
  assert.deepEqual(classifyCandidate(null),['missing']);
  assert.deepEqual(classifyCandidate('   '),['missing']);
});

test('mechanism triage: current source inventory, diagnostic only',t=>{
  const {problems,audits}=scanMechanismRecords();
  assert.ok(problems.length>0);
  assert.ok(audits.length>0);
  assert.equal(new Set(problems.map(p=>p.id)).size,problems.length);
  const flagged=problems.filter(p=>p.reasons.length);
  const auditCandidates=audits.reduce((n,a)=>n+a.candidates.length,0);
  t.diagnostic('MECH-AUDIT '+JSON.stringify({problemCount:problems.length,auditCount:audits.length,problemCandidates:flagged.length,auditCandidates,origins:problems.reduce((acc,p)=>{acc[p.origin??'not-explicit']=(acc[p.origin??'not-explicit']??0)+1;return acc;},{})}));
  for(const p of flagged) t.diagnostic('MECH-PROBLEM '+JSON.stringify(p));
  for(const a of audits) if(a.candidates.length) t.diagnostic('MECH-REF '+JSON.stringify({path:a.path,lines:a.candidates.map(c=>c.line)}));
  // Heuristic matches and missing data are review candidates, never a pass/fail for rights or design.
});
