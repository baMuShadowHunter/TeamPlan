import test from 'node:test';
import assert from 'node:assert/strict';
import {mkdtemp,rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {createStore} from '../src/store.mjs';
test('persist and serialize changes',async()=>{
 const dir=await mkdtemp(join(tmpdir(),'teamplan-'));
 try {
  const path=join(dir,'data.json'), store=createStore(path);
  assert.deepEqual(await store.read(),[]);
  await Promise.all([store.change(a=>[...a,1]),store.change(a=>[...a,2])]);
  assert.deepEqual(await createStore(path).read(),[1,2]);
  await assert.rejects(store.change(()=>{throw Error('fail')}));
  await store.change(a=>[...a,3]);
  assert.deepEqual(await store.read(),[1,2,3]);
 } finally {await rm(dir,{recursive:true,force:true});}
});
