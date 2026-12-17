/**
 * pricing.js — Edit this file to update services, prices and FAQ.
 *
 * Each service:
 *   id:        also used as the anchor on /palvelut/ (e.g. /palvelut/#yritysvideo)
 *   title:     service name
 *   price:     price text
 *   summary:   one line, shown on the home page
 *   description, includes: shown on /palvelut/
 *   workCategory: videos.js category shown as examples (optional)
 *   home:      true → shown on the home page
 */

export const services = [
  {
    id: 'dp',
    title: 'Kuvaajaksi produktioon (DP)',
    price: 'Päivähinta tarjouksen mukaan',
    summary: 'Kuvaajaksi lyhytelokuviin, musiikkivideoihin ja mainoksiin.',
    description:
      'Tulen kuvaajaksi (DP) elokuva-, musiikkivideo- tai mainosproduktioon. Suunnittelen kuvakerronnan ja kuvaustyylin yhdessä ohjaajan kanssa ja vastaan kuvasta kuvauspäivinä.',
    includes: ['Kuvakerronnan suunnittelu ohjaajan kanssa', 'Kuvaus kuvauspäivinä', 'Kalusto sopimuksen mukaan'],
    workCategory: 'lyhytelokuvat',
    home: true,
  },
  {
    id: 'yritysvideo',
    title: 'Yritys- ja mainosvideot',
    price: 'Alk. 900\u20ac (+alv)',
    summary: 'Mainokset, esittelyvideot ja somesisältö, jotka kertovat mitä teette ja miksi se kannattaa.',
    description:
      'Kuvaamisen lisäksi hoidan suunnittelun ja käsikirjoituksen toiveidenne mukaan.',
    includes: ['Suunnittelu ja käsikirjoitus', 'Kuvaus ja ilmakuvaus', 'Editointi, musiikit ja grafiikat'],
    workCategory: 'yritysvideot',
    home: true,
  },
  {
    id: 'tapahtumavideo',
    title: 'Tapahtumavideot',
    price: 'Alk. 900\u20ac (+alv)',
    summary: 'Tunnelmalliset koosteet festivaaleista, juhlista ja yritystapahtumista.',
    description:
      'Kuvaan tapahtuman tunnelman ja tärkeimmät hetket ja teen niistä koosteen, joka toimii seuraavan vuoden markkinoinnissa.',
    includes: ['Kuvaus koko tapahtuman ajan', 'Tunnelmallinen kooste', 'Musiikit ja grafiikat'],
    workCategory: 'yritysvideot',
    home: true,
  },
  {
    id: 'musiikkivideo',
    title: 'Musiikkivideot',
    price: 'Alk. 1000\u20ac (sis. alv)',
    summary: 'Perinteikäs tai vähän erikoisempi. Juuri sinunlaisesi musiikkivideo.',
    description:
      'Ideoidaan yhdessä konsepti, joka sopii biisiin ja artistiin. Olen tehnyt videoita niin poppiin kuin klassiseen musiikkiin.',
    includes: ['Konseptin ideointi', 'Kuvaus ja ohjaus', 'Editointi ja jälkikäsittely'],
    workCategory: 'musiikkivideot',
    home: true,
  },
  {
    id: 'haavideo',
    title: 'Häävideot',
    price: 'Alk. 1000\u20ac (sis. alv)',
    summary: 'Hääpäivänne parhaat hetket noin 5–10 minuutin elokuvana.',
    description:
      'Kuvaan päivän vihkimisestä juhlan loppuun ja teen hääpäivänne parhaista hetkistä noin 5–10 minuutin mittaisen koosteen haluamallanne taustamusiikilla.',
    includes: ['Kuvaus vihkimisestä juhlan loppuun', '5–10 min kooste', 'Valitsemanne musiikki'],
    workCategory: 'haavideot',
    home: true,
  },
  {
    id: 'kiinteisto',
    title: 'Kiinteistövideot',
    price: '450\u20ac (+alv)',
    summary: 'Ilmakuvat ja tilat lyhyeksi myyntivideoksi.',
    description:
      'Sisältää ilmakuvauksen kiinteistöstä sekä eri tilojen kuvaamisen. Lopullinen video puolesta minuutista pariin minuuttiin sopivalla taustamusiikilla.',
    includes: ['Ilmakuvaus', 'Tilojen kuvaus', '0,5–2 min video'],
  },
  {
    id: 'oma',
    title: 'Oma video',
    price: '250\u20ac (sis. alv)',
    summary: 'Parin tunnin kuvaussessio ja puolen minuutin video.',
    description:
      'Sisältää parin tunnin kuvaussession ja siitä muodostetun puolen minuutin videon taustamusiikilla. Sopii esimerkiksi harrastukseen, lahjaksi tai someen.',
    includes: ['Noin 2 h kuvaus', '30 s video', 'Taustamusiikki'],
  },
  {
    id: 'muu',
    title: 'Jotain muuta?',
    price: 'Tarjouspyyntö',
    summary: 'Lyhytelokuva, dokumentti tai jotain aivan muuta.',
    description:
      'Olen avoin keskustelemaan muunkinlaisista videoista. Lyhytelokuvat ovat minulle erityisen lähellä sydäntä.',
    includes: [],
    workCategory: 'lyhytelokuvat',
    custom: true,
  },
];

export const faq = [
  {
    question: 'Mitä hinnat sisältävät?',
    answer:
      'Hinnat sisältävät kuvauksen, editoinnin, perusgrafiikat ja musiikit. Tarvittaessa myös käsikirjoittamisen. Hoidan siis kaiken alusta loppuun.',
  },
  {
    question: 'Voiko hintaa neuvotella?',
    answer:
      'Kyllä, erityisesti pidemmille projekteille tai useammalle videolle. Moni asia voi vaikuttaa hintaan, joten kerro tarpeistasi yhteydenotossa, niin teen tarjouksen.',
  },
  {
    question: 'Kuinka kauan editointi kestää?',
    answer:
      'Yleensä noin 1–3 viikkoa kuvausten jälkeen riippuen projektin laajuudesta. Kerron arvioidun aikataulun aina ennen projektin aloittamista.',
  },
  {
    question: 'Missä kuvaat?',
    answer:
      'Asun Jyväskylässä, mutta matkustan matalalla kynnyksellä minne päin tahansa. Matkakulut lisätään yli 50 km matkoille.',
  },
  {
    question: 'Saanko käyttää omaa musiikkia?',
    answer:
      'Kyllä, voit käyttää omaa musiikkia tai ehdottaa biisiä. Hoidan myös tekijänoikeudet tarvittaessa.',
  },
];
