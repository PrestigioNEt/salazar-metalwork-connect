import {
  ArrowUpRight,
  Building2,
  DoorOpen,
  Factory,
  Flame,
  Grid3X3,
  KeyRound,
  LockKeyhole,
  PanelsTopLeft,
  Siren,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import { services, type Service } from "@/config/content";
import { Reveal } from "@/components/shared/Reveal";
import { SectionIntro } from "@/components/shared/SectionIntro";

const icons: Record<Service["icon"], LucideIcon> = {
  key: KeyRound,
  lock: LockKeyhole,
  shutter: PanelsTopLeft,
  window: Grid3X3,
  welding: Flame,
  structure: Building2,
  railing: DoorOpen,
  maintenance: Wrench,
  urgent: Siren,
};

export function Services({ onRequestService }: { onRequestService: (serviceId: string) => void }) {
  return (
    <section id="servicios" className="scroll-mt-20 bg-background py-20 sm:py-28" aria-labelledby="services-title">
      <div className="shell">
        <div id="services-title">
          <SectionIntro
            number="01 / 09"
            eyebrow="Servicios"
            title="Del mecanismo más preciso a la estructura más robusta."
            description="Cerrajería, fabricación y montaje con una atención directa a lo que tu espacio necesita. Selecciona un servicio para iniciar tu solicitud."
            align="split"
          />
        </div>

        <div className="mt-12 grid gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => {
            const Icon = icons[service.icon];
            return (
              <Reveal key={service.id} delay={(index % 3) * 70}>
                <article className="group flex h-full flex-col border-b border-line-light pb-6">
                  <a href="#presupuesto" onClick={() => onRequestService(service.id)} className="relative block overflow-hidden bg-muted" aria-label={`Solicitar presupuesto de ${service.title}`}>
                    <img
                      src={service.image}
                      alt={service.alt}
                      loading="lazy"
                      decoding="async"
                      width="1184"
                      height="864"
                      className="image-zoom aspect-[4/3] w-full object-cover group-hover:scale-[1.035]"
                    />
                    <span className="absolute right-3 bottom-3 grid size-11 place-items-center bg-primary text-primary-foreground">
                      <ArrowUpRight className="size-5" aria-hidden="true" />
                    </span>
                  </a>
                  <div className="mt-5 flex items-center justify-between gap-4">
                    <Icon className="size-5 text-primary" strokeWidth={1.6} aria-hidden="true" />
                    <span className="font-display text-xs text-muted-foreground">{String(index + 1).padStart(2, "0")}</span>
                  </div>
                  <h3 className="mt-4 text-xl leading-tight font-medium tracking-[-0.025em]">{service.title}</h3>
                  <p className="mt-3 flex-1 text-sm leading-6 text-muted-foreground">{service.description}</p>
                  <a
                    href="#presupuesto"
                    onClick={() => onRequestService(service.id)}
                    className="mt-5 inline-flex items-center gap-2 self-start font-display text-xs font-semibold uppercase tracking-[0.1em] text-foreground underline decoration-primary decoration-2 underline-offset-8 hover:text-muted-foreground"
                  >
                    Pedir presupuesto <ArrowUpRight className="size-4" aria-hidden="true" />
                  </a>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
