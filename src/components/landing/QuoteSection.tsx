import { QuoteForm } from "@/components/forms/QuoteForm";
import { Reveal } from "@/components/shared/Reveal";

export function QuoteSection({ selectedService }: { selectedService: string }) {
  return (
    <section id="presupuesto" className="scroll-mt-20 bg-muted py-20 sm:py-28" aria-labelledby="quote-title">
      <div className="shell grid gap-12 lg:grid-cols-[minmax(0,0.75fr)_minmax(0,1.25fr)] lg:gap-16">
        <Reveal>
          <div className="lg:sticky lg:top-28">
            <p className="eyebrow text-muted-foreground">06 / 09 · Solicitud de presupuesto</p>
            <h2 id="quote-title" className="mt-7 text-4xl leading-[1.04] font-medium tracking-[-0.04em] sm:text-5xl">Cuéntanos qué necesitas.</h2>
            <p className="mt-6 max-w-md text-base leading-7 text-muted-foreground">Describe el trabajo con el mayor detalle posible. Revisaremos la información para entender tu solicitud antes de plantear una solución.</p>
            <div className="mt-8 border-l-2 border-primary pl-5">
              <p className="font-display text-lg font-medium">La revisión es humana.</p>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">No hay precios ficticios ni análisis automático de tus fotografías.</p>
            </div>
          </div>
        </Reveal>
        <Reveal delay={100}><QuoteForm selectedService={selectedService} /></Reveal>
      </div>
    </section>
  );
}
