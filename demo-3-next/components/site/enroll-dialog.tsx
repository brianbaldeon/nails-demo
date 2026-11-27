"use client";

import { useState, type FormEvent } from "react";
import { motion, AnimatePresence } from "motion/react";
import { CalendarDays, Check, CreditCard, Info, Lock, Sparkles } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { waLink } from "@/lib/site";

type Course = { name: string; tab: string; price: string; details: readonly string[] };

/**
 * Botón "Inscribirme" + inscripción de demostración (resumen → formulario → confirmación).
 * Se usa mientras el curso tenga un link de pago de ejemplo; con un link real de
 * Mercado Pago, courses.tsx muestra un link directo al pago.
 */
export function EnrollDialog({ course }: { course: Course }) {
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState<"form" | "done">("form");
  const [form, setForm] = useState({ nombre: "", email: "", whatsapp: "" });
  const [error, setError] = useState(false);

  const onOpenChange = (o: boolean) => {
    setOpen(o);
    if (o) {
      setStep("form");
      setForm({ nombre: "", email: "", whatsapp: "" });
      setError(false);
    }
  };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!form.nombre.trim() || !/^\S+@\S+\.\S+$/.test(form.email)) return setError(true);
    setStep("done");
  };

  const field =
    "w-full rounded-lg border border-border bg-background px-4 py-3 text-sm outline-none transition focus:border-champagne focus:ring-2 focus:ring-champagne/30";

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogTrigger asChild>
        <Button size="lg" className="rounded-full px-6">
          <CreditCard /> Inscribirme
        </Button>
      </DialogTrigger>

      <DialogContent className="max-h-[92vh] overflow-y-auto rounded-3xl border-none bg-cream p-0 sm:max-w-md">
        <AnimatePresence mode="wait">
          {step === "form" ? (
            <motion.div
              key="form"
              className="p-7 sm:p-8"
              initial={{ opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -16 }}
            >
              <span className="inline-flex items-center gap-1.5 rounded-full bg-champagne/20 px-3 py-1 text-[11px] font-semibold tracking-wide text-espresso uppercase">
                <Sparkles className="size-3" /> Modo demo
              </span>
              <DialogTitle className="mt-4 font-serif text-2xl font-normal">
                Inscripción a la <span className="italic">Academia</span>
              </DialogTitle>
              <DialogDescription className="sr-only">
                Resumen del curso y formulario de inscripción de demostración.
              </DialogDescription>

              <div className="mt-5 rounded-2xl bg-espresso p-5 text-cream">
                <p className="eyebrow">{course.tab}</p>
                <p className="mt-1 font-serif text-xl">{course.name}</p>
                <p className="mt-2 flex items-center gap-2 text-sm text-cream/70">
                  <CalendarDays className="size-4 text-champagne" /> {course.details[0]}
                </p>
                <div className="mt-4 flex items-baseline justify-between border-t border-cream/10 pt-4">
                  <span className="text-sm text-cream/70">Total</span>
                  <span className="font-serif text-2xl text-champagne">{course.price}</span>
                </div>
                <p className="mt-2 flex items-center gap-1.5 text-xs text-cream/60">
                  <CreditCard className="size-3.5" /> Mercado Pago: tarjeta, débito o dinero en
                  cuenta · hasta 3 cuotas
                </p>
              </div>

              <form onSubmit={submit} noValidate className="mt-6 space-y-3">
                <label className="block">
                  <span className="mb-1 block text-xs text-muted-foreground">
                    Nombre y apellido
                  </span>
                  <input
                    className={field}
                    autoComplete="name"
                    value={form.nombre}
                    onChange={(e) => setForm({ ...form, nombre: e.target.value })}
                  />
                </label>
                <label className="block">
                  <span className="mb-1 block text-xs text-muted-foreground">Email</span>
                  <input
                    type="email"
                    className={field}
                    autoComplete="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                  />
                </label>
                <label className="block">
                  <span className="mb-1 block text-xs text-muted-foreground">WhatsApp</span>
                  <input
                    type="tel"
                    className={field}
                    autoComplete="tel"
                    placeholder="11 2345 6789"
                    value={form.whatsapp}
                    onChange={(e) => setForm({ ...form, whatsapp: e.target.value })}
                  />
                </label>
                {error && (
                  <p className="text-xs text-destructive">Completá tu nombre y un email válido.</p>
                )}
                <Button type="submit" size="lg" className="w-full rounded-full">
                  <Lock /> Continuar al pago
                </Button>
              </form>
            </motion.div>
          ) : (
            <motion.div
              key="done"
              className="p-7 text-center sm:p-8"
              initial={{ opacity: 0, x: 16 }}
              animate={{ opacity: 1, x: 0 }}
            >
              <motion.span
                className="mx-auto grid size-16 place-items-center rounded-full bg-champagne text-espresso"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 260, damping: 16, delay: 0.1 }}
              >
                <Check className="size-8" />
              </motion.span>
              <DialogTitle className="mt-5 font-serif text-2xl font-normal">
                ¡Lugar reservado, {form.nombre.trim().split(" ")[0]}!
              </DialogTitle>
              <DialogDescription className="mt-3 text-sm leading-relaxed">
                Te inscribiste en <strong className="text-foreground">{course.name}</strong>. En la
                versión real, en este paso se abre el pago seguro de Mercado Pago y después te llega
                la confirmación por email y WhatsApp.
              </DialogDescription>
              <div className="mt-6 rounded-2xl bg-card p-4 text-left text-xs leading-relaxed text-muted-foreground">
                <Info className="mr-1 inline size-3.5 text-champagne" />
                <strong className="text-foreground">Esto es una demo.</strong> No se realizó ningún
                pago ni se enviaron tus datos.
              </div>
              <div className="mt-6 flex flex-col gap-2">
                <Button
                  asChild
                  size="lg"
                  className="rounded-full bg-[#25D366] text-white hover:bg-[#1ebe5b]"
                >
                  <a
                    href={waLink(
                      `Hola! Soy ${form.nombre.trim()}. Quiero inscribirme en "${course.name}" (${course.price}).`,
                    )}
                    target="_blank"
                    rel="noopener"
                  >
                    <FaWhatsapp /> Consultar por WhatsApp
                  </a>
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  className="rounded-full border-espresso/20 bg-transparent"
                  onClick={() => setOpen(false)}
                >
                  Volver al sitio
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </DialogContent>
    </Dialog>
  );
}
