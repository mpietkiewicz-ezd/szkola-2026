/* Bezpieczne Dzieci — zbiorcze potwierdzenie. Bez połączeń z usługami i bez nowego zapisu. */
(function(){
'use strict';
const courses=[
 {key:'bd-academy-basic-v42',name:'Bezpieczeństwo szkół i przedszkoli – podstawy',url:'kurs-podstawowy.html',kind:'basic'},
 {key:'bd-ac-spec-powietrze-1',name:'Szkoła wobec zagrożenia z powietrza',url:'kurs-powietrze.html',kind:'spec'},
 {key:'bd-ac-spec-cwiczenia-1',name:'Projektowanie ćwiczeń i doskonalenie bezpieczeństwa',url:'kurs-cwiczenia.html',kind:'spec'},
 {key:'bd-ac-spec-ciaglosc-1',name:'Blackout i ciągłość działania placówki',url:'kurs-ciaglosc.html',kind:'spec'},
 {key:'bd-ac-spec-olioc-1',name:'Zarządzanie bezpieczeństwem szkoły i przedszkola',url:'kurs-olioc.html',kind:'spec'}
];
const oldBasic=['bd-academy-basic-v41','bd-academy-basic-v4','bd-academy-basic-v31'];
const knownKeys=[...courses.map(c=>c.key),...oldBasic];
const $=id=>document.getElementById(id);
const valid=(x,low,high)=>Number.isInteger(x)&&x>=low&&x<=high;
function classify(raw,kind){
 if(raw===null)return {state:'missing',label:'Brak zapisu',detail:'W kursie możesz włączyć dobrowolny zapis postępu.'};
 let v;
 try{v=JSON.parse(raw)}catch{return {state:'invalid',label:'Nieczytelny zapis',detail:'Otwórz kurs i sprawdź jego stan.'}}
 const invalid={state:'invalid',label:'Nieczytelny zapis',detail:'Otwórz kurs i sprawdź jego stan.'};
 if(!v||typeof v!=='object'||Array.isArray(v)||v.enabled!==true)return invalid;
 if(kind==='basic'){
  if(!Array.isArray(v.read)||v.read.length!==4||!v.read.every(n=>valid(n,0,4))||!v.results||typeof v.results!=='object'||Array.isArray(v.results))return invalid;
  const keys=Object.keys(v.results);
  if(keys.some(k=>!['0','1','2','3'].includes(k)||!valid(v.results[k],7,8)||v.read[Number(k)]!==4))return invalid;
  const n=keys.length,steps=v.read.reduce((a,b)=>a+b,0);
  return n===4&&steps===16?{state:'passed',label:'Zaliczono',detail:'4/4 modułów · zapis lokalny'}:{state:'progress',label:'W trakcie',detail:n+'/4 modułów · '+steps+'/16 etapów nauki'};
 }
 if(!valid(v.read,0,7)||!valid(v.best,0,12)||(v.best!==0&&(!valid(v.best,10,12)||v.read!==7)))return invalid;
 return v.read===7&&valid(v.best,10,12)?{state:'passed',label:'Zaliczono',detail:'Test zaliczony · zapis lokalny'}:{state:'progress',label:'W trakcie',detail:v.read+'/7 etapów nauki'};
}
function readProgress(storage){
 return courses.map(c=>{
  try{return classify(storage.getItem(c.key),c.kind)}
  catch{return {state:'unavailable',label:'Zapis niedostępny',detail:'Sprawdź ustawienia pamięci przeglądarki.'}}
 });
}
function eraseProgress(storage){
 let failed=0;
 for(const key of knownKeys){
  try{storage.removeItem(key);if(storage.getItem(key)!==null)failed++}
  catch{failed++}
 }
 return failed;
}
/* Mały interfejs do testów jednostkowych; przeglądarka nie eksportuje danych. */
if(typeof module==='object'&&module.exports){module.exports={courses,knownKeys,classify,readProgress,eraseProgress};return}
const panel=$('bd-program-proof');if(!panel)return;
let checked=false,eligible=false,prepared=false,printing=false;
const getStorage=()=>{try{return window.localStorage}catch{return null}};
const unavailable=()=>courses.map(()=>({state:'unavailable',label:'Zapis niedostępny',detail:'Sprawdź ustawienia pamięci przeglądarki.'}));
const name=$('bd-program-name'),consent=$('bd-program-consent'),documentArea=$('bd-program-document'),options=$('bd-program-options');
const message=v=>{$('bd-program-status').textContent=v};
const privateMessage=v=>{$('bd-program-message').textContent=v};
function clearName(){
 name.value='';consent.checked=false;name.disabled=true;
 $('bd-program-person').textContent='Uczestnik (bez danych)';
 prepared=false;documentArea.hidden=true;
 $('bd-program-print').disabled=true;
}
function invalidatePreview(){
 prepared=false;documentArea.hidden=true;$('bd-program-print').disabled=true;
 $('bd-program-person').textContent='Uczestnik (bez danych)';
}
// Usuń ewentualny przywrócony przez przeglądarkę wpis przed pierwszą interakcją.
clearName();
function updateRows(rows){
 rows.forEach((state,i)=>{
  const li=$('bd-program-item-'+i);li.dataset.state=state.state;
  const badge=li.querySelector('.bd-program-state'),desc=li.querySelector('.bd-program-state-detail');
  badge.textContent=state.label;desc.textContent=state.detail;
 });
 const count=rows.filter(s=>s.state==='passed').length;
 $('bd-program-count').textContent=count+' / 5';
 $('bd-program-bar').value=count;
 $('bd-program-bar').setAttribute('aria-valuetext',count+' z 5 kursów zaliczonych');
 eligible=count===5;
 $('bd-program-prepare').disabled=!eligible;
 options.hidden=!eligible;
 if(!eligible)clearName();
 if(rows.some(r=>r.state==='unavailable'))message('Nie udało się odczytać wszystkich zapisów. Sprawdź ustawienia pamięci przeglądarki. Nie generujemy dokumentu z niepełnych danych.');
 else if(eligible)message('Znaleziono komplet pięciu zaliczeń. Możesz przygotować zbiorcze potwierdzenie, również bez imienia i nazwiska.');
 else message('Znaleziono '+count+' z 5 zaliczeń. Brak zapisu nie oznacza nieukończenia kursu. Jeśli ukończyłeś kurs w otwartej karcie, włącz tam zapis przed jej zamknięciem.');
}
function check(){
 checked=true;
 const storage=getStorage();
 updateRows(storage?readProgress(storage):unavailable());
 return eligible;
}
// Wszystkie odczyty są inicjowane przyciskiem; niczego nie odczytujemy przy wejściu na stronę.
$('bd-program-check').addEventListener('click',()=>{invalidatePreview();check();privateMessage('')});
$('bd-program-erase').addEventListener('click',()=>{
 if(!window.confirm('Usunąć zapis wszystkich pięciu kursów i starsze zapisy kursu podstawowego z tej przeglądarki? Najpierw zamknij pozostałe karty kursów. Wydruki i pobrane pliki trzeba usunąć osobno.'))return;
 const storage=getStorage();clearName();checked=true;
 const failed=storage?eraseProgress(storage):knownKeys.length;
 updateRows(storage?readProgress(storage):unavailable());options.hidden=true;eligible=false;$('bd-program-prepare').disabled=true;
 message(failed?'Nie udało się usunąć lub potwierdzić usunięcia wszystkich zapisów. Usuń dane witryny w ustawieniach przeglądarki.':'Usunięto zapisane postępy pięciu kursów i starsze zapisy kursu podstawowego. Nie usunięto wydruków i pobranych dokumentów.');
 privateMessage('');
});
consent.addEventListener('change',()=>{
 invalidatePreview();name.disabled=!consent.checked;
 if(!consent.checked)name.value='';
 else name.focus();
 privateMessage('');
});
name.addEventListener('input',()=>{invalidatePreview();privateMessage('')});
$('bd-program-clear').addEventListener('click',()=>{clearName();privateMessage('Wyczyszczono wpis i podgląd. Pobrany dokument usuń samodzielnie.');$('bd-program-prepare').focus()});
$('bd-program-prepare').addEventListener('click',()=>{
 if(!checked||!eligible||!check())return;
 // Wpis jest tekstem, nigdy HTML; nie trafia do adresu URL, zapisu ani logów.
 const ownName=consent.checked?name.value.trim().replace(/\s+/gu,' ').slice(0,100):'';
 $('bd-program-person').textContent=ownName||'Uczestnik (bez danych)';
 $('bd-program-date').textContent=new Date().toLocaleDateString('pl-PL');
 prepared=true;documentArea.hidden=false;$('bd-program-print').disabled=false;
 privateMessage('Dokument gotowy. Użyj przycisku „Drukuj / zapisz PDF”.');
 $('bd-program-preview-heading').focus();
});
$('bd-program-print').addEventListener('click',()=>{
 if(!prepared||!checked||!eligible||!check())return;
 printing=true;document.body.classList.add('bd-program-printing');
 try{window.print()}catch{
  printing=false;document.body.classList.remove('bd-program-printing');privateMessage('Nie udało się otworzyć okna drukowania. Spróbuj ponownie.');
 }
});
window.addEventListener('afterprint',()=>{
 if(!printing)return;
 printing=false;document.body.classList.remove('bd-program-printing');
 clearName();privateMessage('Podgląd i wpis wyczyszczono po zamknięciu okna drukowania. Zapisany plik pozostaje na Twoim urządzeniu.');
 $('bd-program-prepare').focus();
});
window.addEventListener('pagehide',()=>{
 printing=false;document.body.classList.remove('bd-program-printing');clearName();
 // Przy przejściu wstecz nie pokazujemy poprzedniego nazwiska ani stanu.
 checked=false;eligible=false;options.hidden=true;$('bd-program-prepare').disabled=true;
 $('bd-program-count').textContent='— / 5';$('bd-program-bar').value=0;$('bd-program-bar').setAttribute('aria-valuetext','Nie sprawdzono');
 for(let i=0;i<courses.length;i++){const li=$('bd-program-item-'+i);li.dataset.state='unchecked';li.querySelector('.bd-program-state').textContent='Nie sprawdzono';li.querySelector('.bd-program-state-detail').textContent=''}
 message('Sprawdź ponownie zapisany postęp.');privateMessage('');
});
window.addEventListener('storage',e=>{
 // Gdy użytkownik wcześniej wybrał sprawdzenie, nie pozwalamy użyć nieaktualnego podglądu.
 if(!checked||!(e.key===null||knownKeys.includes(e.key)))return;
 clearName();eligible=false;options.hidden=true;$('bd-program-prepare').disabled=true;
 $('bd-program-count').textContent='— / 5';$('bd-program-bar').value=0;$('bd-program-bar').setAttribute('aria-valuetext','Nie sprawdzono');
 for(let i=0;i<courses.length;i++){const li=$('bd-program-item-'+i);li.dataset.state='unchecked';li.querySelector('.bd-program-state').textContent='Nie sprawdzono';li.querySelector('.bd-program-state-detail').textContent=''}
 checked=false;message('Zapis kursów zmienił się w innej karcie. Sprawdź postęp ponownie.');
});
})();
