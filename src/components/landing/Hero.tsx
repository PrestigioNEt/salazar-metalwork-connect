import { ArrowDown, MapPin } from "lucide-react";
import { heroImage } from "@/config/content";
import { ActionLink } from "@/components/ui/action";

export function Hero() {
  return (
    <section id="inicio" className="relative min-h-svh overflow-hidden bg-graphite" aria-labelledby="hero-title">
      <div className="absolute inset-y-0 right-0 left-[38%] lg:left-[45%]">
        <img
          src={heroImage.url}
          alt="Fabricación de un marco de aluminio en un taller de carpintería metálica"
          className="size-full object-cover"
          width="1344"
          height="768"
          fetchPriority="high"
        />
      </div>
      <div className="absolute inset-0 bg-graphite/80 lg:hidden" aria-hidden="true" />
      <div className="absolute inset-y-0 left-0 hidden w-[56%] bg-graphite lg:block" aria-hidden="true" />

      <div className="shell relative z-10 flex min-h-svh flex-col justify-between pb-8 pt-32 sm:pt-36 lg:pb-10 lg:pt-40">
        <div className="flex flex-1 items-center">
          <div className="max-w-3xl lg:w-[88%]">
            <div className="mb-8 flex items-center gap-3">
              <span className="h-px w-10 bg-primary" aria-hidden="true" />
              <p className="eyebrow text-primary">Cerrajería · Aluminio · Metal</p>
            </div>
            <h1 id="hero-title" className="max-w-3xl text-[2.65rem] leading-[0.99] font-medium tracking-[-0.05em] text-paper sm:text-6xl lg:text-[4.45rem]">
              Soluciones en cerrajería y carpintería metálica.
            </h1>
            <p className="mt-7 max-w-xl text-base leading-7 text-paper/70 sm:text-lg sm:leading-8">
              Fabricación, instalación y reparación de soluciones metálicas para particulares, empresas y profesionales. Trabajos a medida con atención personalizada.
            </p>
            <div className="mt-9 flex flex-col gap-3 min-[420px]:flex-row">
              <ActionLink href="#presupuesto">Solicitar presupuesto</ActionLink>
              <ActionLink href="#servicios" variant="light" showArrow={false}>
                Explorar servicios
                <ArrowDown aria-hidden="true" className="size-4" />
              </ActionLink>
            </div>
          </div>
        </div>

        <div className="mt-14 border-t border-line-dark pt-5 lg:max-w-[55%]">
          <div className="flex items-start gap-3 text-paper/75">
            <MapPin aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-primary" />
            <p className="eyebrow">Base operativa en Murcia · Servicios en toda España</p>
          </div>
        </div>
      </div>
    </section>
  );
}
