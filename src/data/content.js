/**
 * content.js — Edit this file to update the site's texts.
 * Services and prices live in pricing.js, videos in videos.js.
 */

export const meta = {
  siteName: 'Videotuotanto Justus Anttila',
  siteUrl: 'https://justusanttila.fi',
  email: 'info@justusanttila.fi',
  city: 'Jyväskylä',
  postalCode: '40500',
  businessId: '3158053-8',
  youtubeUrl: 'https://www.youtube.com/channel/UCig1_rJ-hfGG3bxtLcEuC_Q',
  instagramUrl: 'https://www.instagram.com/justus.anttila/',
};

export const nav = {
  links: [
    { href: '/tyot/', label: 'Työt' },
    { href: '/palvelut/', label: 'Palvelut' },
    { href: '/minusta/', label: 'Minusta' },
    { href: '/yhteystiedot/', label: 'Yhteystiedot' },
  ],
  cta: { href: '/yhteystiedot/', label: 'Pyydä tarjous' },
  menuAriaLabel: 'Valikko',
  skipLink: 'Hyppää pääsisältöön',
};

export const home = {
  pageTitle: 'Justus Anttila – Elokuvakuvaaja (DP) ja videotuottaja',
  metaDescription:
    'Justus Anttila on elokuvakuvaaja (DP) ja freelance-videotuottaja Jyväskylästä. Lyhytelokuvat, musiikkivideot sekä yritys-, tapahtuma- ja häävideot.',

  eyebrow: 'Elokuvakuvaaja (DP) · Videotuottaja',
  heroTitle: 'Kuvaa, joka kertoo tarinan.',
  heroText:
    'Kuvaan lyhytelokuvia ja musiikkivideoita, ja teen yrityksille ja tapahtumille videoita samalla elokuvallisella otteella. Jyväskylästä koko Suomeen.',
  heroShowreelCta: 'Katso showreel',
  heroWorkCta: 'Katso töitä',
  heroContactCta: 'Pyydä tarjous',

  clientsHeading: 'Mukana olleet',

  workHeading: 'Valitut työt',
  workText: 'Lyhytelokuvia, musiikkivideoita, mainoksia ja tapahtumakoosteita.',
  workCta: 'Kaikki työt',

  servicesHeading: 'Mitä teen',
  servicesCta: 'Kaikki palvelut ja hinnat',

  whyHeading: 'Elokuvan otetta jokaiseen projektiin',
  whyText:
    'Produktioissa toimin kuvaajana, omissa projekteissa hoidan suunnittelun, kuvauksen ja editoinnin itse. Kummassakin tapauksessa kuva palvelee tarinaa, ja yhteydenpito on suoraa ilman välikäsiä.',
  whyPoints: [
    { title: 'Vuodesta 2020', text: 'Mainoksia, tapahtumia, musiikkivideoita ja lyhytelokuvia.' },
    { title: 'Tarina edellä', text: 'Lyhytelokuvatausta näkyy myös mainoksissa: video kertoo jotain, eikä vain näytä hyvältä.' },
    { title: 'Ilmakuvaus', text: 'Dronekuvat kuuluvat pakettiin, kun ne palvelevat videota.' },
  ],

  testimonialsHeading: 'Asiakkaat sanovat',

  ctaHeading: 'Onko mielessä video?',
  ctaText: 'Kerro lyhyesti, mitä tarvitset ja milloin. Vastaan yleensä 1–2 arkipäivän sisällä.',
  ctaButton: 'Pyydä tarjous',
};

/**
 * Client and project names shown as a strip on the home page.
 */
export const clients = [
  'Turun päivä',
  'Lemon ranta',
  'Merikarvian lukio',
  'HURMOX',
  'Vapausaste',
  'Bålder Quartet',
  'HybridiSpeksi',
];

/**
 * Testimonials. The section is hidden until this list has entries.
 * Example:
 *   { quote: '...', name: 'Etunimi Sukunimi', role: 'Titteli, Yritys' },
 */
export const testimonials = [];

export const process = {
  heading: 'Näin projekti etenee',
  steps: [
    {
      title: 'Kartoitus',
      text: 'Kerro mitä tarvitset ja mihin videota käytetään. Ehdotan toteutustavan ja teen tarjouksen.',
    },
    {
      title: 'Suunnittelu',
      text: 'Sovitaan sisältö, kuvauspaikat ja aikataulu. Tarvittaessa kirjoitan käsikirjoituksen.',
    },
    {
      title: 'Kuvaus',
      text: 'Kuvaan itse, tarvittaessa myös ilmasta. Matkustan matalalla kynnyksellä ympäri Suomen.',
    },
    {
      title: 'Editointi ja toimitus',
      text: 'Editoin videon, lisään musiikit ja grafiikat. Valmis video yleensä 1–3 viikossa.',
    },
  ],
};

