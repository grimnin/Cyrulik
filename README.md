# Cyrulik Śląski

Prototyp strony kafeterii i salonu fryzjerskiego. Frontend i backend są w jednym repozytorium i uruchamiają się osobno.

- `backend/` — Java 21, Spring Boot, Maven Wrapper, Spring Data JPA, Flyway, Spring Security, Actuator i Testcontainers.
- `frontend/` — Angular 21, TypeScript, SCSS i Vitest.
- `compose.yaml` — lokalna baza PostgreSQL 17.
- `.github/workflows/ci.yml` — testy i budowanie obu części projektu.

## Uruchomienie lokalne

Wymagania: Java 21, Node.js 24 z npm oraz Docker z Compose.

```bash
docker compose up -d --wait db
cd backend
./mvnw spring-boot:run
```

W drugim terminalu, z katalogu repozytorium:

```bash
cd frontend
npm ci
npm start
```

Frontend działa pod adresem `http://localhost:4200`, a stan backendu można sprawdzić pod `http://localhost:8090/actuator/health`. Serwer deweloperski Angulara przekazuje zapytania `/api` do backendu.

Compose używa poświadczeń deweloperskich i udostępnia bazę wyłącznie lokalnie. Dane połączenia backendu można zmienić przez `DATABASE_URL`, `DATABASE_USER` i `DATABASE_PASSWORD`. Migracje Flyway umieszczamy w `backend/src/main/resources/db/migration/` wraz z pierwszym modelem danych. Spring Security udostępnia publicznie odczyt menu, linków i stanu aplikacji.

## Weryfikacja

- Backend: `cd backend && ./mvnw verify`. Test integracyjny uruchamia własny PostgreSQL w Dockerze.
- Frontend: `cd frontend && npm test -- --watch=false && npm run build`.

## Zakres prototypu

- Strona główna, kafeteria pod `/kafeteria` i fryzjerstwo pod `/fryzjerstwo`.
- API `GET /api/menu` zwraca roboczy wybór pozycji z dostarczonych kart. Pole `image` jest opcjonalne. Źródłem danych jest plik `backend/src/main/resources/prototype/menu.json`; ceny wymagają potwierdzenia przed publikacją.
- `GET /api/links` udostępnia adresy przycisków. Ustaw `BOOKING_URL` i `ORDERING_URL` na adresy profili lokalu po ich weryfikacji. Domyślne adresy prowadzą do stron głównych Booksy i Pyszne.pl. Etykietę dostawcy zamówień ustawia `ORDERING_PROVIDER`.
- Cennik fryzjerski, adres i godziny czekają na dane od właściciela. Zdjęcia i znak w nagłówku są materiałem ilustracyjnym prototypu.
