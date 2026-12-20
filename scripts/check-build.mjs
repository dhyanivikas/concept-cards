import assert from 'node:assert/strict';
import {readFile,readdir} from 'node:fs/promises';
import vm from 'node:vm';
const source=await readFile('dist/sw.js','utf8');
const courseFiles=await readdir('dist/courses');
assert.ok(courseFiles.some(name=>name.endsWith('.js')),'A course must be emitted as a separate lazy chunk');
const listeners={},stores=new Map(),scope='https://example.test/app/';let online=true,networkRequests=0;
const keyOf=request=>new URL(typeof request==='string'?request:request.url,scope).href;
const caches={
 async open(name){if(!stores.has(name))stores.set(name,new Map());const entries=stores.get(name);return{
  async addAll(paths){for(const path of paths)entries.set(keyOf(path),new Response('core'));},
  async match(request){return entries.get(keyOf(request))?.clone();},
  async put(request,response){entries.set(keyOf(request),response.clone());},
 };},
 async match(request){for(const entries of stores.values()){const found=entries.get(keyOf(request));if(found)return found.clone();}},
 async keys(){return [...stores.keys()];},async delete(name){return stores.delete(name);},
};
const self={registration:{scope},location:new URL(scope),addEventListener(name,fn){listeners[name]=fn;},skipWaiting(){}};
vm.runInNewContext(source,{self,caches,URL,Set,fetch:async()=>{networkRequests++;if(!online)throw Error('offline');return new Response('course content');}});
let installation;listeners.install({waitUntil(promise){installation=promise;}});await installation;
const courseURL=new URL(`courses/${courseFiles.find(f=>f.endsWith('.js'))}`,scope).href;
assert.equal(await caches.match(courseURL),undefined,'Installation must not prefetch unopened course content');
async function request(url,method='GET',mode='cors'){
 let response;listeners.fetch({request:{url,method,mode},respondWith(promise){response=promise;}});return response===undefined?undefined:await response;
}
assert.equal(await (await request(courseURL)).text(),'course content');assert.equal(networkRequests,1);
online=false;
assert.equal(await (await request(courseURL)).text(),'course content');assert.equal(networkRequests,1,'Opened course content should be served offline from its cache');
assert.equal(await (await request(scope,'GET','navigate')).text(),'core','Offline navigation should return the cached app shell');
assert.equal(await request(new URL('firebase-config.json',scope).href),undefined,'Runtime Firebase configuration must bypass the service worker');
assert.equal(await request('https://firestore.googleapis.com/example'),undefined,'Firebase traffic must bypass the static-file cache');
console.log(`Build checks passed: ${courseFiles.length} lazy course chunk(s), no unopened-course precache, opened-course offline cache, offline app shell, Firebase requests bypassed.`);
