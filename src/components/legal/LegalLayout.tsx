import type { ReactNode } from "react";
import { ArrowLeft } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

export function LegalLayout({ eyebrow, title, intro, children }: { eyebrow: string; title: string; intro: string; children: ReactNode }) {
  return (
    <div className="min-h-screen bg-background">
      <Header solid />
      <main className="shell pb-20 pt-32 sm:pb-28 sm:pt-40">
        <Link to="/" className="inline-flex items-center gap-2 font-display text-xs font-semibold uppercase tracking-[0.1em] text-muted-foreground hover:text-primary"><ArrowLeft className="size-4" aria-hidden="true" />Volver al inicio</Link>
        <header className="mt-10 max-w-4xl border-t border-line-light pt-6">
          <p className="eyebrow text-primary">{eyebrow}</p>
          <h1 className="mt-7 text-4xl leading-[1.04] font-medium tracking-[-0.045em] sm:text-6xl">{title}</h1>
          <p className="mt-6 max-w-2xl text-base leading-7 text-muted-foreground">{intro}</p>
        </header>
        <div className="legal-copy mt-14 max-w-3xl">{children}</div>
      </main>
      <Footer />
    </div>
  );
}

export function LegalSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="border-t border-line-light py-7 first:border-t-0 first:pt-0">
      <h2 className="text-2xl font-medium tracking-[-0.025em]">{title}</h2>
      <div className="mt-4 space-y-4 text-sm leading-7 text-muted-foreground">{children}</div>
    </section>
  );
}
