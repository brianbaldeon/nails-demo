"use client";

import Image from "next/image";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { SectionHeading } from "./fade-in";
import { featured } from "@/lib/site";

export function Featured() {
  return (
    <section className="overflow-hidden bg-espresso py-24 text-cream md:py-32">
      <div className="container-x">
        <SectionHeading
          light
          eyebrow="Destacados"
          title={
            <>
              Diseños de la <span className="text-champagne italic">temporada</span>
            </>
          }
        />
        <Carousel opts={{ align: "start", loop: true }} className="mt-16 px-0 sm:px-12">
          <CarouselContent className="-ml-4">
            {featured.map((f) => (
              <CarouselItem key={f.title} className="basis-4/5 pl-4 sm:basis-1/2 lg:basis-1/3">
                <figure className="group relative overflow-hidden rounded-2xl">
                  <Image
                    src={f.src}
                    alt={f.title}
                    width={900}
                    height={1100}
                    className="aspect-[4/5] w-full object-cover transition duration-700 group-hover:scale-105"
                  />
                  <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-espresso/90 to-transparent p-6 font-serif text-xl">
                    {f.title}
                  </figcaption>
                </figure>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="hidden border-champagne/40 bg-transparent text-champagne hover:bg-champagne hover:text-espresso sm:inline-flex" />
          <CarouselNext className="hidden border-champagne/40 bg-transparent text-champagne hover:bg-champagne hover:text-espresso sm:inline-flex" />
        </Carousel>
        <p className="mt-6 text-center text-xs tracking-widest text-cream/40 uppercase sm:hidden">
          Deslizá para ver más →
        </p>
      </div>
    </section>
  );
}
