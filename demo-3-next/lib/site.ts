// ✏️ Todo lo editable de la demo está acá.

export const site = {
  name: "Atelier Noir",
  description:
    "Estudio de uñas boutique y academia en Recoleta. Soft gel, esculpidas, nail art de autora y cursos profesionales.",
  whatsapp: "5491100000000",
  whatsappText: "Hola Atelier Noir! Quiero reservar un turno ✨",
  instagram: "atelier.noir.nails",
  email: "hola@ateliernoir.com",
  phone: "+54 9 11 0000-0000",
  address: "Av. Alvear 1800, Recoleta, CABA",
  mapEmbed: "https://www.google.com/maps?q=Recoleta,+Buenos+Aires&output=embed",
  hours: [
    { days: "Martes a viernes", time: "10 a 20 h" },
    { days: "Sábados", time: "10 a 16 h" },
    { days: "Domingo y lunes", time: "Cerrado" },
  ],
};

export const waLink = (text: string = site.whatsappText) =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
export const igLink = `https://instagram.com/${site.instagram}`;

// Mientras el link de pago sea de ejemplo, "Inscribirme" abre una inscripción de
// demostración. Con un link real de Mercado Pago, el botón va directo al pago.
export const isDemoPayLink = (url: string) => !url || url.includes("ejemplo");

export const nav = [
  { href: "#servicios", label: "Servicios" },
  { href: "#galeria", label: "Galería" },
  { href: "#cursos", label: "Academia" },
  { href: "#faq", label: "Preguntas" },
  { href: "#contacto", label: "Contacto" },
];

export const services = [
  {
    icon: "Sparkles",
    name: "Semipermanente",
    desc: "Color impecable y brillo espejo durante tres semanas.",
    price: "$20.000",
    time: "60 min",
  },
  {
    icon: "Layers",
    name: "Soft gel",
    desc: "Extensiones livianas y naturales, en el largo y la forma que quieras.",
    price: "$32.000",
    time: "120 min",
  },
  {
    icon: "Shield",
    name: "Kapping",
    desc: "Refuerzo en gel sobre la uña natural para que crezca fuerte.",
    price: "$25.000",
    time: "90 min",
  },
  {
    icon: "Brush",
    name: "Nail art de autora",
    desc: "Diseños pintados a mano, cromados, encapsulados y 3D.",
    price: "desde $4.000",
    time: "+30 min",
  },
  {
    icon: "Flower2",
    name: "Spa de manos",
    desc: "Exfoliación, máscara hidratante y masaje con aceites.",
    price: "$15.000",
    time: "45 min",
  },
  {
    icon: "Footprints",
    name: "Pedicura premium",
    desc: "Pies suaves, cutículas prolijas y esmaltado semipermanente.",
    price: "$24.000",
    time: "75 min",
  },
] as const;

export const gallery = Array.from({ length: 12 }, (_, i) => {
  const n = String(i + 1).padStart(2, "0");
  return {
    src: `/images/gallery-${n}.webp`,
    width: 1000,
    height: [1000, 1300, 800, 1200][i % 4],
    alt: `Trabajo de uñas #${i + 1}`,
  };
});

export const featured = [
  { src: "/images/service-1.webp", title: "Nude cromado" },
  { src: "/images/service-2.webp", title: "Francesita micro" },
  { src: "/images/service-3.webp", title: "Borgoña glossy" },
  { src: "/images/service-4.webp", title: "Champagne glitter" },
  { src: "/images/service-5.webp", title: "Baby boomer" },
  { src: "/images/service-6.webp", title: "Líneas doradas" },
];

export const courses = [
  {
    id: "inicial",
    tab: "Inicial",
    name: "Manicuría profesional desde cero",
    desc: "Bioseguridad, preparación de la uña, semipermanente, retiro y atención al cliente. Ideal para arrancar a trabajar.",
    image: "/images/course-1.webp",
    details: [
      "4 clases presenciales de 3 h",
      "Kit de práctica incluido",
      "Grupos de máximo 4 alumnas",
      "Certificado de Atelier Noir",
    ],
    price: "$110.000",
    payLink: "https://mpago.la/ejemplo-inicial",
  },
  {
    id: "perfeccionamiento",
    tab: "Perfeccionamiento",
    name: "Soft gel, kapping y estructura",
    desc: "Llevá tu técnica al siguiente nivel con extensiones en soft gel, nivelación y limado de estructura.",
    image: "/images/course-2.webp",
    details: [
      "3 clases presenciales de 4 h",
      "Modelos reales para practicar",
      "Material premium incluido",
      "Seguimiento por WhatsApp",
    ],
    price: "$140.000",
    payLink: "https://mpago.la/ejemplo-perfeccionamiento",
  },
  {
    id: "nail-art",
    tab: "Nail art",
    name: "Masterclass de nail art de autora",
    desc: "Líneas finas, florales, cromados, encapsulados y efecto 3D. Desarrollá tu propio estilo.",
    image: "/images/course-3.webp",
    details: [
      "2 jornadas intensivas de 5 h",
      "Pinceles de regalo",
      "Grupos reducidos",
      "Certificado de Atelier Noir",
    ],
    price: "$85.000",
    payLink: "https://mpago.la/ejemplo-nail-art",
  },
];

export const team = [
  { name: "Valentina", role: "Fundadora · Nail artist", image: "/images/team-1.webp" },
  { name: "Mora", role: "Soft gel y estructura", image: "/images/team-2.webp" },
  { name: "Guadalupe", role: "Nail art de autora", image: "/images/team-3.webp" },
];

export const testimonials = [
  {
    name: "Carolina V.",
    text: "Un lujo de principio a fin. El estudio es hermoso, te ofrecen algo rico para tomar y las uñas me duran impecables casi un mes.",
  },
  {
    name: "Florencia D.",
    text: "Hice el curso inicial y hoy tengo mi propio emprendimiento. Valentina explica con una paciencia y un detalle increíbles.",
  },
  {
    name: "Agustina M.",
    text: "Les llevo fotos de Pinterest y siempre lo hacen mejor. Atención súper personalizada, no vuelvo a otro lado.",
  },
  {
    name: "Lucía B.",
    text: "Tenía las uñas muy débiles y con kapping ahora las tengo largas y sanas. Recomendadísimo.",
  },
];

export const faqs = [
  {
    q: "¿Cómo reservo un turno?",
    a: "Escribinos por WhatsApp con el servicio que querés y te pasamos los horarios disponibles. Para confirmar pedimos una seña del 30% por Mercado Pago o transferencia.",
  },
  {
    q: "¿Cuánto dura el semipermanente?",
    a: "Entre 2 y 4 semanas según el crecimiento de tu uña y tus actividades. Recomendamos hacer el service cada 3 semanas.",
  },
  {
    q: "¿El soft gel daña la uña natural?",
    a: "No, si se aplica y se retira correctamente. Usamos productos hipoalergénicos y siempre retiramos con torno y sin forzar.",
  },
  {
    q: "¿Puedo llevar un diseño propio?",
    a: "¡Sí! Traé fotos de referencia y lo adaptamos a tu forma de uña. Los diseños complejos pueden sumar tiempo y costo.",
  },
  {
    q: "¿Los cursos entregan certificado?",
    a: "Sí, todos los cursos incluyen certificado de Atelier Noir y seguimiento posterior por WhatsApp para resolver dudas.",
  },
  {
    q: "¿Qué medios de pago aceptan?",
    a: "Efectivo, transferencia y Mercado Pago (tarjetas de crédito y débito). Los cursos se pueden pagar en cuotas con Mercado Pago.",
  },
];
