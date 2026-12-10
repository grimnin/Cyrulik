# Cyrulik Śląski

## Źródło kodu i sposób pracy

- Kod aplikacji rozwijamy w `grimnin/Cyrulik`. Punktem wyjścia jest aktualne `main`.
- ChatGPT Sites to prywatny podgląd do konsultacji. Akceptowane zmiany z podglądu przenoś do repozytorium i sprawdzaj, czy pasują do aktualnego frontendu i API.
- Zmiany zapisuj na osobnej gałęzi i zgłaszaj w pull requeście do `main`. Podaj wynik testów i link do PR. Scalenie zostaw właścicielowi, chyba że poprosi o nie wprost.
- Większe zmiany wizualne najpierw pokaż w podglądzie, a dopiero po konsultacji traktuj jako nową wersję bazową.

## Aplikacja

- `backend/`: Java 21 (JDK), Spring Boot, Maven Wrapper, JPA, Flyway oraz PostgreSQL 17 w Docker Compose.
- `frontend/`: Angular 21, TypeScript, SCSS i Node w wersji określonej w `frontend/.nvmrc`.
- Polecenia startowe i weryfikacyjne są w README. Przed wysłaniem zmian uruchom odpowiednie testy. Workflow CI sprawdza backend i frontend.
- Encje menu i usług mają własne tabele. API prototypu nadal korzysta z danych JSON. Migracje Flyway dodawaj jako kolejne wersje.
- Zachowaj konfigurowalne odnośniki Booksy i Pyszne.pl. Booksy obsługuje rezerwacje, a Pyszne.pl zamówienia do czasu odrębnej decyzji o rozwiązaniu własnym.

## Projekt i treść

- Punktem odniesienia są zaakceptowane widoki i późniejsze komentarze właściciela. Zachowuj śląski charakter, ciemne tła, kremową typografię, mosiężne detale i oszczędne ornamenty.
- Używaj dostępnych, zatwierdzonych zdjęć lokalu i produktów. Materiały poglądowe oznaczaj w prototypie i zastępuj rzeczywistymi po ich otrzymaniu.
- Dane kontaktowe, adresy profili, ofertę i ceny publikuj po weryfikacji. Pozycje robocze i karty przykładowe oznaczaj jako takie.
