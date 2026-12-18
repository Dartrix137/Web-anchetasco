// ============================================================
// Ancheta & Co — Datos del catálogo corporativo Navidad 2026
// Fuente: Catálogo Nativity World S.A.S. (precios sin IVA)
// ============================================================

export const IVA_RATE = 0.19;

// WhatsApp corporativo de cotizaciones (punto de venta configurado como empresa)
export const WHATSAPP_NUMBER = "573123888573";

// Mensaje del botón flotante de WhatsApp
export const WHATSAPP_FLOAT_MESSAGE =
  "Hola. Vengo de la web de Anchetas y me interesa cotizar una opción con ustedes.";

export interface CatalogProduct {
  id: string;
  name: string;
  tagline: string;
  price: number;
  category: string;
  format: string;
  dimensions: string;
  /** Galería de fotos del producto (2 a 4). La primera es la principal. */
  images: string[];
  items: string[];
  itemsCount: number;
  specialOrder?: {
    deadline: string;
    minUnits: number;
  };
  /** Agotado: se sigue mostrando en el catálogo, pero no se puede agregar a la cotización. */
  soldOut?: boolean;
  /** Oculto: no aparece en la web; los datos se conservan por si se vuelve a ofrecer. */
  hidden?: boolean;
}

export interface ComboFormat {
  id: string;
  name: string;
  price: number;
  dimensions: string;
  description: string;
  image: string;
  /** Agotado: se muestra en el configurador, pero no se puede elegir. */
  soldOut?: boolean;
  /** Oculto: no aparece en la web; los datos se conservan por si se vuelve a ofrecer. */
  hidden?: boolean;
}

