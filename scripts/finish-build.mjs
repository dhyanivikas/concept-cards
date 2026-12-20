import { readdir, readFile, writeFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
async function files(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  return (await Promise.all(entries.map(entry => entry.isDirectory() ? files(`${dir}/${entry.name}`) : `${dir}/${entry.name}`))).flat();
}
const paths = (await files('dist')).filter(p => !p.endsWith('sw.js') && !p.endsWith('firebase-config.json'));
const hash = createHash('sha256');
for (const file of paths.sort()) hash.update(await readFile(file));
const version = hash.digest('hex').slice(0, 12);
const urls = ['./', ...paths.map(p => `./${p.slice(5)}`)];
await writeFile('dist/.nojekyll', '');
await writeFile('dist/sw.js', `const CACHE='concept-cards-${version}';
const FILES=${JSON.stringify(urls)};
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(FILES))));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>key.startsWith('concept-cards-')&&key!==CACHE).map(key=>caches.delete(key))))));
self.addEventListener('message',event=>{if(event.data==='SKIP_WAITING')self.skipWaiting();});
self.addEventListener('fetch',event=>{
 const url=new URL(event.request.url);
 if(event.request.method!=='GET'||url.origin!==self.location.origin||url.pathname.endsWith('firebase-config.json'))return;
 if(event.request.mode==='navigate')event.respondWith(fetch(event.request).catch(()=>caches.open(CACHE).then(cache=>cache.match('./index.html'))));
 else event.respondWith(caches.match(event.request).then(hit=>hit||fetch(event.request)));
});
`);
console.log(`Offline release ${version}: ${urls.length} assets cached. Runtime cloud configuration is never cached.`);
