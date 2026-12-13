# Bezpieczne Dzieci 5.0 — identyfikacja wizualna

Wersja wizualna: 12.12.2026. Baza: eca8205313011e5d8dc67fe40d5880cdc133f158.

## Znak i kolorystyka
Tarcza + otwarta książka + bursztynowy grzbiet. `bd5-mark.svg` to znak wektorowy; `favicon.png` to wersja rastrowa. Zachować wolną przestrzeń co najmniej 1/8 szerokości znaku. Nie imitować logotypów służb ani oznaczeń urzędowych. Nie wykonano badania podobieństwa znaków towarowych.

| Kolor | Zastosowanie |
|---|---|
| #102E3E | Granat marki, tła i nagłówki |
| #0A7269 | Morski, działania i baza wiedzy |
| #BFEAD8 | Mięta, akcent na granacie |
| #F4C76A | Bursztynowy akcent marki |
| #F7F8FA | Neutralne tło |
| #24599A | Akademia |
| #6550A0 | Laboratorium |
| #935013 | Rodzina |
| #A83C62 | Strefa dziecka |

Kolor nie jest jedynym nośnikiem znaczenia. Bursztyn jako akcent marki nie oznacza sam w sobie ostrzeżenia.

## Typografia i układ
Lokalna typografia systemowa, bez pobierania fontów z internetu; w materiałach promocyjnych krój Lato. Nagłówki zwarte, treść zasadnicza 16 px / 1,65 na wspólnych szablonach. Brak nowych mechanizmów śledzenia.

`bd5-identity.css` jest jedną wydzieloną warstwą identyfikacji, z selektorami ograniczającymi zmiany układu do wspólnych szablonów. Starsze gry zachowują swoje interfejsy i logikę. Nie usuwano historycznych arkuszy CSS ani materiałów PDF, nie przebudowywano certyfikatów. Styl wydruku dokumentów pozostaje zasadniczo dotychczasowy.

## Grafiki promocyjne
60 grafik PNG 1200×630 w plikach `og-bd5-*.png`. Wspólna kompozycja: granatowe tło, znak, akcent działu, tytuł materiału i domena. Każda strona ma indywidualne metadane Open Graph i Twitter. Nie umieszczać niepotwierdzonych patronatów, statystyk uczestników ani twierdzeń o akredytacji. Dotychczasowe adresy grafik pozostają dostępne; `og-image.png` odświeżono jako grafikę ogólną.

## Testy przed publikacją
Kontrola statyczna wykonana: porównanie skryptów, identyfikatorów, adresów kanonicznych, odwołań do zasobów, metadanych i listy plików offline. Testy przeglądarkowe oraz instalacja Service Workera były zablokowane przez środowisko. Przed promocją należy sprawdzić 320/390/768/1440 px, powiększenie, nawigację klawiaturą, kursy, generatory, druk, cache offline i podglądy udostępniania. Zmiana nie jest recenzją merytoryczną kursów.

## Wydanie 5.1 — 13.12.2026
Zmieniono nazwy i opisy kursów, doprecyzowano charakter samokształcenia oraz odświeżono oznaczenie potwierdzeń. Nie zmieniano podstaw merytorycznych kursów, progów testów ani istniejących adresów URL.
