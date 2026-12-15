import { useState } from "react";
import { Expand } from "lucide-react";
import { galleryItems } from "@/config/content";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { Reveal } from "@/components/shared/Reveal";
import { SectionIntro } from "@/components/shared/SectionIntro";
import { cn } from "@/lib/utils";

const layouts = [
  "md:col-span-7 aspect-[4/3]",
  "md:col-span-5 aspect-[4/3] md:aspect-auto",
  "md:col-span-4 aspect-[4/3]",
  "md:col-span-8 aspect-[4/3] md:aspect-[16/9]",
  "md:col-span-6 aspect-[4/3]",
  "md:col-span-6 aspect-[4/3]",
];

export function Gallery() {
  const [selected, setSelected] = useState<(typeof galleryItems)[number] | null>(null);

  return (
    <section id="trabajos" className="scroll-mt-20 bg-background py-20 sm:py-28" aria-labelledby="gallery-title">
      <div className="shell">
        <div id="gallery-title">
          <SectionIntro
            number="03 / 09"
            eyebrow="Referencias de trabajo"
            title="Materia, precisión y acabado."
            description="Una muestra visual de las disciplinas que trabajamos. Imágenes generadas como referencia del sector: no son trabajos realizados por Aluminios Salazar y están preparadas para sustituirse por fotografías reales."
            align="split"
          />
        </div>

        <div className="mt-12 grid gap-4 md:grid-cols-12">
          {galleryItems.map((item, index) => (
            <Reveal key={item.title} className={cn("min-w-0", layouts[index]?.split(" ").slice(0, 1).join(" "))} delay={(index % 2) * 70}>
              <button
                type="button"
                onClick={() => setSelected(item)}
                className={cn("group relative block w-full cursor-pointer overflow-hidden bg-muted text-left", layouts[index])}
                aria-label={`Ampliar imagen: ${item.title}`}
              >
                <img
                  src={item.image}
                  alt={item.alt}
                  loading="lazy"
                  decoding="async"
                  width="1184"
                  height="864"
                  className="image-zoom absolute inset-0 size-full object-cover group-hover:scale-[1.03]"
                />
                <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 bg-graphite/90 p-5 text-paper">
                  <span>
                    <span className="block font-display text-lg font-medium">{item.title}</span>
                    <span className="mt-1 block text-xs text-paper/65">{item.category} · Imagen de referencia</span>
                  </span>
                  <Expand className="size-5 shrink-0 text-primary" aria-hidden="true" />
                </span>
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      <Dialog open={selected !== null} onOpenChange={(open) => !open && setSelected(null)}>
        <DialogContent className="max-w-6xl border-line-dark bg-graphite p-3 text-paper sm:rounded-sm" showCloseButton>
          {selected ? (
            <>
              <img src={selected.image} alt={selected.alt} className="max-h-[75vh] w-full object-contain" />
              <div className="p-3">
                <DialogTitle className="text-xl font-medium">{selected.title}</DialogTitle>
                <DialogDescription className="mt-2 text-paper/60">
                  {selected.category}. Imagen de referencia del sector, no un trabajo propio.
                </DialogDescription>
              </div>
            </>
          ) : null}
        </DialogContent>
      </Dialog>
    </section>
  );
}