// ---------- PRODUCTOS (Combos predefinidos) ----------
const ALL_PRODUCTS: CatalogProduct[] = [
  {
    id: "aguinaldo",
    name: "Aguinaldo Fin de Temporada",
    tagline: "Nuestro balance perfecto entre tradición y elegancia.",
    price: 93200,
    category: "Ejecutivo",
    format: "Maletín Ejecutivo",
    dimensions: "30 × 15 × 44 cm",
    images: ["/products/aguinaldo_v2.png", "/products/aguinaldo_1.png"],
    items: [
      "Vino de Manzana 750 ml",
      "Galleta Navidad 150 gr",
      "Natilla La Campesina 200 gr",
      "Buñuelo La Campesina 200 gr",
      "Arequipe Alquería 150 gr",
      "Torta Envinada 220 gr",
      "Gomas Bon Bon Bum Colombina 40 gr",
      "Moño Navideño",
    ],
    itemsCount: 8,
  },
  {
    id: "noche-de-paz",
    name: "Noche de Paz Fin de Temporada",
    tagline: "El más espacioso, para compartir en familia.",
    price: 75000,
    category: "Deportivo",
    format: "Maletín Deportivo",
    dimensions: "48 × 28 × 24 cm",
    images: ["/products/noche_de_paz_v2.png", "/products/noche_de_paz_1.png"],
    items: [
      "Vino de Manzana sin licor 750 ml",
      "Galleta Navidad 150 gr",
      "Natilla La Campesina 200 gr",
      "Buñuelo La Campesina 200 gr",
      "Arequipe Alquería 150 gr",
      "Torta Envinada 220 gr",
      "Gomas Colombina 40 gr",
      "Maní Horneado Manitoba 50 gr",
    ],
    itemsCount: 8,
  },
  {
    id: "estrella",
    name: "Estrella",
    tagline: "Diseño clásico y atemporal en maletín Legacy.",
    price: 70900,
    category: "Legacy",
    format: "Maletín Legacy",
    dimensions: "31 × 14 × 40 cm",
    images: ["/products/estrella.png", "/products/estrella_1.png"],
    items: [
      "Vino de Manzana 750 ml",
      "Galleta Navidad Colombina 130 gr",
      "Natilla La Gran Zamba 200 gr",
      "Buñuelo Antioqueño 200 gr",
      "Arequipe Alquería 150 gr",
      "Salchicha Viena Rica 150 gr",
      "Torta Envinada 220 gr",
      "Gomas Bon Bon Bum Colombina 40 gr",
      "Maní Horneado Manitoba 40 gr",
    ],
    itemsCount: 9,
    soldOut: true,
    hidden: true,
  },
  {
    id: "zagalillos",
    name: "Zagalillos",
    tagline: "Práctica lonchera expandible con lo mejor de la tradición.",
    price: 66900,
    category: "Lonchera",
    format: "Lonchera Expandible",
    dimensions: "23 × 21 × 14 cm",
    images: ["/products/zagalillos.png", "/products/zagalillos_1.png"],
    items: [
      "Vino de Manzana 750 ml",
      "Torta Envinada 220 gr",
      "Galleta Navidad Colombina 130 gr",
      "Natilla La Gran Zamba 200 gr",
      "Buñuelo Antioqueño 200 gr",
      "Arequipe Alquería 150 gr",
      "Salchicha Viena Rica 150 gr",
      "Gomas Bon Bon Bum Colombina 40 gr",
      "Maní Horneado Manitoba 40 gr",
      "Salsa de Tomate La Constancia 120 gr",
      "Mayonesa La Constancia 120 gr",
    ],
    itemsCount: 11,
    soldOut: true,
    hidden: true,
  },
  {
    id: "noche-buena",
    name: "Noche Buena Fin de Temporada",
    tagline: "Una selección completa y generosa en maletín gerencial.",
    price: 110200,
    category: "Gerencial",
    format: "Maletín Gerencial",
    dimensions: "29 × 12 × 41 cm",
    images: ["/products/noche_buena_v2.png", "/products/noche_buena_1.png"],
    items: [
      "Vino de Manzana 750 ml",
      "Galleta Navidad 150 gr",
      "Natilla La Campesina 200 gr",
      "Buñuelo La Campesina 200 gr",
      "Arequipe Alquería 150 gr",
      "Torta Envinada 220 gr",
      "Gomas Colombina 40 gr",
      "Maní Horneado Manitoba 40 gr",
      "Mermelada La Constancia 200 gr",
    ],
    itemsCount: 9,
  },
  {
    id: "reyes-magos",
    name: "Reyes Magos",
    tagline: "El maletín urbano ideal para llevar a todas partes.",
    price: 75900,
    category: "Urbano",
    format: "Maletín Urbano",
    dimensions: "33 × 19 × 51 cm",
    images: ["/products/reyes_magos.png", "/products/reyes_magos_1.png"],
    items: [
      "Vino de Manzana 750 ml",
      "Galleta Navidad Colombina 130 gr",
      "Natilla La Gran Zamba 200 gr",
      "Buñuelo Antioqueño 200 gr",
      "Arequipe Alquería 150 gr",
      "Salchicha Viena Rica 150 gr",
      "Torta Envinada 220 gr",
      "Gomas Bon Bon Bum Colombina 40 gr",
      "Maní Horneado Manitoba 40 gr",
    ],
    itemsCount: 9,
    soldOut: true,
    hidden: true,
  },
  {
    id: "natividad",
    name: "Natividad Fin de Temporada",
    tagline: "Experiencia premium con productos importados.",
    price: 160900,
    category: "Viajero",
    format: "Maletín Viajero + 2 talegas organizadoras",
    dimensions: "30 × 20 × 45 cm",
    images: ["/products/natividad_v2.png", "/products/natividad_1.png"],
    items: [
      "Vino Tinto Importado 750 ml",
      "Natilla La Campesina 200 gr",
      "Buñuelo La Campesina 200 gr",
      "Arequipe Alquería 150 gr",
      "Galletas Moments Caramelo y Especias 170 gr",
      "Torta Envinada 220 gr",
      "Durazno en Bombilla 280 gr",
      "Mermelada La Constancia 200 gr",
      "Maní Horneado Manitoba 50 gr",
      "Gomas Colombina 40 gr",
    ],
    itemsCount: 10,
  },
  {
    id: "villancico",
    name: "Villancico",
    tagline: "Tradición colombiana en un maletín ligero.",
    price: 54900,
    category: "Nacional",
    format: "Maletín Nacional",
    dimensions: "29 × 10 × 39 cm",
    images: ["/products/villancico.png", "/products/villancico_1.png"],
    items: [
      "Vino de Manzana 750 ml",
      "Galleta Navidad Colombina 130 gr",
      "Natilla La Gran Zamba 200 gr",
      "Arequipe Alquería 150 gr",
      "Salchicha Viena Rica 150 gr",
      "Torta Envinada 220 gr",
      "Salsa de Tomate La Constancia 120 gr",
      "Mayonesa La Constancia 120 gr",
      "Paliqueso Horneado 30 gr",
    ],
    itemsCount: 9,
    soldOut: true,
    hidden: true,
  },
  {
    id: "pastorcitos",
    name: "Pastorcitos",
    tagline: "La esencia de la tradición en caja navideña.",
    price: 32900,
    category: "Caja",
    format: "Caja Navideña Roja",
    dimensions: "Presentación en caja",
    images: ["/products/pastorcitos_v2.png", "/products/pastorcitos_1.png"],
    items: [
      "Vino de Manzana 750 ml",
      "Galleta Navidad 150 gr",
      "Natilla La Campesina 200 gr",
      "Buñuelo La Campesina 200 gr",
      "Arequipe Alquería 150 gr",
      "Torta Envinada 220 gr",
      "Gomas Bon Bon Bum Colombina 40 gr",
      "Maní Horneado Manitoba 40 gr",
    ],
    itemsCount: 8,
  },
  {
    id: "alborada",
    name: "Alborada",
    tagline: "Detalle navideño esencial, perfecto para grandes equipos.",
    price: 18300,
    category: "Caja",
    format: "Caja Navideña Verde",
    dimensions: "Presentación en caja",
    images: ["/products/alborada_v2.png", "/products/alborada_1.png"],
    items: [
      "Vino de Manzana 750 ml",
      "Galleta Navidad 130 gr",
      "Natilla La Campesina 200 gr",
      "Buñuelo La Campesina 200 gr",
    ],
    itemsCount: 4,
  },
];

