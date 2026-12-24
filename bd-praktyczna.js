(()=>{
'use strict';
const $=id=>document.getElementById(id), txt=(id,v)=>$(id).textContent=v;
if($('lesson-view')){
 const lessons=JSON.parse($('lessons').textContent),extra=JSON.parse($('lesson-extras').textContent);
 let cards=[],i=0,origin;
 function draw(){
  $('lesson-view').style.setProperty('--stage',(i+1)*20+'%');txt('lesson-view-title',cards[i][0]);txt('lesson-view-text',cards[i][1]);txt('lesson-view-count',(i+1)+' / '+cards.length);$('lesson-view').scrollIntoView({block:'start'});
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
const additions=[
 [
  "Podam tylko nazwę parku.",
  "Opowiem, jak dotarłem do parku."
 ],
 [
  "Poczekam, aż ktoś poda numer.",
  "Podam nazwę mojego osiedla."
 ],
 [
  "Postaram się odgadnąć odpowiedź.",
  "Zacznę opowiadać od początku."
 ],
 [
  "📞",
  "W klasie ćwiczycie zgłoszenie. Czego użyjecie?",
  "Papierowego telefonu i wymyślonej historii.",
  "Prawdziwego połączenia na chwilę.",
  "Telefonu z wybranym numerem alarmowym.",
  "Połączenia z telefonu nauczyciela na 112.",
  "Rolę operatora odgrywa dorosły. Nie dzwonimy na próbę."
 ],
 [
  "👀",
  "Widzisz jedną osobę, która potrzebuje pomocy. Ktoś mówi o drugiej. Jak to opisać?",
  "Widzę jedną. O drugiej tylko słyszę.",
  "Na pewno są dwie.",
  "Na pewno jest tylko jedna.",
  "Poczekam, aż sam policzę wszystkich.",
  "Oddziel to, co widzisz, od tego, co mówią inni."
 ],
 [
  "📍",
  "Jesteś już po drugiej stronie ulicy. Gdzie potrzebna jest pomoc?",
  "Przy fontannie, po drugiej stronie ode mnie.",
  "Tam, gdzie teraz stoję.",
  "Przy najbliższym domu.",
  "Na mojej trasie do szkoły.",
  "Miejsce zdarzenia i miejsce rozmowy mogą się różnić."
 ],
 [
  "👂",
  "Nie słyszysz pytania operatora. Jak odpowiesz?",
  "Proszę powtórzyć, słabo słyszę.",
  "Chyba tak.",
  "Powtórzę swoje imię.",
  "Odpowiem na poprzednie pytanie.",
  "Poproś o powtórzenie zamiast zgadywać."
 ],
 [
  "🗣️",
  "Zauważasz, że pomyliły ci się nazwy parków. Co zrobisz?",
  "Od razu poprawię nazwę.",
  "Poczekam na kolejne pytanie o adres.",
  "Zacznę rozmowę od nowa przez drugi telefon.",
  "Poprawię nazwę po przyjeździe pomocy.",
  "Szybkie sprostowanie pomaga znaleźć właściwe miejsce."
 ],
 [
  "📲",
  "Operator zakończył rozmowę. Co z telefonem?",
  "Zostawię go włączonego i dostępnego.",
  "Wyłączę dla oszczędności baterii.",
  "Zadzwonię do kolegi na długą rozmowę.",
  "Włączę tryb samolotowy.",
  "Osoba przyjmująca zgłoszenie może oddzwonić."
 ],
 [
  "💬",
  "Kolega chce poznać szczegóły zdarzenia. Co powiesz klasie po ćwiczeniu?",
  "Jak opisać miejsce na wymyślonym przykładzie.",
  "Jak nazywała się osoba z prawdziwego zdarzenia.",
  "Pokażę zdjęcie poszkodowanego.",
  "Podam prywatny numer świadka.",
  "Zasady można omówić bez ujawniania cudzych danych."
 ],
 [
  "📷 Zdjęcie latarki",
  "🪞 Małe lusterko"
 ],
 [
  "Bidon bez korka",
  "Szklankę bez pokrywki"
 ],
 [
  "Przełożę wszystko do jednej ręki.",
  "Zostawię wybór do chwili wyjścia."
 ],
 [
  "🔋",
  "Latarka słabo świeci. Co sprawdzisz z dorosłym przed zapakowaniem?",
  "Czy działa po wymianie baterii.",
  "Czy ma wygodny uchwyt.",
  "Czy zmieści się w kieszeni.",
  "Czy obudowa jest jasna.",
  "Sprawdźcie sprzęt w działaniu."
 ],
 [
  "🌧️",
  "Co najlepiej ochroni papierową kartkę z kontaktem przed deszczem?",
  "Zamykany woreczek chroniący przed wodą.",
  "Papierowa koperta.",
  "Kieszeń z siatki.",
  "Kartka złożona na pół.",
  "Papier może zamoknąć i stać się nieczytelny."
 ],
 [
  "🥪",
  "Którą przekąskę wybierzecie na drogę bez lodówki, jeśli wszystkie są dla ciebie odpowiednie?",
  "Trwałą, gotową do jedzenia.",
  "Jogurt wymagający chłodzenia.",
  "Surowy ryż do ugotowania.",
  "Mrożonkę do podgrzania.",
  "Sprawdźcie z dorosłym sposób przechowywania i termin przydatności."
 ],
 [
  "🧣",
  "Ma być zimno. Co lepiej dołożyć do lekkiej kurtki?",
  "Ciepłą warstwę w swoim rozmiarze.",
  "Drugą identyczną cienką koszulkę zamiast bluzy.",
  "Samą czapkę z daszkiem.",
  "Dodatkową torbę na kurtkę.",
  "Ubranie dobierajcie do pogody i potrzeb."
 ],
 [
  "🗓️",
  "Jak upewnić się po kilku miesiącach, że zawartość nadal się przyda?",
  "Sprawdzić daty, rozmiary i działanie sprzętu.",
  "Zważyć zamknięty plecak.",
  "Sprawdzić tylko liczbę rzeczy.",
  "Porównać kolor opakowań.",
  "Dzieci rosną, a baterie i zapasy wymagają kontroli."
 ],
 [
  "🏠",
  "Kto powinien wiedzieć, gdzie leży przygotowany plecak?",
  "Domownicy, którzy będą go potrzebować.",
  "Tylko osoba, która go spakowała.",
  "Wyłącznie sąsiad.",
  "Tylko osoba, która kupiła plecak.",
  "Wspólnie ustalcie dostępne miejsce."
 ],
 [
  "🚪",
  "Trzeba szybko wyjść z dorosłym. Plecak został w innym pokoju. Co robisz?",
  "Idę z dorosłym i mówię mu o plecaku.",
  "Wracam sam po plecak.",
  "Proszę rodzeństwo o przyniesienie go.",
  "Zostaję, aż ktoś go znajdzie.",
  "Przy pilnym wyjściu nie opóźniaj go dla rzeczy."
 ],
 [
  "Zapytam nadawcę o nagrodę.",
  "Wyślę link koledze do sprawdzenia."
 ],
 [
  "Podam pierwszą część kodu.",
  "Prześlę zdjęcie całego SMS-a koledze."
 ],
 [
  "Sprawdzę liczbę polubień.",
  "Zapytam, czy wiadomość ma logo."
 ],
 [
  "📦",
  "SMS o dopłacie do paczki zawiera link. Jak dorosły może sprawdzić przesyłkę?",
  "Otworzyć znaną aplikację przewoźnika niezależnie od SMS-a.",
  "Odpisać nadawcy z numerem zamówienia.",
  "Wejść przez link z wiadomości.",
  "Zadzwonić na numer z tego SMS-a.",
  "Skorzystajcie z niezależnego, znanego kanału."
 ],
 [
  "⌛",
  "Wiadomość daje ci minutę na podanie hasła. Co oznacza taki pośpiech?",
  "Może być próbą wywarcia presji.",
  "Potwierdza prawdziwość wiadomości.",
  "Oznacza, że hasło jest już publiczne.",
  "Dowodzi, że pisze administrator.",
  "Presja czasu utrudnia spokojne sprawdzenie wiadomości."
 ],
 [
  "🔎",
  "Na zrzucie ekranu widać logo szkoły. Czego brakuje do potwierdzenia aktualności?",
  "Oryginalnego komunikatu z datą w kanale szkoły.",
  "Większego logo.",
  "Podpisu kolegi, który przesłał obraz.",
  "Wyraźniejszego zdjęcia.",
  "Logo łatwo skopiować, a stara wiadomość może wrócić do obiegu."
 ],
 [
  "🛡️",
  "Z dorosłym zgłaszasz podejrzany SMS do CERT Polska. Co przekażecie na 8080?",
  "Oryginalny SMS funkcją „Przekaż”.",
  "Samą nazwę nadawcy.",
  "Opis własnymi słowami zamiast SMS-a.",
  "Listę swoich kontaktów.",
  "Funkcja przekazania zachowuje treść wiadomości. Nie otwierajcie linku."
 ],
 [
  "🔑",
  "Po wpisaniu hasła na podejrzanej stronie czujesz niepokój. Od czego zaczniesz?",
  "Od razu powiem zaufanemu dorosłemu, co się stało.",
  "Poczekam na kolejny SMS.",
  "Usunę historię i zamilknę.",
  "Wrócę tam sprawdzić hasło.",
  "Szybkie zgłoszenie pozwala dorosłemu pomóc zabezpieczyć konto."
 ],
 [
  "📸",
  "Który przykład nadaje się na lekcję o oszustwach?",
  "Wymyślony SMS bez prawdziwych danych i aktywnego linku.",
  "Zrzut rozmowy z numerami znajomych.",
  "Prawdziwy link do kliknięcia przez klasę.",
  "Zdjęcie kodu logowania.",
  "Ćwicz rozpoznawanie sygnałów bez ryzyka i bez cudzych danych."
 ],
 [
  "📣",
  "Okazuje się, że przekazana przez ciebie wiadomość była fałszywa. Jak to naprawić?",
  "Sprostuję ją w tej samej grupie i wskażę źródło.",
  "Napiszę tylko do najlepszego kolegi.",
  "Poczekam, aż temat zniknie.",
  "Zamieszczę sam znak zapytania.",
  "Sprostowanie powinno dotrzeć do osób, które widziały błędną wiadomość."
 ],
 [
  "Po pierwszym nieodebranym telefonie.",
  "Gdy wszyscy będą już w drodze."
 ],
 [
  "Tylko godzinę spotkania.",
  "Wyłącznie nazwę całej dzielnicy."
 ],
 [
  "Pokażę prawdziwą kartę kontaktową.",
  "Udostępnię zdjęcie rodzinnego planu."
 ],
 [
  "🏫",
  "Opiekun spóźnia się po ciebie do świetlicy. Kogo poinformujesz?",
  "Osobę prowadzącą świetlicę.",
  "Tylko kolegę z klasy.",
  "Osobę czekającą przed szkołą.",
  "Wyłącznie młodsze rodzeństwo.",
  "Pozostań pod opieką personelu, który może sprawdzić ustalenia."
 ],
 [
  "📵",
  "Gdzie zapasowo przechować numer opiekuna, gdy zabraknie prądu?",
  "Na prywatnej papierowej karcie.",
  "Tylko w galerii telefonu.",
  "Wyłącznie w poczcie online.",
  "W publicznym wpisie.",
  "Papierowa kopia działa bez baterii. Zadbaj o prywatność."
 ],
 [
  "🧭",
  "Ustaliliście spotkanie przy bibliotece, ale są dwa wejścia. Co doprecyzować?",
  "Które wejście i jaki znak je wyróżnia.",
  "Kolor książek w środku.",
  "Ile pięter ma budynek.",
  "Kiedy powstała biblioteka.",
  "Każdy powinien rozpoznać to samo miejsce."
 ],
 [
  "🚧",
  "W ćwiczeniu pierwsze miejsce spotkania jest niedostępne. Co ustalić wcześniej?",
  "Drugie bezpieczne miejsce i kiedy z niego korzystać.",
  "Kto będzie czekał najdłużej.",
  "Kto pierwszy zauważy przeszkodę.",
  "Jak dotrzeć do zamkniętego miejsca za wszelką cenę.",
  "Plan zapasowy omawiamy z dorosłym. Nie idź samodzielnie w niebezpieczne miejsce."
 ],
 [
  "👵",
  "Babcia słabo słyszy. Jak sprawdzić, czy zna rodzinny plan?",
  "Pokazać zapis i poprosić o powtórzenie ustaleń.",
  "Powiedzieć raz z sąsiedniego pokoju.",
  "Założyć, że dowie się od innych.",
  "Zostawić nagranie głosowe bez sprawdzenia.",
  "Dobierzcie formę rozmowy do potrzeb domowników."
 ],
 [
  "🔄",
  "Opiekun zmienił numer. Co zrobić z planem?",
  "Zaktualizować wspólnie wszystkie używane kopie.",
  "Poprawić tylko swoją kartkę.",
  "Zapamiętać ostatnie dwie cyfry.",
  "Poczekać do następnego wyjazdu.",
  "Stara kopia może utrudnić kontakt."
 ],
 [
  "🎭",
  "Jak bezpiecznie sprawdzić plan w domu?",
  "Odegrać z dorosłym rozmowę na fikcyjnych danych.",
  "Zadzwonić na próbę na 112.",
  "Zniknąć bez zapowiedzi na spacerze.",
  "Wyłączyć wszystkim telefony bez uprzedzenia.",
  "Uprzedź uczestników i ustalcie, co przećwiczycie."
 ]
];
Object.keys(tasks).forEach((key,k)=>{
 const group=tasks[key],extra=additions.slice(k*10,k*10+10);
 group.forEach((row,i)=>row.splice(4,0,...extra[i]));
 group.push(...extra.slice(3));
});
function mix(a){for(let i=a.length-1;i;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
let kind,age,step,locked,slots,queue,errors;
function begin(items){
 queue=mix(items.slice());errors=[];step=0;
 const order=mix([0,1,2,3]);slots=mix(queue.map((_,i)=>order[i%4]));
 $('mission-play').hidden=false;render();
}
function render(){
 locked=false;
 const [pic,q,good,b,c,d,why]=queue[step],opts=mix([b,c,d]);
 $('mission-progress').max=queue.length;$('mission-progress').value=step;
 $('mission-play').querySelector('.bd-mission-scene').dataset.kind=kind;
 txt('mission-theme',({call:'Rozmowa z 112',bag:'Plecak awaryjny',sms:'Podejrzana wiadomość',home:'Rodzinna misja'})[kind]);
 txt('mission-age-tip',age==='young'?'Poproś dorosłego o przeczytanie sytuacji. Wybierz odpowiedź razem z nim.':age==='middle'?'Pomyśl: co sprawia, że ta decyzja jest bezpieczna?':'Pomyśl: jak wyjaśnisz swoją decyzję młodszemu dziecku?');
 opts.splice(slots[step],0,good);
 txt('mission-icon',pic);txt('mission-count','Krok '+(step+1)+' z '+queue.length);
 txt('mission-q',q);txt('mission-feedback','');$('mission-feedback').removeAttribute('data-result');
 const box=$('mission-options');box.replaceChildren();$('mission-next').hidden=true;
 opts.forEach((v,i)=>{
  const button=document.createElement('button');button.type='button';button.textContent='ABCD'[i]+'. '+v;
  button.onclick=()=>{
   if(locked)return;locked=true;
   if(v!==good)errors.push(queue[step]);
   for(const option of box.children){option.disabled=true;if(option===box.children[opts.indexOf(good)])option.classList.add('bd-correct');}
   button.classList.add('bd-chosen');$('mission-feedback').dataset.result=v===good?'good':'review';$('mission-progress').value=step+1;
   txt('mission-feedback',(v===good?'Dobra decyzja. ':'Spróbuj zapamiętać: '+good+' ')+why+(step===queue.length-1?' '+(age==='young'?'Opowiedz dorosłemu, co zapamiętasz.':challenge[kind][age==='middle'?0:1]):''));
   txt('mission-next',step===queue.length-1?'Podsumowanie':'Dalej');$('mission-next').hidden=false;$('mission-next').focus();
  };box.append(button)
 });
 $('mission-q').focus()
}
$('mission-start').onclick=()=>{kind=document.querySelector('[name=mission-kind-choice]:checked').value;age=$('mission-age').value;begin(tasks[kind].slice())};
$('mission-next').onclick=()=>{
 if(!locked)return;locked=false;if(++step<queue.length)return render();
 const box=$('mission-options');box.replaceChildren();$('mission-next').hidden=true;txt('mission-icon','🏁');
 txt('mission-count','Trafne decyzje w tej rundzie — '+(queue.length-errors.length)+' z '+queue.length);
 txt('mission-q',errors.length?'Jeszcze trochę praktyki':'Misja zakończona!');txt('mission-age-tip','');$('mission-feedback').removeAttribute('data-result');
 txt('mission-feedback',errors.length?'Powtórz tylko te sytuacje, które wymagały poprawy.':'Wymyśl podobną sytuację i omów ją z dorosłym.');
 if(errors.length){const retry=document.createElement('button');retry.type='button';retry.textContent='Powtórz trudne decyzje ('+errors.length+')';retry.onclick=()=>begin(errors.slice());box.append(retry)}
 $('mission-q').focus()
};
function stop(){ $('mission-play').hidden=true;locked=false;$('mission-start').focus(); }
 $('mission-stop').onclick=stop;
 for(const field of document.querySelectorAll('[name=mission-kind-choice],#mission-age'))field.addEventListener('change',()=>{$('mission-play').hidden=true;locked=false;});
})();
