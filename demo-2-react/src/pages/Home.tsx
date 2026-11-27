import { useEffect, useState, type FormEvent } from "react";
import { Link } from "react-router";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Check, ChevronLeft, ChevronRight, Clock, Mail, MapPin, Phone, Quote, Sparkles } from "lucide-react";
import { Reveal, SectionTitle, WhatsAppIcon, InstagramIcon } from "../components/ui";
import Gallery from "../components/Gallery";
import { gallery, hours, img, igLink, reasons, services, site, team, testimonials, waLink } from "../data/site";

export default function Home() {
  return (
    <>
      <Hero />
      <ArtOf />
      <Services />
      <WhyUs />
      <Discount />
      <Team />
      <GalleryPreview />
      <Contact />
      <Hours />
      <Testimonials />
    </>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden pt-8 pb-20 md:pt-12 md:pb-28">
      <div className="container-x grid items-center gap-12 md:grid-cols-[1.1fr_1fr]">
        <div>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.2, 0.8, 0.2, 1] }}
            className="text-[2.6rem] leading-[1.05] font-medium sm:text-6xl lg:text-7xl"
          >
            Nuestro estudio <br />
            <span className="text-rose italic">de uñas</span>
          </motion.h1>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3, duration: 0.8 }} className="mt-6 max-w-md leading-relaxed text-muted">
            En Rosé Studio creemos que las uñas son una forma de expresión. Diseños delicados o audaces, siempre con productos de primera y mucho mimo.
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.45, duration: 0.7 }} className="mt-8 flex flex-wrap gap-3">
            <a href={waLink()} target="_blank" rel="noopener" className="btn-primary">
              <WhatsAppIcon className="size-4" /> Reservar turno
            </a>
            <a href={igLink} target="_blank" rel="noopener" className="btn-ghost">
              <InstagramIcon className="size-4" /> Ver Instagram
            </a>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: [0.2, 0.8, 0.2, 1] }}
          className="relative mx-auto w-full max-w-sm md:max-w-md"
        >
          <div className="absolute -inset-4 rounded-full border border-rose/30" />
          <img src={img("hero")} alt="Manos con uñas rosadas" width={1200} height={1500} className="aspect-square w-full rounded-full object-cover shadow-2xl shadow-rose/20" />
          <div className="absolute -bottom-2 left-0 flex items-center gap-3 rounded-2xl bg-white px-4 py-3 shadow-xl sm:-left-6">
            <span className="grid size-10 place-items-center rounded-full bg-rose-soft text-rose">
              <Sparkles className="size-5" />
            </span>
            <div>
              <p className="text-sm font-semibold">+2.000 clientas</p>
              <p className="text-xs text-muted">felices desde 2017</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function ArtOf() {
  return (
    <section className="bg-shell py-20 md:py-28">
      <div className="container-x grid items-center gap-12 md:grid-cols-2">
        <Reveal>
          <p className="eyebrow">El arte de las uñas</p>
          <h2 className="mt-3 text-3xl sm:text-4xl">Cuidado, diseño y detalle</h2>
          <p className="mt-5 leading-relaxed text-muted">
            Desde 2017 combinamos técnica y creatividad para que cada visita sea un momento para vos. Trabajamos con materiales esterilizados, geles hipoalergénicos y un equipo que se capacita todo el año.
          </p>
          <div className="mt-8 flex gap-10">
            <div>
              <p className="font-serif text-4xl text-rose">8+</p>
              <p className="text-sm text-muted">Años de experiencia</p>
            </div>
            <div>
              <p className="font-serif text-4xl text-rose">2k+</p>
              <p className="text-sm text-muted">Clientas felices</p>
            </div>
          </div>
          <Link to="/#servicios" viewTransition className="btn-ghost mt-8">
            Ver servicios
          </Link>
        </Reveal>
        <Reveal delay={0.15} className="grid grid-cols-2 gap-4">
          <img src={img("about")} alt="Manicura en proceso" width={1000} height={1000} loading="lazy" className="aspect-[3/4] w-full rounded-t-full object-cover" />
          <img src={img("studio")} alt="Interior del estudio" width={1000} height={1200} loading="lazy" className="mt-12 aspect-[3/4] w-full rounded-b-full object-cover" />
        </Reveal>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section id="servicios" className="scroll-mt-20 py-20 md:py-28">
      <div className="container-x">
        <SectionTitle eyebrow="Nuestros servicios" title="Transformá tu look en" accent="Rosé Studio" />
        <div className="mt-14 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <Reveal key={s.name} delay={(i % 3) * 0.1} className={i % 3 === 1 ? "lg:mt-12" : ""}>
              <motion.article whileHover={{ y: -6 }} transition={{ type: "spring", stiffness: 300, damping: 20 }} className="group">
                <div className="overflow-hidden rounded-t-[999px] rounded-b-3xl">
                  <img src={img(s.image)} alt={s.name} width={900} height={1100} loading="lazy" className="aspect-[4/5] w-full object-cover transition duration-700 group-hover:scale-105" />
                </div>
                <div className="mt-5 flex items-baseline justify-between gap-4">
                  <h3 className="text-xl">{s.name}</h3>
                  <span className="shrink-0 text-sm font-medium text-rose">{s.price}</span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-muted">{s.desc}</p>
                <a href={waLink(`Hola! Quiero reservar: ${s.name}`)} target="_blank" rel="noopener" className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-rose">
                  Reservar <ArrowRight className="size-4 transition group-hover:translate-x-1" />
                </a>
              </motion.article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function WhyUs() {
  return (
    <section className="bg-shell py-20 md:py-28">
      <div className="container-x grid items-center gap-12 md:grid-cols-2">
        <div>
          <SectionTitle eyebrow="Por qué elegirnos" title="El mejor lugar para un" accent="cambio de look" center={false} />
          <ul className="mt-8 space-y-6">
            {reasons.map((r, i) => (
              <Reveal key={r.title} delay={i * 0.08}>
                <li className="flex gap-4">
                  <span className="mt-1 grid size-7 shrink-0 place-items-center rounded-full bg-rose text-white">
                    <Check className="size-4" />
                  </span>
                  <div>
                    <p className="font-medium">{r.title}</p>
                    <p className="text-sm text-muted">{r.desc}</p>
                  </div>
                </li>
              </Reveal>
            ))}
          </ul>
        </div>
        <Reveal delay={0.1} className="grid grid-cols-2 gap-4">
          <img src={img("gallery-05")} alt="" width={1000} height={1000} loading="lazy" className="col-span-2 aspect-[16/10] w-full rounded-3xl object-cover" />
          <img src={img("gallery-06")} alt="" width={1000} height={1300} loading="lazy" className="aspect-square w-full rounded-3xl object-cover" />
          <img src={img("gallery-07")} alt="" width={1000} height={800} loading="lazy" className="aspect-square w-full rounded-3xl object-cover" />
        </Reveal>
      </div>
    </section>
  );
}

function Discount() {
  const wave = "M0,40 C240,80 480,0 720,40 C960,80 1200,0 1440,40 L1440,0 L0,0 Z";
  return (
    <section className="relative bg-mocha py-24 text-center text-white">
      <svg className="absolute top-0 left-0 h-10 w-full text-shell" viewBox="0 0 1440 80" preserveAspectRatio="none" aria-hidden="true">
        <path fill="currentColor" d={wave} />
      </svg>
      <Reveal className="container-x">
        <p className="eyebrow text-rose-soft">Promo del mes</p>
        <h2 className="mt-3 text-5xl sm:text-6xl">
          40% <span className="italic">off</span>
        </h2>
        <p className="mx-auto mt-4 max-w-md text-white/75">En tu primera visita de esculpidas o soft gel. Válido de lunes a jueves, mencionando la promo al reservar.</p>
        <a href={waLink("Hola! Quiero aprovechar la promo del 40% off 💅")} target="_blank" rel="noopener" className="btn mt-8 bg-white text-mocha hover:bg-rose-soft">
          Quiero la promo
        </a>
      </Reveal>
      <svg className="absolute bottom-0 left-0 h-10 w-full rotate-180 text-paper" viewBox="0 0 1440 80" preserveAspectRatio="none" aria-hidden="true">
        <path fill="currentColor" d={wave} />
      </svg>
    </section>
  );
}

function Team() {
  return (
    <section className="py-20 md:py-28">
      <div className="container-x">
        <SectionTitle eyebrow="Nuestro equipo" title="Las caras detrás de" accent="cada diseño" />
        <div className="mt-14 grid grid-cols-2 gap-6 lg:grid-cols-4">
          {team.map((m, i) => (
            <Reveal key={m.name} delay={i * 0.08} className="text-center">
              <div className="overflow-hidden rounded-3xl">
                <img src={img(m.image)} alt={m.name} width={800} height={1000} loading="lazy" className="aspect-[4/5] w-full object-cover transition duration-700 hover:scale-105" />
              </div>
              <p className="mt-4 font-serif text-xl">{m.name}</p>
              <p className="text-xs text-muted">{m.role}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function GalleryPreview() {
  return (
    <section className="bg-shell py-20 md:py-28">
      <div className="container-x">
        <SectionTitle eyebrow="Galería" title="Nuestro" accent="nail art" />
        <div className="mt-14">
          <Gallery photos={gallery.slice(0, 8)} />
        </div>
        <div className="mt-10 text-center">
          <Link to="/galeria" viewTransition className="btn-primary">
            Ver galería completa <ArrowRight className="size-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const [form, setForm] = useState({ nombre: "", servicio: services[0].name, fecha: "", mensaje: "" });

  // Sin backend: arma el mensaje y abre WhatsApp.
  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const text = `Hola! Soy ${form.nombre}. Quiero reservar *${form.servicio}*${form.fecha ? ` para el ${form.fecha}` : ""}.${form.mensaje ? `\n${form.mensaje}` : ""}`;
    window.open(waLink(text), "_blank", "noopener");
  };
  const field = "w-full rounded-xl border border-black/10 bg-white px-4 py-3 text-sm outline-none transition focus:border-rose focus:ring-2 focus:ring-rose/20";

  return (
    <section id="contacto" className="scroll-mt-20 py-20 md:py-28">
      <div className="container-x grid items-center gap-12 md:grid-cols-2">
        <Reveal>
          <p className="eyebrow">Reservas</p>
          <h2 className="mt-3 text-3xl sm:text-4xl">Pedí tu turno</h2>
          <p className="mt-3 text-sm text-muted">Completá el formulario y te llega el mensaje listo por WhatsApp.</p>
          <form onSubmit={onSubmit} className="mt-8 grid gap-4 sm:grid-cols-2">
            <label className="sm:col-span-2">
              <span className="mb-1 block text-xs text-muted">Nombre</span>
              <input required className={field} value={form.nombre} onChange={(e) => setForm({ ...form, nombre: e.target.value })} />
            </label>
            <label>
              <span className="mb-1 block text-xs text-muted">Servicio</span>
              <select className={field} value={form.servicio} onChange={(e) => setForm({ ...form, servicio: e.target.value })}>
                {services.map((s) => (
                  <option key={s.name}>{s.name}</option>
                ))}
              </select>
            </label>
            <label>
              <span className="mb-1 block text-xs text-muted">Fecha preferida</span>
              <input type="date" className={field} value={form.fecha} onChange={(e) => setForm({ ...form, fecha: e.target.value })} />
            </label>
            <label className="sm:col-span-2">
              <span className="mb-1 block text-xs text-muted">Mensaje (opcional)</span>
              <textarea rows={3} className={field} value={form.mensaje} onChange={(e) => setForm({ ...form, mensaje: e.target.value })} />
            </label>
            <button type="submit" className="btn-primary sm:col-span-2">
              <WhatsAppIcon className="size-4" /> Enviar por WhatsApp
            </button>
          </form>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="overflow-hidden rounded-3xl shadow-xl">
            <iframe src={site.mapEmbed} title="Mapa de Rosé Studio" className="h-80 w-full border-0 md:h-[460px]" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
          </div>
          <ul className="mt-6 grid gap-3 text-sm text-muted sm:grid-cols-2">
            <li className="flex items-center gap-2"><MapPin className="size-4 text-rose" /> {site.address}</li>
            <li className="flex items-center gap-2"><Phone className="size-4 text-rose" /> {site.phone}</li>
            <li className="flex items-center gap-2"><Mail className="size-4 text-rose" /> {site.email}</li>
            <li className="flex items-center gap-2"><InstagramIcon className="size-4 text-rose" /> @{site.instagram}</li>
          </ul>
        </Reveal>
      </div>
    </section>
  );
}

function Hours() {
  return (
    <section className="bg-night py-20 text-white">
      <Reveal className="container-x max-w-2xl text-center">
        <p className="eyebrow text-rose-soft">Horarios</p>
        <h2 className="mt-3 text-3xl sm:text-4xl">Mimá tus uñas</h2>
        <ul className="mt-10 divide-y divide-white/10 text-left">
          {hours.map((h) => (
            <li key={h.days} className="flex items-center justify-between py-4">
              <span className="flex items-center gap-3"><Clock className="size-4 text-rose-soft" /> {h.days}</span>
              <span className="text-white/70">{h.time}</span>
            </li>
          ))}
        </ul>
        <a href={waLink()} target="_blank" rel="noopener" className="btn-primary mt-10">
          Reservar ahora
        </a>
      </Reveal>
    </section>
  );
}

function Testimonials() {
  const [i, setI] = useState(0);
  const n = testimonials.length;
  useEffect(() => {
    const t = setInterval(() => setI((x) => (x + 1) % n), 6000);
    return () => clearInterval(t);
  }, [i, n]);
  const t = testimonials[i];

  return (
    <section className="py-20 md:py-28">
      <div className="container-x">
        <SectionTitle eyebrow="Testimonios" title="Clientas felices," accent="uñas felices" />
        <div className="mx-auto mt-12 grid max-w-4xl items-center gap-10 md:grid-cols-[auto_1fr]">
          <img src={img("contact")} alt="" width={1200} height={900} loading="lazy" className="mx-auto aspect-square w-56 rounded-full object-cover md:w-64" />
          <div className="relative min-h-52">
            <Quote className="size-10 text-rose/30" />
            <AnimatePresence mode="wait">
              <motion.blockquote key={i} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.4 }}>
                <p className="mt-2 font-serif text-xl leading-relaxed sm:text-2xl">{t.text}</p>
                <footer className="mt-4 text-sm font-medium text-rose">— {t.name}</footer>
              </motion.blockquote>
            </AnimatePresence>
            <div className="mt-6 flex items-center gap-3">
              <button onClick={() => setI((i - 1 + n) % n)} className="grid size-10 place-items-center rounded-full border border-black/10 hover:bg-white" aria-label="Anterior">
                <ChevronLeft className="size-4" />
              </button>
              <button onClick={() => setI((i + 1) % n)} className="grid size-10 place-items-center rounded-full border border-black/10 hover:bg-white" aria-label="Siguiente">
                <ChevronRight className="size-4" />
              </button>
              <div className="ml-2 flex gap-1.5">
                {testimonials.map((_, k) => (
                  <span key={k} className={`h-1.5 rounded-full transition-all ${k === i ? "w-6 bg-rose" : "w-1.5 bg-rose/30"}`} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
