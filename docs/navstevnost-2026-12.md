# Návštěvnost aikidoml.cz (13. 6. – 13. 12. 2026)

Podklad: Vercel Web Analytics (projekt `aikidoml`), staženo ručně 13. 12. 2026 v rámci srovnání všech Josefových
webů. Search Console je pro `https://www.aikidoml.cz/` na účtu veritasderman@gmail.com přidaná, ale **neověřená**,
takže data z ní nejsou. Google Analytics web nemá.

## Jak číst čísla

- **Vercel – návštěvník** = anonymní otisk, který platí jeden den. Kdo přijde ve dvou dnech, započte se dvakrát.
- U půlročního období Vercel zaokrouhluje na celé měsíce. Tabulky stránek, zdrojů a zemí proto pokrývají
  1. 6. – 13. 12. Součty návštěvníků a zobrazení jsou přepočtené na 13. 6. – 13. 12.

## Data

### Souhrn

| Ukazatel | Hodnota | Období |
| --- | ---: | --- |
| Návštěvníci | 2 878 | 13. 6. – 13. 12. |
| Zobrazení stránek | 4 768 | 13. 6. – 13. 12. |
| Stránek na návštěvníka | 1,66 | 13. 6. – 13. 12. |
| Okamžité opuštění | 74 % | 1. 6. – 13. 12. |

### Po měsících

| Měsíc | Návštěvníci | Zobrazení |
| --- | ---: | ---: |
| červen (od 13. 6.) | 47 | 123 |
| červenec | 1 879 | 2 669 |
| srpen | 333 | 663 |
| září | 275 | 629 |
| říjen | 47 | 161 |
| listopad | 147 | 289 |
| prosinec (do 13. 12.) | 151 | 234 |

### Nejnavštěvovanější stránky (1. 6. – 13. 12.)

| Stránka | Návštěvníci | Zobrazení |
| --- | ---: | ---: |
| /o-aikido/kdy-mohu-a-nemohu-cvicit-aikido | 1 784 | 2 156 |
| /cs | 768 | 1 027 |
| / | 218 | 241 |
| /auction/51497499875.shtm | 79 | 213 |
| /auction/12797373764.shtm | 68 | 188 |
| /auction/94997138640.shtm | 68 | 185 |
| /cs/detaily-treninku/kde | 44 | 50 |
| /cs/o-nas | 40 | 51 |
| /cs/co-je-to-aikido | 36 | 72 |
| /cs/galerie | 34 | 42 |
| /cs/co-je-to-aikido/pro-deti | 29 | 37 |
| /cs/detaily-treninku/nabor | 25 | 31 |

### Odkud lidé přicházejí

| Zdroj | Návštěvníci | Zobrazení |
| --- | ---: | ---: |
| google.com | 1 877 | 2 265 |
| l.facebook.com | 164 | 232 |
| m.facebook.com | 52 | 60 |
| facebook.com | 26 | 27 |
| aikidoml.cz | 19 | 19 |
| instagram.com | 8 | 8 |
| search.seznam.cz | 8 | 11 |
| bing.com | 6 | 6 |

### Země a zařízení

| Země | Návštěvníci | | Zařízení | Návštěvníci |
| --- | ---: | --- | --- | ---: |
| USA | 1 444 | | počítač | 2 372 |
| Česko | 562 | | mobil | 506 |
| Singapur | 139 | | tablet | 55 |
| Velká Británie | 109 | | | |
| Kanada | 81 | | | |
| Indie | 57 | | | |

### Kontrola adres (13. 12. 2026)

| Adresa | Odpověď |
| --- | --- |
| `https://www.aikidoml.cz/o-aikido/kdy-mohu-a-nemohu-cvicit-aikido` | **404** |
| `https://www.aikidoml.cz/cs/co-je-to-aikido/kdy-mohu-cvicit` | 200 |
| `https://www.aikidoml.cz/auction/51497499875.shtm` | 403 (stejně jako úvodní stránka – nejspíš ochrana Vercelu proti robotům, ověřit v prohlížeči) |

## Co data říkají

