import Image from "next/image";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { FaInstagram, FaWhatsapp } from "react-icons/fa";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { FadeIn, SectionHeading } from "./fade-in";
import { faqs, igLink, site, waLink } from "@/lib/site";

export function Faq() {
  return (
    <section id="faq" className="scroll-mt-16 py-24 md:py-32">
      <div className="container-x grid items-start gap-12 lg:grid-cols-[1fr_1.3fr]">
        <FadeIn className="relative hidden lg:block">
          <Image
            src="/images/studio.webp"
            alt="Interior del estudio"
            width={1000}
            height={1200}
            className="aspect-[4/5] w-full rounded-3xl object-cover"
          />
          <div className="absolute -right-6 -bottom-6 rounded-2xl bg-espresso p-6 text-cream shadow-xl">
            <p className="font-serif text-lg">¿Otra duda?</p>
            <a
              href={waLink("Hola! Tengo una consulta")}
              target="_blank"
              rel="noopener"
              className="mt-1 flex items-center gap-2 text-sm text-champagne hover:underline"
            >
              <FaWhatsapp /> Escribinos
            </a>
          </div>
        </FadeIn>
        <div>
          <SectionHeading
            eyebrow="Preguntas frecuentes"
            title={
              <>
                Todo lo que <span className="italic">querés saber</span>
              </>
            }
            className="lg:text-left [&>div]:lg:mx-0"
          />
          <FadeIn>
            <Accordion type="single" collapsible defaultValue="item-0" className="mt-10">
              {faqs.map((f, i) => (
                <AccordionItem key={f.q} value={`item-${i}`} className="border-border">
                  <AccordionTrigger className="py-5 text-left font-serif text-lg font-normal hover:no-underline">
                    {f.q}
                  </AccordionTrigger>
                  <AccordionContent className="leading-relaxed text-muted-foreground">
                    {f.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}

export function Contact() {
  const items = [
    { Icon: MapPin, label: "Dirección", value: site.address },
    { Icon: Phone, label: "Teléfono", value: site.phone },
    { Icon: Mail, label: "Email", value: site.email },
  ];
  return (
    <section id="contacto" className="scroll-mt-16 bg-secondary/60 py-24 md:py-32">
      <div className="container-x">
        <SectionHeading
          eyebrow="Contacto"
          title={
            <>
              Te esperamos en <span className="italic">el atelier</span>
            </>
          }
        />
        <div className="mt-16 grid gap-8 lg:grid-cols-2">
          <FadeIn className="rounded-3xl bg-card p-8 shadow-xl shadow-espresso/5 md:p-10">
            <ul className="space-y-6">
              {items.map(({ Icon, label, value }) => (
                <li key={label} className="flex gap-4">
                  <span className="grid size-11 shrink-0 place-items-center rounded-full bg-secondary">
                    <Icon className="size-4" />
                  </span>
                  <div>
                    <p className="text-xs tracking-[0.2em] text-muted-foreground uppercase">
                      {label}
                    </p>
                    <p className="mt-1">{value}</p>
                  </div>
                </li>
              ))}
              <li className="flex gap-4">
                <span className="grid size-11 shrink-0 place-items-center rounded-full bg-secondary">
                  <Clock className="size-4" />
                </span>
                <div className="flex-1">
                  <p className="text-xs tracking-[0.2em] text-muted-foreground uppercase">
                    Horarios
                  </p>
                  {site.hours.map((h) => (
                    <p key={h.days} className="mt-1 flex justify-between gap-4 text-sm">
                      <span>{h.days}</span>
                      <span className="text-muted-foreground">{h.time}</span>
                    </p>
                  ))}
                </div>
              </li>
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button
                asChild
                size="lg"
                className="rounded-full bg-[#25D366] px-6 text-white hover:bg-[#1ebe5b]"
              >
                <a href={waLink()} target="_blank" rel="noopener">
                  <FaWhatsapp /> WhatsApp
                </a>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="rounded-full border-espresso/20 bg-transparent px-6"
              >
                <a href={igLink} target="_blank" rel="noopener">
                  <FaInstagram /> Instagram
                </a>
              </Button>
            </div>
          </FadeIn>
          <FadeIn
            delay={0.1}
            className="min-h-80 overflow-hidden rounded-3xl shadow-xl shadow-espresso/5"
          >
            <iframe
              src={site.mapEmbed}
              title={`Mapa de ${site.name}`}
              className="size-full min-h-80 border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
