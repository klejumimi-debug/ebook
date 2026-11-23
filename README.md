# Po próbnej maturze z matematyki

Polskojęzyczna strona sprzedażowa jednego PDF. Działa jako statyczna witryna i nie wymaga instalacji zależności.

## Podgląd

W katalogu repozytorium uruchom:

```bash
python3 -m http.server 3000 --bind 0.0.0.0 --directory site
```

Strona odpowiada pod adresem `http://127.0.0.1:3000/`. Katalog `site` jest całym katalogiem publikacji.

## Włączenie sprzedaży

1. Dodaj e-book do platformy takiej jak Naffy lub Easycart. Prześlij pełny PDF wyłącznie do platformy i skonfiguruj wydanie pliku po potwierdzeniu płatności.
2. W [site/oferta.js](site/oferta.js) wpisz cenę brutto jako liczbę w `cenaPLN`, publiczny adres HTTPS koszyka w `koszyk` oraz potwierdzony sposób dostawy w `dostawa`. Przycisk w sekcji oferty zacznie prowadzić do płatności, gdy wszystkie trzy pola będą uzupełnione.
3. W tym samym pliku uzupełnij `sprzedawca` i `kontakt` oraz wstaw adresy HTTPS udostępnionych dokumentów w polach `regulamin`, `prywatnosc` i `prawaKonsumenta`.
4. Sprawdź zgodność ceny na stronie i w koszyku. Zweryfikuj przekierowanie oraz dostęp do PDF po płatności, korzystając z trybu testowego operatora, jeśli go udostępnia.

W katalogu publikacji są tylko okładka oraz obrazy stron 2, 9 i 25. Pełny PDF nie należy do repozytorium.

## Publikacja

W Netlify zaimportuj repozytorium. Plik `netlify.toml` wskazuje `site` jako katalog publikacji. Witryna nie wymaga polecenia budowania. Na innym hostingu statycznym opublikuj zawartość `site` jako katalog główny witryny.
