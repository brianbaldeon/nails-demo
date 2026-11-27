import Image from "next/image";
import { Check, CreditCard } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { FadeIn, SectionHeading } from "./fade-in";
import { EnrollDialog } from "./enroll-dialog";
import { courses, isDemoPayLink, waLink } from "@/lib/site";

export function Courses() {
  return (
    <section id="cursos" className="scroll-mt-16 bg-secondary/60 py-24 md:py-32">
      <div className="container-x">
        <SectionHeading
          eyebrow="Academia"
          title={
            <>
              Aprendé con <span className="italic">nosotras</span>
            </>
          }
        />
        <FadeIn>
          <Tabs defaultValue={courses[0].id} className="mt-14 items-center">
            <TabsList className="h-auto! flex-wrap rounded-full bg-background p-1.5">
              {courses.map((c) => (
                <TabsTrigger
                  key={c.id}
                  value={c.id}
                  className="rounded-full px-5 py-2 data-[state=active]:bg-espresso! data-[state=active]:text-cream! sm:px-6"
                >
                  {c.tab}
                </TabsTrigger>
              ))}
            </TabsList>

            {courses.map((c) => (
              <TabsContent
                key={c.id}
                value={c.id}
                className="mt-10 w-full data-[state=active]:animate-in data-[state=active]:duration-500 data-[state=active]:fade-in-0"
              >
                <div className="grid overflow-hidden rounded-3xl bg-card shadow-xl shadow-espresso/5 md:grid-cols-2">
                  <Image
                    src={c.image}
                    alt={c.name}
                    width={1200}
                    height={800}
                    className="aspect-[3/2] size-full object-cover md:aspect-auto"
                  />
                  <div className="p-8 md:p-12">
                    <Badge className="rounded-full bg-champagne/20 text-espresso">{c.tab}</Badge>
                    <h3 className="mt-4 text-3xl">{c.name}</h3>
                    <p className="mt-4 leading-relaxed text-muted-foreground">{c.desc}</p>
                    <ul className="mt-6 space-y-2">
                      {c.details.map((d) => (
                        <li key={d} className="flex items-center gap-3 text-sm">
                          <Check className="size-4 text-champagne" /> {d}
                        </li>
                      ))}
                    </ul>
                    <p className="mt-8 font-serif text-3xl">{c.price}</p>
                    <p className="text-xs text-muted-foreground">
                      Hasta 3 cuotas sin interés con Mercado Pago
                    </p>
                    <div className="mt-6 flex flex-wrap gap-3">
                      {isDemoPayLink(c.payLink) ? (
                        <EnrollDialog course={c} />
                      ) : (
                        <Button asChild size="lg" className="rounded-full px-6">
                          <a href={c.payLink} target="_blank" rel="noopener">
                            <CreditCard /> Inscribirme
                          </a>
                        </Button>
                      )}
                      <Button
                        asChild
                        size="lg"
                        variant="outline"
                        className="rounded-full border-espresso/20 bg-transparent px-6"
                      >
                        <a
                          href={waLink(`Hola! Quiero info del curso "${c.name}"`)}
                          target="_blank"
                          rel="noopener"
                        >
                          <FaWhatsapp /> Consultar
                        </a>
                      </Button>
                    </div>
                  </div>
                </div>
              </TabsContent>
            ))}
          </Tabs>
        </FadeIn>
      </div>
    </section>
  );
}
