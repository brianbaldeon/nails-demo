// ✏️ Todo lo editable de la demo está acá: datos de contacto, servicios, cursos, etc.

export const site = {
  name: "Lumière Nails",
  tagline: "Uñas lindas, hechas a tu medida",
  description:
    "Esmaltado semipermanente, soft gel y nail art en un estudio privado y tranquilo en Palermo, CABA.",
  whatsapp: "5491100000000", // formato internacional sin + ni espacios
  whatsappText: "Hola! Vi tu página y quiero reservar un turno 💅",
  instagram: "lumiere.nails",
  email: "hola@lumierenails.com",
  phone: "+54 9 11 0000-0000",
  address: "Gorriti 4800, Palermo, CABA",
  mapEmbed:
    "https://www.google.com/maps?q=Palermo,+Buenos+Aires&output=embed",
  hours: [
    { days: "Lunes a viernes", time: "10 a 20 h" },
    { days: "Sábados", time: "10 a 15 h" },
    { days: "Domingos", time: "Cerrado" },
  ],
  // Cloudflare Web Analytics: pegá el token y descomentá el script en Layout.astro
  cfAnalyticsToken: "",
};

export const waLink = (text: string = site.whatsappText) =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;

export const igLink = `https://instagram.com/${site.instagram}`;

// Mientras el link de pago sea de ejemplo, el botón "Inscribirme" abre una inscripción
// de demostración. Con un link real de Mercado Pago, el botón va directo al pago.
export const isDemoPayLink = (url: string) => !url || url.includes("ejemplo");

export const services = [
  { icon: "lucide:sparkles", name: "Semipermanente", desc: "Esmaltado en gel con cuidado de cutículas y forma prolija. Dura de 2 a 3 semanas.", price: "$18.000" },
  { icon: "lucide:layers", name: "Soft gel / Kapping", desc: "Refuerzo sobre la uña natural para que crezca fuerte. Ideal si se te quiebran.", price: "$24.000" },
  { icon: "lucide:gem", name: "Esculpidas", desc: "Alargamiento con tips de soft gel. Almendra, coffin, stiletto o cuadrada.", price: "$30.000" },
  { icon: "lucide:brush", name: "Nail art", desc: "Francesitas, efecto cromado, flores pintadas a mano o el diseño que traigas.", price: "desde $3.000" },
  { icon: "lucide:refresh-cw", name: "Retiro y service", desc: "Retiro suave del producto anterior, hidratación y nueva aplicación opcional.", price: "$8.000" },
];

export const courses = [
  {
    name: "Curso inicial de semipermanente",
    duration: "4 clases · 3 h",
    desc: "Preparación de la uña, aplicación y retiro. Kit de práctica incluido.",
    price: "$95.000",
    payLink: "https://mpago.la/ejemplo-curso-inicial", // link de pago de Mercado Pago
  },
  {
    name: "Perfeccionamiento en soft gel",
    duration: "3 clases · 3 h",
    desc: "Esculpidas y kapping con soft gel, limado y formas que están de moda.",
    price: "$120.000",
    payLink: "https://mpago.la/ejemplo-soft-gel",
  },
  {
    name: "Workshop de nail art",
    duration: "1 jornada · 5 h",
    desc: "Francesitas, efecto cromado, líneas finas y florcitas. Grupos reducidos.",
    price: "$55.000",
    payLink: "https://mpago.la/ejemplo-nail-art",
  },
];

export const testimonials = [
  { name: "Camila R.", text: "Es la mejor manicura a la que fui. Se toma su tiempo con cada detalle y me duran semanas perfectas." },
  { name: "Daniela M.", text: "El estudio es súper tranquilo y personal, nada que ver con un salón lleno de gente. Siempre entiende lo que le pido." },
  { name: "Sofía P.", text: "Me cambié a soft gel hace seis meses y nunca miré atrás. Mis uñas naturales están más fuertes que nunca." },
];
