/* Akşam Menüsü — Claude hesabı olmadan çalışma katmanı.
   Uygulamanın beklediği window.claude.use(...) arayüzünü tarayıcı içinde karşılar:
   db (Firebase ile aile senkronu, yoksa yalnızca bu cihaz), user (cihaz kimliği),
   assets (fotoğraflar bu cihazda, IndexedDB), downloads (normal dosya indirme). */
(function(){
'use strict';
const LS=k=>{try{return localStorage.getItem(k)}catch(e){return null}};
const LSset=(k,v)=>{try{v==null?localStorage.removeItem(k):localStorage.setItem(k,v)}catch(e){}};
const rnd=n=>{const a='abcdefghjkmnpqrstuvwxyz23456789',b=crypto.getRandomValues(new Uint8Array(n));return [...b].map(x=>a[x%a.length]).join('')};

/* cihaz kimliği ("Ben kimim?" için) */
let cihaz=LS('aksam-cihaz');if(!cihaz){cihaz='c_'+rnd(12);LSset('aksam-cihaz',cihaz)}

/* aile kodu: ?aile=KOD bağlantısıyla gelinirse kaydedilir */
try{const u=new URL(location.href),k=u.searchParams.get('aile');if(k&&/^[a-z0-9-]{8,40}$/.test(k)){LSset('aksam-aile',k);u.searchParams.delete('aile');history.replaceState(null,'',u.pathname+u.search+u.hash)}}catch(e){}
const CFG=window.AKSAM_FIREBASE&&window.AKSAM_FIREBASE.projectId?window.AKSAM_FIREBASE:null;

/* ---- fotoğraflar (IndexedDB) ---- */
window.__fotoURL={};
const idb=new Promise(ok=>{try{const r=indexedDB.open('aksam-foto',1);r.onupgradeneeded=()=>r.result.createObjectStore('f');r.onsuccess=()=>ok(r.result);r.onerror=()=>ok(null)}catch(e){ok(null)}});
const tx=async(mode,fn)=>{const d=await idb;if(!d)throw Object.assign(new Error('idb'),{code:'unavailable'});return new Promise((ok,no)=>{const t=d.transaction('f',mode),s=t.objectStore('f');const r=fn(s);t.oncomplete=()=>ok(r&&r.result);t.onerror=()=>no(t.error)})};
const fotoHazir=(async()=>{try{const d=await idb;if(!d)return;await new Promise(ok=>{const t=d.transaction('f','readonly'),c=t.objectStore('f').openCursor();c.onsuccess=()=>{const x=c.result;if(x){window.__fotoURL[x.key]=URL.createObjectURL(x.value);x.continue()}else ok()};c.onerror=ok})}catch(e){}window.dispatchEvent(new Event('aksam-yenile'))})();
const assets={
 upload:async blob=>{const id='yerel_'+rnd(10);await tx('readwrite',s=>s.put(blob,id));window.__fotoURL[id]=URL.createObjectURL(blob);return{id,url:window.__fotoURL[id]}},
 delete:async id=>{await tx('readwrite',s=>s.delete(id));if(window.__fotoURL[id]){URL.revokeObjectURL(window.__fotoURL[id]);delete window.__fotoURL[id]}}
};

/* ---- dosya indirme ---- */
const downloads={save:async({filename,data,mimeType})=>{
 const b=data instanceof Blob?data:new Blob([data],{type:mimeType||(/\.ics$/.test(filename)?'text/calendar':'application/octet-stream')});
 const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=filename;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),4000);return{status:'saved'}}};

/* ---- kullanıcı ---- */
const user={id:async()=>cihaz,can:async()=>true,isOwner:async()=>true,canEdit:async()=>true};

/* ---- veritabanı: Firebase Firestore (aile kodu varsa) ---- */
let durum={mod:CFG?(LS('aksam-aile')?'baglaniyor':'kodsuz'):'yerel',hata:''};
const L=src=>new Promise((ok,no)=>{const s=document.createElement('script');s.src=src;s.onload=ok;s.onerror=no;document.head.append(s)});
const V='10.12.2',G='https://www.gstatic.com/firebasejs/'+V+'/';
const dbP=(async()=>{
 const kod=LS('aksam-aile');if(!CFG||!kod)return null;
 try{
  await L(G+'firebase-app-compat.js');await Promise.all([L(G+'firebase-auth-compat.js'),L(G+'firebase-firestore-compat.js')]);
  const app=firebase.apps.length?firebase.app():firebase.initializeApp(CFG);
  await firebase.auth(app).signInAnonymously();
  const fs=firebase.firestore(app);try{await fs.enablePersistence({synchronizeTabs:true})}catch(e){}
  const ref=fs.collection('aileler').doc(kod);
  durum.mod='bagli';
  return{doc:()=>({
   onSnapshot:(cb,err)=>ref.onSnapshot({includeMetadataChanges:true},s=>cb({exists:s.exists,metadata:{fromCache:s.metadata.fromCache},data:()=>s.data()}),e=>{durum={mod:'hata',hata:String(e&&e.code||e)};err&&err(e)}),
   set:v=>ref.set(v)
  })};
 }catch(e){durum={mod:'hata',hata:String(e&&e.code||e&&e.message||e)};return null}
})();

window.claude={use:async n=>n==='db'?dbP:n==='user'?user:n==='assets'?assets:n==='downloads'?downloads:null};

/* uygulamanın Aile sekmesinde kullandığı yardımcılar */
window.AKSAM={
 firebaseVar:!!CFG,kod:()=>LS('aksam-aile'),durum:()=>durum,
 baglanti:()=>{const k=LS('aksam-aile');if(!k)return'';const u=new URL(location.href);u.hash='';u.search='?aile='+k;return u.toString()},
 yeniAile:()=>{const k=rnd(4)+'-'+rnd(4)+'-'+rnd(4);LSset('aksam-aile',k);location.reload()},
 katil:k=>{k=String(k||'').trim().toLowerCase();const m=k.match(/aile=([a-z0-9-]{8,40})/);if(m)k=m[1];if(!/^[a-z0-9-]{8,40}$/.test(k))return false;LSset('aksam-aile',k);location.reload();return true},
 ayril:()=>{LSset('aksam-aile',null);location.reload()}
};

/* çevrimdışı çalışma */
if('serviceWorker' in navigator&&location.protocol==='https:')addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}));
})();
