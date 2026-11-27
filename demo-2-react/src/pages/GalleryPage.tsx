import { useState } from "react";
import { motion } from "framer-motion";
import Gallery from "../components/Gallery";
import { SectionTitle, InstagramIcon } from "../components/ui";
import { categories, gallery, igLink, type Category } from "../data/site";

export default function GalleryPage() {
  const [filter, setFilter] = useState<Category | "Todos">("Todos");
  const photos = filter === "Todos" ? gallery : gallery.filter((p) => p.category === filter);

  return (
    <section className="py-16 md:py-24">
      <div className="container-x">
        <SectionTitle eyebrow="Galería" title="Nuestros" accent="trabajos" />
        <div className="mt-10 flex flex-wrap justify-center gap-2" role="tablist" aria-label="Filtrar por categoría">
          {(["Todos", ...categories] as const).map((c) => (
            <button
              key={c}
              role="tab"
              aria-selected={filter === c}
              onClick={() => setFilter(c)}
              className={`relative rounded-full px-5 py-2 text-sm transition ${filter === c ? "text-white" : "text-muted hover:text-ink"}`}
            >
              {filter === c && <motion.span layoutId="filter-pill" className="absolute inset-0 rounded-full bg-rose" transition={{ type: "spring", stiffness: 400, damping: 30 }} />}
              <span className="relative">{c}</span>
            </button>
          ))}
        </div>
        <div className="mt-12">
          <Gallery photos={photos} />
        </div>
        <div className="mt-12 text-center">
          <a href={igLink} target="_blank" rel="noopener" className="btn-ghost">
            <InstagramIcon className="size-4" /> Más trabajos en Instagram
          </a>
        </div>
      </div>
    </section>
  );
}