export const work = {
  pageTitle: 'Työt – Justus Anttila',
  metaDescription:
    'Justus Anttilan töitä: lyhytelokuvat, musiikkivideot, yritys- ja mainosvideot, tapahtumakoosteet ja häävideot.',
  heading: 'Työt',
  intro: 'Valikoima tekemiäni videoita. Klikkaa videota katsoaksesi sen.',
  allLabel: 'Kaikki',
  archiveHeading: 'Arkisto',
  archiveText: 'Vanhempia töitä ja tyylikokeiluja.',
};

export const services = {
  pageTitle: 'Palvelut ja hinnat – Justus Anttila',
  metaDescription:
    'Kuvaajaksi produktioon (DP) sekä videotuotanto: yritys- ja mainosvideot, tapahtumavideot, musiikkivideot, häävideot ja kiinteistövideot.',
  heading: 'Palvelut ja hinnat',
  intro:
    'Tulen kuvaajaksi produktioosi tai teen videon alusta loppuun. Videotuotannon hinnat sisältävät suunnittelun, kuvauksen, editoinnin, perusgrafiikat ja musiikit.',
  faqHeading: 'Usein kysyttyä',
  ctaButton: 'Kysy tarjous',
};

export const about = {
  pageTitle: 'Minusta – Justus Anttila',
  metaDescription:
    'Justus Anttila on jyväskyläläinen elokuvakuvaaja (DP) ja videotuottaja, joka on kuvannut lyhytelokuvia, musiikkivideoita, mainoksia ja tapahtumia vuodesta 2020.',
  heading: 'Hei, olen Justus',
  lead: 'Elokuvakuvaaja (DP) ja freelance-videotuottaja Jyväskylästä.',
  paragraphs: [
    'Olen tehnyt kuvaustöitä vuodesta 2020. Matkan varrella on syntynyt lyhytelokuvia, musiikkivideoita, mainosvideoita, tapahtumakoosteita ja häävideoita.',
    'Lyhytelokuvien parissa opin, että hyvä video kertoo tarinan. Sama ajattelu kulkee mukana jokaisessa työssä, oli kyse sitten yrityksen mainoksesta tai bändin musiikkivideosta.',
    'Elokuvaproduktioissa toimin kuvaajana (DP). Yritysten ja artistien projekteissa teen kaiken itse: suunnittelen, kuvaan ja editoin. Asiakas saa yhden yhteyshenkilön, ja kulut pysyvät kurissa ilman että laadusta tarvitsee tinkiä.',
    'Asun Jyväskylässä, mutta matkustan kuvauksiin minne päin Suomea tahansa.',
  ],
  /**
   * Behind-the-scenes / still photos. Shown as a gallery when filled.
   * Example: { src: '/img/kuvat/kuvaus-1.jpg', alt: 'Kuvauksissa Turun päivänä' }
   */
  gallery: [],
};

export const contact = {
  pageTitle: 'Yhteystiedot – Justus Anttila',
  metaDescription:
    'Pyydä tarjous kuvauksesta tai videotuotannosta. Sähköposti info@justusanttila.fi. Vastaan yleensä 1–2 arkipäivän sisällä.',
  heading: 'Kerro projektistasi',
  intro:
    'Kerro kuka olet, millaista videota tarvitset ja alustava ajankohta. Vastaan yleensä 1–2 arkipäivän sisällä.',
  tips: [
    'Mihin video tulee (verkkosivut, some, tapahtuma, julkaisu)?',
    'Toivottu pituus ja valmistumispäivä',
    'Kuvauspaikka ja arvio budjetista, jos sellainen on',
  ],
  tipsHeading: 'Hyvä tietää tarjousta varten',
  formSubmit: 'Lähetä',
  formSuccess: 'Viesti lähetetty! Otan yhteyttä pian.',
  formError: 'Virhe lähetyksessä. Yritä uudelleen tai lähetä sähköpostilla.',
  labels: {
    name: 'Nimi',
    email: 'Sähköposti',
    service: 'Palvelutyyppi',
    message: 'Viesti',
  },
  serviceOptions: [
    { value: '',              label: 'Valitse palvelu...' },
    { value: 'dp',            label: 'Kuvaajaksi produktioon (DP)' },
    { value: 'yritysvideo',   label: 'Yritys-, mainos- tai tapahtumavideo' },
    { value: 'musiikkivideo', label: 'Musiikkivideo' },
    { value: 'haavideo',      label: 'Häävideo' },
    { value: 'kiinteisto',    label: 'Kiinteistövideo' },
    { value: 'oma',           label: 'Oma video' },
    { value: 'muu',           label: 'Muu' },
  ],
};
