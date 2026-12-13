# Backend

REST API (Node.js + Express) i baza danych PostgreSQL + pgvector (Neon), obsługiwana przez Prisma.

## Struktura

| Plik / folder | Zawartość |
| --- | --- |
| `prisma/schema.prisma` | schemat bazy: tabele, relacje, typy wyliczeniowe |
| `prisma/migrations/` | migracje SQL generowane przez Prisma (historia zmian bazy) |
| `src/index.js` | serwer Express i endpointy API |
| `src/db.js` | wspólne połączenie z bazą (Prisma Client) |
| `.env.example` | wzór pliku z konfiguracją (adres bazy, port) |

## Uruchomienie

1. Zainstaluj zależności: `npm install`
2. Skopiuj `.env.example` jako `.env` i wklej adres bazy z Neon.
3. Utwórz tabele w bazie: `npm run db:migrate -- --name init`
4. Uruchom API: `npm run dev`
5. Sprawdź: <http://localhost:4000/api/health> powinno zwrócić `{"status":"ok","database":"connected"}`

## Przydatne komendy

| Komenda | Co robi |
| --- | --- |
| `npm run dev` | uruchamia API z automatycznym restartem po zmianach |
| `npm run db:migrate -- --name <opis>` | tworzy i stosuje nową migrację po zmianie schematu |
| `npm run db:studio` | otwiera Prisma Studio — podgląd danych w przeglądarce |

Schemat bazy (ERD): [`../docs/erd.md`](../docs/erd.md)
