import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ZoomIn } from "lucide-react";
import Lightbox from "yet-another-react-lightbox";
import Zoom from "yet-another-react-lightbox/plugins/zoom";
import Thumbnails from "yet-another-react-lightbox/plugins/thumbnails";
import "yet-another-react-lightbox/styles.css";
import "yet-another-react-lightbox/plugins/thumbnails.css";
import { gallery } from "../data/site";

type Photo = (typeof gallery)[number];

/** Grilla masonry con lightbox. Cada foto tiene un view-transition-name para que "vuele" entre páginas. */
export default function Gallery({ photos }: { photos: Photo[] }) {
  const [index, setIndex] = useState(-1);

  return (
    <>
      <motion.div layout className="columns-2 gap-3 sm:gap-4 lg:columns-3 xl:columns-4">
        <AnimatePresence mode="popLayout">
          {photos.map((p, i) => (
            <motion.button
              layout
              key={p.id}
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              transition={{ duration: 0.4 }}
              onClick={() => setIndex(i)}
              className="group relative mb-3 block w-full overflow-hidden rounded-2xl break-inside-avoid sm:mb-4"
              aria-label={`Ver ${p.alt} en grande`}
            >
              <img
                src={p.src}
                alt={p.alt}
                width={p.width}
                height={p.height}
                loading="lazy"
                style={{ viewTransitionName: p.id }}
                className="h-auto w-full transition duration-700 group-hover:scale-105"
              />
              <span className="absolute inset-0 grid place-items-center bg-rose/0 text-white opacity-0 transition group-hover:bg-rose/25 group-hover:opacity-100">
                <ZoomIn className="size-7" />
              </span>
            </motion.button>
          ))}
        </AnimatePresence>
      </motion.div>

      <Lightbox
        open={index >= 0}
        index={index}
        close={() => setIndex(-1)}
        slides={photos.map((p) => ({ src: p.src, alt: p.alt, width: p.width, height: p.height }))}
        plugins={[Zoom, Thumbnails]}
        styles={{ container: { backgroundColor: "rgba(29,23,22,.95)" } }}
      />
    </>
  );
}
