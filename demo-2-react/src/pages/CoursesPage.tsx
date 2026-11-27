import { useCallback, useState } from "react";
import { CalendarDays, CreditCard, GraduationCap } from "lucide-react";
import { motion } from "framer-motion";
import { Reveal, SectionTitle, WhatsAppIcon } from "../components/ui";
import EnrollModal, { isDemoPayLink, type EnrollCourse } from "../components/EnrollModal";
import { courses, img, waLink } from "../data/site";

export default function CoursesPage() {
  const [enrolling, setEnrolling] = useState<EnrollCourse | null>(null);
  const close = useCallback(() => setEnrolling(null), []);

  return (
    <>
    <EnrollModal course={enrolling} onClose={close} />
    <section className="py-16 md:py-24">
      <div className="container-x">
        <SectionTitle eyebrow="Academia Rosé" title="Cursos de" accent="manicuría" />
        <Reveal className="mx-auto mt-4 max-w-xl text-center text-muted">
          Clases presenciales en grupos reducidos, con práctica real y certificado. Reservá tu lugar pagando con Mercado Pago.
        </Reveal>

        <div className="mt-14 space-y-8">
          {courses.map((c, i) => (
            <Reveal key={c.name} delay={0.05}>
              <motion.article
                whileHover={{ y: -4 }}
                className={`grid overflow-hidden rounded-3xl bg-shell shadow-sm md:grid-cols-2 ${i % 2 ? "md:[&>*:first-child]:order-2" : ""}`}
              >
                <img src={img(c.image)} alt={c.name} width={1200} height={800} loading="lazy" className="aspect-[3/2] size-full object-cover" />
                <div className="flex flex-col justify-center p-8 md:p-12">
                  <span className="inline-flex w-fit items-center gap-2 rounded-full bg-rose-soft px-3 py-1 text-xs font-medium text-rose">
                    <GraduationCap className="size-3.5" /> {c.level}
                  </span>
                  <h3 className="mt-4 text-3xl">{c.name}</h3>
                  <p className="mt-3 leading-relaxed text-muted">{c.desc}</p>
                  <div className="mt-5 flex items-center gap-6 text-sm">
                    <span className="flex items-center gap-2 text-muted">
                      <CalendarDays className="size-4 text-rose" /> {c.duration}
                    </span>
                    <span className="font-serif text-2xl">{c.price}</span>
                  </div>
                  <div className="mt-7 flex flex-wrap gap-3">
                    {isDemoPayLink(c.payLink) ? (
                      <button onClick={() => setEnrolling(c)} className="btn-primary">
                        <CreditCard className="size-4" /> Inscribirme con Mercado Pago
                      </button>
                    ) : (
                      <a href={c.payLink} target="_blank" rel="noopener" className="btn-primary">
                        <CreditCard className="size-4" /> Inscribirme con Mercado Pago
                      </a>
                    )}
                    <a href={waLink(`Hola! Quiero info del curso "${c.name}"`)} target="_blank" rel="noopener" className="btn-ghost">
                      <WhatsAppIcon className="size-4" /> Consultar
                    </a>
                  </div>
                </div>
              </motion.article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
    </>
  );
}
