export const dailyBoutique: {
  readonly id: "dailyn";
  readonly name: "Dailyn Boutique";
  readonly handle: string;
  readonly instagramUrl: string;
  readonly city: string;
  readonly whatsappNumber: string;
  readonly schedule: string;
  readonly email: string;
} = {
  id: "dailyn",
  name: "Dailyn Boutique",
  handle: "@dailinsboutique",
  instagramUrl: "https://www.instagram.com/dailinsboutique/",
  city: "Colombia · Envíos nacionales",
  whatsappNumber: "573507862191",
  schedule: "Lunes a sábado · 9:00 a. m. a 7:00 p. m.",
  email: "contacto@dailynboutique.co",
};

export const MAIN_NAV = [
  { href: "/", label: "Inicio", index: "01" },
  { href: "/tienda", label: "Tienda", index: "02" },
  { href: "/envios", label: "Envíos", index: "03" },
  { href: "/#pie-de-pagina", label: "Contacto", index: "04" },
] as const;
