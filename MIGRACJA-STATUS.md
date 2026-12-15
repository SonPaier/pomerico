# MIGRACJA-STATUS – nowa pomerico.pl

Stan na 15.12.2026. Źródło zasad: zadanie Bitrix #11136, dokument „Plan” i „Prompt dla Moniki” (stan na 11.11). Gdy się różnią, obowiązuje Plan.

## Decyzje Moniki z 15.12 (odstępstwa od promptu)

- **Start: do 18.12.2026.** Nie trzymamy się sztywno 14–15.12 ani zasady „bez publikacji 16.12–8.01”.
- **Adresy jak w prompcie:** nowe usługi pod `/uslugi/`, a `/oferta/agencja-rekrutacyjna/`, `/oferta/hr-outsourcing/` i `/oferta/consulting-biznesowy/` zostają pod starym adresem.
- **Przekierowania jak w prompcie**, chyba że prompt prowadzi do nieistniejącej strony (wtedy na najbliższą istniejącą).
- **IT Contracting i branża IT usunięte** z .pl (na .com też ich już nie ma).

## Zrobione

| Co | Gdzie |
|---|---|
| Audyt i mapa starych adresów (29 adresów, kliknięcia GSC, linki, priorytet A/B/C) | `docs/seo-migracja/stare-adresy.csv` |
| Eksporty GSC, GA4, linki, crawl starej strony | pliki w głównym folderze (`gsc-*.zip`, `ga4-strony.csv`, `crawl-stara-strona.csv`, `https___pomerico.pl_-Top*.csv`) |
| Usunięte IT Contracting i branża IT (commit 0775544) | |
| Adresy `/uslugi/…`, slugi bloga i SSC z promptu, przekierowania i 410 (commit db30ed1) | `apps/pomerico-pl/next.config.ts`, `src/lib/routes.ts` |
| Test lokalny 15.12: 26 nowych adresów = 200, 17 starych = właściwe 308/410, 44 linki wewnętrzne bez błędów | |

Oba commity są tylko lokalne, nic nie zostało wysłane.

## Otwarte – przed startem 18.12

1. **Strona główna niezgodna z promptem (ryzyko dla pozycji).** Jest title „Outsourcing BPO i finansów w Polsce | Pomerico” i H1 „Partner BPO w Polsce”. Według promptu ma być title „BPO, outsourcing i agencja rekrutacyjna Gdańsk | Pomerico”, H1 „Partner BPO i outsourcingu z Gdańska: finanse, HR i rekrutacja”, opis i sekcje H2 z sześcioma chronionymi frazami (Gdańsk).
2. **Brak numeru KRAZ 13050** w stopce i klauzuli.
3. **Brak stron z planu:** `/oferta/zarzadzanie-sprzetem-it/` (strona zostaje, dziś tymczasowo 301 na `/uslugi/bpo/`) i `/ekspansja-dania/`. Potrzebne teksty i akceptacja (Monika + Wiktoria).
4. **Blog:** wpisy „AI Act w HR” i „Jawność wynagrodzeń” zawierają treści prawne spoza .com; prompt mówi „bez nowych twierdzeń prawnych”. Decyzja Moniki.
5. **Body leasing** w `llms.txt` wymienia „specjalistów IT”; plan: tylko finanse i HR.
6. **Search Console przez DNS, wybór GA4, adres formularza, hosting docelowy i przełączenie DNS** – do potwierdzenia z Tomkiem.
7. **Arkusze** „Mapa słów kluczowych”, „Instrukcja migracji” i „Testy przed publikacją” – nie istnieją jako osobne pliki.
8. **www i http:** przekierowanie na `https://pomerico.pl` w jednym kroku ustawić w domenach na Vercelu (Tomek).

## Następny ruch

- Claude: poprawki strony głównej i KRAZ (pkt 1–2) – po akceptacji Moniki.
- Monika: decyzja w pkt 4, teksty do pkt 3.
- Tomek: pkt 6 i 8.
