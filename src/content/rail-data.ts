export interface RailVariant {
  id: string;
  size: "XS" | "S" | "M" | "L";
  available: boolean;
}

export type GarmentCategory =
  | "Tops"
  | "Corsés"
  | "Blusas"
  | "Conjuntos"
  | "Vestidos";

export interface RailGarment {
  id: string;
  indexLabel: string;
  title: string;
  colorLabel: string;
  slug: string;
  category: GarmentCategory;
  collectionName: string;
  priceAmount: number;
  priceFormatted: string;
  compareAtFormatted?: string;
  composition: string;
  fit: string;
  blurb: string;
  isRealPhoto: boolean;
  isNew?: boolean;
  images: {
    front: string;
    side: string;
    wear: string;
  };
  variants: RailVariant[];
}

export const RAIL_GARMENTS: RailGarment[] = [
  {
    id: "d01",
    indexLabel: "01",
    title: "Top Malla Dorada",
    colorLabel: "Dorado metálico",
    slug: "top-malla-dorada",
    category: "Tops",
    collectionName: "Noche · Dailyn",
    priceAmount: 145000,
    priceFormatted: "$145.000",
    composition: "Malla metálica ligera con forro suave",
    fit: "Escote corazón · Tirantes de cadena",
    blurb:
      "Malla metálica dorada de caída fluida con escote corazón y tirantes eslabonados.",
    isRealPhoto: false,
    images: {
      front: "/images/catalog/d01.avif",
      side: "/images/catalog/d01.avif",
      wear: "/images/catalog/d01.avif",
    },
    variants: [
      { id: "d01-xs", size: "XS", available: true },
      { id: "d01-s", size: "S", available: true },
      { id: "d01-m", size: "M", available: true },
      { id: "d01-l", size: "L", available: true },
    ],
  },
  {
    id: "d02",
    indexLabel: "02",
    title: "Top Malla Plateada",
    colorLabel: "Plata espejo",
    slug: "top-malla-plateada",
    category: "Tops",
    collectionName: "Noche · Dailyn",
    priceAmount: 149000,
    priceFormatted: "$149.000",
    composition: "Malla metálica flexible",
    fit: "Escote barco drapeado · Hombros caídos",
    blurb:
      "Tejido de malla cristalizada en tono plata con escote barco y caída luminosa.",
    isRealPhoto: false,
    images: {
      front: "/images/catalog/d02.avif",
      side: "/images/catalog/d02.avif",
      wear: "/images/catalog/d02.avif",
    },
    variants: [
      { id: "d02-xs", size: "XS", available: true },
      { id: "d02-s", size: "S", available: true },
      { id: "d02-m", size: "M", available: true },
      { id: "d02-l", size: "L", available: true },
    ],
  },
  {
    id: "d03",
    indexLabel: "03",
    title: "Corsé Encaje Romántico",
    colorLabel: "Negro encaje",
    slug: "corse-encaje-romantico",
    category: "Corsés",
    collectionName: "Noche · Dailyn",
    priceAmount: 168000,
    priceFormatted: "$168.000",
    composition: "Encaje floral y tul estructurado",
    fit: "Lazada frontal · Mangas farol",
    blurb:
      "Corsé en encaje floral con varillas vistas, mangas farol y cordón ajustable al frente.",
    isRealPhoto: false,
    images: {
      front: "/images/catalog/d03.avif",
      side: "/images/catalog/d03.avif",
      wear: "/images/catalog/d03.avif",
    },
    variants: [
      { id: "d03-xs", size: "XS", available: true },
      { id: "d03-s", size: "S", available: true },
      { id: "d03-m", size: "M", available: true },
      { id: "d03-l", size: "L", available: true },
    ],
  },
  {
    id: "d04",
    indexLabel: "04",
    title: "Top Translúcido Noir",
    colorLabel: "Negro translúcido",
    slug: "top-translucido-noir",
    category: "Tops",
    collectionName: "Noche · Dailyn",
    priceAmount: 135000,
    priceFormatted: "$135.000",
    composition: "Tul elástico de malla fina",
    fit: "Manga larga · Cuello redondo",
    blurb:
      "Top de manga larga en tul semitransparente de tacto suave ideal para looks nocturnos.",
    isRealPhoto: false,
    images: {
      front: "/images/catalog/d04.avif",
      side: "/images/catalog/d04.avif",
      wear: "/images/catalog/d04.avif",
    },
    variants: [
      { id: "d04-xs", size: "XS", available: true },
      { id: "d04-s", size: "S", available: true },
      { id: "d04-m", size: "M", available: true },
      { id: "d04-l", size: "L", available: true },
    ],
  },
  {
    id: "d05",
    indexLabel: "05",
    title: "Vestido Corsé Pedrería",
    colorLabel: "Negro y cristal",
    slug: "vestido-corse-pedreria",
    category: "Vestidos",
    collectionName: "Gala · Dailyn",
    priceAmount: 215000,
    priceFormatted: "$215.000",
    composition: "Crepé elástico con ribete de pedrería",
    fit: "Hombros descubiertos · Estructura corsé",
    blurb:
      "Vestido mini estructurado con varillas moldeadoras, mangas largas y escote con pedrería.",
    isRealPhoto: false,
    images: {
      front: "/images/catalog/d05.avif",
      side: "/images/catalog/d05.avif",
      wear: "/images/catalog/d05.avif",
    },
    variants: [
      { id: "d05-xs", size: "XS", available: true },
      { id: "d05-s", size: "S", available: true },
      { id: "d05-m", size: "M", available: true },
      { id: "d05-l", size: "L", available: true },
    ],
  },
  {
    id: "d06",
    indexLabel: "06",
    title: "Conjunto Sastre Carmín",
    colorLabel: "Rojo carmín",
    slug: "conjunto-sastre-carmin",
    category: "Conjuntos",
    collectionName: "Editorial · Dailyn",
    priceAmount: 245000,
    priceFormatted: "$245.000",
    composition: "Crepé sastre fluido de alta caída",
    fit: "Blazer corto · Pantalón palazzo tiro alto",
    blurb:
      "Dos piezas en rojo intenso con blazer corto de solapa clásica y pantalón amplio.",
    isRealPhoto: false,
    images: {
      front: "/images/catalog/d06.avif",
      side: "/images/catalog/d06.avif",
      wear: "/images/catalog/d06.avif",
    },
    variants: [
      { id: "d06-xs", size: "XS", available: true },
      { id: "d06-s", size: "S", available: true },
      { id: "d06-m", size: "M", available: true },
      { id: "d06-l", size: "L", available: true },
    ],
  },
  {
    id: "d07",
    indexLabel: "07",
    title: "Top Peplum Botánico",
    colorLabel: "Blanco y verde",
    slug: "top-peplum-botanico",
    category: "Tops",
    collectionName: "Día · Dailyn",
    priceAmount: 138000,
    priceFormatted: "$138.000",
    composition: "Popelina de algodón estructurada",
    fit: "Un solo hombro · Doble volante peplum",
    blurb:
      "Silueta asimétrica de cintura ceñida con doble volante peplum y estampado botánico verde.",
    isRealPhoto: false,
    images: {
      front: "/images/catalog/d07.avif",
      side: "/images/catalog/d07.avif",
      wear: "/images/catalog/d07.avif",
    },
    variants: [
      { id: "d07-xs", size: "XS", available: true },
      { id: "d07-s", size: "S", available: true },
      { id: "d07-m", size: "M", available: true },
      { id: "d07-l", size: "L", available: true },
    ],
  },
  {
    id: "d08",
    indexLabel: "08",
    title: "Blusa Aurora",
    colorLabel: "Ocre mostaza",
    slug: "blusa-saten-mostaza",
    category: "Blusas",
    collectionName: "Editorial · Dailyn",
    priceAmount: 155000,
    priceFormatted: "$155.000",
    composition: "Satén sedoso de alta caída",
    fit: "Manga abullonada · Puño elástico",
    blurb:
      "Camisa fluida de satén luminoso con cuello clásico abierto y puños recogidos.",
    isRealPhoto: true,
    images: {
      front: "/images/catalog/d08.avif",
      side: "/images/catalog/d08.avif",
      wear: "/images/catalog/d08.avif",
    },
    variants: [
      { id: "d08-xs", size: "XS", available: true },
      { id: "d08-s", size: "S", available: true },
      { id: "d08-m", size: "M", available: true },
      { id: "d08-l", size: "L", available: true },
    ],
  },
  {
    id: "d09",
    indexLabel: "09",
    title: "Blusa Satén Mostaza Studio",
    colorLabel: "Mostaza cálido",
    slug: "blusa-saten-mostaza-studio",
    category: "Blusas",
    collectionName: "Día · Dailyn",
    priceAmount: 155000,
    priceFormatted: "$155.000",
    composition: "Satén sedoso ligero",
    fit: "Corte fluido · Cuello en V abierto",
    blurb:
      "Edición versátil en tono mostaza con caída limpia y mangas amplias con puño elástico.",
    isRealPhoto: true,
    images: {
      front: "/images/catalog/d09.avif",
      side: "/images/catalog/d09.avif",
      wear: "/images/catalog/d09.avif",
    },
    variants: [
      { id: "d09-xs", size: "XS", available: true },
      { id: "d09-s", size: "S", available: true },
      { id: "d09-m", size: "M", available: true },
      { id: "d09-l", size: "L", available: true },
    ],
  },
  {
    id: "d10",
    indexLabel: "10",
    title: "Blusa Satén Oliva",
    colorLabel: "Verde oliva",
    slug: "blusa-saten-oliva",
    category: "Blusas",
    collectionName: "Editorial · Dailyn",
    priceAmount: 155000,
    priceFormatted: "$155.000",
    composition: "Satén fluido de viscosa",
    fit: "Corte relajado · Manga amplia",
    blurb:
      "Blusa envolvente de brillo sutil en verde oliva con mangas amplias y caída natural.",
    isRealPhoto: true,
    images: {
      front: "/images/catalog/d10.avif",
      side: "/images/catalog/d10.avif",
      wear: "/images/catalog/d10.avif",
    },
    variants: [
      { id: "d10-xs", size: "XS", available: true },
      { id: "d10-s", size: "S", available: true },
      { id: "d10-m", size: "M", available: true },
      { id: "d10-l", size: "L", available: true },
    ],
  },
  {
    id: "d11",
    indexLabel: "11",
    title: "Crop Top Anudado Leopardo",
    colorLabel: "Animal print",
    slug: "crop-top-anudado-leopardo",
    category: "Tops",
    collectionName: "Día · Dailyn",
    priceAmount: 129000,
    priceFormatted: "$129.000",
    composition: "Crepé suave estampado",
    fit: "Lazo frontal ajustable · Manga corta",
    blurb:
      "Crop top estampado leopardo con escote en V y nudo frontal graduable a la cintura.",
    isRealPhoto: true,
    images: {
      front: "/images/catalog/d11.avif",
      side: "/images/catalog/d11.avif",
      wear: "/images/catalog/d11.avif",
    },
    variants: [
      { id: "d11-xs", size: "XS", available: true },
      { id: "d11-s", size: "S", available: true },
      { id: "d11-m", size: "M", available: true },
      { id: "d11-l", size: "L", available: true },
    ],
  },
  {
    id: "d12",
    indexLabel: "12",
    title: "Top Halter Coral",
    colorLabel: "Coral y arena",
    slug: "top-halter-coral",
    category: "Tops",
    collectionName: "Día · Dailyn",
    priceAmount: 132000,
    priceFormatted: "$132.000",
    composition: "Chalis sedoso estampado",
    fit: "Cuello halter cruzado · Espalda abierta",
    blurb:
      "Top ligero de cuello halter cruzado en tono coral terracota ideal para clima cálido.",
    isRealPhoto: true,
    images: {
      front: "/images/catalog/d12.avif",
      side: "/images/catalog/d12.avif",
      wear: "/images/catalog/d12.avif",
    },
    variants: [
      { id: "d12-xs", size: "XS", available: true },
      { id: "d12-s", size: "S", available: true },
      { id: "d12-m", size: "M", available: true },
      { id: "d12-l", size: "L", available: true },
    ],
  },
  {
    id: "d13",
    indexLabel: "13",
    title: "Top Bikini Rib Rojo",
    colorLabel: "Rojo cereza",
    slug: "top-bikini-rib-rojo",
    category: "Tops",
    collectionName: "Playa · Dailyn",
    priceAmount: 125000,
    priceFormatted: "$125.000",
    composition: "Rib elástico de secado rápido",
    fit: "Escote en V con aro · Tirantes ajustables",
    blurb:
      "Top de bikini en rib rojo cereza con aro en V y tirantes regulables, pensado para playa y piscina.",
    isRealPhoto: true,
    isNew: true,
    images: {
      front: "/images/catalog/d13.avif",
      side: "/images/catalog/d13.avif",
      wear: "/images/catalog/d13.avif",
    },
    variants: [
      { id: "d13-xs", size: "XS", available: true },
      { id: "d13-s", size: "S", available: true },
      { id: "d13-m", size: "M", available: true },
      { id: "d13-l", size: "L", available: true },
    ],
  },
  {
    id: "d14",
    indexLabel: "14",
    title: "Top Halter Satín Fucsia",
    colorLabel: "Fucsia intenso",
    slug: "top-halter-satin-fucsia",
    category: "Tops",
    collectionName: "Noche · Dailyn",
    priceAmount: 128000,
    priceFormatted: "$128.000",
    composition: "Satén elástico de caída fluida",
    fit: "Cuello halter con argollas · Crop ceñido",
    blurb:
      "Top halter en satén fucsia con argollas metálicas, escote profundo y espalda descubierta para la noche.",
    isRealPhoto: true,
    isNew: true,
    images: {
      front: "/images/catalog/d14.avif",
      side: "/images/catalog/d14.avif",
      wear: "/images/catalog/d14.avif",
    },
    variants: [
      { id: "d14-xs", size: "XS", available: true },
      { id: "d14-s", size: "S", available: true },
      { id: "d14-m", size: "M", available: true },
      { id: "d14-l", size: "L", available: true },
    ],
  },
];

export const TOTAL_PIECES = RAIL_GARMENTS.length;

/** Últimos ingresos del catálogo. */
export const NEW_GARMENTS = RAIL_GARMENTS.filter((g) => g.isNew);

/** Orden destacado: novedades, luego fotografías reales puestas, luego el resto del catálogo. */
export function featuredRank(garment: RailGarment): number {
  if (garment.isNew) return 0;
  if (garment.isRealPhoto) return 1;
  return 2;
}

export function sortFeatured(garments: RailGarment[]): RailGarment[] {
  return [...garments]
    .map((garment, index) => ({ garment, index }))
    .sort(
      (a, b) =>
        featuredRank(a.garment) - featuredRank(b.garment) || a.index - b.index
    )
    .map((entry) => entry.garment);
}
