import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Mail, MapPin } from "lucide-react";
import logo from "@/assets/aluminios-salazar-logo-white.png.asset.json";
import { services } from "@/config/content";
import { navigation, siteConfig } from "@/config/site";

export function Footer() {
  return (
    <footer className="bg-graphite text-paper" aria-labelledby="footer-title">
      <div className="shell py-14 sm:py-18">
        <div className="flex items-center justify-between border-t border-line-dark pt-5">
          <p id="footer-title" className="eyebrow text-primary">09 / 09 · Aluminios Salazar</p>
          <a href="/#inicio" className="inline-flex items-center gap-2 font-display text-xs font-semibold uppercase tracking-[0.1em] text-paper/70 hover:text-primary">
            Volver arriba <ArrowUpRight className="size-4" aria-hidden="true" />
          </a>
        </div>

        <div className="mt-12 grid gap-12 sm:grid-cols-2 lg:grid-cols-[1.25fr_0.8fr_1fr_1fr] lg:gap-10">
          <div>
            <img src={logo.url} alt="Aluminios Salazar" className="h-10 w-auto" width="174" height="41" loading="lazy" />
            <p className="mt-6 max-w-xs text-sm leading-6 text-paper/60">Cerrajería y carpintería metálica para particulares, empresas y profesionales.</p>
            <p className="mt-5 flex items-start gap-2 text-xs leading-5 text-steel"><MapPin className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />{siteConfig.base} · Servicios en toda España</p>
          </div>

          <nav aria-label="Navegación del pie">
            <h2 className="eyebrow text-steel">Navegación</h2>
            <ul className="mt-5 space-y-3">
              {navigation.slice(1).map((item) => <li key={item.href}><a href={`/${item.href}`} className="text-sm text-paper/75 hover:text-primary">{item.label}</a></li>)}
            </ul>
          </nav>

          <nav aria-label="Servicios en el pie">
            <h2 className="eyebrow text-steel">Servicios</h2>
            <ul className="mt-5 space-y-3">
              {services.slice(0, 6).map((service) => <li key={service.id}><a href="/#servicios" className="text-sm leading-5 text-paper/75 hover:text-primary">{service.shortTitle}</a></li>)}
            </ul>
          </nav>

          <div>
            <h2 className="eyebrow text-steel">Contacto</h2>
            <a href={`mailto:${siteConfig.email}`} className="mt-5 flex items-start gap-2 break-all text-sm leading-6 text-paper/75 hover:text-primary"><Mail className="mt-1 size-4 shrink-0 text-primary" aria-hidden="true" />{siteConfig.email}</a>
            <a href="/#presupuesto" className="mt-6 inline-flex items-center gap-2 font-display text-xs font-semibold uppercase tracking-[0.1em] text-primary">Solicitar presupuesto <ArrowUpRight className="size-4" aria-hidden="true" /></a>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-5 border-t border-line-dark pt-6 text-xs text-paper/50 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Aluminios Salazar. Todos los derechos reservados.</p>
          <nav aria-label="Enlaces legales" className="flex flex-wrap gap-x-5 gap-y-3">
            <Link to="/privacidad" className="hover:text-primary">Privacidad</Link>
            <Link to="/aviso-legal" className="hover:text-primary">Aviso legal</Link>
            <Link to="/cookies" className="hover:text-primary">Cookies</Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
