import listings from "./listings.json";
import details from "./details.json";
import media from "./media.json";

export const hero = media.homepage[0];
export const slug = (s: string) =>
  s
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replaceAll(" ", "-");
export const areas = [
  [
    "Escazú",
    "San José",
    "Colinas arboladas y vistas abiertas al Valle Central.",
    "Wooded hills with open views across the Central Valley.",
    "Concreto, teca y patios protegidos",
    "Concrete, teak and sheltered courtyards",
    9.92,
    -84.15,
  ],
  [
    "Santa Ana",
    "San José",
    "Jardines resguardados en un valle de clima cálido.",
    "Sheltered gardens in a sun-warmed valley.",
    "Casas de patio y corredores abiertos",
    "Courtyard houses and open verandas",
    9.93,
    -84.19,
  ],
  [
    "Rohrmoser",
    "San José",
    "Una vida urbana entre parques y cafés de barrio.",
    "City living among neighbourhood parks and cafés.",
    "Apartamentos de planta abierta",
    "Open-plan urban apartments",
    9.95,
    -84.12,
  ],
  [
    "Jacó",
    "Puntarenas",
    "Un enclave costero entre montañas y oleaje.",
    "A coastal enclave between mountain ridges and surf.",
    "Terrazas elevadas hacia el océano",
    "Elevated terraces facing the ocean",
    9.62,
    -84.64,
  ],
  [
    "Tamarindo",
    "Guanacaste",
    "Luz de poniente y el ritmo de la costa seca.",
    "Evening light and the rhythms of the dry coast.",
    "Pabellones costeros de madera",
    "Timber coastal pavilions",
    10.31,
    -85.84,
  ],
  [
    "Nosara",
    "Guanacaste",
    "Senderos bajo la copa del bosque junto al Pacífico.",
    "Forest-canopy trails along the Pacific.",
    "Volúmenes ligeros entre árboles",
    "Lightweight structures among the trees",
    9.98,
    -85.64,
  ],
  [
    "Papagayo",
    "Guanacaste",
    "Una península de bahías tranquilas y bosque tropical.",
    "A peninsula of quiet bays and tropical forest.",
    "Residencias escalonadas sobre la ladera",
    "Terraced hillside residences",
    10.63,
    -85.66,
  ],
] as const;
export const locations = areas.map(
  ([name, region, es, en, style, styleEn, lat, lng], i) => ({
    name,
    region,
    es,
    en,
    style,
    styleEn,
    lat,
    lng,
    slug: slug(name),
    image: media.locations[i],
  }),
);
export const agents = [
  {
    name: "Valeria Mendoza",
    zone: "Escazú · Rohrmoser",
    es: "Residencias urbanas y arquitectura del Valle Central.",
    en: "Urban residences and Central Valley architecture.",
  },
  {
    name: "Mateo Solís",
    zone: "Santa Ana · Nosara",
    es: "Casas de patio y propiedades integradas al bosque.",
    en: "Courtyard houses and homes integrated into the forest.",
  },
  {
    name: "Camila Rojas",
    zone: "Jacó · Tamarindo",
    es: "Villas costeras y vida junto al Pacífico.",
    en: "Coastal villas and life along the Pacific.",
  },
].map((a) => ({ ...a, slug: slug(a.name) }));
const english = [
  "Set into the hills of Escazú, exposed concrete volumes open through teak screens to broad views of the Central Valley.",
  "A courtyard of olive trees and reflecting pools draws daylight and cross breezes through Villa Oliva.",
  "Raised above the central Pacific coast, shaded terraces open to panoramic ocean views.",
  "Limestone and cedar shape a private coastal retreat oriented towards Guanacaste sunsets.",
  "An open-plan city apartment pairs generous glazing with a terrace overlooking the neighbourhood.",
  "Forest canopy surrounds a collection of airy pavilions connected by covered walkways.",
];
export const properties = listings.map((p, i) => ({
  ...p,
  op: "venta",
  slug: p.id,
  images: details[i].images,
  es: details[i].description,
  en: english[i],
  agent: agents.find((a) => a.name === details[i].agent)!,
  parking: [3, 2, 2, 3, 2, 4][i],
  date: "2026-10-" + (10 + i),
  status: "available",
  coords: locations.find((l) => l.name === p.location)!,
}));
properties.push({
  ...properties[1],
  id: "patio-del-sol",
  slug: "patio-del-sol",
  name: "Patio del Sol",
  price: 3200,
  op: "alquiler",
  es: "Una villa en alquiler con patio arbolado, piscina y terrazas a la sombra en Santa Ana.",
  en: "A rental villa with a tree-lined courtyard, pool and shaded terraces in Santa Ana.",
  date: "2026-11-01",
});
export type Property = (typeof properties)[number];
export const services = [
  [
    "Compra de propiedades",
    "Buying a property",
    "Definimos sus prioridades y seleccionamos residencias según su forma de vivir.",
    "We identify your priorities and shortlist homes around the way you live.",
  ],
  [
    "Venta de propiedades",
    "Selling a property",
    "Estudiamos la arquitectura, el entorno y el precio para preparar la salida al mercado.",
    "We study the architecture, setting and price to prepare a home for the market.",
  ],
  [
    "Alquileres residenciales",
    "Residential rentals",
    "Acercamos propietarios e inquilinos con criterios compartidos de ubicación y plazo.",
    "We match owners and tenants around location, timing and lifestyle.",
  ],
  [
    "Asesoría inmobiliaria",
    "Property advisory",
    "Comparamos alternativas y acompañamos sus decisiones con un análisis del entorno.",
    "We compare alternatives and help you understand the setting of each home.",
  ],
  [
    "Comercialización de inmuebles",
    "Property marketing",
    "Construimos una presentación editorial con fotografía y recorridos de cada espacio.",
    "We develop an editorial presentation with photography and room-by-room tours.",
  ],
  [
    "Acompañamiento durante el proceso",
    "Guidance throughout",
    "Coordinamos cada etapa desde la primera conversación hasta la entrega.",
    "We coordinate each stage from the first conversation through handover.",
  ],
];
export const serviceImages = [
  media.services[0],
  media.homepage[1],
  media.homepage[2],
  media.locations[4],
  media.list_your_property[0],
  hero,
];
export const labels: Record<string, string> = {
  venta: "For sale",
  alquiler: "For rent",
  Residencia: "Residence",
  Villa: "Villa",
  Apartamento: "Apartment",
  Piscina: "Pool",
  "Seguridad 24/7": "24/7 security",
  Terraza: "Terrace",
  "Vista al mar": "Ocean view",
};
export const valueLabel = (s: string, en: boolean) =>
  en
    ? (labels[s] ?? s)
    : s === "venta"
      ? "En venta"
      : s === "alquiler"
        ? "En alquiler"
        : s;
