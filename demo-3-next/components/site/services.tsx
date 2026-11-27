import { Brush, Clock, Flower2, Footprints, Layers, Shield, Sparkles } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { FadeIn, SectionHeading } from "./fade-in";
import { services, waLink } from "@/lib/site";

const icons = { Brush, Flower2, Footprints, Layers, Shield, Sparkles };

export function Services() {
  return (
    <section id="servicios" className="scroll-mt-16 py-24 md:py-32">
      <div className="container-x">
        <SectionHeading
          eyebrow="Servicios"
          title={
            <>
              Rituales para <span className="italic">tus manos</span>
            </>
          }
        />
        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => {
            const Icon = icons[s.icon];
            return (
              <FadeIn key={s.name} delay={(i % 3) * 0.08}>
                <Card className="group h-full gap-4 rounded-2xl border-border/60 bg-card shadow-none transition duration-500 hover:-translate-y-1 hover:border-champagne/60 hover:shadow-xl hover:shadow-espresso/5">
                  <CardHeader>
                    <span className="grid size-12 place-items-center rounded-full bg-secondary text-espresso transition group-hover:bg-champagne">
                      <Icon className="size-5" />
                    </span>
                    <CardTitle className="mt-4 font-serif text-xl font-normal">{s.name}</CardTitle>
                    <CardDescription className="leading-relaxed">{s.desc}</CardDescription>
                  </CardHeader>
                  <CardContent className="mt-auto flex items-center justify-between text-sm">
                    <span className="flex items-center gap-1.5 text-muted-foreground">
                      <Clock className="size-3.5" /> {s.time}
                    </span>
                    <span className="font-serif text-lg">{s.price}</span>
                  </CardContent>
                  <CardFooter>
                    <a
                      href={waLink(`Hola! Quiero reservar ${s.name}`)}
                      target="_blank"
                      rel="noopener"
                      className="text-xs tracking-[0.2em] text-champagne uppercase hover:underline"
                    >
                      Reservar →
                    </a>
                  </CardFooter>
                </Card>
              </FadeIn>
            );
          })}
        </div>
      </div>
    </section>
  );
}
