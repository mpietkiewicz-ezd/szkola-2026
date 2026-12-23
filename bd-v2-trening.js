document.addEventListener('DOMContentLoaded',()=>{
  const $=id=>document.getElementById(id);
  const bank=BDScenarios[$('scenarios').textContent.trim()];
  let data=BDSession(bank),slots=BDSlots(data.length);
  let i=0,history=[],report='',answered=false;
  function render(){
    answered=false;const s=data[i];
    BD.text('step','Sytuacja '+(i+1)+' z '+data.length);
    $('fill').style.width=100*(i+1)/data.length+'%';
    BD.text('question',s.q);$('opts').replaceChildren();
    const l=document.createElement('legend');l.textContent='Wybierz najlepszą decyzję';$('opts').append(l);
    BDOrder(s.a.map((a,k)=>k),k=>s.a[k][2],slots[i]).forEach(k=>{
      const label=document.createElement('label'),inp=document.createElement('input');
      label.className='option';inp.type='radio';inp.name='decision';inp.value=k;inp.required=true;
      label.append(inp,document.createTextNode(s.a[k][0]));$('opts').append(label);
    });
    $('choices').hidden=false;$('feedback').hidden=true;$('next').hidden=true;$('finish').hidden=true;$('question').focus();
  }
  $('choices').onsubmit=e=>{
    e.preventDefault();const checked=$('opts').querySelector('input:checked');if(!checked||answered)return;
    const s=data[i],a=s.a[Number(checked.value)];if(!a)return;answered=true;
    const ex=BDExplain(s,a);history.push({q:s.q,choice:a[0],correct:a[2],ex});
    BD.text('feedback',ex);$('choices').hidden=true;$('feedback').hidden=false;$('next').hidden=false;
    $('next').textContent=i===data.length-1?'Zakończ trening':'Kolejna sytuacja';$('next').focus();
  };
  $('next').onclick=()=>{
    if(!answered||i>=data.length)return;answered=false;i++;
    if(i<data.length){render();return}
    $('question').textContent='Podsumowanie';$('feedback').hidden=true;$('next').hidden=true;
    report=[document.title,'Właściwe priorytety: '+history.filter(x=>x.correct).length+'/'+data.length,'Wynik edukacyjny, nie ocena bezpieczeństwa placówki.',...history.map((h,j)=>(j+1)+'. '+h.q+'\nWybrano: '+h.choice+'\n'+h.ex),'Do omówienia z zespołem: czego zabrakło? Kto odpowiada za zmianę i jak sprawdzimy ją w kolejnym ćwiczeniu?'].join('\n\n');
    BD.text('summary',report);$('finish').hidden=false;$('summary').focus();
  };
  $('export').onclick=()=>BD.download('raport-treningu.txt',report);
  $('restart').onclick=()=>{i=0;history=[];report='';data=BDSession(bank);slots=BDSlots(data.length);render()};render();
});
