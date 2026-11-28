import type { Locale } from "../i18n/ui";

const AFFILIATE_ID = "1829086";

export type Section = "aisa" | "nearby" | "more";

export interface Property {
  id: string;
  image: string;
  bookingSlug: string;
  rating?: string;
  section: Section;
  cta: "book" | "viewAvailability";
  t: Record<Locale, { title: string; description: string }>;
}

export function bookingUrl(slug: string, extraParams = ""): string {
  return `https://www.booking.com/hotel/ee/${slug}.html?aid=${AFFILIATE_ID}${extraParams}`;
}

export const properties: Property[] = [
  {
    id: "aisa-sauna",
    image: "/images/aisa-sauna.jpg",
    bookingSlug: "aisa-family-apartment-with-sauna",
    section: "aisa",
    cta: "book",
    t: {
      et: {
        title: "Aisa Family Apartment with Sauna",
        description:
          "Haruldane leid – konditsioneeriga korteris on privaatne saun. Ideaalne valik peredele ja saunagurmaanidele.",
      },
      en: {
        title: "Aisa Family Apartment with Sauna",
        description:
          "A rare find – this air-conditioned apartment comes with its own private sauna. An ideal choice for families and sauna lovers alike.",
      },
      fi: {
        title: "Aisa Family Apartment with Sauna",
        description:
          "Harvinainen löytö – ilmastoidussa huoneistossa on oma yksityinen sauna. Ihanteellinen valinta perheille ja saunan ystäville.",
      },
    },
  },
  {
    id: "aisa-beachside",
    image: "/images/aisa-beachside.jpg",
    bookingSlug: "aisa-39-holiday-apartment",
    section: "aisa",
    cta: "book",
    t: {
      et: {
        title: "Beachside Apartment | Aisa 39",
        description:
          "Rõdu ja tasuta parkimisega korter populaarses Aisa 39 majas. Suurepärane asukoht ranna lähedal.",
      },
      en: {
        title: "Beachside Apartment | Aisa 39",
        description:
          "An apartment with a balcony and free parking in the popular Aisa 39 building. A great location close to the beach.",
      },
      fi: {
        title: "Beachside Apartment | Aisa 39",
        description:
          "Huoneisto parvekkeella ja ilmaisella pysäköinnillä suositussa Aisa 39 -talossa. Erinomainen sijainti lähellä rantaa.",
      },
    },
  },
  {
    id: "aisa-studio",
    image: "/images/aisa-studio.jpg",
    bookingSlug: "lovely-aisa-studio-in-parnu",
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
    id: "aisa-37",
    image: "/images/aisa-37.jpg",
    bookingSlug: "aisa-studio37",
    section: "aisa",
    cta: "book",
    t: {
      et: {
        title: "Aisa Studio 37",
        description:
          "Kompaktne ja stiilne saunaga stuudio, mis pakub parimat hinna ja kvaliteedi suhet.",
      },
      en: {
        title: "Aisa Studio 37",
        description:
          "A compact, stylish studio with a sauna, offering excellent value for money.",
      },
      fi: {
        title: "Aisa Studio 37",
        description:
          "Kompakti ja tyylikäs studio saunalla, erinomainen hinta-laatusuhde.",
      },
    },
  },
  {
    id: "tervise-paradiis",
    image: "/images/tervise-paradiis.jpg",
    bookingSlug: "spa-tervise-paradiis",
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
    section: "nearby",
    cta: "viewAvailability",
    t: {
      et: {
        title: "Pärnu Ranna Residents",
        description: "Modernsed korterid otse rannajoone lähedal. Ideaalne asukoht rannafännile.",
      },
      en: {
        title: "Pärnu Ranna Residents",
        description: "Modern apartments right by the shoreline. A perfect spot for beach lovers.",
      },
      fi: {
        title: "Pärnu Ranna Residents",
        description: "Moderneja huoneistoja aivan rantaviivan tuntumassa. Täydellinen paikka rannan ystäville.",
      },
    },
  },
  {
    id: "bob-w-parnu",
    image: "/images/bob-w-parnu.webp",
    bookingSlug: "bob-w-parnu",
    section: "more",
    cta: "book",
    t: {
      et: {
        title: "Bob W Pärnu",
        description: "Moodne külaliskorter Pärnu kesklinnas, iseteenindusliku sisseregistreerimisega.",
      },
      en: {
        title: "Bob W Pärnu",
        description: "A modern guest apartment in central Pärnu, with convenient self check-in.",
      },
      fi: {
        title: "Bob W Pärnu",
        description: "Moderni vierashuoneisto Pärnun keskustassa, kätevällä itsepalvelu-sisäänkirjautumisella.",
      },
    },
  },
  {
    id: "embrace-hotel-apartments",
    image: "/images/embrace-hotel-apartments.webp",
    bookingSlug: "embrace-questrooms-apartments",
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
    section: "more",
    cta: "book",
    t: {
      et: {
        title: "Jõeveere majutus",
        description: "Jõe ääres asuv privaatne majutus Pärnu lähedal, terrassi ja saunaga.",
      },
      en: {
        title: "Jõeveere Accommodation",
        description: "Private riverside accommodation close to Pärnu, with a terrace and sauna.",
      },
      fi: {
        title: "Jõeveere-majoitus",
        description: "Yksityinen jokirannan majoitus lähellä Pärnua, terassilla ja saunalla.",
      },
    },
  },
  {
    id: "suur-posti-apartments",
    image: "/images/suur-posti-apartments.webp",
    bookingSlug: "luxmega",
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
];

export function bySection(section: Section): Property[] {
  return properties.filter((p) => p.section === section);
}
