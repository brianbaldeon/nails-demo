// ✏️ Todo lo editable de la demo está acá.

const files = import.meta.glob<string>("../assets/img/*.webp", { eager: true, import: "default" });
export const img = (name: string) => files[`../assets/img/${name}.webp`];

export const site = {
  name: "Rosé Studio",
  whatsapp: "5491100000000",
  whatsappText: "Hola Rosé Studio! Quiero reservar un turno 💅",
  instagram: "rose.studio.nails",
  email: "hola@rosestudio.com",
  phone: "+54 9 11 0000-0000",
  address: "Av. Cabildo 2200, Belgrano, CABA",
  mapEmbed: "https://www.google.com/maps?q=Belgrano,+Buenos+Aires&output=embed",
};

export const waLink = (text: string = site.whatsappText) =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
export const igLink = `https://instagram.com/${site.instagram}`;

export const services = [
  { name: "Esculpidas en gel", desc: "Largo y forma a elección con un acabado natural y resistente.", price: "$30.000", image: "service-1" },
  { name: "Manicura spa", desc: "Limado, cutículas, exfoliación e hidratación profunda.", price: "$14.000", image: "service-2" },
  { name: "Nail art de autora", desc: "Diseños pintados a mano, cromados y piedras.", price: "desde $3.000", image: "service-3" },
  { name: "Glitter & glam", desc: "Brillo, efecto aurora y ojo de gato para ocasiones especiales.", price: "$22.000", image: "service-4" },
  { name: "Semipermanente", desc: "Color impecable durante 3 semanas, sin descascararse.", price: "$18.000", image: "service-5" },
  { name: "Pedicura", desc: "Pies suaves y prolijos, con esmaltado tradicional o semi.", price: "$20.000", image: "service-6" },
];

export const reasons = [
  { title: "Años de experiencia", desc: "Más de 8 años perfeccionando técnica y diseño." },
  { title: "Equipo profesional", desc: "Manicuras certificadas que se capacitan todo el año." },
  { title: "Precios accesibles", desc: "Calidad premium con precios claros, sin sorpresas." },
  { title: "Productos premium", desc: "Geles y esmaltes hipoalergénicos de primeras marcas." },
];

export const team = [
  { name: "Ana", role: "Nail artist", image: "team-1" },
  { name: "Lucía", role: "Especialista en soft gel", image: "team-2" },
  { name: "Clara", role: "Pedicura y spa", image: "team-3" },
  { name: "Emi", role: "Esculpidas", image: "team-4" },
];

export type Category = "Francesitas" | "Nail art" | "Soft gel" | "Semipermanente";
export const categories: Category[] = ["Francesitas", "Nail art", "Soft gel", "Semipermanente"];

const heights = [1000, 1300, 800, 1200];
export const gallery = Array.from({ length: 12 }, (_, i) => {
  const id = `gallery-${String(i + 1).padStart(2, "0")}`;
  return {
    id,
    src: img(id),
    width: 1000,
    height: heights[i % 4],
    category: categories[i % 4],
    alt: `Diseño de uñas ${categories[i % 4].toLowerCase()} #${i + 1}`,
  };
});

export const courses = [
  {
    level: "Inicial",
    name: "Manicuría desde cero",
    desc: "Para arrancar de cero: higiene, preparación de la uña, semipermanente y retiro. Kit incluido.",
    duration: "4 clases",
    price: "$95.000",
    payLink: "https://mpago.la/ejemplo-inicial",
    image: "course-1",
  },
  {
    level: "Intermedio",
    name: "Soft gel y kapping",
    desc: "Esculpidas con tips, kapping, limado de estructura y formas de moda.",
    duration: "3 clases",
    price: "$120.000",
    payLink: "https://mpago.la/ejemplo-softgel",
    image: "course-2",
  },
  {
    level: "Avanzado",
    name: "Nail art de autora",
    desc: "Líneas finas, florales, cromados y encapsulados. Armá tu propio estilo.",
    duration: "2 jornadas",
    price: "$80.000",
    payLink: "https://mpago.la/ejemplo-nailart",
    image: "course-3",
  },
];

export const testimonials = [
  { name: "Sarah G.", text: "Profesionales, súper prolijas y talentosas. Siento que mis uñas son pequeñas obras de arte cada vez que salgo del estudio." },
  { name: "Martina L.", text: "El mejor lugar para hacerse las uñas en Belgrano. Atención divina y los diseños duran un montón." },
  { name: "Julieta F.", text: "Hice el curso inicial y hoy trabajo de esto. Explican con paciencia y te acompañan después." },
];

export const hours = [
  { days: "Lunes a viernes", time: "09:00 a 20:00" },
  { days: "Sábados", time: "09:00 a 17:00" },
  { days: "Domingos", time: "Cerrado" },
];
