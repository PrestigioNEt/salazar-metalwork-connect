import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { siteConfig, whatsappUrl } from "@/config/site";
import { ContactForm } from "@/components/forms/ContactForm";
import { Reveal } from "@/components/shared/Reveal";

export function ContactSection() {
  return (
    <section id="contacto" className="scroll-mt-20 bg-graphite py-20 sm:py-28" aria-labelledby="contact-title">
      <div className="shell">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-20">
          <Reveal>
            <p className="eyebrow text-primary">07 / 09 · Contacto</p>
            <h2 id="contact-title" className="mt-7 text-4xl leading-[1.05] font-medium tracking-[-0.04em] text-paper sm:text-5xl">Hablemos de tu trabajo.</h2>
            <p className="mt-5 max-w-md text-base leading-7 text-paper/60">Elige el canal que te resulte más cómodo o prepara tu consulta mediante el formulario.</p>
            <address className="mt-10 space-y-0 border-t border-line-dark not-italic">
              <div className="flex gap-4 border-b border-line-dark py-5">
                <Phone className="mt-1 size-5 shrink-0 text-primary" aria-hidden="true" />
                <div><p className="eyebrow text-steel">Teléfono</p>{siteConfig.phone ? <a href={`tel:${siteConfig.phone}`} className="mt-2 block text-paper hover:text-primary">{siteConfig.phone}</a> : <p className="mt-2 text-sm text-paper/75">Número pendiente de configurar</p>}</div>
              </div>
              <div className="flex gap-4 border-b border-line-dark py-5">
                <MessageCircle className="mt-1 size-5 shrink-0 text-primary" aria-hidden="true" />
                <div><p className="eyebrow text-steel">WhatsApp</p>{whatsappUrl ? <a href={whatsappUrl} target="_blank" rel="noreferrer" className="mt-2 block text-paper hover:text-primary">Abrir conversación</a> : <p className="mt-2 text-sm text-paper/75">Número pendiente de configurar</p>}</div>
              </div>
              <div className="flex gap-4 border-b border-line-dark py-5">
                <Mail className="mt-1 size-5 shrink-0 text-primary" aria-hidden="true" />
                <div className="min-w-0"><p className="eyebrow text-steel">Email</p><a href={`mailto:${siteConfig.email}`} className="mt-2 block break-all text-sm text-paper hover:text-primary">{siteConfig.email}</a></div>
              </div>
              <div className="flex gap-4 border-b border-line-dark py-5">
                <MapPin className="mt-1 size-5 shrink-0 text-primary" aria-hidden="true" />
                <div><p className="eyebrow text-steel">Zona de actividad</p><p className="mt-2 text-sm text-paper/75">{siteConfig.coverage}</p></div>
              </div>
            </address>
          </Reveal>
          <Reveal delay={100}>
            <div className="bg-card text-card-foreground">
              <div className="border-b border-line-light px-5 py-5 sm:px-7"><h3 className="text-xl font-medium">Consulta rápida</h3><p className="mt-1 text-sm text-muted-foreground">{siteConfig.inquiryEndpoint ? "Envía tu consulta para que podamos revisarla." : "Te llevaremos a tu correo para completar el contacto."}</p></div>
              <ContactForm />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
