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
    sectionMore: "Rohkem majutust Pärnus",
    sectionMoreText:
      "Otsid midagi muud kui Aisa tänav? Need hinnatud külaliskorterid ja hotellid asuvad samuti Pärnu kesklinnas ja rannapiirkonnas.",
    navAisa: "Aisa tänav",
    navNearby: "Lähiümbrus",
    navMap: "Kaart",
    navMore: "Rohkem valikuid",
    navFaq: "KKK",
    reviewsLabel: "arvustust",
    amenityParking: "Parkimine",
    amenityKitchen: "Köök",
    amenityBalcony: "Rõdu/terrass",
    amenitySauna: "Saun",
    amenityHotTub: "Mullivann",
    amenityGarden: "Aed",
    amenityAircon: "Konditsioneer",
    amenityAccessible: "Ligipääsetav",
    amenityPool: "Bassein",
    amenityBreakfast: "Hommikusöök",
    book: "Broneeri",
    viewAvailability: "Vaata saadavust",
    mapTitle: "Kaart: Aisa tänav ja Pärnu rannapiirkond",
    aboutTitle: "Aisa.ee portaalist",
    aboutText:
      "Aisa.ee on sinu spetsialiseeritud teejuht Pärnu rannapiirkonna majutuse juurde. Meie fookus on kvaliteetsetel külaliskorteritel ja kodumajutustel Aisa tänaval ning selle lähiümbruses. Enamikul korteritest on tasuta parkimisvõimalus õue peal või maja vahetus läheduses, mis teeb piirkonna mugavaks ka autoga reisijatele. Aitame leida nii soodsa kui ka mõnusalt mugava majutuse Pärnus – olgu tegemist lühema linnapuhkuse või pikema suvituse broneerimisega.",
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
    faqTitle: "Korduma kippuvad küsimused",
    faq: [
      {
        q: "Kas Aisa tänaval on ka hotell, mitte ainult külaliskorterid?",
        a: "Aisa tänaval endal pakuvad majutust eelkõige kvaliteetsed külaliskorterid ja kodumajutused, mitte klassikalised hotellid. Kui eelistad hotellituba koos vastuvõtu ja hommikusöögiga, tasub vaadata lähikonna hotelle nagu Wasa Resort & Hotel või Spa Tervise Paradiis, mis jäävad vaid lühikese jalutuskäigu kaugusele.",
      },
      {
        q: "Kui kaugel on Aisa tänav Pärnu rannast ja kesklinnast?",
        a: "Aisa tänavalt jääb Pärnu rand umbes 800 meetri ja kesklinn umbes 1 kilomeetri kaugusele – mõlemad on mugavalt jala käidavad, autot ei ole vaja.",
      },
      {
        q: "Millal tasub Pärnu majutus broneerida?",
        a: "Suvehooajal (juuni–august) täituvad parimad külaliskorterid ja hotellid kiiresti, seega tasub broneerida vähemalt 1–2 kuud ette. Madalhooajal (september–mai) on valik suurem ja hinnad soodsamad.",
      },
      {
        q: "Kust leida soodsamat majutust Pärnus?",
        a: "Kui otsid Aisa tänava korteritest soodsamat varianti, vaata meie \"Rohkem majutust Pärnus\" valikut – seal on erineva hinnaklassiga külaliskorterid ja hotellid üle kogu Pärnu kesklinna ja rannapiirkonna.",
      },
      {
        q: "Kas Aisa tänava korterid sobivad peredele ja lastega reisijatele?",
        a: "Jah. Paljudes Aisa tänava korterites on eraldi magamistoad, täisvarustusega köök ja mõnel ka privaatne saun, mis teeb piirkonnast hea valiku just peredele. Tervise Paradiisi veepark on samuti käidava jalutuskäigu kaugusel.",
      },
    ],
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
    sectionMore: "More places to stay in Pärnu",
    sectionMoreText:
      "Looking for something beyond Aisa Street? These well-reviewed guest apartments and hotels are also located in central Pärnu and the beach district.",
    navAisa: "Aisa Street",
    navNearby: "Nearby",
    navMap: "Map",
    navMore: "More options",
    navFaq: "FAQ",
    reviewsLabel: "reviews",
    amenityParking: "Parking",
    amenityKitchen: "Kitchen",
    amenityBalcony: "Balcony/terrace",
    amenitySauna: "Sauna",
    amenityHotTub: "Hot tub",
    amenityGarden: "Garden",
    amenityAircon: "Air conditioning",
    amenityAccessible: "Accessible",
    amenityPool: "Pool",
    amenityBreakfast: "Breakfast",
    book: "Book",
    viewAvailability: "Check availability",
    mapTitle: "Map: Aisa Street and Pärnu's beach district",
    aboutTitle: "About Aisa.ee",
    aboutText:
      "Aisa.ee is your specialised guide to accommodation in Pärnu's beach district. We focus on quality guest apartments and homestays on Aisa Street and the surrounding area. Most apartments offer free parking in the yard or right next to the building, which makes the area convenient if you're travelling by car. Whether you're after a budget-friendly stay or something more comfortable, we help you find the right accommodation in Pärnu for a short city break or a longer summer holiday.",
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
    faqTitle: "Frequently asked questions",
    faq: [
      {
        q: "Is there a hotel on Aisa Street, or only apartments?",
        a: "Aisa Street itself is mainly home to quality guest apartments and homestays rather than classic hotels. If you'd prefer a hotel room with reception and breakfast, nearby options like Wasa Resort & Hotel or Spa Tervise Paradiis are just a short walk away.",
      },
      {
        q: "How far is Aisa Street from the beach and the city centre?",
        a: "Pärnu beach is about 800 metres from Aisa Street, and the city centre is about 1 kilometre away – both are an easy walk, so you won't need a car.",
      },
      {
        q: "When should I book accommodation in Pärnu?",
        a: "During the summer season (June–August) the best guest apartments and hotels fill up fast, so book at least 1–2 months ahead. Outside summer, there's more availability and better prices.",
      },
      {
        q: "Where can I find more affordable accommodation in Pärnu?",
        a: "If you're after something more budget-friendly than Aisa Street, check our \"More places to stay in Pärnu\" section – it covers a range of guest apartments, hotels, and price points across central Pärnu and the beach district.",
      },
      {
        q: "Are the Aisa Street apartments suitable for families with children?",
        a: "Yes. Many apartments on Aisa Street have separate bedrooms, a fully equipped kitchen, and some even a private sauna, making the area a great choice for families. The Tervise Paradiis water park is also within walking distance.",
      },
    ],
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
    sectionMore: "Lisää majoitusta Pärnussa",
    sectionMoreText:
      "Etsitkö jotain muuta kuin Aisa-katua? Nämä arvostetut vierashuoneistot ja hotellit sijaitsevat niin ikään Pärnun keskustassa ja rantakaupunginosassa.",
    navAisa: "Aisa-katu",
    navNearby: "Lähialue",
    navMap: "Kartta",
    navMore: "Lisää vaihtoehtoja",
    navFaq: "UKK",
    reviewsLabel: "arvostelua",
    amenityParking: "Pysäköinti",
    amenityKitchen: "Keittiö",
    amenityBalcony: "Parveke/terassi",
    amenitySauna: "Sauna",
    amenityHotTub: "Poreallas",
    amenityGarden: "Puutarha",
    amenityAircon: "Ilmastointi",
    amenityAccessible: "Esteetön",
    amenityPool: "Allas",
    amenityBreakfast: "Aamiainen",
    book: "Varaa",
    viewAvailability: "Tarkista saatavuus",
    mapTitle: "Kartta: Aisa-katu ja Pärnun rantakaupunginosa",
    aboutTitle: "Tietoa Aisa.ee:stä",
    aboutText:
      "Aisa.ee on erikoistunut oppaasi Pärnun rantakaupunginosan majoitukseen. Keskitymme laadukkaisiin vierashuoneistoihin ja majataloihin Aisa-kadulla ja sen lähialueilla. Useimmissa huoneistoissa on maksuton pysäköinti pihalla tai aivan rakennuksen vieressä, mikä tekee alueesta kätevän myös autolla matkustaville. Autamme löytämään sopivan majoituksen Pärnusta – niin edullisemman kuin mukavammankin vaihtoehdon – olipa kyseessä lyhyt kaupunkiloma tai pidempi kesäloma.",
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
    faqTitle: "Usein kysyttyä",
    faq: [
      {
        q: "Onko Aisa-kadulla hotelli vai pelkästään huoneistoja?",
        a: "Aisa-kadulla itsellään majoitus koostuu lähinnä laadukkaista vierashuoneistoista ja majataloista perinteisten hotellien sijaan. Jos haluat hotellihuoneen vastaanotolla ja aamiaisella, lähistöltä löytyy esimerkiksi Wasa Resort & Hotel tai Spa Tervise Paradiis, molemmat vain lyhyen kävelymatkan päässä.",
      },
      {
        q: "Kuinka kaukana Aisa-katu on rannasta ja keskustasta?",
        a: "Pärnun ranta on noin 800 metrin ja keskusta noin 1 kilometrin päässä Aisa-kadulta – molemmat kulkevat mukavasti kävellen, autoa ei tarvita.",
      },
      {
        q: "Milloin majoitus Pärnussa kannattaa varata?",
        a: "Kesäkaudella (kesäkuu–elokuu) parhaat vierashuoneistot ja hotellit täyttyvät nopeasti, joten varaa vähintään 1–2 kuukautta etukäteen. Kesän ulkopuolella valikoimaa on enemmän ja hinnat ovat edullisempia.",
      },
      {
        q: "Mistä löytää edullisempaa majoitusta Pärnusta?",
        a: "Jos etsit Aisa-katua edullisempaa vaihtoehtoa, tutustu \"Lisää majoitusta Pärnussa\" -osioon – sieltä löytyy eri hintaluokan huoneistoja ja hotelleja ympäri Pärnun keskustaa ja rantakaupunginosaa.",
      },
      {
        q: "Sopivatko Aisa-kadun huoneistot perheille ja lapsille?",
        a: "Kyllä. Monessa Aisa-kadun huoneistossa on erilliset makuuhuoneet, täysin varusteltu keittiö ja joissakin jopa oma sauna, mikä tekee alueesta hyvän valinnan perheille. Myös Tervise Paradiis -vesipuisto on kävelymatkan päässä.",
      },
    ],
  },
} as const;

export function t(locale: Locale) {
  return ui[locale];
}