// Anchetas visibles en la web (sin las marcadas con `hidden`)
export const PRODUCTS = ALL_PRODUCTS.filter((p) => !p.hidden);

// ---------- MALETINES (Configurador: se venden sin contenido) ----------
const ALL_FORMATS: ComboFormat[] = [
  {
    id: "urbano",
    name: "Urbano",
    price: 41900,
    dimensions: "33 × 19 × 51 cm",
    description: "Maletín urbano espacioso y versátil para el día a día.",
    image: "/formats/formato_urbano.png",
    hidden: true,
  },
  {
    id: "ejecutivo",
    name: "Ejecutivo",
    price: 69900,
    dimensions: "30 × 15 × 44 cm",
    description: "Elegancia sobria para el profesional exigente.",
    image: "/formats/formato_ejecutivo.png",
  },
  {
    id: "gerencial",
    name: "Gerencial",
    price: 81900,
    dimensions: "29 × 12 × 41 cm",
    description: "Acabados premium para niveles directivos.",
    image: "/formats/formato_gerencial.png",
  },
  {
    id: "viajero-premium",
    name: "Viajero Premium",
    price: 114900,
    dimensions: "30 × 20 × 45 cm + 2 talegas",
    description: "El más completo, incluye dos talegas organizadoras.",
    image: "/formats/formato_viajero.png",
  },
  {
    id: "deportivo",
    name: "Deportivo",
    price: 49900,
    dimensions: "48 × 28 × 24 cm",
    description: "Gran capacidad en formato deportivo resistente.",
    image: "/formats/formato_deportivo.png",
  },
  {
    id: "lonchera",
    name: "Lonchera",
    price: 28900,
    dimensions: "23 × 21 × 14 cm",
    description: "Lonchera expandible práctica y compacta.",
    image: "/formats/formato_lonchera.png",
    soldOut: true,
    hidden: true,
  },
  {
    id: "legacy",
    name: "Legacy",
    price: 35000,
    dimensions: "31 × 14 × 40 cm",
    description: "Diseño clásico y atemporal que perdura.",
    image: "/formats/formato_legacy.png",
    soldOut: true,
    hidden: true,
  },
  {
    id: "caja-navidena",
    name: "Caja Navideña",
    price: 4000,
    dimensions: "Presentación en caja",
    description: "Opción económica en caja navideña tradicional.",
    image: "/formats/formato_caja.png",
    hidden: true,
  },
];

