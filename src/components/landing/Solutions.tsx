import { ArrowRight, Building2, HardHat, Home, Landmark, Users, type LucideIcon } from "lucide-react";
import { solutions } from "@/config/content";
import { Reveal } from "@/components/shared/Reveal";
import { SectionIntro } from "@/components/shared/SectionIntro";

const icons: Record<(typeof solutions)[number]["icon"], LucideIcon> = {
  home: Home,
  building: Building2,
  users: Users,
  hardhat: HardHat,
  landmark: Landmark,
};

export function Solutions() {
  return (
    <section id="soluciones" className="scroll-mt-20 bg-anthracite py-20 sm:py-28" aria-labelledby="solutions-title">
      <div className="shell">
        <div id="solutions-title">
          <SectionIntro
            number="02 / 09"
            eyebrow="Soluciones para cada cliente"
            title="Una respuesta adaptada a tu forma de trabajar."
            description="Desde una reparación puntual en casa hasta una necesidad de obra o mantenimiento. El punto de partida siempre es entender el uso, el espacio y el alcance."
            align="split"
            dark
          />
        </div>
        <div className="mt-12 border-t border-line-dark">
          {solutions.map((solution, index) => {
            const Icon = icons[solution.icon];
            return (
              <Reveal key={solution.title} delay={index * 45}>
                <article className="grid gap-5 border-b border-line-dark py-7 sm:grid-cols-[auto_minmax(0,1fr)_auto] sm:items-center sm:gap-7 lg:grid-cols-[auto_minmax(0,0.8fr)_minmax(0,1fr)_auto]">
                  <div className="flex items-center gap-5">
                    <span className="font-display text-xs text-steel">0{index + 1}</span>
                    <Icon className="size-6 text-primary" strokeWidth={1.4} aria-hidden="true" />
                  </div>
                  <h3 className="text-2xl font-medium tracking-[-0.025em] text-paper">{solution.title}</h3>
                  <p className="max-w-lg text-sm leading-6 text-paper/60 sm:col-start-2 lg:col-start-auto">{solution.description}</p>
                  <a
                    href="#presupuesto"
                    className="inline-flex items-center gap-2 self-start font-display text-xs font-semibold uppercase tracking-[0.1em] text-paper transition-colors hover:text-primary sm:col-start-3 sm:row-start-1 lg:col-start-auto"
                    aria-label={`Solicitar presupuesto para ${solution.title}`}
                  >
                    Consultar <ArrowRight className="size-4" aria-hidden="true" />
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
