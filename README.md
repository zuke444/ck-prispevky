# Tvorba příspěvků – CK Poznání (verze 0.2.2)

Jednoduchá webová aplikace pro průvodce a marketing CK Poznání. Vyberete formát, nahrajete fotky a vyplníte texty a stáhnete hotový banner (1:1, 4:5, 9:16) nebo krátké video na Story. Všechno běží v prohlížeči, fotky se nikam neodesílají. Nepotřebuje server, databázi ani přihlášení.

Vzhled banneru vychází z návrhu „Bannery 1x1“ (Canva, strana 1), video ze Story K2 z kampaně na Nový Zéland (bez mapy).

## Soubory

| Soubor | Co obsahuje |
|---|---|
| `index.html` | aplikace (není potřeba upravovat) |
| `config.js` | nastavení: barvy, písma, logo, texty u polí, rozvržení, časování videa |
| `pisma.css` | písma Poppins, Baloo 2 a Ms Madi vložená přímo do souboru |
| `licence-pisem/` | licence písem (SIL Open Font License 1.1) – musí zůstat u písem |
| `knihovny/` | knihovna mp4-muxer (licence MIT) pro uložení videa jako MP4 – licence musí zůstat u knihovny |
| `logo.png` | logo CK (verze z webu CK; až bude k dispozici kvalitnější originál, stačí soubor nahradit) |

## Video na Story

- 2–4 fotky se střídají (každá 2,6 s, prolnutí, mírné přiblížení), texty postupně naskočí, na konci je závěrečná karta s cenou a výzvou. Délka 9–14 s.
- Video je **bez zvuku**. Hudbu přidáte až v Instagramu nebo Facebooku (u placené reklamy jen hudbu, kterou Meta pro reklamy povoluje).
- Ukládá se jako MP4 (H.264, 1080 × 1920). Starší prohlížeče, které to neumí, uloží video přes záznam obrazovky; pokud vznikne soubor WebM, Instagram ho nemusí přijmout – použijte aktuální Chrome nebo Safari.
- Časování a rozvržení závěrečné karty jsou v `config.js` v oddílu `video`.

## Zveřejnění na GitHub Pages

1. Na GitHubu založit nový repozitář a nahrát do něj všechny soubory i složky (Add file → Upload files).
2. Settings → Pages → Source: Deploy from a branch → Branch `main`, složka `/ (root)` → Save.
3. Za pár minut je aplikace na adrese `https://<uživatel>.github.io/<repozitář>/`.

Na bezplatném účtu GitHub funguje Pages jen z veřejného repozitáře. Kód tím uvidí kdokoli, ale odkaz na aplikaci nešiřte veřejně.

## Úpravy

- **Barvy, písma, logo, rozměry, rozvržení, časování videa:** soubor `config.js` (na GitHubu ikonka tužky → upravit → Commit changes).
- **Logo:** nahrát soubor `logo.png` do repozitáře (do stejné složky jako `index.html`).
- **Ručně psané písmo** („Objevte“) je Ms Madi (SIL OFL), volná náhrada písma Mistrully, které je v návrhu v Canvě. Mistrully je zdarma jen pro osobní použití; pro komerční použití v aplikaci by CK musela koupit licenci u autora (Creatype Studio). Po koupi stačí písmo vložit do `pisma.css` a v `config.js` změnit `rucni`.
- **Bezpečné zóny 9:16** (místa, která překryje rozhraní Instagramu) jsou v `config.js` orientační – ověřit podle aktuální specifikace Meta.

## Test na vlastním počítači

Stačí otevřít `index.html` dvojklikem. Náhled funguje, ale dokud je logo samostatný soubor, prohlížeč nedovolí obrázek ani video s logem uložit (bezpečnostní pravidlo pro soubory otevřené z disku). Ukládání proto testujte přes adresu na GitHub Pages.

## Předání CK

Repozitář jde převést na účet CK (Settings → Transfer ownership). Adresa GitHub Pages se tím změní, takže předat ho **před** rozesláním odkazu průvodcům. Nejlepší je adresa, kterou CK ovládá (např. stránka na jejím webu).