// Maletines visibles en la web (sin los marcados con `hidden`)
export const FORMATS = ALL_FORMATS.filter((f) => !f.hidden);

// ---------- CONTACTO / EMPRESA ----------
export const COMPANY = {
  brand: "Ancheta & Co.",
  legalName: "Nativity World S.A.S.",
  nit: "900.716.602",
  // Correo para consultas y reclamos de protección de datos (Ley 1581 de 2012)
  dataProtectionEmail: "comercial@nativityworld.co",
  slogan: "El Pesebre Más Grande del Mundo",
  campaign: "Detalles Corporativos — Navidad 2026",
  whatsapp: "+57 312 388 8573",
  whatsappIntl: WHATSAPP_NUMBER,
  pesebreSite: "https://elpesebremasgrandedelmundo.com",
  // Ubicación exacta en Google Maps (Punto de Venta — Av 6 N # 28N-39, San Vicente, Cali)
  mapsUrl: "https://maps.app.goo.gl/tYUXSX4v6tC87YjE7",
  // Mapa interactivo embebido (mismo punto; no requiere clave de API)
  mapsEmbedUrl: "https://www.google.com/maps?q=3.4697591,-76.5282338&z=17&hl=es&output=embed",
  // Proveedores y aliados comerciales (sección de logos)
  suppliers: [
    "Colombina",
    "Alpina",
    "Alquería",
    "La Constancia",
    "Rica",
    "Manitoba",
    "Café Buendía",
    "J.P. Chenet",
    "Heineken",
    "Piazza",
  ],
  contacts: [
    { name: "David Franco Arbeláez", phone: "+57 305 284 1207" },
    { name: "Carolina Gómez Ocampo", phone: "+57 301 557 1556" },
    { name: "Isabel Cristina García Corrales", phone: "+57 318 649 5108" },
  ],
  // `hidden: true` la oculta de la web sin borrar el dato
  locations: [
    {
      // Oculta: es solo administrativa y los clientes llegaban allá a comprar
      title: "Oficina Principal",
      address: "Av 6A Bis # 35N-100, Oficina 413",
      detail: "Ed. Centro Empresarial Chipichape, Cali - Valle",
      phone: "+57 305 284 1207",
      hidden: true,
    },
    {
      title: "Punto de Venta",
      address: "Av 6 Norte # 28N-41",
      detail: "Santa Mónica, Cali - Valle",
      phone: "+57 312 388 8573",
    },
  ],
};

// ---------- UTILIDADES ----------
/** Fecha límite sin el año: "15 de noviembre de 2026" -> "15 de noviembre". */
export function shortDeadline(deadline?: string): string {
  return (deadline ?? "").replace(/ de \d{4}$/, "");
}

export function formatCOP(value: number): string {
  return new Intl.NumberFormat("es-CO", {
    style: "currency",
    currency: "COP",
    maximumFractionDigits: 0,
  }).format(value);
}

export function priceWithIVA(price: number): number {
  return Math.round(price * (1 + IVA_RATE));
}

/** Precio de la ancheta visible más económica, para los textos "desde $…" (sin espacio tras el $). */
export const PRICE_FROM = formatCOP(Math.min(...PRODUCTS.map((p) => p.price))).replace(/\s/g, "");

// Rangos amigables por presupuesto por regalo: cada uno devuelve 2 combos
export const PRICE_RANGES = [
  { id: "all", label: "Ver todas las anchetas", min: 0, max: Infinity },
  { id: "b1", label: "Hasta $35.000", min: 0, max: 35000 },
  { id: "b2", label: "$35.000 – $100.000", min: 35000, max: 100000 },
  { id: "b3", label: "Más de $100.000", min: 100000, max: Infinity },
] as const;

// Ciudades sugeridas para el campo «Ciudades de entrega» (multi-select)
export const CITY_SUGGESTIONS = [
  "Cali",
  "Bogotá",
  "Medellín",
  "Barranquilla",
  "Cartagena",
  "Bucaramanga",
  "Pereira",
  "Manizales",
  "Armenia",
  "Cúcuta",
  "Ibagué",
  "Neiva",
  "Popayán",
  "Pasto",
  "Santa Marta",
  "Valledupar",
  "Montería",
  "Villavicencio",
];
