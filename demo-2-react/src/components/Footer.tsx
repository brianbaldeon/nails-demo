import { Link } from "react-router";
import { site, waLink, igLink } from "../data/site";
import { InstagramIcon, WhatsAppIcon } from "./ui";

export default function Footer() {
  return (
    <footer className="bg-shell">
      <div className="container-x grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <p className="font-serif text-2xl italic">
            Rosé <span className="text-rose">Studio</span>
          </p>
          <p className="mt-3 text-sm leading-relaxed text-muted">Uñas que son pequeñas obras de arte. Diseño, cuidado y cursos en Belgrano.</p>
        </div>
        <div>
          <p className="font-medium">Explorar</p>
          <ul className="mt-3 space-y-2 text-sm text-muted">
            <li><Link to="/#servicios" viewTransition className="hover:text-rose">Servicios</Link></li>
            <li><Link to="/galeria" viewTransition className="hover:text-rose">Galería</Link></li>
            <li><Link to="/cursos" viewTransition className="hover:text-rose">Cursos</Link></li>
          </ul>
        </div>
        <div>
          <p className="font-medium">Contacto</p>
          <ul className="mt-3 space-y-2 text-sm text-muted">
            <li>{site.phone}</li>
            <li>{site.email}</li>
            <li>{site.address}</li>
          </ul>
        </div>
        <div>
          <p className="font-medium">Seguinos</p>
          <div className="mt-3 flex gap-3">
            <a href={igLink} target="_blank" rel="noopener" aria-label="Instagram" className="grid size-10 place-items-center rounded-full bg-rose-soft text-rose transition hover:bg-rose hover:text-white">
              <InstagramIcon className="size-4" />
            </a>
            <a href={waLink()} target="_blank" rel="noopener" aria-label="WhatsApp" className="grid size-10 place-items-center rounded-full bg-rose-soft text-rose transition hover:bg-rose hover:text-white">
              <WhatsAppIcon className="size-4" />
            </a>
          </div>
        </div>
      </div>
      <p className="border-t border-black/5 py-5 text-center text-xs text-muted">© {new Date().getFullYear()} {site.name}. Todos los derechos reservados.</p>
    </footer>
  );
}
