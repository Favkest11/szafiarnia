# Frontend

Aplikacja kliencka (Next.js + React, TypeScript): strony sklepu według makiet, formularze, koszyk.

## Uruchomienie

1. Zainstaluj zależności: `npm install`
2. Uruchom tryb deweloperski: `npm run dev`
3. Otwórz <http://localhost:3000>

## Struktura

| Folder | Zawartość |
| --- | --- |
| `src/app/` | strony (App Router) i globalne style |
| `src/components/` | komponenty wspólne, np. nagłówek z wyszukiwarką |
| `src/lib/` | dane pomocnicze, np. lista kategorii w menu |

Style są w plikach `*.module.css` obok komponentów, a kolory i zaokrąglenia jako zmienne CSS w `src/app/globals.css`.
