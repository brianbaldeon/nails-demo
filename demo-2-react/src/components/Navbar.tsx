import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { site, waLink } from "../data/site";

const links = [
  { to: "/", label: "Inicio" },
  { to: "/#servicios", label: "Servicios" },
  { to: "/galeria", label: "Galería" },
  { to: "/cursos", label: "Cursos" },
  { to: "/#contacto", label: "Contacto" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => setOpen(false), [location]);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`vt-header sticky top-0 z-40 transition-all duration-300 ${scrolled ? "bg-shell/90 shadow-sm backdrop-blur" : "bg-transparent"}`}>
      <nav className="container-x flex h-18 items-center justify-between py-4">
        <Link to="/" viewTransition className="font-serif text-2xl italic">
          {site.name.split(" ")[0]} <span className="text-rose">Studio</span>
        </Link>

        <ul className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <li key={l.to}>
              <NavLink
                to={l.to}
                viewTransition
                end
                className={({ isActive }) =>
                  `rounded-full px-4 py-2 text-sm transition ${isActive && !l.to.includes("#") ? "bg-rose text-white" : "text-muted hover:text-ink"}`
                }
              >
                {l.label}
              </NavLink>
            </li>
          ))}
        </ul>

        <a href={waLink()} target="_blank" rel="noopener" className="btn-ghost hidden px-5 py-2 md:inline-flex">
          Reservar turno
        </a>

        <button onClick={() => setOpen((o) => !o)} className="grid size-11 place-items-center rounded-full bg-white shadow-sm md:hidden" aria-label="Menú" aria-expanded={open}>
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="container-x pb-4 md:hidden"
          >
            <div className="flex flex-col rounded-2xl bg-white p-3 shadow-lg">
              {links.map((l) => (
                <Link key={l.to} to={l.to} viewTransition className="rounded-lg px-3 py-3 text-sm text-muted hover:bg-paper hover:text-ink">
                  {l.label}
                </Link>
              ))}
              <a href={waLink()} target="_blank" rel="noopener" className="btn-primary mt-2">
                Reservar turno
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
