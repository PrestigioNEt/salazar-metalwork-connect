import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import logo from "@/assets/aluminios-salazar-logo-white.png.asset.json";
import { navigation } from "@/config/site";
import { ActionLink } from "@/components/ui/action";
import { cn } from "@/lib/utils";

export function Header({ solid = false }: { solid?: boolean }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const homeHref = (href: string) => solid ? `/${href}` : href;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [open]);

  return (
    <header className={cn("fixed inset-x-0 top-0 z-40 border-b transition-colors duration-300", scrolled || open || solid ? "border-line-dark bg-graphite/95 backdrop-blur-md" : "border-transparent bg-transparent")}>
      <div className="shell flex h-20 items-center justify-between gap-5">
        <a href={homeHref("#inicio")} aria-label="Aluminios Salazar, ir al inicio" className="shrink-0" onClick={() => setOpen(false)}>
          <img src={logo.url} alt="Aluminios Salazar" className="h-9 w-auto sm:h-10" width="174" height="41" />
        </a>

        <nav aria-label="Navegación principal" className="hidden items-center gap-6 xl:flex">
          {navigation.map((item) => <a key={item.href} href={homeHref(item.href)} className="text-xs font-medium text-paper/75 transition-colors hover:text-primary">{item.label}</a>)}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <ActionLink href={homeHref("#presupuesto")} className="hidden min-h-10 px-4 py-2 sm:inline-flex">Solicitar presupuesto</ActionLink>
          <ActionLink href={homeHref("#presupuesto")} className="min-h-10 px-3 py-2 text-[0.65rem] sm:hidden" showArrow={false}>Presupuesto</ActionLink>
          <button type="button" className="grid size-11 cursor-pointer place-items-center text-paper xl:hidden" aria-label={open ? "Cerrar menú" : "Abrir menú"} aria-expanded={open} aria-controls="mobile-navigation" onClick={() => setOpen((value) => !value)}>
            {open ? <X className="size-6" /> : <Menu className="size-6" />}
          </button>
        </div>
      </div>

      <nav id="mobile-navigation" aria-label="Navegación móvil" className={cn("border-t border-line-dark bg-graphite px-4 pb-7 pt-3 xl:hidden", open ? "block" : "hidden")}>
        <div className="mx-auto flex max-w-lg flex-col">
          {navigation.map((item, index) => (
            <a key={item.href} href={homeHref(item.href)} onClick={() => setOpen(false)} className="flex items-center justify-between border-b border-line-dark py-4 font-display text-lg text-paper">
              {item.label}<span className="text-xs text-steel">0{index + 1}</span>
            </a>
          ))}
        </div>
      </nav>
    </header>
  );
}
