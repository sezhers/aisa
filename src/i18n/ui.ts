export const locales = ["et", "en", "fi"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "et";

export const localePath: Record<Locale, string> = {
  et: "/",
  en: "/en/",
  fi: "/fi/",
};

export const localeNames: Record<Locale, string> = {
  et: "Eesti",
  en: "English",
  fi: "Suomi",
};

export const ui = {
  et: {
    siteTitle: "Majutus Aisa tänaval Pärnus | Parimad külaliskorterid ja kodumajutus",
    siteDescription:
      "Aisa.ee aitab leida parima külaliskorteri Pärnu rannapiirkonnas, Aisa tänaval ja selle lähiümbruses.",
    heroTitle: "Aisa tänava majutus Pärnus: sinu teejuht rannapiirkonnas",
    heroText:
      "Aisa tänav pakub täiuslikku tasakaalu vaikuse ja mugavuse vahel. Vaid 10-minutilise jalutuskäigu kaugusel asub Pärnu rand ja Tervise Paradiis, südalinna restoranid on aga vaid mugava jalutuskäigu kaugusel. See on ideaalne piirkond peredele ja rahu otsivatele puhkajatele.",
    sectionAisa: "Parimad majutused Aisa tänaval",
    sectionNearby: "Majutused Aisa tänava lähedal",
    sectionMore: "Rohkem külaliskortereid Pärnus",
    sectionMoreText:
      "Otsid midagi muud kui Aisa tänav? Need hinnatud külaliskorterid asuvad samuti Pärnu kesklinnas ja rannapiirkonnas.",
    book: "Broneeri",
    viewAvailability: "Vaata saadavust",
    mapTitle: "Kaart: Aisa tänav ja Pärnu rannapiirkond",
    aboutTitle: "Aisa.ee portaalist",
    aboutText:
      "Aisa.ee on sinu spetsialiseeritud teejuht Pärnu rannapiirkonna majutuse juurde. Meie fookus on kvaliteetsetel külaliskorteritel Aisa tänaval ja selle lähiümbruses.",
    aboutLocation: "Asukoht: Pärnu rannarajoon, Eesti.",
    infoTitle: "Kasulik teada",
    infoBeach: "Pärnu rand",
    infoSpa: "Tervise Paradiis",
    infoCenter: "Kesklinn",
    infoSeason: "Suvehooaeg",
    infoSeasonValue: "Juuni – august",
    bookingTitle: "Turvaline broneerimine",
    bookingText:
      "Kõik broneeringud suunatakse läbi Booking.com platvormi, tagades parima hinna garantii, tasuta tühistamise võimaluse ja klienditoe 24/7. Vali sobiv kuupäev ja naudi muretut puhkust suvepealinnas.",
    linksTitle: "Olulised lingid",
    linkDirectory: "Majutus Eestis",
    linkTourism: "Ametlik Pärnu turismiinfo",
    linkAdd: "Lisa oma majutus siia",
    linkSeo: "SEO teenused",
    footerRights: "Sinu eelistatud majutusjuht Pärnus. Kõik õigused kaitstud.",
  },
  en: {
    siteTitle: "Accommodation on Aisa Street, Pärnu | Best Guest Apartments & Homestays",
    siteDescription:
      "Aisa.ee helps you find the best guest apartment in Pärnu's beach district, on Aisa Street and nearby.",
    heroTitle: "Aisa Street accommodation in Pärnu: your guide to the beach district",
    heroText:
      "Aisa Street strikes a perfect balance between quiet and convenience. Pärnu beach and the Tervise Paradiis water park are just a 10-minute walk away, while the restaurants of the city centre are an easy stroll away too. It's an ideal area for families and anyone seeking a relaxed holiday.",
    sectionAisa: "Best places to stay on Aisa Street",
    sectionNearby: "Places to stay near Aisa Street",
    sectionMore: "More guest apartments in Pärnu",
    sectionMoreText:
      "Looking for something beyond Aisa Street? These well-reviewed guest apartments are also located in central Pärnu and the beach district.",
    book: "Book",
    viewAvailability: "Check availability",
    mapTitle: "Map: Aisa Street and Pärnu's beach district",
    aboutTitle: "About Aisa.ee",
    aboutText:
      "Aisa.ee is your specialised guide to accommodation in Pärnu's beach district. We focus on quality guest apartments on Aisa Street and in the surrounding area.",
    aboutLocation: "Location: Pärnu beach district, Estonia.",
    infoTitle: "Good to know",
    infoBeach: "Pärnu beach",
    infoSpa: "Tervise Paradiis",
    infoCenter: "City centre",
    infoSeason: "Summer season",
    infoSeasonValue: "June – August",
    bookingTitle: "Secure booking",
    bookingText:
      "All bookings are made through Booking.com, giving you a best-price guarantee, free cancellation, and 24/7 customer support. Pick your dates and enjoy a stress-free holiday in Estonia's summer capital.",
    linksTitle: "Useful links",
    linkDirectory: "Accommodation in Estonia",
    linkTourism: "Official Pärnu tourism info",
    linkAdd: "List your property here",
    linkSeo: "SEO services",
    footerRights: "Your preferred accommodation guide in Pärnu. All rights reserved.",
  },
  fi: {
    siteTitle: "Majoitus Aisa-kadulla Pärnussa | Parhaat vierashuoneistot ja majatalot",
    siteDescription:
      "Aisa.ee auttaa löytämään parhaan vierashuoneiston Pärnun rantakaupunginosasta, Aisa-kadulta ja sen läheltä.",
    heroTitle: "Aisa-kadun majoitus Pärnussa: oppaasi rantakaupunginosaan",
    heroText:
      "Aisa-katu tarjoaa täydellisen tasapainon rauhan ja mukavuuden välillä. Pärnun ranta ja Tervise Paradiis -kylpylä ovat vain 10 minuutin kävelymatkan päässä, ja keskustan ravintolatkin ovat mukavan kävelymatkan päässä. Alue sopii erinomaisesti perheille ja rauhaa kaipaaville lomailijoille.",
    sectionAisa: "Parhaat majoitusvaihtoehdot Aisa-kadulla",
    sectionNearby: "Majoitusta Aisa-kadun läheltä",
    sectionMore: "Lisää vierashuoneistoja Pärnussa",
    sectionMoreText:
      "Etsitkö jotain muuta kuin Aisa-katua? Nämä arvostetut vierashuoneistot sijaitsevat niin ikään Pärnun keskustassa ja rantakaupunginosassa.",
    book: "Varaa",
    viewAvailability: "Tarkista saatavuus",
    mapTitle: "Kartta: Aisa-katu ja Pärnun rantakaupunginosa",
    aboutTitle: "Tietoa Aisa.ee:stä",
    aboutText:
      "Aisa.ee on erikoistunut oppaasi Pärnun rantakaupunginosan majoitukseen. Keskitymme laadukkaisiin vierashuoneistoihin Aisa-kadulla ja sen lähialueilla.",
    aboutLocation: "Sijainti: Pärnun rantakaupunginosa, Viro.",
    infoTitle: "Hyvä tietää",
    infoBeach: "Pärnun ranta",
    infoSpa: "Tervise Paradiis",
    infoCenter: "Keskusta",
    infoSeason: "Kesäkausi",
    infoSeasonValue: "Kesäkuu – elokuu",
    bookingTitle: "Turvallinen varaaminen",
    bookingText:
      "Kaikki varaukset tehdään Booking.com-alustan kautta, mikä takaa parhaan hintatakuun, maksuttoman peruutuksen ja asiakastuen ympäri vuorokauden. Valitse sopivat päivämäärät ja nauti huolettomasta lomasta Viron kesäpääkaupungissa.",
    linksTitle: "Hyödyllisiä linkkejä",
    linkDirectory: "Majoitus Virossa",
    linkTourism: "Pärnun virallinen matkailutieto",
    linkAdd: "Lisää oma majoituksesi",
    linkSeo: "SEO-palvelut",
    footerRights: "Suosikkisi majoitusopas Pärnussa. Kaikki oikeudet pidätetään.",
  },
} as const;

export function t(locale: Locale) {
  return ui[locale];
}
