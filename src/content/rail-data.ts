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
    images: {
      front: "/images/catalog/d01.avif",
      side: "/images/catalog/d01.webp",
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
    images: {
      front: "/images/catalog/d02.avif",
      side: "/images/catalog/d02.webp",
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
    images: {
      front: "/images/catalog/d03.avif",
      side: "/images/catalog/d03.webp",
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
    images: {
      front: "/images/catalog/d04.avif",
      side: "/images/catalog/d04.webp",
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
    images: {
      front: "/images/catalog/d05.avif",
      side: "/images/catalog/d05.webp",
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
    images: {
      front: "/images/catalog/d06.avif",
      side: "/images/catalog/d06.webp",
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
    images: {
      front: "/images/catalog/d07.avif",
      side: "/images/catalog/d07.webp",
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
    title: "Blusa Satén Mostaza",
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
    images: {
      front: "/images/catalog/d08.avif",
      side: "/images/catalog/d09.avif",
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
    images: {
      front: "/images/catalog/d09.avif",
      side: "/images/catalog/d08.avif",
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
    images: {
      front: "/images/catalog/d10.avif",
      side: "/images/catalog/d10.webp",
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
    images: {
      front: "/images/catalog/d11.avif",
      side: "/images/catalog/d11.webp",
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
    images: {
      front: "/images/catalog/d12.avif",
      side: "/images/catalog/d12.webp",
      wear: "/images/catalog/d12.avif",
    },
    variants: [
      { id: "d12-xs", size: "XS", available: true },
      { id: "d12-s", size: "S", available: true },
      { id: "d12-m", size: "M", available: true },
      { id: "d12-l", size: "L", available: true },
    ],
  },
];
