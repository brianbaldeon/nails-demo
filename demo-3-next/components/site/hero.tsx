"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { FaInstagram, FaWhatsapp } from "react-icons/fa";
import { Button } from "@/components/ui/button";
import { igLink, waLink } from "@/lib/site";

const ease = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  return (
    <section className="relative isolate flex min-h-[100svh] items-center overflow-hidden bg-espresso text-cream">
      <Image
        src="/images/hero.webp"
        alt=""
        fill
        priority
        sizes="100vw"
        className="-z-20 object-cover opacity-35"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-espresso via-espresso/85 to-espresso/30" />

      <div className="container-x grid items-center gap-12 pt-28 pb-20 lg:grid-cols-[1.2fr_1fr]">
        <div>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1 }}
            className="eyebrow"
          >
            Estudio boutique · Academia
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.15, ease }}
            className="mt-6 text-5xl leading-[1.05] sm:text-6xl lg:text-7xl"
          >
            El arte de unas <span className="text-champagne italic">uñas perfectas</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3, ease }}
            className="mt-6 max-w-lg text-base leading-relaxed text-cream/70"
          >
            Soft gel, esculpidas y nail art de autora en un espacio íntimo en Recoleta. Y si querés
            aprender, te formamos para que vivas de esto.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.45, ease }}
            className="mt-10 flex flex-wrap gap-3"
          >
            <Button
              asChild
              size="lg"
              className="h-12 rounded-full bg-champagne px-7 text-espresso hover:bg-champagne-light"
            >
              <a href={waLink()} target="_blank" rel="noopener">
                <FaWhatsapp className="size-5" /> Reservar por WhatsApp
              </a>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="h-12 rounded-full border-cream/30 bg-transparent px-7 text-cream hover:bg-cream hover:text-espresso"
            >
              <a href={igLink} target="_blank" rel="noopener">
                <FaInstagram className="size-5" /> Instagram
              </a>
            </Button>
          </motion.div>
          <motion.dl
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.7 }}
            className="mt-14 flex gap-10 border-t border-cream/10 pt-8"
          >
            {[
              ["10+", "años de oficio"],
              ["3k", "clientas"],
              ["400+", "alumnas"],
            ].map(([n, l]) => (
              <div key={l}>
                <dt className="font-serif text-3xl text-champagne">{n}</dt>
                <dd className="text-xs tracking-wider text-cream/60 uppercase">{l}</dd>
              </div>
            ))}
          </motion.dl>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, delay: 0.2, ease }}
          className="relative mx-auto hidden w-full max-w-sm lg:block"
        >
          <div className="absolute -inset-3 rounded-t-full border border-champagne/40" />
          <Image
            src="/images/about.webp"
            alt="Manicura en tonos champagne"
            width={1000}
            height={1000}
            className="aspect-[3/4] w-full rounded-t-full object-cover"
          />
        </motion.div>
      </div>
    </section>
  );
}
