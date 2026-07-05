export type Lang = "es" | "en";
export type Localized = { es: string; en: string };

// Devuelve el texto en el idioma actual (cae a español si falta).
export function tr(
  value: Localized | string | null | undefined,
  lang: Lang,
): string {
  if (value == null) return "";
  if (typeof value === "string") return value;
  return value[lang] ?? value.es;
}

// Cadenas de interfaz (portadas del prototipo de diseño).
export const UI = {
  navCat: { es: "Catálogo", en: "Catalogue" },
  navAbout: { es: "Nuestra raíz", en: "Our roots" },
  kicker: { es: "Artesanía viva del Perú", en: "Living craft of Peru" },
  heroTitle: { es: "Cada pieza guarda una raíz.", en: "Every piece holds a root." },
  heroBody: {
    es: "Raíces Vivas reúne el trabajo de artesanas y artesanos que convierten fibra, arcilla y madera en memoria. No vendemos objetos: te conectamos con la mano que los hace.",
    en: "Raíces Vivas gathers the work of artisans who turn fibre, clay and wood into memory. We don’t sell objects — we connect you with the hands that make them.",
  },
  heroCta: { es: "Explorar el catálogo", en: "Explore the catalogue" },
  heroChipK: { es: "Regiones del Perú", en: "Regions of Peru" },
  heroChipV: { es: "tradiciones", en: "traditions" },
  missionK: { es: "Por qué existimos", en: "Why we exist" },
  missionT: {
    es: "Comprar una artesanía es sostener una tradición.",
    en: "To buy a craft is to sustain a tradition.",
  },
  missionB: {
    es: "Detrás de cada textil, cerámica o tallado hay una familia, una región y una técnica que se resiste a desaparecer. Aquí cada consulta llega directo al artesano, sin intermediarios ni carrito de por medio.",
    en: "Behind every textile, ceramic or carving there is a family, a region and a technique that refuses to vanish. Here every enquiry reaches the artisan directly — no middlemen, no shopping cart.",
  },
  m1: { es: "Pago justo al artesano", en: "Fair pay to the artisan" },
  m2: { es: "Técnicas en peligro, vivas", en: "Endangered techniques, alive" },
  m3: { es: "Contacto directo y humano", en: "Direct, human contact" },
  gridK: { es: "El catálogo", en: "The catalogue" },
  gridT: { es: "Piezas con historia", en: "Pieces with a story" },
  gridB: {
    es: "Filtra por oficio y descubre de qué rincón del Perú viene cada una.",
    en: "Filter by craft and discover which corner of Peru each comes from.",
  },
  filterAll: { es: "Todas", en: "All" },
  cardCta: { es: "Ver historia", en: "View story" },
  priceRef: { es: "Precio referencial", en: "Reference price" },
  back: { es: "Volver al catálogo", en: "Back to catalogue" },
  backPiece: { es: "Volver", en: "Back" },
  lblRegion: { es: "Región de origen", en: "Region of origin" },
  lblMat: { es: "Materiales", en: "Materials" },
  secTradition: { es: "La tradición", en: "The tradition" },
  secTechnique: { es: "La técnica", en: "The technique" },
  secInspiration: { es: "Su inspiración", en: "Their inspiration" },
  secValue: { es: "El valor de su trabajo", en: "The value of their work" },
  aStory: { es: "Su historia", en: "Their story" },
  meetK: { es: "Conoce al artesano", en: "Meet the artisan" },
  meetCta: { es: "Ver perfil completo", en: "View full profile" },
  ctaTitle: { es: "¿Te interesa esta pieza?", en: "Interested in this piece?" },
  contactNote: {
    es: "Escríbele directo al artesano. Sin carrito, sin intermediarios.",
    en: "Message the artisan directly. No cart, no middlemen.",
  },
  contact: { es: "Consultar por WhatsApp", en: "Ask via WhatsApp" },
  contactArtisan: { es: "Escribir al artesano", en: "Message the artisan" },
  swatchNote: { es: "Paleta de tintes de la pieza", en: "Dye palette of the piece" },
  aProducts: { es: "Piezas de este taller", en: "Pieces from this workshop" },
  footerT: {
    es: "Cuando eliges hecho a mano, eliges que la historia continúe.",
    en: "When you choose handmade, you choose to let the story continue.",
  },
  footerB: {
    es: "Raíces Vivas · Artesanía peruana con identidad",
    en: "Raíces Vivas · Peruvian craft with identity",
  },
} as const;

export type UIKey = keyof typeof UI;
