import type { Locale } from "../i18n/ui";

const AFFILIATE_ID = "1829086";

export type Section = "aisa" | "nearby" | "more";

export type Amenity =
  | "parking"
  | "kitchen"
  | "balcony"
  | "sauna"
  | "hotTub"
  | "garden"
  | "aircon"
  | "accessible"
  | "pool"
  | "breakfast";

export interface Property {
  id: string;
  image: string;
  bookingSlug: string;
  rating?: string;
  reviewCount?: number;
  sizeM2?: number;
  amenities?: Amenity[];
  section: Section;
  cta: "book" | "viewAvailability";
  t: Record<Locale, { title: string; description: string }>;
}

export function bookingUrl(slug: string, extraParams = ""): string {
  return `https://www.booking.com/hotel/ee/${slug}.html?aid=${AFFILIATE_ID}${extraParams}`;
}

export const properties: Property[] = [
  {
    id: "aisa-studio",
    image: "/images/aisa-studio.jpg",
    bookingSlug: "lovely-aisa-studio-in-parnu",
    rating: "9.5",
    reviewCount: 101,
    sizeM2: 21,
    amenities: ["balcony", "kitchen", "aircon"],
    section: "aisa",
    cta: "book",
    t: {
      et: {
        title: "Lovely Aisa Studio | Balcony",
        description:
          "Modernne stuudiokorter paaridele. Valgusküllane disain ja privaatne rõdu suviseks puhkuseks.",
      },
      en: {
        title: "Lovely Aisa Studio | Balcony",
        description:
          "A modern studio apartment for couples. Bright, light-filled design with a private balcony for summer evenings.",
      },
      fi: {
        title: "Lovely Aisa Studio | Balcony",
        description:
          "Moderni studiohuoneisto pariskunnille. Valoisa sisustus ja yksityinen parveke kesäisiin iltoihin.",
      },
    },
  },
  {
    id: "aisahome",
    image: "/images/aisahome.jpg",
    bookingSlug: "aisahome",
    rating: "8.7",
    reviewCount: 66,
    sizeM2: 34,
    amenities: ["parking", "kitchen", "balcony"],
    section: "aisa",
    cta: "book",
    t: {
      et: {
        title: "Aisahome Pärnu",
        description:
          "Kõrgelt hinnatud kodumajutus, mis on tuntud oma puhtuse ja sõbraliku pererahva poolest.",
      },
      en: {
        title: "Aisahome Pärnu",
        description:
          "A highly-rated homestay, known for its spotless rooms and the warmth of its hosts.",
      },
      fi: {
        title: "Aisahome Pärnu",
        description:
          "Korkeasti arvostettu majatalo, joka tunnetaan siisteydestään ja ystävällisestä isäntäväestä.",
      },
    },
  },
  {
    id: "aisa-deluxe",
    image: "/images/aisa-deluxe.jpg",
    bookingSlug: "397aisa",
    rating: "9.5",
    reviewCount: 34,
    sizeM2: 25,
    amenities: ["parking", "kitchen"],
    section: "aisa",
    cta: "book",
    t: {
      et: {
        title: "Aisa 39 Deluxe Apartment",
        description:
          "Kvaliteetne siseviimistlus ja luksuslikum varustus nõudlikumale puhkajale.",
      },
      en: {
        title: "Aisa 39 Deluxe Apartment",
        description:
          "Quality finishes and a more luxurious set-up for guests who want a little extra comfort.",
      },
      fi: {
        title: "Aisa 39 Deluxe Apartment",
        description:
          "Laadukkaat pintamateriaalit ja ylellisempi varustelu vaativammalle matkailijalle.",
      },
    },
  },
  {
    id: "aisa-studioapartment",
    image: "/images/aisa-studioapartment.jpg",
    bookingSlug: "aisa-studioapartment",
    rating: "8.4",
    reviewCount: 51,
    sizeM2: 23,
    amenities: ["parking", "kitchen", "garden"],
    section: "aisa",
    cta: "book",
    t: {
      et: {
        title: "Aisa StudioApartment",
        description:
          "Aiaga stuudiokorter Aisa tänaval, mugava kööginurga ja tänavaparkimisega. Väga hea hinna ja asukoha suhe.",
      },
      en: {
        title: "Aisa StudioApartment",
        description:
          "A studio apartment with a garden on Aisa Street, with a handy kitchenette and street parking. Great value for the location.",
      },
      fi: {
        title: "Aisa StudioApartment",
        description:
          "Studiohuoneisto puutarhalla Aisa-kadulla, kätevä keittiönurkkaus ja katupysäköinti. Erinomainen hinta-sijaintisuhde.",
      },
    },
  },
  {
    id: "luxury-villa-parnu",
    image: "/images/luxury-villa-parnu.jpg",
    bookingSlug: "luxury-villa-in-parnu-walking-distance-from-the-beach-and-city-centre",
    rating: "9.5",
    reviewCount: 12,
    sizeM2: 213,
    amenities: ["parking", "kitchen", "garden"],
    section: "aisa",
    cta: "book",
    t: {
      et: {
        title: "Luxury Villa Aisa tänaval",
        description:
          "Avar 3-magamistoaline villa Aisa tänaval, 2 vannitoaga ja oma aiaga. Sobib suurepäraselt mitme pere või sõpruskonna ühiseks puhkuseks.",
      },
      en: {
        title: "Luxury Villa on Aisa Street",
        description:
          "A spacious 3-bedroom villa on Aisa Street with 2 bathrooms and its own garden. A great fit for multiple families or a group of friends travelling together.",
      },
      fi: {
        title: "Luxury Villa Aisa-kadulla",
        description:
          "Avara 3 makuuhuoneen huvila Aisa-kadulla, 2 kylpyhuonetta ja oma puutarha. Sopii erinomaisesti useamman perheen tai kaveriporukan yhteiselle lomalle.",
      },
    },
  },
  {
    id: "black-house-parnu",
    image: "/images/black-house-parnu.jpg",
    bookingSlug: "black-house-parnu",
    rating: "9.6",
    reviewCount: 20,
    sizeM2: 209,
    amenities: ["sauna", "hotTub", "kitchen", "garden"],
    section: "aisa",
    cta: "book",
    t: {
      et: {
        title: "Black House Pärnu",
        description:
          "Suur 7-magamistoaline puhkemaja Aisa tänaval, saunaga ja mullivanniga. Kaminaga elutuba, lauatennis ja jalgrattad külaliste jaoks.",
      },
      en: {
        title: "Black House Pärnu",
        description:
          "A large 7-bedroom holiday home on Aisa Street with a sauna and a hot tub. Fireplace lounge, table tennis, and bicycles for guests.",
      },
      fi: {
        title: "Black House Pärnu",
        description:
          "Suuri 7 makuuhuoneen lomatalo Aisa-kadulla, saunalla ja porealtaalla. Takkahuone, pöytätennis ja polkupyörät vieraiden käyttöön.",
      },
    },
  },
  {
    id: "aisa-guest-apartment",
    image: "/images/aisa-guest-apartment.jpg",
    bookingSlug: "aisa-guest-apartment",
    rating: "8.5",
    reviewCount: 48,
    sizeM2: 25,
    amenities: ["parking", "kitchen", "balcony"],
    section: "aisa",
    cta: "book",
    t: {
      et: {
        title: "Aisa 39 Külaliskorter",
        description:
          "Vaikne korter Aisa 39 majas, rõdu ja tasuta parkimisega. Hubane valik rannast ja kesklinnast jalutuskäigu kaugusel.",
      },
      en: {
        title: "Aisa 39 Guest Apartment",
        description:
          "A quiet apartment in the Aisa 39 building, with a balcony and free parking. A cosy choice within walking distance of the beach and centre.",
      },
      fi: {
        title: "Aisa 39 -vierashuoneisto",
        description:
          "Rauhallinen huoneisto Aisa 39 -talossa, parveke ja ilmainen pysäköinti. Viihtyisä valinta kävelymatkan päässä rannasta ja keskustasta.",
      },
    },
  },
  {
    id: "aisa-apartment-free-parking-parnu",
    image: "/images/aisa-apartment-free-parking-parnu.jpg",
    bookingSlug: "aisa-apartment-free-parking-parnu",
    rating: "9.0",
    reviewCount: 7,
    amenities: ["parking", "balcony", "garden"],
    section: "aisa",
    cta: "book",
    t: {
      et: {
        title: "Aisa Apartment – Free Parking",
        description:
          "Kompaktne korter Aisa tänaval, rõdu ja aiavaatega. Tasuta eraparkla ja konditsioneer teevad peatumise mugavaks.",
      },
      en: {
        title: "Aisa Apartment – Free Parking",
        description:
          "A compact apartment on Aisa Street, with a balcony and garden views. Free private parking and air conditioning make the stay easy.",
      },
      fi: {
        title: "Aisa Apartment – Free Parking",
        description:
          "Kompakti huoneisto Aisa-kadulla, parveke ja puutarhanäkymät. Ilmainen oma pysäköinti ja ilmastointi helpottavat oleskelua.",
      },
    },
  },
  {
    id: "rendixime-aisa-apartment",
    image: "/images/rendixime-aisa-apartment.jpg",
    bookingSlug: "aisa-apartment-free-parking",
    rating: "9.3",
    reviewCount: 102,
    sizeM2: 32,
    amenities: ["parking", "kitchen", "aircon"],
    section: "aisa",
    cta: "book",
    t: {
      et: {
        title: "Rendixime – Aisa Apartment",
        description:
          "Kõrgelt hinnatud (102 arvustust) korter Aisa tänaval, iseseisva sisseregistreerimise ja hoovis asuva parkimiskohaga. Vaikne, kuid kesklinnale lähedane asukoht.",
      },
      en: {
        title: "Rendixime – Aisa Apartment",
        description:
          "A highly-rated apartment (102 reviews) on Aisa Street, with self check-in and courtyard parking. A quiet spot still close to the centre.",
      },
      fi: {
        title: "Rendixime – Aisa Apartment",
        description:
          "Korkeasti arvostettu huoneisto (102 arvostelua) Aisa-kadulla, itsenäinen sisäänkirjautuminen ja pysäköinti pihalla. Rauhallinen mutta lähellä keskustaa.",
      },
    },
  },
  {
    id: "aisa-39-stuudiokorter",
    image: "/images/aisa-39-stuudiokorter.jpg",
    bookingSlug: "aisa-kulalistemaja",
    rating: "9.1",
    reviewCount: 48,
    sizeM2: 41,
    amenities: ["parking", "kitchen", "garden"],
    section: "aisa",
    cta: "book",
    t: {
      et: {
        title: "Aisa 39 Stuudiokorter",
        description:
          "Ruumikas 41 m² stuudiokorter Aisa 39 majas, tasuta parkimise ja kööginurgaga. Vaikne asukoht, rand ja kesklinn jalutuskäigu kaugusel.",
      },
      en: {
        title: "Aisa 39 Studio Apartment",
        description:
          "A spacious 41 m² studio in the Aisa 39 building, with free parking and a kitchenette. A quiet spot, beach and centre both a walk away.",
      },
      fi: {
        title: "Aisa 39 -studiohuoneisto",
        description:
          "Tilava 41 m² studio Aisa 39 -talossa, ilmainen pysäköinti ja keittiönurkkaus. Rauhallinen sijainti, ranta ja keskusta kävelymatkan päässä.",
      },
    },
  },
  {
    id: "lovely-aisa-2-terraces",
    image: "/images/lovely-aisa-2-terraces.jpg",
    bookingSlug: "lovely-aisa-apartment-in-parnu-parnu",
    rating: "9.7",
    reviewCount: 127,
    sizeM2: 29,
    amenities: ["parking", "kitchen", "aircon", "balcony"],
    section: "aisa",
    cta: "book",
    t: {
      et: {
        title: "Lovely Aisa Apartment | 2 terrassi",
        description:
          "Üks kõrgeima hinnanguga (9.7) kortereid Aisa tänaval – kahe terrassi, täisvarustusega köögi ja konditsioneeriga.",
      },
      en: {
        title: "Lovely Aisa Apartment | 2 Terraces",
        description:
          "One of the highest-rated apartments on Aisa Street (9.7) – two terraces, a fully equipped kitchen, and air conditioning.",
      },
      fi: {
        title: "Lovely Aisa Apartment | 2 terassia",
        description:
          "Yksi Aisa-kadun korkeimmin arvostelluista huoneistoista (9.7) – kaksi terassia, täysin varusteltu keittiö ja ilmastointi.",
      },
    },
  },
  {
    id: "aisa-street-apartments",
    image: "/images/aisa-street-apartments.jpg",
    bookingSlug: "aisa-daily-apartments",
    rating: "8.1",
    reviewCount: 454,
    amenities: ["parking", "kitchen", "accessible", "balcony"],
    section: "aisa",
    cta: "book",
    t: {
      et: {
        title: "Aisa Street Apartments",
        description:
          "Suur korterhoone Aisa tänaval liftiga, 454 arvustusega. Osad toad sobivad ka erivajadustega külalistele ja osal on rõdu.",
      },
      en: {
        title: "Aisa Street Apartments",
        description:
          "A large apartment building on Aisa Street with a lift and 454 reviews. Some rooms are wheelchair-accessible, and some have a balcony.",
      },
      fi: {
        title: "Aisa Street Apartments",
        description:
          "Suuri kerrostalo Aisa-kadulla hissillä ja 454 arvostelulla. Osa huoneista soveltuu myös pyörätuolin käyttäjille, ja osassa on parveke.",
      },
    },
  },
  {
    id: "tervise-paradiis",
    image: "/images/tervise-paradiis.jpg",
    bookingSlug: "spa-tervise-paradiis",
    rating: "8.7",
    reviewCount: 3872,
    amenities: ["pool", "sauna", "hotTub", "breakfast"],
    section: "nearby",
    cta: "viewAvailability",
    t: {
      et: {
        title: "Spa Tervise Paradiis",
        description: "Eesti suurim veepark ja spaa vaid lühikese jalutuskäigu kaugusel.",
      },
      en: {
        title: "Spa Tervise Paradiis",
        description: "Estonia's largest water park and spa, just a short walk away.",
      },
      fi: {
        title: "Spa Tervise Paradiis",
        description: "Viron suurin vesipuisto ja kylpylä vain lyhyen kävelymatkan päässä.",
      },
    },
  },
  {
    id: "wasa-resort",
    image: "/images/wasa-resort.jpg",
    bookingSlug: "wasa-resort-apartments-amp-spa",
    rating: "8.9",
    reviewCount: 3552,
    amenities: ["pool", "sauna", "hotTub", "accessible"],
    section: "nearby",
    cta: "viewAvailability",
    t: {
      et: {
        title: "Wasa Resort & Hotel",
        description: "Uus ja modernne spaa-hotell ideaalseks puhkuseks.",
      },
      en: {
        title: "Wasa Resort & Hotel",
        description: "A new, modern spa hotel for the perfect getaway.",
      },
      fi: {
        title: "Wasa Resort & Hotel",
        description: "Uusi ja moderni kylpylähotelli täydelliseen lomaan.",
      },
    },
  },
  {
    id: "ranna-residents",
    image: "/images/ranna-residents.jpg",
    bookingSlug: "parnu-ranna-residents",
    rating: "9.8",
    reviewCount: 71,
    sizeM2: 53,
    amenities: ["parking", "kitchen", "balcony"],
    section: "nearby",
    cta: "viewAvailability",
    t: {
      et: {
        title: "Pärnu Ranna Residents",
        description:
          "Üks parima hinnanguga (9.8) majutusi Pärnus – modernsed korterid otse rannajoone lähedal, tasuta parkimise ja täisvarustusega köögiga.",
      },
      en: {
        title: "Pärnu Ranna Residents",
        description:
          "One of the highest-rated stays in Pärnu (9.8) – modern apartments right by the shoreline, with free parking and a fully equipped kitchen.",
      },
      fi: {
        title: "Pärnu Ranna Residents",
        description:
          "Yksi Pärnun korkeimmin arvostelluista majoituksista (9.8) – moderneja huoneistoja aivan rantaviivan tuntumassa, ilmainen pysäköinti ja täysin varusteltu keittiö.",
      },
    },
  },
  {
    id: "bob-w-parnu",
    image: "/images/bob-w-parnu.webp",
    bookingSlug: "bob-w-parnu",
    rating: "9.6",
    reviewCount: 645,
    amenities: ["breakfast", "kitchen", "balcony"],
    section: "more",
    cta: "book",
    t: {
      et: {
        title: "Bob W Pärnu",
        description:
          "Kõrgelt hinnatud (9.6, 645 arvustust) moodne külaliskorter Pärnu kesklinnas, iseteenindusliku sisseregistreerimise ja hommikusöögiga.",
      },
      en: {
        title: "Bob W Pärnu",
        description:
          "A highly-rated (9.6, 645 reviews) modern guest apartment in central Pärnu, with convenient self check-in and breakfast available.",
      },
      fi: {
        title: "Bob W Pärnu",
        description:
          "Korkeasti arvosteltu (9.6, 645 arvostelua) moderni vierashuoneisto Pärnun keskustassa, itsepalvelu-sisäänkirjautuminen ja aamiainen saatavilla.",
      },
    },
  },
  {
    id: "embrace-hotel-apartments",
    image: "/images/embrace-hotel-apartments.webp",
    bookingSlug: "embrace-questrooms-apartments",
    rating: "7.7",
    reviewCount: 309,
    amenities: ["breakfast", "parking", "kitchen"],
    section: "more",
    cta: "book",
    t: {
      et: {
        title: "Embrace Hotel Apartments",
        description: "Külaliskorterid Pärnus, köögi ja elutoaga – sobib pikemaks viibimiseks.",
      },
      en: {
        title: "Embrace Hotel Apartments",
        description: "Guest apartments in Pärnu with a kitchen and living room – well suited for longer stays.",
      },
      fi: {
        title: "Embrace Hotel Apartments",
        description: "Vierashuoneistoja Pärnussa keittiöllä ja olohuoneella – sopii pidempäänkin oleskeluun.",
      },
    },
  },
  {
    id: "joeveere-majutus",
    image: "/images/joeveere-majutus.webp",
    bookingSlug: "joeveere-majutus-parnu-linn",
    rating: "9.9",
    reviewCount: 39,
    sizeM2: 80,
    amenities: ["parking", "kitchen", "sauna", "garden"],
    section: "more",
    cta: "book",
    t: {
      et: {
        title: "Jõeveere majutus",
        description:
          "Üks kõrgeima hinnanguga (9.9) majutusi piirkonnas – jõe ääres asuv privaatne 3-magamistoaline maja, terrassi ja saunaga.",
      },
      en: {
        title: "Jõeveere Accommodation",
        description:
          "One of the highest-rated stays in the area (9.9) – private riverside 3-bedroom accommodation close to Pärnu, with a terrace and sauna.",
      },
      fi: {
        title: "Jõeveere-majoitus",
        description:
          "Yksi alueen korkeimmin arvostelluista majoituksista (9.9) – yksityinen 3 makuuhuoneen jokirannan majoitus lähellä Pärnua, terassilla ja saunalla.",
      },
    },
  },
  {
    id: "suur-posti-apartments",
    image: "/images/suur-posti-apartments.webp",
    bookingSlug: "luxmega",
    rating: "9.2",
    reviewCount: 285,
    amenities: ["parking", "kitchen"],
    section: "more",
    cta: "book",
    t: {
      et: {
        title: "Suur-Posti Apartments",
        description: "Külaliskorterid Pärnu kesklinnas, Suur-Posti tänaval – mugav jalutuskäik igale poole.",
      },
      en: {
        title: "Suur-Posti Apartments",
        description: "Guest apartments in central Pärnu, on Suur-Posti street – an easy walk to everything.",
      },
      fi: {
        title: "Suur-Posti Apartments",
        description: "Vierashuoneistoja Pärnun keskustassa, Suur-Posti-kadulla – helppo kävelymatka kaikkialle.",
      },
    },
  },
  {
    id: "carolina-hotel",
    image: "/images/carolina-hotel.webp",
    bookingSlug: "carolina",
    rating: "7.9",
    reviewCount: 1424,
    amenities: ["breakfast", "parking"],
    section: "more",
    cta: "book",
    t: {
      et: {
        title: "Carolina Hotell",
        description: "Hubane hotell Pärnu kesklinnas – hea valik, kui eelistad tavapärast hotellitoa mugavust.",
      },
      en: {
        title: "Carolina Hotel",
        description: "A cosy hotel in central Pärnu – a good pick if you prefer the comfort of a classic hotel room.",
      },
      fi: {
        title: "Carolina Hotel",
        description: "Viihtyisä hotelli Pärnun keskustassa – hyvä valinta, jos arvostat perinteisen hotellihuoneen mukavuutta.",
      },
    },
  },
  {
    id: "ammende-villa",
    image: "/images/ammende-villa.jpg",
    bookingSlug: "ammende-villa-restaurant",
    rating: "9.3",
    reviewCount: 971,
    amenities: ["parking"],
    section: "more",
    cta: "book",
    t: {
      et: {
        title: "Villa Ammende",
        description:
          "Juugendstiilis villa-hotell ja restoran mere lähedal – suurepärane hommikusöök ja esinduslik õhkkond nõudlikumale külalisele.",
      },
      en: {
        title: "Villa Ammende",
        description:
          "An Art Nouveau villa hotel and restaurant near the seafront – an excellent breakfast and an elegant atmosphere for guests who want something special.",
      },
      fi: {
        title: "Villa Ammende",
        description:
          "Jugendtyylinen huvilahotelli ja ravintola lähellä merenrantaa – erinomainen aamiainen ja tyylikäs tunnelma vaativammalle vieraalle.",
      },
    },
  },
];

export function bySection(section: Section): Property[] {
  return properties.filter((p) => p.section === section);
}
