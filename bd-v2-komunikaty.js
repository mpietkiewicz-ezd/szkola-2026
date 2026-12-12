document.addEventListener('DOMContentLoaded',()=>{
  let report='';
  const $=id=>document.getElementById(id), get=BD.value;
  const titles={initial:'Informacja o sytuacji w placówce',update:'Aktualizacja informacji',release:'Informacja o organizacji odbioru dzieci',end:'Informacja o zakończeniu zdarzenia'};
  const labels={school:'nazwa placówki',when:'data i godzina',fact:'potwierdzone informacje',care:'stan opieki',instruction:'wskazówki dla rodziców',next:'kolejna aktualizacja',channel:'kanał kontaktu'};
  function invalidate(){report='';BD.text('out','');$('output').hidden=true;}
  $('comm').addEventListener('input',invalidate);
  $('comm').addEventListener('change',invalidate);
  $('comm').onsubmit=e=>{
    e.preventDefault();
    const missing=Object.keys(labels).filter(k=>!get(k)).map(k=>labels[k]);
    report=['PROJEKT – DO WERYFIKACJI',titles[get('type')]||'Informacja dla rodziców',get('school')||'[Nazwa placówki]',get('when')||'[Data i godzina]','Szanowni Państwo,',get('fact')||'[Uzupełnij potwierdzone informacje.]',get('care')||'[Uzupełnij stan opieki.]',get('instruction')||'[Uzupełnij wskazówki.]','Kolejna informacja: '+(get('next')||'[uzupełnij]'),'Kontakt: '+(get('channel')||'[uzupełnij]'),'Dyrekcja placówki',missing.length?'BRAKI DO UZUPEŁNIENIA: '+missing.join(', '):'Przed wysłaniem potwierdź informacje i uzyskaj zatwierdzenie.','Przed wysłaniem sprawdź odbiorców i usuń zbędne dane osobowe. W sprawach indywidualnych użyj uzgodnionego, poufnego kanału.'].join('\n\n');
    BD.text('out',report);$('output').hidden=false;$('out').focus();
  };
  $('download').onclick=()=>{if(report)BD.download('projekt-komunikatu.txt',report)};
});
