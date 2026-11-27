import { useEffect, useRef, useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CalendarDays, Check, CreditCard, Info, Lock, Sparkles, X } from "lucide-react";
import { WhatsAppIcon } from "./ui";
import { waLink } from "../data/site";

export type EnrollCourse = { name: string; duration: string; price: string; level?: string };

// Mientras el link de pago sea de ejemplo, "Inscribirme" abre esta inscripción de demostración.
// Con un link real de Mercado Pago, el botón va directo al pago.
export const isDemoPayLink = (url: string) => !url || url.includes("ejemplo");

/** Inscripción de demostración: resumen del curso → formulario → confirmación. */
export default function EnrollModal({ course, onClose }: { course: EnrollCourse | null; onClose: () => void }) {
  const [step, setStep] = useState<"form" | "done">("form");
  const [form, setForm] = useState({ nombre: "", email: "", whatsapp: "" });
  const [error, setError] = useState(false);
  const firstInput = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!course) return;
    setStep("form");
    setForm({ nombre: "", email: "", whatsapp: "" });
    setError(false);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    setTimeout(() => firstInput.current?.focus(), 50);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [course, onClose]);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!form.nombre.trim() || !/^\S+@\S+\.\S+$/.test(form.email)) return setError(true);
    setStep("done");
  };

  const field =
    "w-full rounded-xl border border-black/10 bg-white px-4 py-3 text-sm outline-none transition focus:border-rose focus:ring-2 focus:ring-rose/20";

  return (
    <AnimatePresence>
      {course && (
        <motion.div
          className="fixed inset-0 z-[60] grid place-items-center bg-night/60 p-4 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="enroll-title"
            className="relative max-h-[92vh] w-full max-w-md overflow-y-auto rounded-3xl bg-shell shadow-2xl"
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ type: "spring", stiffness: 320, damping: 28 }}
            onClick={(e) => e.stopPropagation()}
          >
            <button onClick={onClose} className="absolute top-4 right-4 grid size-9 place-items-center rounded-full bg-white text-muted hover:text-ink" aria-label="Cerrar">
              <X className="size-4" />
            </button>

            <AnimatePresence mode="wait">
              {step === "form" ? (
                <motion.div key="form" className="p-7 sm:p-8" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-rose-soft px-3 py-1 text-[11px] font-semibold tracking-wide text-rose uppercase">
                    <Sparkles className="size-3" /> Modo demo
                  </span>
                  <h2 id="enroll-title" className="mt-4 text-2xl">
                    Inscripción a la <span className="text-rose italic">Academia</span>
                  </h2>

                  <div className="mt-5 rounded-2xl bg-white p-5 shadow-sm">
                    <p className="text-xs tracking-[0.2em] text-rose uppercase">{course.level ?? "Curso"}</p>
                    <p className="mt-1 font-serif text-xl">{course.name}</p>
                    <p className="mt-2 flex items-center gap-2 text-sm text-muted">
                      <CalendarDays className="size-4 text-rose" /> {course.duration}
                    </p>
                    <div className="mt-4 flex items-baseline justify-between border-t border-black/5 pt-4">
                      <span className="text-sm text-muted">Total</span>
                      <span className="font-serif text-2xl">{course.price}</span>
                    </div>
                    <p className="mt-2 flex items-center gap-1.5 text-xs text-muted">
                      <CreditCard className="size-3.5" /> Mercado Pago: tarjeta, débito o dinero en cuenta · hasta 3 cuotas
                    </p>
                  </div>

                  <form onSubmit={submit} noValidate className="mt-6 space-y-3">
                    <label className="block">
                      <span className="mb-1 block text-xs text-muted">Nombre y apellido</span>
                      <input ref={firstInput} className={field} autoComplete="name" value={form.nombre} onChange={(e) => setForm({ ...form, nombre: e.target.value })} />
                    </label>
                    <label className="block">
                      <span className="mb-1 block text-xs text-muted">Email</span>
                      <input type="email" className={field} autoComplete="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
                    </label>
                    <label className="block">
                      <span className="mb-1 block text-xs text-muted">WhatsApp</span>
                      <input type="tel" className={field} autoComplete="tel" placeholder="11 2345 6789" value={form.whatsapp} onChange={(e) => setForm({ ...form, whatsapp: e.target.value })} />
                    </label>
                    {error && <p className="text-xs text-red-700">Completá tu nombre y un email válido.</p>}
                    <button type="submit" className="btn-primary w-full">
                      <Lock className="size-4" /> Continuar al pago
                    </button>
                  </form>
                </motion.div>
              ) : (
                <motion.div key="done" className="p-7 text-center sm:p-8" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
                  <motion.span
                    className="mx-auto grid size-16 place-items-center rounded-full bg-rose text-white"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 260, damping: 16, delay: 0.1 }}
                  >
                    <Check className="size-8" />
                  </motion.span>
                  <h2 className="mt-5 text-2xl">¡Lugar reservado, {form.nombre.trim().split(" ")[0]}!</h2>
                  <p className="mt-3 text-sm leading-relaxed text-muted">
                    Te inscribiste en <strong className="text-ink">{course.name}</strong>. En la versión real, en este paso se abre el pago seguro
                    de Mercado Pago y después te llega la confirmación por email y WhatsApp.
                  </p>
                  <div className="mt-6 rounded-2xl bg-white p-4 text-left text-xs leading-relaxed text-muted shadow-sm">
                    <Info className="mr-1 inline size-3.5 text-rose" />
                    <strong className="text-ink">Esto es una demo.</strong> No se realizó ningún pago ni se enviaron tus datos.
                  </div>
                  <div className="mt-6 flex flex-col gap-2">
                    <a
                      href={waLink(`Hola! Soy ${form.nombre.trim()}. Quiero inscribirme en el curso "${course.name}" (${course.price}).`)}
                      target="_blank"
                      rel="noopener"
                      className="btn-primary"
                    >
                      <WhatsAppIcon className="size-4" /> Consultar por WhatsApp
                    </a>
                    <button onClick={onClose} className="btn-ghost">
                      Volver al sitio
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
