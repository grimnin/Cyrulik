# Cyrulik Śląski

Repozytorium startowe strony kafeterii i salonu fryzjerskiego. Frontend i backend są w jednym repozytorium i uruchamiają się osobno.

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

Frontend działa pod adresem `http://localhost:4200`, a stan backendu można sprawdzić pod `http://localhost:8080/actuator/health`. Serwer deweloperski Angulara przekazuje zapytania `/api` do backendu.

Compose używa poświadczeń deweloperskich i udostępnia bazę wyłącznie lokalnie. Dane połączenia backendu można zmienić przez `DATABASE_URL`, `DATABASE_USER` i `DATABASE_PASSWORD`. Migracje Flyway umieszczamy w `backend/src/main/resources/db/migration/` wraz z pierwszym modelem danych. Spring Security używa ustawień startowych Spring Boot do czasu dodania właściwych reguł dostępu.

## Weryfikacja

- Backend: `cd backend && ./mvnw verify`. Test integracyjny uruchamia własny PostgreSQL w Dockerze.
- Frontend: `cd frontend && npm test -- --watch=false && npm run build`.

Repozytorium zawiera konfigurację startową. W kolejnych etapach powstaną publiczne widoki, menu ze zdjęciami i cennik. Rezerwacje prowadzą do Booksy, a zamawianie do Pyszne.pl. Docelowy adres zamówień będzie można zmienić przez konfigurację.
