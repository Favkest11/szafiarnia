# Schemat bazy danych (ERD)

Baza: **PostgreSQL + pgvector** (hosting: Neon). Schemat w kodzie: [`backend/prisma/schema.prisma`](../backend/prisma/schema.prisma).

```mermaid
erDiagram
    USERS ||--o{ PRODUCTS : "sprzedaje"
    CATEGORIES ||--o{ PRODUCTS : "zawiera"
    PRODUCTS ||--o{ PRODUCT_IMAGES : "ma zdjęcia"

    USERS {
        int id PK
        varchar username UK
        varchar email UK
        text password_hash "hash bcrypt"
        enum role "user | admin"
        varchar city
        timestamptz created_at
    }

    CATEGORIES {
        int id PK
        varchar name
        varchar slug UK
    }

    PRODUCTS {
        int id PK
        int seller_id FK
        int category_id FK
        varchar title
        text description
        varchar brand
        varchar size
        enum condition
        decimal price
        enum status "active | reserved | sold | removed"
        vector embedding "384 wymiary (AI)"
        timestamptz created_at
    }

    PRODUCT_IMAGES {
        int id PK
        int product_id FK
        text url "Cloudinary"
        smallint position
    }
```

Wersja graficzna do pracy dyplomowej: [`erd.png`](erd.png) / [`erd.svg`](erd.svg).

## Tabele

| Tabela | Opis |
| --- | --- |
| `users` | Konta użytkowników. Hasło tylko jako hash bcrypt. Rola `user` lub `admin` (panel administratora). |
| `categories` | Kategorie rzeczy (Sukienki, Kurtki i płaszcze…). `slug` służy do adresów URL, np. `/kategoria/sukienki`. |
| `products` | Ogłoszenia: sprzedający, kategoria, opis, rozmiar, stan, cena, status. Kolumna `embedding` przechowuje wektor znaczenia opisu do wyszukiwania AI. |
| `product_images` | Zdjęcia ogłoszeń (adresy w Cloudinary) z kolejnością w galerii. |

## Relacje

- **users 1 — N products**: jeden użytkownik może sprzedawać wiele rzeczy; każda rzecz ma jednego sprzedającego.
- **categories 1 — N products**: kategoria zawiera wiele rzeczy; rzecz należy do jednej kategorii.
- **products 1 — N product_images**: rzecz ma wiele zdjęć. Usunięcie rzeczy usuwa jej zdjęcia (`ON DELETE CASCADE`).

## Decyzje projektowe

- **Status zamiast usuwania** — ogłoszenie usunięte przez moderację dostaje status `removed` i zostaje w bazie (ślad przy sporach).
- **`reserved`** — rzecz w czyimś koszyku jest zarezerwowana na 15 minut; chroni przed sprzedażą tej samej rzeczy dwóm osobom.
- **Indeksy** na `category_id`, `status` i `price` przyspieszają filtrowanie katalogu. Indeks wektorowy HNSW na `embedding` dojdzie w etapie wyszukiwania AI.
- **384 wymiary** wektora odpowiadają wielojęzycznemu modelowi embeddingów, który rozumie język polski.
- Kolejne tabele (koszyk, zamówienia, przesyłki, opinie, zgłoszenia) dojdą w następnych etapach jako osobne migracje.
