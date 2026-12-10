# Cyrulik Śląski

Prototyp strony kafeterii i salonu fryzjerskiego. Frontend i backend są w jednym repozytorium i uruchamiają się osobno.

- `backend/` — Java 21, Spring Boot, Maven Wrapper, Spring Data JPA, Flyway, Spring Security, Actuator i Testcontainers.
- `frontend/` — Angular 21, TypeScript, SCSS i Vitest.
- `compose.yaml` — lokalna baza PostgreSQL 17.
- `.github/workflows/ci.yml` — testy i budowanie obu części projektu.

## Uruchomienie lokalne

Wymagania: JDK 21, Node.js w wersji z `frontend/.nvmrc` wraz z npm oraz działający Docker z Compose.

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

Compose używa poświadczeń deweloperskich i udostępnia bazę wyłącznie lokalnie. Dane połączenia backendu można zmienić przez `DATABASE_URL`, `DATABASE_USER` i `DATABASE_PASSWORD`. Migracje Flyway znajdują się w `backend/src/main/resources/db/migration/`. Spring Security udostępnia publicznie odczyt menu, linków i stanu aplikacji.

## Weryfikacja

- Backend: `cd backend && ./mvnw verify`. Test integracyjny uruchamia własny PostgreSQL w Dockerze.
- Frontend: `cd frontend && npm ci && npm test -- --watch=false && npm run build`.
- GitHub Actions wykonuje obie weryfikacje przy pushu i pull requeście.

## Zakres prototypu

- Strona główna, gastrobar pod `/kafeteria`, fryzjerstwo pod `/fryzjerstwo`, informacje i kontakt pod `/o-nas`, wydarzenia specjalne oraz opinie.
- API `GET /api/menu` zwraca roboczy wybór pozycji z dostarczonych kart. Pole `image` jest opcjonalne. Źródłem danych jest plik `backend/src/main/resources/prototype/menu.json`; ceny wymagają potwierdzenia przed publikacją.
- `GET /api/links` udostępnia adresy przycisków. Ustaw `BOOKING_URL` i `ORDERING_URL` na adresy profili lokalu po ich weryfikacji. Domyślne adresy prowadzą do profilu salonu w Booksy i do gastrobaru na Pyszne.pl (pod nazwą Tauzen Pizza). Etykietę dostawcy zamówień ustawia `ORDERING_PROVIDER`.
- Widok fryzjerstwa pokazuje wybór usług z Booksy. Godziny otwarcia czekają na dane od właściciela. Zdjęcia i znak w nagłówku są materiałem ilustracyjnym prototypu.

## Kod i podgląd

Kod aplikacji znajduje się w tym repozytorium. Zasady współpracy i kryteria zmian opisuje [AGENTS.md](AGENTS.md). Prywatny podgląd do konsultacji działa w ChatGPT Sites ze statyczną kopią danych menu. Lokalna aplikacja używa API Spring Boot, a test integracyjny własnego PostgreSQL z Testcontainers.

### Opinie Google na podstronie `/opinie`

W środowisku docelowym udostępnij plik `/google-reviews.json` obok plików frontendu, np. w `frontend/public` podczas lokalnej pracy:

```json
{
  "apiKey": "KLUCZ_PRZEGLĄDARKOWY",
  "salon": "PLACE_ID_SALONU",
  "gastro": "PLACE_ID_GASTROBARU"
}
```

W Google Cloud włącz rozliczenia, Maps JavaScript API i Places API (New).
Użyj klucza przeglądarkowego ograniczonego do tych usług i do domen, z których
działa strona. Frontend pobiera do pięciu opinii dla każdej wizytówki.
