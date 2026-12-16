import { useEffect, useMemo, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, FileImage, Loader2, Mail, RotateCcw, Send, X } from "lucide-react";
import { clientTypes, siteConfig } from "@/config/site";
import { services } from "@/config/content";
import { buildInquiryEmail, quoteSchema, sendInquiry, validateImageFiles, type QuoteFormValues } from "@/lib/inquiry";
import { ActionButton, ActionLink } from "@/components/ui/action";
import { FieldError } from "./FieldError";

const initialValues: QuoteFormValues = {
  name: "",
  phone: "",
  email: "",
  clientType: "",
  service: "",
  location: "",
  description: "",
  privacy: false,
};

export function QuoteForm({ selectedService }: { selectedService: string }) {
  const [files, setFiles] = useState<File[]>([]);
  const [fileError, setFileError] = useState("");
  const [status, setStatus] = useState<"idle" | "preview" | "sent" | "error">("idle");
  const [prepared, setPrepared] = useState<QuoteFormValues | null>(null);
  const [requestError, setRequestError] = useState("");
  const fileInput = useRef<HTMLInputElement>(null);
  const submitting = useRef(false);
  const previews = useMemo(() => files.map((file) => ({ file, url: URL.createObjectURL(file) })), [files]);

  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<QuoteFormValues>({ resolver: zodResolver(quoteSchema), defaultValues: initialValues });

  useEffect(() => {
    if (selectedService) setValue("service", selectedService, { shouldValidate: true });
  }, [selectedService, setValue]);

  useEffect(() => () => previews.forEach(({ url }) => URL.revokeObjectURL(url)), [previews]);

  const clearFiles = () => {
    setFiles([]);
    setFileError("");
    if (fileInput.current) fileInput.current.value = "";
  };

  const startAnother = () => {
    reset(initialValues);
    clearFiles();
    setPrepared(null);
    setStatus("idle");
    setRequestError("");
  };

  const onSubmit = async (data: QuoteFormValues) => {
    if (submitting.current) return;
    const attachmentError = validateImageFiles(files);
    if (attachmentError) {
      setFileError(attachmentError);
      return;
    }
    submitting.current = true;
    setRequestError("");
    setStatus("idle");
    try {
      const result = await sendInquiry(
        siteConfig.inquiryEndpoint,
        {
          formType: "presupuesto",
          ...data,
          privacy: String(data.privacy),
          serviceName: services.find((service) => service.id === data.service)?.title ?? data.service,
        },
        files,
      );
      if (result === "preview") {
        setPrepared(data);
        setStatus("preview");
      } else {
        setStatus("sent");
        reset(initialValues);
        clearFiles();
      }
    } catch (error) {
      setRequestError(error instanceof Error ? error.message : "No se pudo enviar. Inténtalo de nuevo o utiliza el correo de contacto.");
      setStatus("error");
    } finally {
      submitting.current = false;
    }
  };

  if (status === "sent") {
    return (
      <div role="status" className="border border-line-light bg-card p-7 sm:p-10">
        <CheckCircle2 className="size-10 text-primary" aria-hidden="true" />
        <h3 className="mt-6 text-3xl font-medium tracking-[-0.03em]">Solicitud enviada</h3>
        <p className="mt-4 text-sm leading-6 text-muted-foreground">Hemos recibido la confirmación del sistema de recepción. Aluminios Salazar podrá revisar la información facilitada.</p>
        <ActionButton variant="dark" className="mt-7" onClick={startAnother}><RotateCcw className="size-4" /> Preparar otra solicitud</ActionButton>
      </div>
    );
  }

  if (status === "preview" && prepared) {
    const serviceName = services.find((service) => service.id === prepared.service)?.title ?? prepared.service;
    const emailHref = buildInquiryEmail(`Solicitud de presupuesto — ${serviceName}`, [
      `Nombre: ${prepared.name}`,
      `Teléfono: ${prepared.phone}`,
      `Email: ${prepared.email}`,
      `Tipo de cliente: ${prepared.clientType}`,
      `Servicio: ${serviceName}`,
      `Localidad y provincia: ${prepared.location}`,
      "",
      "Descripción del trabajo:",
      prepared.description,
      "",
      `Fotografías seleccionadas: ${files.length}. Recuerda adjuntarlas manualmente al correo.`,
    ]);
    return (
      <div role="status" className="border border-primary bg-card p-7 sm:p-9">
        <FileImage className="size-9 text-primary" aria-hidden="true" />
        <p className="eyebrow mt-6 text-muted-foreground">Modo demostración</p>
        <h3 className="mt-3 text-3xl font-medium tracking-[-0.03em]">Tu solicitud está preparada.</h3>
        <p className="mt-4 text-sm leading-6 text-muted-foreground">
          Todavía no se ha enviado ni se ha guardado en ningún sistema. Para hacerla llegar a Aluminios Salazar, abre tu aplicación de correo y envía el borrador.
        </p>
        {files.length ? <p className="mt-3 text-sm leading-6 text-muted-foreground">Las {files.length} fotografías siguen en tu dispositivo: adjúntalas manualmente antes de enviar el correo.</p> : null}
        <div className="mt-7 flex flex-col gap-3 sm:flex-row">
          <ActionLink href={emailHref} variant="dark"><Mail className="size-4" /> Abrir borrador de correo</ActionLink>
          <ActionButton variant="outline" onClick={() => setStatus("idle")}>Volver a editar</ActionButton>
        </div>
        <button type="button" onClick={startAnother} className="mt-6 cursor-pointer text-xs font-medium text-muted-foreground underline underline-offset-4">Preparar una solicitud nueva</button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="border border-line-light bg-card p-5 sm:p-8" aria-label="Formulario de solicitud de presupuesto">
      {!siteConfig.inquiryEndpoint ? (
        <div className="mb-7 border-l-2 border-primary bg-muted p-4">
          <p className="text-sm font-medium">Formulario en modo demostración</p>
          <p className="mt-1 text-xs leading-5 text-muted-foreground">Sin una conexión configurada, no se envían ni se guardan datos: prepararemos un borrador para tu correo.</p>
        </div>
      ) : null}

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="quote-name" className="mb-2 block text-xs font-semibold">Nombre y apellidos *</label>
          <input id="quote-name" autoComplete="name" maxLength={100} className="field-control" aria-invalid={Boolean(errors.name)} aria-describedby="quote-name-error" {...register("name")} />
          <FieldError id="quote-name-error" message={errors.name?.message} />
        </div>
        <div>
          <label htmlFor="quote-phone" className="mb-2 block text-xs font-semibold">Teléfono *</label>
          <input id="quote-phone" type="tel" autoComplete="tel" maxLength={20} className="field-control" aria-invalid={Boolean(errors.phone)} aria-describedby="quote-phone-error" {...register("phone")} />
          <FieldError id="quote-phone-error" message={errors.phone?.message} />
        </div>
        <div>
          <label htmlFor="quote-email" className="mb-2 block text-xs font-semibold">Correo electrónico *</label>
          <input id="quote-email" type="email" autoComplete="email" maxLength={255} className="field-control" aria-invalid={Boolean(errors.email)} aria-describedby="quote-email-error" {...register("email")} />
          <FieldError id="quote-email-error" message={errors.email?.message} />
        </div>
        <div>
          <label htmlFor="quote-client" className="mb-2 block text-xs font-semibold">Tipo de cliente *</label>
          <select id="quote-client" className="field-control cursor-pointer" aria-invalid={Boolean(errors.clientType)} aria-describedby="quote-client-error" {...register("clientType")}>
            <option value="">Selecciona una opción</option>
            {clientTypes.map((type) => <option key={type} value={type}>{type}</option>)}
          </select>
          <FieldError id="quote-client-error" message={errors.clientType?.message} />
        </div>
        <div>
          <label htmlFor="quote-service" className="mb-2 block text-xs font-semibold">Tipo de servicio *</label>
          <select id="quote-service" className="field-control cursor-pointer" aria-invalid={Boolean(errors.service)} aria-describedby="quote-service-error" {...register("service")}>
            <option value="">Selecciona un servicio</option>
            {services.map((service) => <option key={service.id} value={service.id}>{service.title}</option>)}
          </select>
          <FieldError id="quote-service-error" message={errors.service?.message} />
        </div>
        <div>
          <label htmlFor="quote-location" className="mb-2 block text-xs font-semibold">Localidad y provincia *</label>
          <input id="quote-location" autoComplete="address-level2" maxLength={160} placeholder="Ej. Murcia, Murcia" className="field-control" aria-invalid={Boolean(errors.location)} aria-describedby="quote-location-error" {...register("location")} />
          <FieldError id="quote-location-error" message={errors.location?.message} />
        </div>
      </div>

      <div className="mt-5">
        <label htmlFor="quote-description" className="mb-2 block text-xs font-semibold">Descripción del trabajo *</label>
        <textarea id="quote-description" rows={5} maxLength={2000} placeholder="Explica qué necesitas, medidas aproximadas si las conoces y cualquier detalle relevante." className="field-control resize-y" aria-invalid={Boolean(errors.description)} aria-describedby="quote-description-error" {...register("description")} />
        <FieldError id="quote-description-error" message={errors.description?.message} />
      </div>

      <div className="mt-7 border-y border-line-light py-6">
        <label htmlFor="quote-photos" className="block font-display text-lg font-medium">¿Tienes fotografías del trabajo que necesitas realizar?</label>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">Adjúntalas para que podamos comprender mejor tu solicitud.</p>
        <input
          ref={fileInput}
          id="quote-photos"
          type="file"
          accept="image/*"
          multiple
          className="mt-4 block w-full cursor-pointer text-sm file:mr-4 file:cursor-pointer file:rounded-sm file:border-0 file:bg-graphite file:px-4 file:py-3 file:font-display file:text-xs file:font-semibold file:text-paper"
          onChange={(event) => {
            const chosen = Array.from(event.target.files ?? []);
            const error = validateImageFiles(chosen);
            setFileError(error ?? "");
            setFiles(error ? [] : chosen);
            if (error && fileInput.current) fileInput.current.value = "";
          }}
        />
        <p className="mt-2 text-xs text-muted-foreground">Hasta 5 imágenes · Máximo 8 MB por imagen.</p>
        <FieldError id="quote-photos-error" message={fileError} />
        {previews.length ? (
          <ul className="mt-5 grid grid-cols-3 gap-3 sm:grid-cols-5" aria-label="Fotografías seleccionadas">
            {previews.map(({ file, url }, index) => (
              <li key={`${file.name}-${file.lastModified}`} className="relative">
                <img src={url} alt={`Vista previa de ${file.name}`} className="aspect-square w-full rounded-sm object-cover" />
                <button
                  type="button"
                  className="absolute -top-2 -right-2 grid size-7 cursor-pointer place-items-center rounded-full bg-graphite text-paper"
                  aria-label={`Quitar ${file.name}`}
                  onClick={() => setFiles((current) => current.filter((_, itemIndex) => itemIndex !== index))}
                ><X className="size-4" /></button>
              </li>
            ))}
          </ul>
        ) : null}
      </div>

      <div className="mt-6">
        <label className="flex cursor-pointer items-start gap-3 text-xs leading-5 text-muted-foreground">
          <input type="checkbox" className="mt-0.5 size-4 shrink-0 accent-primary" aria-invalid={Boolean(errors.privacy)} aria-describedby="quote-privacy-error" {...register("privacy")} />
          <span>He leído y acepto la <a href="/privacidad" className="font-medium text-foreground underline underline-offset-3">política de privacidad</a>. *</span>
        </label>
        <FieldError id="quote-privacy-error" message={errors.privacy?.message} />
      </div>

      {status === "error" ? <p role="alert" className="mt-5 border border-destructive p-4 text-sm leading-6 text-destructive">{requestError}</p> : null}

      <ActionButton type="submit" variant="dark" disabled={isSubmitting} className="mt-7 w-full sm:w-auto">
        {isSubmitting ? <Loader2 className="size-4 animate-spin" aria-hidden="true" /> : <Send className="size-4" aria-hidden="true" />}
        {isSubmitting ? "Enviando…" : siteConfig.inquiryEndpoint ? "Enviar solicitud" : "Preparar solicitud"}
      </ActionButton>
      <p className="mt-3 text-xs leading-5 text-muted-foreground">No generamos precios automáticos. La información se revisa antes de preparar un presupuesto.</p>
    </form>
  );
}
