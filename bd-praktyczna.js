(()=>{
'use strict';
const $=id=>document.getElementById(id), txt=(id,v)=>$(id).textContent=v;
if($('lesson-view')){
 const lessons=JSON.parse($('lessons').textContent),extra=JSON.parse($('lesson-extras').textContent);
 let cards=[],i=0,origin;
 function draw(){
  txt('lesson-view-title',cards[i][0]);txt('lesson-view-text',cards[i][1]);txt('lesson-view-count',(i+1)+' / '+cards.length);
  $('lesson-prev').disabled=i===0;$('lesson-next').disabled=i===cards.length-1;$('lesson-view-title').focus();
 }
 document.querySelectorAll('[data-lesson-screen]').forEach(b=>b.onclick=()=>{
  const n=+b.dataset.lessonScreen,[title,,,goal,,questions]=lessons[n],[story,key,home]=extra[n];
  cards=[[title,'Ćwiczymy na wymyślonym przykładzie. Nie podawaj prywatnych danych. Nie wykonuj prawdziwych połączeń.'],['Co się wydarzyło?',story],['Omówcie w parach',questions],['Porównajcie odpowiedzi',key],['Na zakończenie','Powiedz własnymi słowami, co zrobisz w podobnej sytuacji. '+home]];
  i=0;origin=b;$('lesson-view').hidden=false;draw();
 });
 $('lesson-prev').onclick=()=>{if(i>0){i--;draw()}};
 $('lesson-next').onclick=()=>{if(i<cards.length-1){i++;draw()}};
 $('lesson-close').onclick=()=>{$('lesson-view').hidden=true;origin.focus()};
 document.querySelectorAll('[data-lesson-print]').forEach(b=>b.onclick=()=>{
  const n=+b.dataset.lessonPrint,area=$('lesson-print-area');area.replaceChildren();
  for(const [tag,v] of [['h1',lessons[n][0]],['p','Karta ucznia • Pracujemy na fikcyjnym przykładzie. Nie wpisuj danych osobowych i nie wykonuj połączeń.'],['h2','Sytuacja'],['p',extra[n][0]],['h2','Twoja decyzja'],['p',lessons[n][5]],['p','Napisz lub narysuj odpowiedź.'],['div',' '],['h2','Do rozmowy w domu'],['p',extra[n][2]]]){
   const el=document.createElement(tag);el.textContent=v;area.append(el)
  }
  document.body.classList.add('bd-sheet');document.body.append(area);area.hidden=false;
  try{window.print()}finally{area.hidden=true;document.body.classList.remove('bd-sheet')}
 });
}
if(!$('mission-start'))return;
const tasks={
call:[
['☎️','W parku ktoś zasłabł. Jesteś w bezpiecznym miejscu. Co powiesz operatorowi w naszej wymyślonej rozmowie?','Ktoś zasłabł w parku Lipowym przy fontannie w Bajkowie.','Proszę przyjechać do parku, do którego chodzę po szkole.','Podaj zdarzenie i miejsce. Operator może nie znać twojego parku.'],
['⛲','Nie znasz numeru budynku. Co pomoże znaleźć miejsce?','Widzę fontannę i tablicę z nazwą parku.','Podam numer domu kolegi, który mieszka niedaleko.','Opisz to, co widzisz. Nie zgaduj adresu.'],
['👂','Operator pyta o coś, czego nie wiesz. Co odpowiesz?','Nie wiem. Posłucham kolejnego pytania.','Rozłączę się i zapytam kogoś obok.','Powiedz, czego nie wiesz. Poczekaj, aż operator pozwoli zakończyć rozmowę.']],
bag:[
['🎒','Z dorosłym pakujesz plecak. Co pomoże, gdy zgaśnie światło?','🔦 Sprawdzona latarka','📸 Aparat bez baterii','Sprawdźcie razem, czy latarka działa.'],
['💧','W plecaku jest miejsce na napój. Co wybierzesz?','Zakręconą butelkę wody','Otwarty kubek z wodą','Zamkniętą butelkę łatwiej przenieść bez rozlania.'],
['🧥','Plecak trudno unieść. Co dalej?','Razem z dorosłym sprawdzę ciężar i potrzebne rzeczy.','Dołożę jeszcze jedną torbę na zapas.','Dorosły pomoże dobrać rzeczy do twoich potrzeb. W czasie zagrożenia nie wracaj po plecak.']],
sms:[
['📱','Na ekranie pojawia się wiadomość „Wygrałeś telefon! Kliknij teraz”. Co zrobisz?','Pokażę wiadomość zaufanemu dorosłemu bez otwierania linku.','Sprawdzę link, żeby zobaczyć zdjęcie nagrody.','Obietnica nagrody może zachęcać do otwarcia fałszywej strony.'],
['🔐','Ktoś pisze „Tu kolega. Podaj kod z SMS-a”. Co zrobisz?','Zatrzymam kod dla siebie i zapytam dorosłego.','Wyślę kod, jeśli rozpoznam zdjęcie kolegi.','Zdjęcie można skopiować. Kod może dawać dostęp do konta.'],
['🏫','W grupie ktoś pisze, że jutro nie ma lekcji. Jak to sprawdzić?','Zapytam nauczyciela albo sprawdzę z dorosłym wiadomość ze szkoły.','Policzę, ile osób udostępniło tę informację.','Wiele osób może powtarzać tę samą pomyłkę.']],
home:[
['👪','Telefon się rozładował. Kiedy warto ustalić rodzinny plan kontaktu?','Wspólnie, zanim pojawi się problem.','Dopiero wtedy, gdy zgubimy się w tłumie.','Wcześniejsza rozmowa pomaga pamiętać, do kogo się zwrócić.'],
['🗺️','Co ustalicie razem na wypadek rozdzielenia podczas spaceru?','Znane, bezpieczne miejsce spotkania i sposób uzyskania pomocy.','Każdy sam wybierze miejsce, które dobrze zna.','Uzgodnijcie plan z wyprzedzeniem. W szkole pozostań pod opieką personelu.'],
['📝','Klasa rozmawia o planach rodzinnych. Co możesz opowiedzieć?','Jak ćwiczyliśmy na wymyślonym przykładzie.','Gdzie dokładnie spotykamy się i jakie mamy numery telefonów.','Prywatne informacje zostają w rodzinie.']]
};
const challenge={call:['Co może utrudnić odnalezienie miejsca?','Które informacje są pewne, a które pochodzą z drugiej ręki?'],bag:['Wyjaśnij, do czego przyda się wybrana rzecz.','Jak zmieni się wybór, jeśli plecak ma być lżejszy?'],sms:['Jak sprawdzisz nadawcę?','Jak sprawdzisz wiadomość innym kanałem, gdy ktoś wywiera presję?'],home:['Kto pomoże ci w realizacji planu?','Jak zmienisz plan przy braku łączności?']};
let kind,age,step,locked;
function render(){
 locked=false;const [pic,q,good,other,why]=tasks[kind][step];
 txt('mission-icon',pic);txt('mission-count','Krok '+(step+1)+' z 3');txt('mission-q',q+(age==='older'?' '+challenge[kind][1]:''));txt('mission-feedback','');
 const box=$('mission-options');box.replaceChildren();$('mission-next').hidden=true;
 for(const v of (Math.random()<.5?[good,other]:[other,good])){
  const b=document.createElement('button');b.type='button';b.textContent=v;
  b.onclick=()=>{if(locked)return;locked=true;
   for(const option of box.children)option.disabled=true;
   txt('mission-feedback',(v===good?'Dobra decyzja. ':'Spróbuj tak. '+good+' ')+why+' '+(age==='young'?'Opowiedz dorosłemu, co zapamiętasz.':age==='middle'?challenge[kind][0]:'Uzasadnij wybór i wskaż, co mogłoby zmienić twoją decyzję.'));
   txt('mission-next',step===2?'Zakończ misję':'Dalej');$('mission-next').hidden=false;$('mission-next').focus()
  };box.append(b)
 }
 $('mission-q').focus()
}
$('mission-start').onclick=()=>{kind=$('mission-kind').value;age=$('mission-age').value;step=0;$('mission-play').hidden=false;render()};
$('mission-next').onclick=()=>{if(!locked)return;if(++step<3)return render();$('mission-options').replaceChildren();$('mission-next').hidden=true;txt('mission-icon','🏁');txt('mission-count','3 z 3');txt('mission-q','Misja zakończona.');txt('mission-feedback','Podaj własny przykład i porozmawiaj o nim z dorosłym. Możesz wybrać kolejną misję.');$('mission-q').focus()};
for(const id of ['mission-kind','mission-age'])$(id).onchange=()=>{$('mission-play').hidden=true};
})();
