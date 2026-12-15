import { processSteps } from "@/config/content";
import { Reveal } from "@/components/shared/Reveal";
import { SectionIntro } from "@/components/shared/SectionIntro";

export function Process() {
  return (
    <section id="proceso" className="scroll-mt-20 bg-background py-20 sm:py-28" aria-labelledby="process-title">
      <div className="shell">
        <div id="process-title">
          <SectionIntro
            number="04 / 09"
            eyebrow="Proceso de trabajo"
            title="Cuatro pasos. Un alcance claro."
            description="Primero entendemos el trabajo; después, preparamos la propuesta. Sin precios automáticos ni estimaciones generadas sin revisar la información."
            align="split"
          />
        </div>
        <ol className="mt-14 grid gap-8 md:grid-cols-4 md:gap-0">
          {processSteps.map((step, index) => (
            <li key={step.number} className="relative md:pr-8">
              <Reveal delay={index * 80}>
                <div className="flex items-center gap-4 md:block">
                  <span className="grid size-12 shrink-0 place-items-center border border-primary bg-background font-display text-sm font-semibold text-foreground">{step.number}</span>
                  {index < processSteps.length - 1 ? <span className="hidden h-px flex-1 bg-line-light md:absolute md:top-6 md:right-0 md:left-14 md:block" aria-hidden="true" /> : null}
                </div>
                <h3 className="mt-6 text-2xl font-medium tracking-[-0.025em]">{step.title}</h3>
                <p className="mt-3 max-w-xs text-sm leading-6 text-muted-foreground">{step.description}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
