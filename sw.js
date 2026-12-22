'use strict';
const root=self.registration.scope;
const url=page=>new URL(page,root).href;
const cache='manara-move:'+root;
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const c=await caches.open(cache);
 await Promise.all(['index.html','admin/index.html'].map(async page=>{
   const response=await fetch(url(page),{cache:'reload'});
   if(!response.ok||!(await response.clone().text()).includes('almanara-al-tolabya.vercel.app'))throw Error('Waiting for migration page');
   await c.put(url(page),response)
 }));
 await self.skipWaiting()
})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 // Only touch the previous portal's own cached pages, never other GitHub Pages apps.
 for(const key of ['app-shell-v10','assets-v10']){
   if(!(await caches.has(key)))continue;
   const previous=await caches.open(key);
   for(const req of await previous.keys())if(req.url.startsWith(root))await previous.delete(req)
 }
 await self.clients.claim();
})()));
self.addEventListener('fetch',event=>{
 const req=event.request;
 if(req.method!=='GET'||req.mode!=='navigate'||!req.url.startsWith(root))return;
 const fallback=url(/^admin(?:[/?#]|$)/.test(req.url.slice(root.length))?'admin/index.html':'index.html');
 event.respondWith((async()=>{
   try{
     const r=await fetch(req,{cache:'no-cache'});
     if(r.ok&&r.headers.get('content-type')?.includes('text/html'))return r;
   }catch{}
   return (await (await caches.open(cache)).match(fallback))||Response.error()
 })())
});
