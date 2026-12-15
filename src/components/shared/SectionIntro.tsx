import { cn } from "@/lib/utils";
import { Reveal } from "./Reveal";

export function SectionIntro({
  number,
  eyebrow,
  title,
  description,
  dark = false,
  align = "left",
}: {
  number: string;
  eyebrow: string;
  title: string;
  description?: string;
  dark?: boolean;
  align?: "left" | "split";
}) {
  return (
    <Reveal>
      <div className={cn("border-t pt-5", dark ? "border-line-dark" : "border-line-light")}>
        <div className="flex items-center justify-between gap-4">
          <p className={cn("eyebrow", dark ? "text-primary" : "text-muted-foreground")}>{eyebrow}</p>
          <span className={cn("font-display text-xs", dark ? "text-steel" : "text-muted-foreground")}>{number}</span>
        </div>
        <div className={cn("mt-8 grid gap-5", align === "split" && "lg:grid-cols-2 lg:gap-16")}>
          <h2 className={cn("max-w-3xl text-3xl leading-[1.08] font-medium tracking-[-0.035em] sm:text-4xl lg:text-5xl", dark && "text-paper")}>
            {title}
          </h2>
          {description ? (
            <p className={cn("max-w-xl text-base leading-7", dark ? "text-paper/65" : "text-muted-foreground", align === "left" && "mt-1")}>
              {description}
            </p>
          ) : null}
        </div>
      </div>
    </Reveal>
  );
}
