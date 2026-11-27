import { FaInstagram, FaWhatsapp } from "react-icons/fa";
import { igLink, nav, site, waLink } from "@/lib/site";

export function Footer() {
  return (
    <footer className="bg-espresso text-cream/70">
      <div className="container-x flex flex-col items-center gap-8 py-14 text-center">
        <a href="#" className="font-serif text-3xl text-cream">
          Atelier <span className="text-champagne italic">Noir</span>
        </a>
        <nav className="flex flex-wrap justify-center gap-x-8 gap-y-3">
          {nav.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-xs tracking-[0.2em] uppercase hover:text-champagne"
            >
              {l.label}
            </a>
          ))}
        </nav>
        <div className="flex gap-3">
          <a
            href={igLink}
            target="_blank"
            rel="noopener"
            aria-label="Instagram"
            className="grid size-11 place-items-center rounded-full border border-cream/15 transition hover:border-champagne hover:text-champagne"
          >
            <FaInstagram className="size-4" />
          </a>
          <a
            href={waLink()}
            target="_blank"
            rel="noopener"
            aria-label="WhatsApp"
            className="grid size-11 place-items-center rounded-full border border-cream/15 transition hover:border-champagne hover:text-champagne"
          >
            <FaWhatsapp className="size-4" />
          </a>
        </div>
        <p className="text-xs text-cream/40">
          © {new Date().getFullYear()} {site.name} · {site.address}
        </p>
      </div>
    </footer>
  );
}

export function WhatsAppFloat() {
  return (
    <a
      href={waLink()}
      target="_blank"
      rel="noopener"
      aria-label="Escribinos por WhatsApp"
      className="fixed right-4 bottom-4 z-50 grid size-14 place-items-center rounded-full bg-[#25D366] text-white shadow-lg shadow-black/20 transition hover:scale-110 sm:right-6 sm:bottom-6"
    >
      <FaWhatsapp className="size-7" />
    </a>
  );
}
