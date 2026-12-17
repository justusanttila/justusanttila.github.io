/**
 * landings.js — Standalone landing pages to share with a specific audience.
 * Each entry becomes a page at /<slug>/ (e.g. justusanttila.fi/yrityksille/).
 *
 *   services:   ids from pricing.js shown with prices
 *   videos:     video ids from videos.js, in this order (first one = "Katso esimerkki")
 *   points:     short selling points
 *   formService: preselected option in the contact form
 *   heroVideo / heroPoster: background for the top of the page
 */

export const landings = [
  {
    slug: 'yrityksille',
    pageTitle: 'Videot yrityksille – Justus Anttila',
    metaDescription:
      'Mainos-, esittely- ja tapahtumavideot yrityksille ja organisaatioille. Suunnittelu, kuvaus ja editointi samasta kädestä. Jyväskylästä koko Suomeen.',
    eyebrow: 'Yrityksille ja organisaatioille',
    heroTitle: 'Video, joka kertoo mitä teette.',
    heroText:
      'Mainokset, esittelyvideot ja tapahtumakoosteet suunnittelusta valmiiseen videoon. Yksi tekijä, selkeä hinta ja elokuvallinen ote.',
    services: ['yritysvideo', 'tapahtumavideo', 'kiinteisto'],
    videosHeading: 'Esimerkkejä',
    videos: ['VQMspQF6A_M', 'lFAp9xn3WGU', 'ZU-CjSIXnC0', 'p_IRrpFw7zM'],
    pointsHeading: 'Miksi minä',
    points: [
      { title: 'Kaikki samasta kädestä', text: 'Suunnittelu, käsikirjoitus, kuvaus ja editointi. Yksi yhteyshenkilö koko projektin ajan.' },
      { title: 'Tarina edellä', text: 'Lyhytelokuvatausta näkyy: video kertoo jotain, eikä vain näytä hyvältä.' },
      { title: 'Ilmakuvaus mukana', text: 'Dronekuvat kuuluvat pakettiin, kun ne palvelevat videota.' },
    ],
    formService: 'yritysvideo',
    heroVideo: '/img/kansivideo.webm',
    heroPoster: '/img/kansivideo.jpg',
  },
  {
    slug: 'haat',
    pageTitle: 'Häävideot – Justus Anttila',
    metaDescription:
      'Häävideo, jossa hääpäivänne parhaat hetket noin 5–10 minuutin elokuvana. Kuvaus vihkimisestä juhlan loppuun. Alk. 1000 € (sis. alv).',
    eyebrow: 'Häävideot',
    heroTitle: 'Hääpäivänne elokuvana.',
    heroText:
      'Kuvaan päivän vihkimisestä juhlan loppuun ja teen parhaista hetkistä noin 5–10 minuutin elokuvan, johon on mukava palata vuosienkin päästä.',
    services: ['haavideo'],
    videosHeading: 'Esimerkki',
    videos: ['1zE0N9esQes'],
    pointsHeading: 'Mitä saatte',
    points: [
      { title: 'Koko päivä', text: 'Kuvaus vihkimisestä juhlan loppuun, ilman kiirettä.' },
      { title: '5–10 minuutin elokuva', text: 'Päivän tärkeimmät hetket tarinaksi leikattuna.' },
      { title: 'Teidän musiikkinne', text: 'Video leikataan valitsemaanne musiikkiin.' },
    ],
    formService: 'haavideo',
    heroVideo: '/img/kansivideo.webm',
    heroPoster: '/img/kansivideo.jpg',
  },
  {
    slug: 'artisteille',
    pageTitle: 'Musiikkivideot – Justus Anttila',
    metaDescription:
      'Musiikkivideot artisteille ja bändeille, poppista klassiseen. Konseptin ideointi, kuvaus ja editointi. Alk. 1000 € (sis. alv).',
    eyebrow: 'Artisteille ja bändeille',
    heroTitle: 'Musiikkivideo, joka näyttää sinulta.',
    heroText:
      'Perinteikäs tai vähän erikoisempi. Ideoidaan yhdessä konsepti, joka sopii biisiin, ja toteutan sen alusta loppuun.',
    services: ['musiikkivideo'],
    videosHeading: 'Musiikkivideoita',
    videos: ['pdSqCGR8epU', 'ztX8xv-4Yys', 'puMBpccmGBA', 'EpbMHqssn0k', 'XWU9Gp-FiDU'],
    pointsHeading: 'Miten teen',
    points: [
      { title: 'Konsepti yhdessä', text: 'Ideoidaan tyyli ja tarina, joka tukee biisiä.' },
      { title: 'Laaja skaala', text: 'Energistä poppia, jouluista tunnelmaa ja klassista musiikkia.' },
      { title: 'Elokuvallinen kuva', text: 'Lyhytelokuvien kuvaajana tiedän, miten kuva kertoo tarinaa.' },
    ],
    formService: 'musiikkivideo',
    heroVideo: '/img/kansivideo.webm',
    heroPoster: '/img/kansivideo.jpg',
  },
  {
    slug: 'kuvaaja',
    pageTitle: 'Elokuvakuvaaja (DP) – Justus Anttila',
    metaDescription:
      'Justus Anttila on elokuvakuvaaja (DP) Jyväskylästä. Kuvaajaksi lyhytelokuviin, musiikkivideoihin ja mainoksiin.',
    eyebrow: 'Elokuvakuvaaja (DP)',
    heroTitle: 'Kuvaaja tarinallesi.',
    heroText:
      'Tulen kuvaajaksi lyhytelokuvaan, musiikkivideoon tai mainokseen. Suunnittelen kuvakerronnan ohjaajan kanssa ja vastaan kuvasta kuvauspäivinä.',
    services: ['dp'],
    videosHeading: 'Lyhytelokuvia',
    videos: ['tRztWATosW0', '2kdkR3WONfo', 'U69ruqeYK58', 'il0ERFnr500', 'LBkamNWOtSw', 'pdSqCGR8epU'],
    pointsHeading: 'Työskentely',
    points: [
      { title: 'Ohjaajan visio edellä', text: 'Kuvakerronta suunnitellaan yhdessä ennen kuvauksia.' },
      { title: 'Vuodesta 2020', text: 'Lyhytelokuvia, musiikkivideoita ja mainoksia.' },
      { title: 'Koko Suomi', text: 'Asun Jyväskylässä ja matkustan produktioihin matalalla kynnyksellä.' },
    ],
    formService: 'dp',
    heroVideo: '/img/kansivideo.webm',
    heroPoster: '/img/kansivideo.jpg',
  },
];
