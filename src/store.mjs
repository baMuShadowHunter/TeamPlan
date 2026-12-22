import {readFile,writeFile,rename,mkdir} from 'node:fs/promises';
import {dirname} from 'node:path';
export function createStore(path) {
 let queue=Promise.resolve();
 async function read() {
  try { return JSON.parse(await readFile(path,'utf8')); }
  catch(e) { if(e.code==='ENOENT') return []; throw e; }
 }
 function change(fn) {
  const job=queue.then(async()=>{
   const next=await fn(await read());
   await mkdir(dirname(path),{recursive:true});
   await writeFile(path+'.tmp',JSON.stringify(next,null,2));
   await rename(path+'.tmp',path);
   return next;
  });
  queue=job.catch(()=>{});
  return job;
 }
 return {read,change};
}
