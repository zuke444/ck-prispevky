/*
  NASTAVENÍ APLIKACE – CK Poznání
  ---------------------------------
  Tady se mění barvy, písma, logo, texty polí, rozvržení a časování videa. Soubor index.html není potřeba upravovat.
  Vzhled vychází z banneru „Bannery 1x1“ (Canva) a ze Story K2 z kampaně na Nový Zéland.
  Barvy a písma jsou doporučení odvozená z webu a Facebooku CK (CK nemá vlastní brand manuál).
  Na GitHubu: otevřít tento soubor → ikonka tužky → upravit → „Commit changes“. Změna se projeví do pár minut.
  Barvy se dají zadat názvem z oddílu „barvy“ (např. 'zluta') nebo přímo kódem (např. '#FADB32').
  Všechny rozměry a pozice jsou v pixelech výsledného obrázku (šířka 1080). „y“ je svislý střed prvku.
*/
window.NASTAVENI = {
  verze: '0.6.8 – 10. 12. 2026',

  barvy: {
    // Značkové barvy CK (stejné jako v manuálu, část C): modré z webu CK, žlutá z Facebooku CK
    modraTmava: '#00386F',   // nadpisy, text ve štítcích, stíny nadpisů
    modra: '#004080',        // menší texty v banneru (argument, popis)
    modraSvetla: '#0054A6',  // text výzvy v bílém tlačítku
    zluta: '#FADB32',        // žluté nadpisy, ručně psané slovo, žluté štítky
    // neutrální barvy (nejsou značkové)
    bila: '#FFFFFF',
    noc: '#000516',          // pozadí závěrečné karty videa
    sedaSvetla: '#C9D2E3'    // méně důležitý text na závěrečné kartě
  },

  pisma: {
    nadpis: 'Poppins',            // destinace, argument, cena (odhad podle příspěvků CK – ověřit)
    text: 'Baloo 2',              // štítky, popis zájezdu (web CK)
    rucni: 'Hurricane',           // ručně psané úvodní slovo („Objevte“) – volně licencovaná náhrada písma Mistrully, stejné jako v Canvě
    rucniZesileni: 0.025,         // zesílení tahu ručního písma (0 = bez zesílení)
    rucniBarva: 'modraTmava',     // barva ručně psaného slova
    rucniStin: null,              // stín pod ručním slovem, např. 'rgba(0,40,90,.55)' (null = bez stínu)
    rucniStinRozmazani: 6,
    rucniObrys: null,             // obrys ručního slova, např. 'modraTmava' (null = bez obrysu)
    nadpisBarva: 'zluta',         // barva destinace v banneru
    nadpisStin: { barva: 'modraTmava', pruhlednost: 0.7, rozmazani: 4, x: 1, y: 2 }  // jemný stín destinace (null = bez stínu); posun a rozmazání na 100 px písma; bez „rozmazani“ = tvrdý stín
  },

  logo: {
    soubor: 'logo.png'  // soubor ve stejné složce jako index.html, nebo data URL; jen originál od CK, nepřekreslovat
  },

  texty: {
    cenaPredpona: 'Již za',   // doplní se před cenu
    mena: 'Kč',               // doplní se za cenu, když je zadané jen číslo
    oddelovacTerminu: ' · '   // vloží se mezi délku a termín, když jsou vyplněné obě
  },

  // Pole formuláře. „priklad“ se ukazuje vybledle v náhledu, dokud pole nevyplníte (do výsledku se nedostane).
  // „povinne: true“ = červená hvězdička, bez vyplnění nejde nic stáhnout. „navrhy“ = tlačítka pod polem, která ho vyplní.
  // „skupiny“ = kde se pole ukazuje: banner, video (Story s textem), carousel, zaver (závěrečný slide carouselu).
  pole: {
    stitek:    { popisek: 'Štítek', max: 18, priklad: 'NOVINKA 2027', povinne: true, skupiny: ['banner', 'video', 'carousel'],
                 napoveda: 'Vyberte návrh, nebo napište vlastní.',
                 navrhy: ['NOVINKA 2027', 'LÉTO 2027', 'POSLEDNÍ MÍSTA', 'CYKLOZÁJEZD', 'ZÁJEZDY PO EVROPĚ'] },
    uvod:      { popisek: 'Úvodní slovo (ručně psané)', max: 14, priklad: 'Objevte', napoveda: 'Nepovinné.', skupiny: ['banner', 'video'] },
    destinace: { popisek: 'Destinace', max: 24, priklad: 'Nový Zéland', povinne: true, napoveda: 'V obrázku se zobrazí velkými písmeny.', skupiny: ['banner', 'video', 'carousel', 'videoFoto'] },
    podnadpis: { popisek: 'Podnadpis', max: 30, priklad: 'Jižní ostrov za 18 dní', napoveda: 'Nepovinné. Žlutě pod destinací na prvním slidu.', skupiny: ['carousel'] },
    argument:  { popisek: 'Hlavní argument', max: 45, priklad: 'Maximálně 5 klientů na jednoho průvodce', povinne: true, skupiny: ['banner', 'video'],
                 napoveda: 'Nejlepší je to, čím se právě tento zájezd liší. Návrhy použijte, jen když pro zájezd opravdu platí (ověřte na webu u zájezdu).',
                 navrhy: ['V malé skupině se zkušeným průvodcem', 'Letenka v ceně zájezdu', 'Garance odjezdu', 'Ubytování v hotelech se snídaní', 'Cestujeme s vámi už od roku 1993'] },
    popis:     { popisek: 'Popis zájezdu', max: 70, priklad: 'Poznávací zájezd napříč Jižním ostrovem s lehkou turistikou', napoveda: 'Nepovinné. Nejvýš na 2 řádky.', skupiny: ['banner', 'video', 'carousel'] },
    delka:     { popisek: 'Délka zájezdu', max: 12, priklad: '18 dní', napoveda: 'Nepovinné. Tečka mezi délkou a termínem se doplní sama.', skupiny: ['banner', 'video', 'carousel'] },
    termin:    { popisek: 'Termín', max: 24, priklad: '21. 2.–10. 3. 2027', povinne: true, skupiny: ['banner', 'video', 'carousel'] },
    typ:       { popisek: 'Typ zájezdu', max: 20, priklad: 'Poznávací zájezd', napoveda: 'Nepovinné. Bílý štítek dole na prvním slidu vedle štítku.', skupiny: ['carousel'] },
    cena:      { popisek: 'Cena', max: 14, priklad: '144 900', napoveda: 'Nepovinné. Stačí číslo, „Kč“ se doplní samo. Před cenu se doplní „Již za“.', skupiny: ['banner', 'video', 'zaver'] },
    vCene:     { popisek: 'Co je v ceně (krátce)', max: 24, priklad: 'včetně letenky', napoveda: 'Nepovinné.', skupiny: ['banner', 'video', 'zaver'] },
    vyzva:     { popisek: 'Výzva na konci', max: 32, priklad: 'Program na poznani.cz', povinne: true, skupiny: ['video', 'zaver'],
                 napoveda: 'Vyberte návrh, nebo napište vlastní.',
                 navrhy: ['Program na poznani.cz', 'Rezervujte na poznani.cz', 'Více informací na poznani.cz', 'Odkaz najdete v profilu'] }
  },

  // Bílý přechod nahoře v banneru: [místo 0–1 od horního okraje po „konec“, krytí bílé]. Změřeno z přechodu v Canvě (Bannery 1x1).
  prechod: { body: [[0, 1], [0.15, 0.92], [0.32, 0.71], [0.48, 0.45], [0.65, 0.19], [0.82, 0.02], [1, 0]] },

  // Jak moc jsou v náhledu vidět ukázkové texty nevyplněných polí (1 = naplno, 0 = vůbec)
  nahled: { ukazkaPovinne: 0.35, ukazkaNepovinne: 0.14 },

  formaty: {
    '1x1': {
      nazev: '1:1', popis: 'Čtverec – příspěvek', sirka: 1080, vyska: 1080,
      bezpecnaZona: { nahore: 0, dole: 0 },
      rozvrzeni: {
        prechod: { konec: 560 },                               // bílý přechod shora
        stitek: { x: 40, y: 82, pismo: 32 },                   // žlutý štítek vlevo nahoře
        logo: { x: 798, y: 23, w: 261, h: 128 },               // rámeček pro logo vpravo nahoře
        uvod: { zaklad: 165, pismo: 132, maxSirka: 700 },      // ručně psané slovo („zaklad“ = účaří)
        destinace: { y: 241, pismo: 102, min: 56, maxSirka: 960 },
        argument: { y: 319, pismo: 38, min: 28, maxSirka: 960 },
        popis: { y: 392, pismo: 32, radek: 42, maxSirka: 760 },
        termin: { y: 906, pismo: 37, vyska: 54 },
        cena: { y: 1001, pismo: 34, vyska: 60 }
      }
    },
    '4x5': {
      nazev: '4:5', popis: 'Na výšku – příspěvek a reklama v kanálu', sirka: 1080, vyska: 1350,
      bezpecnaZona: { nahore: 0, dole: 0 },
      rozvrzeni: {
        prechod: { konec: 620 },
        stitek: { x: 40, y: 92, pismo: 32 },
        logo: { x: 798, y: 33, w: 261, h: 128 },
        uvod: { zaklad: 187, pismo: 134, maxSirka: 720 },
        destinace: { y: 265, pismo: 104, min: 56, maxSirka: 960 },
        argument: { y: 347, pismo: 39, min: 28, maxSirka: 960 },
        popis: { y: 422, pismo: 33, radek: 44, maxSirka: 790 },
        termin: { y: 1166, pismo: 39, vyska: 56 },
        cena: { y: 1262, pismo: 35, vyska: 62 }
      }
    },
    '9x16': {
      nazev: '9:16', popis: 'Story a Reels – obrázek', sirka: 1080, vyska: 1920,
      // Místa, která překryje rozhraní Instagramu a Facebooku (orientační – ověřit podle specifikace Meta)
      bezpecnaZona: { nahore: 250, dole: 340 },
      rozvrzeni: {
        prechod: { konec: 1000 },
        stitek: { x: 65, y: 296, pismo: 34 },
        logo: { x: 715, y: 255, w: 280, h: 137 },
        uvod: { zaklad: 515, pismo: 180, maxSirka: 820 },
        destinace: { y: 612, pismo: 118, min: 60, maxSirka: 980 },
        argument: { y: 708, pismo: 44, min: 30, maxSirka: 980 },
        popis: { y: 778, pismo: 37, radek: 48, maxSirka: 900 },
        termin: { y: 1440, pismo: 44, vyska: 62 },         // štítky co nejníž, ale nad spodní bezpečnou zónou (1920 − 340 = 1580)
        cena: { y: 1530, pismo: 37, vyska: 62 }
      }
    }
  },

  // Video na Story (9:16): fotky se střídají, texty naskočí, na konci závěrečná karta. Bez zvuku – hudbu přidáte na Instagramu.
  video: {
    fps: 30,
    minFotek: 4,           // bez tolika fotek nejde video stáhnout
    maxFotek: 4,
    fotka: 2.6,            // kolik sekund je vidět jedna fotka
    prolinani: 0.5,        // délka prolnutí fotek
    priblizeni: 0.08,      // jak moc se fotka během zobrazení přiblíží (0.08 = o 8 %)
    odchodTextu: 0.35,     // texty z fotek nejdřív zmizí…
    prechodNaZaver: 0.6,   // …pak naběhne tmavé pozadí závěrečné karty a teprve na něm její texty
    zaver: 4.0,            // délka závěrečné karty
    bitrate: 6000000,
    zaverRozvrzeni: {
      logo: { x: 385, y: 270, w: 310, h: 150 },
      destinace: { y: 536, pismo: 112, min: 60, maxSirka: 980 },
      popis: { y: 636, pismo: 41, radek: 56, maxSirka: 860 },
      termin: { y: 804, pismo: 42, vyska: 62 },
      cena: { y: 944, pismo: 112, predpona: 48, maxSirka: 980 },
      vCene: { y: 1036, pismo: 54 },
      argument: { y: 1126, pismo: 34 },
      vyzva: { y: 1262, pismo: 46, vyska: 96 }   // bílé tlačítko s modrým textem
    }
  },

  // Carousel: každá fotka = jeden slide (max. 10). 1. slide úvodní, další s místem, poslední volitelně závěrečný.
  carousel: {
    maxSlidu: 10,
    formaty: {
      c1x1: { nazev: '1:1', popis: 'Čtverec', sirka: 1080, vyska: 1080 },
      c4x5: { nazev: '4:5', popis: 'Na výšku', sirka: 1080, vyska: 1350 }
    },
    rozvrzeni: {
      okraj: 65,                                        // levý okraj textů
      logo: { x: 805, y: 40, w: 215, h: 110 },
      misto: { y: 88, vyska: 56, pismo: 23, prostrkani: 0.12 },   // žlutý štítek „DESTINACE · MÍSTO“
      nadpis: { pismo: 90, min: 54, radek: 88, maxSirka: 900, radku: 2 },
      popis: { pismo: 36, min: 28, radek: 52, maxSirka: 780, radku: 3, mezera: 34 },
      stitek: { pismo: 26, vyska: 60, mezera: 24 },     // bílý štítek pod popisem
      stin: { barva: 'modraTmava', pruhlednost: 0.7, rozmazani: 4, x: 1, y: 2 },  // jemný stín žlutého nadpisu (na 100 px písma)
      stinPopis: { barva: 'modraTmava', x: 7, y: 7 },   // tvrdý stín bílého popisu a ceny
      nahoreY: 158,                                     // horní okraj nadpisu, když je text nahoře
      doleOkraj: 70,                                    // spodní okraj, když je text dole
      uvod: {
        termin: { y: 72, vyska: 70, pismo: 36 },
        nadpis: { y: 170, pismo: 112, min: 56, maxSirka: 950 },
        podnadpis: { pismo: 62, min: 36, maxSirka: 950, mezera: 16 },
        stitky: { pismo: 25, vyska: 62, dole: 62, mezera: 22 }
      },
      zaver: { cena: { pismo: 36 }, vyzva: { pismo: 28, vyska: 64 }, mezera: 26 }
    },
    // texty jednotlivých slidů (vyplňují se u každé fotky zvlášť)
    pole: {
      misto:  { popisek: 'Místo', max: 26, priklad: 'Západní pobřeží', napoveda: 'Ve žlutém štítku za destinací. Třeba Západní pobřeží, Jižní Alpy, Severní ostrov.' },
      nadpis: { popisek: 'Nadpis', max: 28, priklad: 'Jezero Matheson', napoveda: 'Co na fotce je, nebo co tam zažijete. Třeba Jezero Matheson, Lehká turistika, Koupání v únoru.' },
      popis:  { popisek: 'Popis', max: 90, priklad: 'Ledovec Franze Josefa a jezero, ve kterém se za jasna zrcadlí Mt Cook.', napoveda: 'Nejvýš na 3 řádky.' },
      stitek: { popisek: 'Štítek pod popisem', max: 24, priklad: 'Náročnost 2', napoveda: 'Nepovinné.' }
    }
  },

  // Video z fotek: jen fotky a malé logo, bez textu
  videoFoto: {
    minFotek: 3,
    maxFotek: 10,
    logo: { x: 800, y: 270, w: 220, h: 112 }  // vpravo nahoře, pod lištou Instagramu
  },

  vystup: { format: 'image/jpeg', kvalita: 0.92, prefixSouboru: 'ck-poznani' }
};
