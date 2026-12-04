export const dailyBoutique = {
  id: "dailyn",
  name: "Dailyn Boutique",
  handle: "@dailyn.boutique",
  instagramUrl: "https://www.instagram.com/",
  city: "Colombia · Envíos nacionales",
  whatsappNumber: "573000000000",
  schedule: "Lunes a sábado · 9:00 a. m. a 7:00 p. m.",
  email: "contacto@dailyboutique.co",
} as const;

export const MAIN_NAV = [
  { href: "/", label: "Inicio", index: "01" },
  { href: "/tienda", label: "Tienda", index: "02" },
  { href: "/#categorias", label: "Categorías", index: "03" },
  { href: "/coleccion", label: "Colección", index: "04" },
  { href: "/#pie-de-pagina", label: "Contacto", index: "05" },
] as const;
