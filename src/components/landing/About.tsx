import { Check } from "lucide-react";
import workshopImage from "@/assets/hero-workshop.webp.asset.json";
import { Reveal } from "@/components/shared/Reveal";
import { ActionLink } from "@/components/ui/action";

export function About() {
  return (
    <section id="nosotros" className="scroll-mt-20 bg-graphite py-20 sm:py-28" aria-labelledby="about-title">
      <div className="shell grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <Reveal>
          <div className="relative">
            <img
              src={workshopImage.url}
              alt="Trabajo de precisión sobre perfiles de aluminio en taller"
              loading="lazy"
              decoding="async"
              width="1344"
              height="768"
              className="aspect-[4/3] w-full object-cover"
            />
            <p className="mt-3 text-xs leading-5 text-steel">Imagen de referencia del sector.</p>
          </div>
        </Reveal>
        <Reveal delay={100}>
          <p className="eyebrow text-primary">05 / 09 · Sobre nosotros</p>
          <h2 id="about-title" className="mt-7 text-4xl leading-[1.05] font-medium tracking-[-0.04em] text-paper sm:text-5xl">
            Oficio metálico. Trato directo.
          </h2>
          <p className="mt-6 max-w-xl text-base leading-7 text-paper/65">
            Aluminios Salazar atiende trabajos de cerrajería y carpintería metálica desde la Región de Murcia. Cada solicitud se revisa de forma personalizada para entender qué necesita el cliente y definir una solución adecuada.
          </p>
          <ul className="mt-8 space-y-4 border-y border-line-dark py-7">
            {["Atención personalizada de principio a fin", "Fabricación y adaptación a medida", "Servicio para particulares y profesionales"].map((item) => (
              <li key={item} className="flex items-center gap-3 text-sm text-paper/85">
                <Check className="size-4 shrink-0 text-primary" aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
          <ActionLink href="#presupuesto" className="mt-8">Hablemos de tu proyecto</ActionLink>
        </Reveal>
      </div>
    </section>
  );
}
