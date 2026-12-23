(()=>{'use strict';document.addEventListener('DOMContentLoaded',()=>{const nav=document.querySelector('header .nav nav'),toggle=document.querySelector('.bd3-menu');if(nav&&toggle){document.documentElement.classList.add('bd-nav-js');toggle.onclick=()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open))};nav.querySelectorAll('a').forEach(a=>{if(a.getAttribute('href')===location.pathname.split('/').pop()){a.classList.add('active');a.setAttribute('aria-current','page')}});document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){nav.classList.remove('open');toggle.setAttribute('aria-expanded','false');toggle.focus()}})}const status=document.getElementById('offline-status');const install=document.getElementById('offline-install');if(install){
const remove=document.getElementById('offline-remove');
async function newestWorker(reg){
 if(reg.active&&!reg.installing&&!reg.waiting)await reg.update();
 const worker=reg.installing||reg.waiting||reg.active;
 if(!worker)throw new Error('Nie znaleziono mechanizmu offline.');
 if(worker.state==='activated')return worker;
 return new Promise((resolve,reject)=>{
  const finish=()=>{clearTimeout(timer);worker.removeEventListener('statechange',check)};
  const check=()=>{if(worker.state==='activated'){finish();resolve(worker)}else if(worker.state==='redundant'){finish();reject(new Error('Nie udało się aktywować aktualnego mechanizmu offline.'))}};
  const timer=setTimeout(()=>{finish();reject(new Error('Aktualizacja mechanizmu offline trwa zbyt długo. Odśwież stronę i spróbuj ponownie.'))},20000);
  worker.addEventListener('statechange',check);check();
 });
}
install.onclick=async()=>{
 if(!('serviceWorker'in navigator)||!window.isSecureContext){status.textContent='Tryb offline wymaga HTTPS lub localhost i obsługi Service Worker.';return}
 install.disabled=true;remove.disabled=true;status.textContent='Sprawdzanie aktualizacji i zapisywanie pakietu edukacyjnego…';
 try{
  const reg=await navigator.serviceWorker.register('bd-v3-sw.js');
  const worker=await newestWorker(reg);
  const chan=new MessageChannel();
  const result=new Promise((resolve,reject)=>{
   const timeout=setTimeout(()=>{chan.port1.close();reject(new Error('Nie potwierdzono zapisu aktualnego pakietu. Odśwież stronę i spróbuj ponownie.'))},60000);
   chan.port1.onmessage=e=>{clearTimeout(timeout);chan.port1.close();e.data?.ok&&e.data.protocol===2?resolve(e.data):reject(new Error(e.data?.error||'Nie potwierdzono zapisu aktualnego pakietu.'))};
  });
  worker.postMessage({type:'CACHE_BD3_V2'},[chan.port2]);
  const r=await result;status.textContent='Zapisano '+r.count+' plików. Dostęp do materiałów zależy od pamięci przeglądarki.';
 }catch(e){status.textContent='Nie udało się przygotować pakietu: '+e.message}finally{install.disabled=false;remove.disabled=false}
};
document.getElementById('offline-remove').onclick=async()=>{install.disabled=true;remove.disabled=true;try{for(const k of await caches.keys())if(k.startsWith('bd3-'))await caches.delete(k);for(const r of await navigator.serviceWorker.getRegistrations())if(r.active?.scriptURL.endsWith('/bd-v3-sw.js'))await r.unregister();status.textContent='Usunięto zapisany pakiet. Odśwież stronę.'}catch(e){status.textContent='Nie udało się usunąć pakietu: '+e.message}finally{install.disabled=false;remove.disabled=false}}}})})();
