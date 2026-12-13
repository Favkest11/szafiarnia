# szafiarnia

Marketplace odzieży z drugiej ręki z semantycznym wyszukiwaniem AI — projekt dyplomowy (Dyplomowy projekt zespołowy 2).

## O projekcie

Użytkownicy sprzedają i kupują używane ubrania, obuwie, akcesoria i tekstylia (bez elektroniki).
Główna innowacja to **wyszukiwanie semantyczne**: opisujesz rzecz własnymi słowami, a system znajduje produkty po znaczeniu, a nie po dokładnych słowach kluczowych.

## Stos technologiczny

| Warstwa | Technologie |
| --- | --- |
| Frontend | Next.js, React |
| Backend | Node.js, Express |
| Baza danych | PostgreSQL + pgvector |
| Wyszukiwanie AI | embeddingi tekstu, podobieństwo kosinusowe |
| Hosting | Vercel (frontend), Render (backend), Neon (PostgreSQL + pgvector), Cloudinary (zdjęcia) |

## Struktura repozytorium

| Folder | Zawartość |
| --- | --- |
| `frontend/` | aplikacja kliencka (strony sklepu według makiet) |
| `backend/` | REST API i baza danych |

## Zespół

| Osoba | Obszar |
| --- | --- |
| Dmytro Hryb ([@Favkest11](https://github.com/Favkest11)) | backend, baza danych, wyszukiwanie AI |
| _do uzupełnienia_ | frontend |

## Sposób pracy

- każde zadanie w osobnej gałęzi (`feature/...`),
- zmiany trafiają do `main` przez pull request i code review drugiej osoby,
- zadania prowadzimy na tablicy GitHub Projects.

## Uruchomienie

Instrukcja pojawi się razem z pierwszą wersją backendu i frontendu.
