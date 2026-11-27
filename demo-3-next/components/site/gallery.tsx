"use client";

import { useState } from "react";
import Image from "next/image";
import { Expand } from "lucide-react";
import { FaInstagram } from "react-icons/fa";
import Lightbox from "yet-another-react-lightbox";
import Zoom from "yet-another-react-lightbox/plugins/zoom";
import "yet-another-react-lightbox/styles.css";
import { Button } from "@/components/ui/button";
import { FadeIn, SectionHeading } from "./fade-in";
import { gallery, igLink, site } from "@/lib/site";

export function Gallery() {
  const [index, setIndex] = useState(-1);

  return (
    <section id="galeria" className="scroll-mt-16 py-24 md:py-32">
      <div className="container-x">
        <SectionHeading
          eyebrow="Galería"
          title={
            <>
              Nuestro <span className="italic">portfolio</span>
            </>
          }
        />
        <div className="mt-16 columns-2 gap-4 md:columns-3 lg:columns-4">
          {gallery.map((p, i) => (
            <FadeIn key={p.src} delay={(i % 4) * 0.05} className="mb-4 break-inside-avoid">
              <button
                onClick={() => setIndex(i)}
                className="group relative block w-full overflow-hidden rounded-xl"
                aria-label={`Ampliar ${p.alt}`}
              >
                <Image
                  src={p.src}
                  alt={p.alt}
                  width={p.width}
                  height={p.height}
                  className="h-auto w-full transition duration-700 group-hover:scale-105"
                />
                <span className="absolute inset-0 grid place-items-center bg-espresso/0 text-cream opacity-0 transition duration-300 group-hover:bg-espresso/40 group-hover:opacity-100">
                  <Expand className="size-6" />
                </span>
              </button>
            </FadeIn>
          ))}
        </div>
        <div className="mt-10 text-center">
          <Button
            asChild
            variant="outline"
            className="rounded-full border-espresso/20 bg-transparent px-6"
          >
            <a href={igLink} target="_blank" rel="noopener">
              <FaInstagram /> @{site.instagram}
            </a>
          </Button>
        </div>
      </div>

      <Lightbox
        open={index >= 0}
        index={index}
        close={() => setIndex(-1)}
        slides={gallery.map((p) => ({ src: p.src, alt: p.alt, width: p.width, height: p.height }))}
        plugins={[Zoom]}
        styles={{ container: { backgroundColor: "rgba(31,23,20,.96)" } }}
      />
    </section>
  );
}
