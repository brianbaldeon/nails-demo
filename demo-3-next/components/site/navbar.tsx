"use client";

import { useEffect, useState } from "react";
import { Menu } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { Button } from "@/components/ui/button";
import { Sheet, SheetClose, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { nav, site, waLink } from "@/lib/site";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-500 ${
        scrolled ? "bg-espresso/90 py-3 shadow-lg backdrop-blur" : "bg-transparent py-6"
      }`}
    >
      <div className="container-x flex items-center justify-between">
        <a href="#" className="font-serif text-xl tracking-wide text-cream">
          Atelier <span className="text-champagne italic">Noir</span>
        </a>

        <nav className="hidden items-center gap-8 lg:flex">
          {nav.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-xs tracking-[0.2em] text-cream/70 uppercase transition hover:text-champagne"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <Button
          asChild
          className="hidden rounded-full bg-champagne px-5 text-espresso hover:bg-champagne-light lg:inline-flex"
        >
          <a href={waLink()} target="_blank" rel="noopener">
            <FaWhatsapp /> Reservar
          </a>
        </Button>

        <Sheet>
          <SheetTrigger asChild>
            <Button
              variant="ghost"
              size="icon-lg"
              className="text-cream hover:bg-white/10 hover:text-cream lg:hidden"
              aria-label="Abrir menú"
            >
              <Menu className="size-6" />
            </Button>
          </SheetTrigger>
          <SheetContent className="border-none bg-espresso text-cream">
            <SheetTitle className="px-6 pt-6 font-serif text-xl text-cream">{site.name}</SheetTitle>
            <nav className="flex flex-col px-3">
              {nav.map((l) => (
                <SheetClose asChild key={l.href}>
                  <a
                    href={l.href}
                    className="rounded-lg px-3 py-3 text-sm tracking-widest text-cream/80 uppercase hover:bg-white/5 hover:text-champagne"
                  >
                    {l.label}
                  </a>
                </SheetClose>
              ))}
            </nav>
            <div className="px-6">
              <Button
                asChild
                className="w-full rounded-full bg-champagne text-espresso hover:bg-champagne-light"
              >
                <a href={waLink()} target="_blank" rel="noopener">
                  <FaWhatsapp /> Reservar turno
                </a>
              </Button>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
