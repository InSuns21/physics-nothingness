import {test} from 'node:test';
import assert from 'node:assert/strict';
import {canReuse} from '../scripts/ci-proof.mjs';
const [head,tree,baseTree,other]=['a','b','c','d'].map(x=>x.repeat(40));
const context={head,tree,baseTree,pr:52};
const proof={version:1,head,tree,baseTree,pr:'52',mode:'selected'};
test('reuse only the identical verified PR tree and matching selected base',()=>{
  assert.equal(canReuse(proof,context),true);
  for(const change of [{tree:other},{head:other},{pr:53},{baseTree:other},{baseTree:''}])
    assert.equal(canReuse(proof,{...context,...change}),false);
  assert.equal(canReuse({...proof,mode:'full'},{...context,baseTree:other}),true);
  assert.equal(canReuse({...proof,mode:'none'},context),false);
  assert.equal(canReuse({...proof,version:2},context),false);
  assert.equal(canReuse(null,context),false);
});

test('smoke proof requires identical tree and base and is never represented as full',()=>{
  const smoke={...proof,mode:'smoke'};
  assert.equal(canReuse(smoke,context),true);
  assert.equal(canReuse(smoke,{...context,baseTree:other}),false);
  assert.equal(canReuse(smoke,{...context,tree:other}),false);
});
