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
  verze: '0.2.2 – 4. 12. 2026',

  barvy: {
    modraTmava: '#00386F',   // nadpis (web CK)
    textTmavy: '#102854',    // menší texty
    zluta: '#FADB32',        // ručně psané slovo, destinace v závěru videa (Facebook CK)
    zlutaStitek: '#FFDE59',  // žluté štítky
    bila: '#FFFFFF',
    noc: '#000516',          // pozadí závěru videa
    sedaSvetla: '#C9D2E3'    // méně důležitý text v závěru videa
  },

  pisma: {
    nadpis: 'Poppins',            // destinace, argument, cena (odhad podle příspěvků CK – ověřit)
    text: 'Baloo 2',              // štítky, popis zájezdu (web CK)
    rucni: 'Ms Madi',            // ručně psané úvodní slovo („Objevte“) – volně licencovaná náhrada písma Mistrully z Canvy
    rucniZesileni: 0.02           // zesílení tahu ručního písma (0 = bez zesílení)
  },

  logo: {
    soubor: 'logo.png'  // soubor ve stejné složce jako index.html, nebo data URL; jen originál od CK, nepřekreslovat
  },

  texty: {
    cenaPredpona: 'Již za'  // doplní se před cenu
  },

  // Pole formuláře. „priklad“ se ukazuje vybledle v náhledu, dokud pole nevyplníte (do výsledku se nedostane).
  pole: {
    stitek:    { popisek: 'Štítek nahoře', max: 18, priklad: 'NOVINKA 2027', napoveda: 'Nepovinné. Např. NOVINKA nebo POSLEDNÍ MÍSTA.' },
    uvod:      { popisek: 'Úvodní slovo (ručně psané)', max: 14, priklad: 'Objevte', napoveda: 'Nepovinné.' },
    destinace: { popisek: 'Destinace', max: 24, priklad: 'Nový Zéland', napoveda: 'V obrázku se zobrazí velkými písmeny.' },
    argument:  { popisek: 'Hlavní argument', max: 45, priklad: 'Maximálně 5 klientů na jednoho průvodce' },
    popis:     { popisek: 'Popis zájezdu', max: 70, priklad: 'Poznávací zájezd napříč Jižním ostrovem s lehkou turistikou', napoveda: 'Nejvýš na 2 řádky.' },
    termin:    { popisek: 'Délka a termín', max: 32, priklad: '18 dní · 21. 2.–10. 3. 2027' },
    cena:      { popisek: 'Cena', max: 14, priklad: '144 900 Kč', napoveda: 'Před cenu se doplní „Již za“.' },
    vCene:     { popisek: 'Co je v ceně (krátce)', max: 24, priklad: 'včetně letenky', napoveda: 'Nepovinné.' },
    vyzva:     { popisek: 'Výzva na konci videa', max: 32, priklad: 'Rezervujte na poznani.cz', jenVideo: true }
  },

  formaty: {
    '1x1': {
      nazev: '1:1', popis: 'Čtverec – příspěvek', sirka: 1080, vyska: 1080,
      bezpecnaZona: { nahore: 0, dole: 0 },
      rozvrzeni: {
        prechod: { konec: 560 },                               // bílý přechod shora
        stitek: { x: 40, y: 82, pismo: 32 },                   // žlutý štítek vlevo nahoře
        logo: { x: 798, y: 23, w: 261, h: 128 },               // rámeček pro logo vpravo nahoře
        uvod: { zaklad: 160, pismo: 110, maxSirka: 700 },      // ručně psané slovo („zaklad“ = účaří)
        destinace: { y: 241, pismo: 102, min: 56, maxSirka: 960 },
        argument: { y: 319, pismo: 38, min: 28, maxSirka: 960 },
        popis: { y: 392, pismo: 32, radek: 42, maxSirka: 640 },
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
        uvod: { zaklad: 182, pismo: 112, maxSirka: 720 },
        destinace: { y: 265, pismo: 104, min: 56, maxSirka: 960 },
        argument: { y: 347, pismo: 39, min: 28, maxSirka: 960 },
        popis: { y: 422, pismo: 33, radek: 44, maxSirka: 660 },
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
        uvod: { zaklad: 508, pismo: 152, maxSirka: 820 },
        destinace: { y: 612, pismo: 118, min: 60, maxSirka: 980 },
        argument: { y: 708, pismo: 43, min: 30, maxSirka: 980 },
        popis: { y: 782, pismo: 42, radek: 54, maxSirka: 800 },
        termin: { y: 1440, pismo: 44, vyska: 62 },         // štítky co nejníž, ale nad spodní bezpečnou zónou (1920 − 340 = 1580)
        cena: { y: 1530, pismo: 37, vyska: 62 }
      }
    }
  },

  // Video na Story (9:16): fotky se střídají, texty naskočí, na konci závěrečná karta. Bez zvuku – hudbu přidáte na Instagramu.
  video: {
    fps: 30,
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
      vyzva: { y: 1262, pismo: 52 }
    }
  },

  vystup: { format: 'image/jpeg', kvalita: 0.92, prefixSouboru: 'ck-poznani' }
};
