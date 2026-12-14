# Backend

REST API (Node.js + Express) i baza danych PostgreSQL + pgvector (Neon), obsługiwana przez Prisma.

## Struktura

| Plik / folder | Zawartość |
| --- | --- |
| `prisma/schema.prisma` | schemat bazy: tabele, relacje, typy wyliczeniowe |
| `prisma/migrations/` | migracje SQL generowane przez Prisma (historia zmian bazy) |
| `prisma/data/` | dane testowe: kategorie, konta, 45 produktów |
| `prisma/seed.js` | skrypt wypełniający bazę danymi testowymi |
| `src/index.js` | serwer Express, podpięcie tras i obsługa błędów |
| `src/routes/` | endpointy API (kategorie, produkty) |
| `src/db.js` | wspólne połączenie z bazą (Prisma Client) |
| `.env.example` | wzór pliku z konfiguracją (adres bazy, port) |

## Uruchomienie

1. Zainstaluj zależności: `npm install`
2. Skopiuj `.env.example` jako `.env` i wklej adres bazy z Neon.
3. Utwórz tabele w bazie: `npm run db:migrate -- --name init`
4. Wypełnij bazę danymi testowymi: `npm run db:seed`
5. Uruchom API: `npm run dev`
6. Sprawdź: <http://localhost:4000/api/health> powinno zwrócić `{"status":"ok","database":"connected"}`
7. Prosta strona do testowania API: otwórz w przeglądarce plik `../frontend/api-test/index.html`

## API

| Metoda i adres | Co zwraca |
| --- | --- |
| `GET /api/health` | stan API i połączenia z bazą |
| `GET /api/categories` | lista kategorii z liczbą aktywnych ogłoszeń (`productCount`) |
| `GET /api/products` | lista aktywnych ogłoszeń z filtrami i paginacją |
| `GET /api/products/:id` | karta produktu: opis, wszystkie zdjęcia, sprzedający |

Parametry `GET /api/products` (wszystkie opcjonalne):

| Parametr | Przykład | Opis |
| --- | --- | --- |
| `category` | `buty` lub `buty,akcesoria` | slug kategorii, można kilka po przecinku |
| `size` | `M,L` | rozmiar, można kilka |
| `condition` | `nowy_z_metka,bardzo_dobry` | stan: `nowy_z_metka`, `nowy_bez_metki`, `bardzo_dobry`, `dobry`, `zadowalajacy` |
| `minPrice`, `maxPrice` | `50`, `150` | zakres ceny w zł |
| `q` | `wesele` | wyszukiwanie po słowach w tytule, opisie i marce |
| `sort` | `price_asc` | `newest` (domyślnie), `price_asc`, `price_desc` |
| `page`, `limit` | `2`, `12` | strona (od 1) i liczba wyników na stronę (1–48, domyślnie 12) |

Przykład: <http://localhost:4000/api/products?category=buty&maxPrice=200&sort=price_asc>

Odpowiedź listy:

```json
{
  "items": [
    {
      "id": 32,
      "title": "Wysokie trampki Chuck Taylor",
      "brand": "Converse",
      "size": "41",
      "condition": "zadowalajacy",
      "price": 69,
      "createdAt": "2026-12-13T17:40:12.000Z",
      "category": { "name": "Buty", "slug": "buty" },
      "seller": { "username": "kuba_vintage", "city": "Kraków" },
      "image": "https://placehold.co/600x800?text=..."
    }
  ],
  "total": 5,
  "page": 1,
  "limit": 12,
  "totalPages": 1
}
```

Błędne parametry zwracają `400` z polem `error`, brak produktu — `404`.

## Przydatne komendy

| Komenda | Co robi |
| --- | --- |
| `npm run dev` | uruchamia API z automatycznym restartem po zmianach |
| `npm run db:migrate -- --name <opis>` | tworzy i stosuje nową migrację po zmianie schematu |
| `npm run db:seed` | czyści bazę i wstawia dane testowe od nowa |
| `npm run db:studio` | otwiera Prisma Studio — podgląd danych w przeglądarce |

Schemat bazy (ERD): [`../docs/erd.md`](../docs/erd.md)
