import { MessageCircle } from "lucide-react";
import { whatsappUrl } from "@/config/site";

export function FloatingWhatsApp() {
  if (!whatsappUrl) return null;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noreferrer"
      aria-label="Solicitar presupuesto por WhatsApp"
      className="fixed right-4 bottom-4 z-30 inline-flex min-h-14 items-center justify-center gap-3 rounded-sm bg-primary px-4 py-4 font-display text-xs font-semibold uppercase tracking-[0.08em] text-primary-foreground shadow-lg transition-colors hover:bg-paper hover:text-graphite sm:right-6 sm:bottom-6"
    >
      <MessageCircle className="size-5" aria-hidden="true" />
      <span className="hidden sm:inline">WhatsApp</span>
    </a>
  );
}
