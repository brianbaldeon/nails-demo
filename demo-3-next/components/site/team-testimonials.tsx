"use client";

import Image from "next/image";
import { Quote, Star } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { FadeIn, SectionHeading } from "./fade-in";
import { team, testimonials } from "@/lib/site";

export function Team() {
  return (
    <section className="py-24 md:py-32">
      <div className="container-x">
        <SectionHeading
          eyebrow="Equipo"
          title={
            <>
              Manos <span className="italic">expertas</span>
            </>
          }
        />
        <div className="mt-16 grid gap-8 sm:grid-cols-3">
          {team.map((m, i) => (
            <FadeIn key={m.name} delay={i * 0.1} className="text-center">
              <div className="overflow-hidden rounded-t-full">
                <Image
                  src={m.image}
                  alt={m.name}
                  width={800}
                  height={1000}
                  className="aspect-[4/5] w-full object-cover transition duration-700 hover:scale-105"
                />
              </div>
              <p className="mt-5 font-serif text-2xl">{m.name}</p>
              <p className="mt-1 text-xs tracking-[0.2em] text-muted-foreground uppercase">
                {m.role}
              </p>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Testimonials() {
  return (
    <section className="bg-espresso py-24 text-cream md:py-32">
      <div className="container-x">
        <SectionHeading
          light
          eyebrow="Reseñas"
          title={
            <>
              Lo que dicen <span className="text-champagne italic">ellas</span>
            </>
          }
        />
        <Carousel opts={{ align: "start", loop: true }} className="mt-16 sm:px-12">
          <CarouselContent className="-ml-4">
            {testimonials.map((t) => (
              <CarouselItem key={t.name} className="pl-4 md:basis-1/2">
                <Card className="h-full border-cream/10 bg-espresso-soft text-cream shadow-none">
                  <CardContent className="flex h-full flex-col p-8">
                    <Quote className="size-8 text-champagne/50" />
                    <p className="mt-4 flex-1 font-serif text-lg leading-relaxed italic">
                      {t.text}
                    </p>
                    <div className="mt-6 flex items-center justify-between">
                      <span className="text-sm font-medium">{t.name}</span>
                      <span className="flex gap-0.5 text-champagne" aria-label="5 estrellas">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star key={i} className="size-3.5 fill-current" />
                        ))}
                      </span>
                    </div>
                  </CardContent>
                </Card>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="hidden border-champagne/40 bg-transparent text-champagne hover:bg-champagne hover:text-espresso sm:inline-flex" />
          <CarouselNext className="hidden border-champagne/40 bg-transparent text-champagne hover:bg-champagne hover:text-espresso sm:inline-flex" />
        </Carousel>
      </div>
    </section>
  );
}
