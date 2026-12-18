# MIGRACJA-STATUS – nowa pomerico.pl

Stan na 16.12.2026. Źródło zasad: zadanie Bitrix #11136, dokument „Plan” i „Prompt dla Moniki” (stan na 11.11). Gdy się różnią, obowiązuje Plan.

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

1. ~~Strona główna i KRAZ~~ – zrobione 15.12 (commit a44a86c): title, opis, H1 i 6 sekcji H2 z promptu, KRAZ 13050 w stopce i klauzuli. Do akceptacji tekstów sekcji H2: Monika + Wiktoria.
3. ~~Brak stron z planu~~ – decyzja 16.12: tych stron nie będzie. `/oferta/zarzadzanie-sprzetem-it/` na stałe 301 na `/uslugi/bpo/`; `/ekspansja-dania/` nie istniała na starej stronie, więc nie wymaga przekierowania.
4. ~~Blog~~ – 16.12 oba wpisy Olgi przywrócone 1:1 z plików Word (commit 69806c0). Otwarte: podejrzane literówki u Olgi do potwierdzenia z nią; FAQ pod „Jawnością” nie ma w pliku Olgi – decyzja Moniki.
5. ~~Body leasing w llms.txt~~ – 16.12: tylko finanse i HR.
6. **Wdrożenie (Tomek)** – instrukcja: dokument „pomerico.pl – przekazanie dla Tomka” (16.12). Ustalone 16.12: GSC już podłączone; GTM-5TQ3M3L (GA4 G-TETY8RKXZF, Ads AW-335949459) w kodzie; formularz na rozwoj@pomerico.pl (zmienna MAIL_TO na Vercelu). Kontener GTM: instrukcja dla Moniki „Instrukcja: Google Tag Manager na nowej pomerico.pl” na Dysku (16.12, https://docs.google.com/document/d/1Y0zR1HNO4Vp6RXi4RW_Ua26LL2CiY3g3zlZbk-xnvBw/edit): kroki 0–7 przed startem w obszarze roboczym bez publikacji, test i publikacja w dniu startu po przepięciu domeny. Piksel Meta 659048297933420 i G-LPWVRTLX10 są na starej stronie poza GTM (PixelYourSite, szablon WP). Formularz: dane SMTP na Vercelu jak na .com, MAIL_TO=rozwoj@pomerico.pl.
7. ~~Arkusze z planu~~ – niepotrzebne do startu: mapę adresów zastępuje `docs/seo-migracja/stare-adresy.csv`, testy – test lokalny 16.12 (29/29 starych adresów OK).
8. **www i http:** przekierowanie na `https://pomerico.pl` w jednym kroku ustawić w domenach na Vercelu (Tomek).

## Następny ruch

- Monika + Wiktoria: akceptacja tekstów nowych sekcji na stronie głównej.
- Monika: decyzja w pkt 4, teksty do pkt 3.
- Tomek: pkt 6 i 8.

## Stan na koniec 16.12 (wracamy 17.12)

- Poprawki językowe całej strony (mniej „AI-owego” polskiego): commit 986c20a, lokalnie, nie wypchnięty. Bez zmian: title/H1/H2 strony głównej z planu, wpisy Olgi i Sebastiana, polityka prywatności, klauzula, cytaty klientów.
- Do decyzji Moniki: (1) H1 strony głównej: obecny z planu albo a) „BPO i outsourcing w Gdańsku – finanse, HR i rekrutacja” (rekomendacja), b) „Outsourcing BPO z Gdańska: przejmujemy finanse, HR i rekrutację”, c) „Finanse, HR i rekrutacja w outsourcingu – BPO z Gdańska”; (2) nazwa usługi „Outsourcing finansów i kontraktowanie” → „Outsourcing finansów i księgowości”?; (3) PEO – sprzeczność, kto jest pracodawcą (pytanie do Sebastiana); (4) „Jak skuteczniej rekrutować” (tłumaczenie wpisu Sebastiana) – zostawić poprawki czy cofnąć; (5) drobne: „Gwarantujemy zero kar” w FAQ finansów, SSI Schaefer/Schäfer, dwa tłumaczenia opinii Datumo; (6) FAQ pod „Jawnością wynagrodzeń” – usunąć czy do Olgi.
- Po decyzjach: nowe zrzuty i aktualizacja podglądu dla Sebastiana (artifact 8DW9ks2zCC4YCuL9SBfFQe + PDF) – obecny podgląd pokazuje teksty sprzed poprawek.
- Wypchnąć na GitHub: 820aed9 (status GTM) i 986c20a (teksty) – czekają na zgodę.

## 17.12

- Zrobione (commit 03f8927, lokalnie): H1 strony głównej = tłumaczenie 1:1 z .com („Partner BPO w Polsce”); usługa przemianowana na „Outsourcing finansów i księgowości” w całym serwisie.
- PEO: ta sama sprzeczność („kto jest pracodawcą”) jest na .com – pytanie do Sebastiana, poprawka na obu stronach naraz.
- „Jak skuteczniej rekrutować”: brak polskiego oryginału (dysk, Drive, stara strona) – zostaje nasze tłumaczenie, chyba że Sebastian ma polski tekst.
- Otwarte przed przekazaniem Tomkowi: decyzje 5 i 6, akceptacja podglądu przez Sebastiana, zgoda na wypchnięcie commitów na GitHub.

## 18.12

- Zrobione (commit 6e318af): wszystkie teksty .pl przetłumaczone ponownie 1:1 z aktualnej .com (gałąź main), frazy kluczowe z GSC i planu wplecione w zdania. Bez zmian: title stron z planu SEO, H1 strony głównej i sekcja „Pomerico w Gdańsku”, cytaty klientów, polityka prywatności, klauzula, wpisy Olgi i Sebastiana.
- Menu „Usługi”: Transformacja AI na 3. miejscu, pod outsourcingiem finansów (commit d1a6654).
- Wypchnięte na GitHub 18.12 (zgoda Moniki).
- Otwarte decyzje: kolejność usług w stopce; sekcja „Powiązane usługi” i schema Service na stronach usług (.com je ma); H1 listy branż („według branż” vs „dla Twojej branży”); pisownia Karpowicz/Karopowicz; błędy w angielskim oryginale .com (PEO – kto jest pracodawcą, „trzy modele” przy sześciu, powtórzona odpowiedź w FAQ, modele rozliczeń, korzyść EOR „Zero ryzyka…”).
- Decyzje Moniki 18.12: PEO zostaje jak na .com; FAQ finansów „gwarantujemy zero kar” złagodzone; wszędzie „SSI Schäfer”; opinia Datumo w jednej wersji (ze strony głównej); FAQ pod „Jawnością” zostaje (jest 1:1 z .com); wpisy Olgi zostają dokładnie jak w jej plikach Word, bez poprawiania literówek (commit a9153a1).
- Zgodność z .com (18.12, commit 8d8d876): sekcja „Powiązane usługi” i schema Service na 12 stronach usług, schema Organization + WebSite w layoucie. Stopka, menu i H1 listy branż były już jak na .com. „Karpowicz” zostaje (poprawna pisownia; na .com wciąż literówka „Karopowicz” – poprawka ad18119 nie trafiła na main).
- PDF całej strony do akceptacji Sebastiana: Documents\pomerico-pl-pdf\pomerico-pl-podglad-2026-12-18.pdf.