export const price = (p: Property, en: boolean) =>
  new Intl.NumberFormat(en ? "en-US" : "es-CR", {
    style: "currency",
    currency: "USD",
    currencyDisplay: "narrowSymbol",
    maximumFractionDigits: 0,
  }).format(p.price) +
  " USD" +
  (p.op === "alquiler" ? (en ? " / month" : " / mes") : "");
export const pages: Record<string, [string, string]> = {
  "": ["Inicio", "Home"],
  properties: ["Propiedades", "Properties"],
  favorites: ["Guardadas", "Saved homes"],
  locations: ["Ubicaciones", "Locations"],
  services: ["Servicios", "Services"],
  about: ["Nosotros", "About"],
  agents: ["Asesores", "Advisors"],
  "list-your-property": ["Enlistar propiedad", "List your property"],
  contact: ["Contacto", "Contact"],
  "schedule-viewing": ["Agendar visita", "Schedule a viewing"],
  privacy: ["Privacidad", "Privacy"],
};
export function pageTitle(parts: string[], en: boolean) {
  const [section, id] = parts;
  if (id) {
    const data =
      section === "properties"
        ? properties
        : section === "locations"
          ? locations
          : section === "agents"
            ? agents
            : [];
    return parts.length === 2
      ? data.find((x) => x.slug === id)?.name
      : undefined;
  }
  return pages[section || ""]?.[en ? 1 : 0];
}
