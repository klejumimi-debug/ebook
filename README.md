# Dzisiaj zaczynam

Kolorowa strona sprzedażowa 14-dniowego zeszytu ćwiczeń „Dzisiaj zaczynam”. Publikacja ma 26 stron, przykłady z różnych projektów oraz karty do własnych zapisków.

## Hosting

Strona jest statyczna i nie wymaga instalacji zależności ani budowania. Dotychczasowy `netlify.toml` nadal wskazuje katalog `site`. Na innym hostingu udostępnij zawartość `site` jako katalog główny.

Lokalny podgląd:

```bash
python3 -m http.server 3000 --directory site
```

## Uruchomienie zakupu

W pliku `site/oferta.js` uzupełnij:

- `cenaPLN`: cena brutto w PLN jako liczba;
- `koszyk`: publiczny adres HTTPS koszyka tego produktu;
- `dostawa`: potwierdzony sposób dostawy pliku przez platformę sprzedaży.

Po uzupełnieniu tych trzech danych przycisk „Kupuję e-book” prowadzi do koszyka. Bez nich strona pokazuje informację o przygotowaniu sprzedaży i nie przyjmuje zamówień.

W tym samym pliku można podać dane sprzedawcy, kontakt oraz publiczne adresy HTTPS dokumentów sprzedaży. Wartości są publiczne: nie dodawaj haseł ani kluczy API.

Płatność i wydanie pełnego PDF obsługuje podłączona platforma sprzedaży. Strona sama nie sprawdza transakcji ani nie wysyła e-booka. Sprawdź cenę, przekierowanie i dostawę w trybie testowym operatora przed uruchomieniem sprzedaży.

## Materiały

W publicznym katalogu znajdują się okładka, podglądy Dnia 1, Dnia 4 i karty podsumowania oraz bezpłatny fragment PDF (okładka i te trzy strony). **Pełnego e-booka nie dodawaj do publicznego repozytorium ani katalogu `site`.** Prześlij go do platformy, która wydaje plik po potwierdzeniu płatności.

Podgląd stron otwiera się w oknie dialogowym, które można zamknąć klawiszem Esc. Układ dostosowuje się do telefonu, tabletu i komputera. Strona obsługuje ograniczenie animacji w ustawieniach systemowych.

Istniejące pliki czcionek Manrope zachowują licencję w `site/assets/Manrope-LICENSE.txt`.
