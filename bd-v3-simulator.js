/* Fikcyjne ćwiczenie organizacyjne. Dziesięć kolejnych decyzji w każdym temacie. */
document.addEventListener('DOMContentLoaded',()=>{
 const $=id=>document.getElementById(id);
 const names={power:'Awaria energii i łączności',parents:'Odbiór dzieci po kryzysie',info:'Sprzeczne informacje o zagrożeniu'};
 const areas={care:'Opieka',services:'Usługi i łączność',verify:'Weryfikacja',comm:'Komunikacja'};
 let data,remaining,anchor,scenario,mode,i,log,answered,slots;
 const total=10;
 function addState(){
  const box=$('sim-state');box.replaceChildren();
  for(const k of Object.keys(areas).filter(k=>BDScenarios[scenario].some(s=>s.k===k))){
   const records=log.filter(x=>x.k===k),bad=records.filter(x=>!x.ok).length;
   const s=document.createElement('span');s.textContent=areas[k]+': '+(records.length?bad+' do omówienia / '+records.length+' decyzji':'jeszcze nie ćwiczono');box.append(s);
  }
 }
 function render(){
  answered=false;const s=data[i];$('sim-stage').textContent=names[scenario];$('sim-count').textContent='Decyzja '+(i+1)+' z '+total;
  $('sim-title').textContent=s.q;$('sim-desc').textContent=i?'Dotychczasowe decyzje: '+log.filter(x=>!x.ok).length+' do omówienia. '+(!log[i-1].ok&&log[i-1].k===s.k?'Uzupełniasz obszar poprzedniej decyzji.':'Kolejna sytuacja organizacyjna.'):'Wybierz najlepszą decyzję przy podanych założeniach.';
  $('sim-options').replaceChildren();$('sim-feedback').hidden=true;$('sim-next').hidden=true;$('sim-moderator').hidden=mode!=='team';addState();
  $('sim-next').textContent=i===total-1?'Zakończ i omów':'Kontynuuj';
  BDOrder(s.a,a=>a[2],slots[i]).forEach(a=>{const b=document.createElement('button');b.type='button';b.className='branch-option';b.textContent=a[0];b.onclick=()=>choose(s,a);$('sim-options').append(b)});$('sim-title').focus();
 }
 function choose(s,a){
  if(answered)return;answered=true;for(const b of $('sim-options').querySelectorAll('button'))b.disabled=true;
  const entry={k:s.k,q:s.q,decision:a[0],feedback:BDExplain(s,a),ok:a[2]};log.push(entry);
  const li=document.createElement('li');li.textContent=entry.q+' — '+entry.decision+' '+entry.feedback;$('sim-log').append(li);
  $('sim-feedback').textContent=entry.feedback;$('sim-feedback').hidden=false;$('sim-next').hidden=false;addState();$('sim-next').focus();
 }
 function finish(){
  $('sim-play').hidden=true;$('sim-end').hidden=false;
  const bad=log.filter(x=>!x.ok),summary='Właściwe priorytety: '+(log.length-bad.length)+' z '+log.length+'. Decyzje do omówienia: '+bad.length+'. Wynik nie jest oceną gotowości placówki.';
  $('sim-summary').textContent=summary;
  $('sim-report').textContent=['RAPORT ĆWICZENIA – Bezpieczne Dzieci',names[scenario],mode==='team'?'Tryb zespołowy':'Tryb indywidualny',summary,'',...log.flatMap((x,j)=>[(j+1)+'. '+x.q,'Decyzja: '+x.decision,'Omówienie: '+x.feedback,'']),...Object.keys(areas).filter(k=>BDScenarios[scenario].some(s=>s.k===k)).map(k=>areas[k]+': '+bad.filter(x=>x.k===k).length+' decyzji do omówienia'),'Wnioski: jaka luka organizacyjna ujawniła się w decyzjach? Kto odpowiada za poprawę? Jak sprawdzimy jej wykonanie?'].join('\n');
  $('sim-end').querySelector('button').focus();
 }
 $('sim-start').onclick=()=>{scenario=$('sim-type').value;const bank=BDScenarios[scenario];data=[bank[0]];anchor=bank.at(-1);remaining=BDShuffle(bank.slice(1,-1));mode=$('sim-mode').value;i=0;log=[];slots=BDSlots(total);$('sim-log').replaceChildren();$('sim-config').hidden=true;$('sim-end').hidden=true;$('sim-play').hidden=false;render()};
 $('sim-next').onclick=()=>{if(!answered||i>=total)return;answered=false;if(++i===total){finish();return}if(i===total-1)data.push(anchor);else{const last=log.at(-1);const covered=new Set([...log.map(x=>x.k),anchor.k]);const missing=[...new Set(remaining.map(q=>q.k))].filter(k=>!covered.has(k));const mustCover=missing.length>=total-1-i;const related=!last.ok?remaining.findIndex(q=>q.k===last.k):-1;const target=mustCover?remaining.findIndex(q=>missing.includes(q.k)):related;data.push(remaining.splice(target>=0?target:0,1)[0])}render()};
 $('sim-txt').onclick=()=>BD.download('raport-symulacji.txt',$('sim-report').textContent);
 $('sim-restart').onclick=()=>{$('sim-config').hidden=false;$('sim-end').hidden=true;$('sim-start').focus()};
});