1. **Skoro celou návštěvnost webu nesla jedna stará adresa.** Článek
   `/o-aikido/kdy-mohu-a-nemohu-cvicit-aikido` má 1 784 návštěvníků, většinu z Googlu. Je to adresa ze starého webu:
   nový web má článek na `/cs/co-je-to-aikido/kdy-mohu-cvicit` a stará adresa dnes vrací 404. Přesměrování
   v `vercel.json` ani v `next.config.ts` nebylo (opraveno 13. 12. 2026, PR #34).
2. **Propad návštěvnosti nejspíš souvisí s koncem staré adresy.** Červenec 1 879, říjen 47. Google na adresu,
   která vrací 404, posílá lidi jen do doby, než ji vyřadí z indexu, a bez přesměrování nepozná, že článek
   má novou adresu.
3. **Celý web má víc návštěvníků z USA než z Česka a převažuje počítač** (USA 1 444, Česko 562; počítač 2 372,
   mobil 506). Jde o čísla za celý web, ne jen za článek, takže z nich nejde určit, odkud byli čtenáři článku.
   U českého oddílu je to přesto nezvyklé: může jít o automatický provoz, o spamové adresy /auction/… nebo
   o anglické dotazy v Googlu. Rozhodne až Vercel s filtrem na adresu článku nebo ověřená Search Console.
4. **Adresy /auction/….shtm na novém webu nejsou a s oddílem nesouvisejí.** Vypadají jako adresy podvržených
   spamových stránek. Buď je někdo zkouší (skenování), nebo je Google kdysi zaindexoval na starém webu.
5. **Náborové stránky mají málo návštěv.** /cs/detaily-treninku/nabor 25 a /kde 44 návštěvníků za půl roku,
   přitom jsou cílem celé náborové kampaně.
6. **Facebook kampaň zafungovala.** l.facebook.com přivedl 164 návštěvníků, víc než všechny ostatní zdroje kromě
   Googlu. Odpovídá to kampani „První trénink po prázdninách“ (`marketing/plan-kampane.md`).
7. **/ a /cs jsou dvě úvodní stránky.** 218 a 768 návštěvníků. Pokud / nepřesměrovává na /cs, Google vidí dvě
   stejné úvodní stránky.

## Doporučení

### Hned (nejvíc přinese)

1. **Hotovo 13. 12. 2026 (PR #34): přesměrovat staré adresy 301 na nové.** Do `vercel.json` přidat `redirects` aspoň pro článek, který nesl
   návštěvnost:

   ```json
   "redirects": [
     {
       "source": "/o-aikido/kdy-mohu-a-nemohu-cvicit-aikido",
       "destination": "/cs/co-je-to-aikido/kdy-mohu-cvicit",
       "permanent": true
     }
   ]
   ```

   Pokud existuje seznam adres starého webu (archiv, stará sitemapa, Wayback Machine), přesměrovat všechny
   s návštěvností – hlavně `/o-aikido/*`.

2. **Ověřit Search Console.** Služba je přidaná na veritasderman@gmail.com, chybí TXT záznam u Wedosu (nebo HTML
   soubor do `public/`). Ideálně rovnou doménová služba `aikidoml.cz`. Pak bude vidět:
   - na jaké dotazy se článek ukazoval a jestli šlo o anglické dotazy z USA,
   - které staré adresy Google ještě zkouší (Stránky → Nenalezeno 404),
   - jestli jsou v indexu adresy /auction/….
3. **Pokud jsou /auction/… v indexu Googlu, požádat o odebrání** (Search Console → Odstranění) a ověřit, že vracejí
   404 nebo 410.

### Obsah

4. **Série článků po vzoru „Kdy mohu a nemohu cvičit“.** Lidé hledají odpovědi na konkrétní otázky:
   - co si vzít na první trénink (částečně pokrývá „Co očekávat“),
   - od kolika let mohou děti začít,
   - aikido pro dospělé začátečníky a po čtyřicítce,
   - kolik to stojí a jak vypadá první měsíc,
   - aikido, judo nebo karate – v čem se liší.
   Každý článek ukončit pozvánkou na první trénink s datem, místem a kontaktem.
5. **Jedna jasná stránka „Přijď na první trénink“.** Spojit /detaily-treninku/nabor a /kde: čas, místo s mapou,
   cena, co si vzít, kontakt. Odkazovat na ni z úvodu, ze všech článků i z Facebooku. Dnes ji za půl roku navštívilo
   25 lidí.
6. **Nábor dvakrát ročně:** v září (osvědčilo se) a v lednu (předsevzetí). Lednová kampaň stejnou strukturou jako
   `marketing/plan-kampane.md`.

### Technické

7. **Úvodní stránka jen jedna.** Ověřit, že `/` přesměrovává na `/cs` (nebo má kanonický odkaz na `/cs`).

### Kdy vyhodnotit

Za 6 týdnů po přesměrování a ověření Search Console: návštěvnost článku na nové adrese, dotazy z Google, podíl
Česka mezi návštěvníky a návštěvy náborové stránky.
