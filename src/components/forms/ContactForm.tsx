import { useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, Loader2, Mail, Send } from "lucide-react";
import { siteConfig } from "@/config/site";
import { buildInquiryEmail, contactSchema, sendInquiry, type ContactFormValues } from "@/lib/inquiry";
import { ActionButton, ActionLink } from "@/components/ui/action";
import { FieldError } from "./FieldError";

const defaults: ContactFormValues = { name: "", email: "", phone: "", message: "", privacy: false };

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "preview" | "sent" | "error">("idle");
  const [prepared, setPrepared] = useState<ContactFormValues | null>(null);
  const [requestError, setRequestError] = useState("");
  const submitting = useRef(false);
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm<ContactFormValues>({ resolver: zodResolver(contactSchema), defaultValues: defaults });

  const onSubmit = async (data: ContactFormValues) => {
    if (submitting.current) return;
    submitting.current = true;
    setStatus("idle");
    try {
      const result = await sendInquiry(siteConfig.inquiryEndpoint, { formType: "contacto", ...data, phone: data.phone ?? "", privacy: String(data.privacy) });
      if (result === "preview") {
        setPrepared(data);
        setStatus("preview");
      } else {
        setStatus("sent");
        reset(defaults);
      }
    } catch (error) {
      setRequestError(error instanceof Error ? error.message : "No se pudo enviar el mensaje.");
      setStatus("error");
    } finally {
      submitting.current = false;
    }
  };

  if (status === "sent") {
    return <div role="status" className="p-7"><CheckCircle2 className="size-9 text-primary" /><h3 className="mt-5 text-2xl font-medium">Mensaje enviado</h3><p className="mt-3 text-sm text-muted-foreground">El sistema de recepción ha confirmado el envío.</p><ActionButton variant="dark" className="mt-6" onClick={() => setStatus("idle")}>Escribir otro mensaje</ActionButton></div>;
  }

  if (status === "preview" && prepared) {
    const href = buildInquiryEmail("Consulta desde la web", [`Nombre: ${prepared.name}`, `Email: ${prepared.email}`, `Teléfono: ${prepared.phone || "No indicado"}`, "", prepared.message]);
    return (
      <div role="status" className="p-7">
        <Mail className="size-9 text-primary" />
        <h3 className="mt-5 text-2xl font-medium">Mensaje preparado, no enviado.</h3>
        <p className="mt-3 text-sm leading-6 text-muted-foreground">No se ha guardado ningún dato. Abre el borrador y envíalo desde tu propia aplicación de correo.</p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row"><ActionLink href={href} variant="dark">Abrir correo</ActionLink><ActionButton variant="outline" onClick={() => setStatus("idle")}>Volver a editar</ActionButton></div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="p-5 sm:p-7" aria-label="Formulario de contacto">
      {!siteConfig.inquiryEndpoint ? <p className="mb-5 text-xs leading-5 text-muted-foreground">Modo demostración: sin conexión configurada, el formulario prepara un correo y no almacena tus datos.</p> : null}
      <div className="grid gap-4 sm:grid-cols-2">
        <div><label htmlFor="contact-name" className="mb-2 block text-xs font-semibold">Nombre *</label><input id="contact-name" autoComplete="name" maxLength={100} className="field-control" aria-invalid={Boolean(errors.name)} aria-describedby="contact-name-error" {...register("name")} /><FieldError id="contact-name-error" message={errors.name?.message} /></div>
        <div><label htmlFor="contact-email" className="mb-2 block text-xs font-semibold">Email *</label><input id="contact-email" type="email" autoComplete="email" maxLength={255} className="field-control" aria-invalid={Boolean(errors.email)} aria-describedby="contact-email-error" {...register("email")} /><FieldError id="contact-email-error" message={errors.email?.message} /></div>
      </div>
      <div className="mt-4"><label htmlFor="contact-phone" className="mb-2 block text-xs font-semibold">Teléfono</label><input id="contact-phone" type="tel" autoComplete="tel" maxLength={20} className="field-control" aria-describedby="contact-phone-error" {...register("phone")} /><FieldError id="contact-phone-error" message={errors.phone?.message} /></div>
      <div className="mt-4"><label htmlFor="contact-message" className="mb-2 block text-xs font-semibold">Mensaje *</label><textarea id="contact-message" rows={4} maxLength={1500} className="field-control resize-y" aria-invalid={Boolean(errors.message)} aria-describedby="contact-message-error" {...register("message")} /><FieldError id="contact-message-error" message={errors.message?.message} /></div>
      <label className="mt-5 flex cursor-pointer items-start gap-3 text-xs leading-5 text-muted-foreground"><input type="checkbox" className="mt-0.5 size-4 shrink-0 accent-primary" aria-invalid={Boolean(errors.privacy)} aria-describedby="contact-privacy-error" {...register("privacy")} /><span>Acepto la <a href="/privacidad" className="text-foreground underline">política de privacidad</a>. *</span></label>
      <FieldError id="contact-privacy-error" message={errors.privacy?.message} />
      {status === "error" ? <p role="alert" className="mt-4 text-sm text-destructive">{requestError}</p> : null}
      <ActionButton type="submit" variant="dark" disabled={isSubmitting} className="mt-6 w-full">{isSubmitting ? <Loader2 className="size-4 animate-spin" /> : <Send className="size-4" />}{isSubmitting ? "Enviando…" : siteConfig.inquiryEndpoint ? "Enviar mensaje" : "Preparar mensaje"}</ActionButton>
    </form>
  );
}
