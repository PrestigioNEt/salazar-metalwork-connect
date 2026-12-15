import { Reveal } from "@/components/shared/Reveal";
import { ActionLink } from "@/components/ui/action";

export function FinalCta() {
  return (
    <section className="bg-primary py-20 sm:py-24" aria-labelledby="final-cta-title">
      <div className="shell">
        <Reveal>
          <div className="grid items-end gap-9 lg:grid-cols-[minmax(0,1fr)_auto]">
            <div>
              <p className="eyebrow text-primary-foreground/65">08 / 09 · Tu proyecto</p>
              <h2 id="final-cta-title" className="mt-6 max-w-4xl text-4xl leading-[1.02] font-medium tracking-[-0.045em] text-primary-foreground sm:text-5xl lg:text-6xl">¿Tienes un proyecto metálico en mente?</h2>
              <p className="mt-6 max-w-2xl text-base leading-7 text-primary-foreground/75">Cuéntanos qué necesitas. Estudiaremos tu solicitud para ofrecerte una solución adaptada a tu proyecto.</p>
            </div>
            <ActionLink href="#presupuesto" variant="dark" className="w-full sm:w-auto">Solicitar presupuesto</ActionLink>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
