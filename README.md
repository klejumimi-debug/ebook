# Dzisiaj zaczynam

Kolorowa strona sprzedażowa 14-dniowego zeszytu ćwiczeń „Dzisiaj zaczynam”. Dostępne są dwie wersje: podstawowa (26 stron, 29,99 zł) i rozszerzona (52 strony, 39,99 zł). Rozszerzona zawiera cały program podstawowy oraz pięć wypełnionych przykładów i 15 dodatkowych kart pracy.

## Hosting

Strona jest statyczna i nie wymaga instalacji zależności ani budowania. Dotychczasowy `netlify.toml` nadal wskazuje katalog `site`. Na innym hostingu udostępnij zawartość `site` jako katalog główny.

Lokalny podgląd:

```bash
python3 -m http.server 3000 --directory site
```

## Uruchomienie zakupu

W pliku `site/oferta.js` uzupełnij osobno obiekty `warianty.podstawowy` i `warianty.rozszerzony`:

- `cenaPLN`: cena brutto w PLN jako liczba;
- `koszyk`: publiczny adres HTTPS koszyka tego produktu;
- `dostawa`: potwierdzony sposób dostawy pliku przez platformę sprzedaży.

Cena podstawowego jest ustawiona na 29,99 zł, rozszerzonego na 39,99 zł. Przycisk „Dodaj do koszyka” dodaje wybrany wariant do koszyka na stronie i nie przekierowuje do płatności. Klient ogląda podsumowanie, może zmienić wersję lub usunąć produkt. Dopiero „Przejdź do płatności” w koszyku prowadzi do publicznego adresu HTTPS wskazanego w `koszyk` danego wariantu. Ten ostatni przycisk jest aktywny po uzupełnieniu ceny, linku i sposobu dostawy. Można uruchomić jeden wariant niezależnie od drugiego.

W tym samym pliku można podać dane sprzedawcy, kontakt oraz publiczne adresy HTTPS dokumentów sprzedaży. Wartości są publiczne: nie dodawaj haseł ani kluczy API.

Płatność i wydanie pełnego PDF obsługuje podłączona platforma sprzedaży. Strona sama nie sprawdza transakcji ani nie wysyła e-booka. Sprawdź cenę, przekierowanie i dostawę w trybie testowym operatora przed uruchomieniem sprzedaży.

## Materiały

W publicznym katalogu znajdują się okładka, podglądy Dnia 1, Dnia 4 i karty podsumowania oraz dwa podglądy dodatków (wypełniony przykład filmu i karta zacięcia). Bezpłatny fragment PDF obejmuje sześć stron obu wersji. **Pełnego e-booka nie dodawaj do publicznego repozytorium ani katalogu `site`.** Prześlij go do platformy, która wydaje plik po potwierdzeniu płatności.

Podgląd stron otwiera się w oknie dialogowym, które można zamknąć klawiszem Esc. Układ dostosowuje się do telefonu, tabletu i komputera. Strona obsługuje ograniczenie animacji w ustawieniach systemowych.

Istniejące pliki czcionek Manrope zachowują licencję w `site/assets/Manrope-LICENSE.txt`.

## Pliki produktów

- Podstawowy: `Dzisiaj_zaczynam_Podstawowy.pdf` — 26 stron.
- Rozszerzony: `Dzisiaj_zaczynam_Rozszerzony.pdf` — 52 strony, zawiera całą podstawową wersję.

Pełne pliki produktów są przekazane właścicielowi poza repozytorium. Przypisz każdy z nich do właściwego koszyka na platformie sprzedaży. Klient kupuje jeden wariant.

## Koszyk na stronie

- Koszyk mieści jeden wariant e-booka, po jednym egzemplarzu. Rozszerzony zawiera całą wersję podstawową, dlatego zakup obu nie jest wymagany.
- Ponowne dodanie tej samej wersji nie zwiększa ilości. Dodanie innej zamienia poprzednią i pokazuje jasny komunikat.
- Nagłówek pokazuje licznik. Koszyk można otworzyć bez dodawania produktu, zamknąć klawiszem Esc, zmienić wariant lub opróżnić.
- W przeglądarce zapisywany jest wyłącznie identyfikator wariantu pod kluczem `dzisiaj-zaczynam-cart-v1`. Cena jest każdorazowo odczytywana z konfiguracji oferty. Gdy pamięć przeglądarki jest zablokowana, koszyk działa do odświeżenia strony.
- Koszyk nie przetwarza płatności, nie pobiera danych karty i nie potwierdza transakcji. Pełny PDF wydaje platforma sprzedaży po potwierdzeniu płatności.

## Podłączone produkty naffy

- Podstawowy: 29,99 zł; publiczny link produktu jest ustawiony w warianty.podstawowy.koszyk.
- Rozszerzony: 39,99 zł; publiczny link produktu jest ustawiony w warianty.rozszerzony.koszyk.

Przekierowanie następuje wyłącznie po kliknięciu przycisku w koszyku na stronie. Obsługa płatności i dostarczenie pliku odbywają się na naffy. Aktywacja konta płatniczego oraz wykonanie testu dostawy pozostają po stronie właściciela konta.
