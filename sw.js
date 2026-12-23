const C='clinic-v1';
const F='https://www.gstatic.com/firebasejs/10.12.2/firebase-';
const PRE=['./',F+'app.js',F+'auth.js',F+'firestore.js'];
const HOSTS=['www.gstatic.com','fonts.googleapis.com','fonts.gstatic.com','cdn.jsdelivr.net'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(PRE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(self.clients.claim())});
const keep=async(req,res)=>{if(res.ok||res.type==='opaque'){const c=await caches.open(C);await c.put(req,res.clone())}return res};
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET')return;
  const u=new URL(r.url);
  if(r.mode==='navigate'){
    const net=fetch(r).then(x=>keep('./',x));
    e.waitUntil(net.catch(()=>{}));
    e.respondWith(Promise.race([net,new Promise((_,no)=>setTimeout(no,4000))]).catch(async()=>(await caches.match('./'))||net));
  }else if(HOSTS.includes(u.hostname)){
    e.respondWith(caches.match(r).then(x=>x||fetch(r).then(y=>keep(r,y))));
  }
});
