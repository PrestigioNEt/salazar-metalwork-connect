import { z } from "zod";
import { siteConfig } from "@/config/site";

export const MAX_INQUIRY_IMAGES = 5;
export const MAX_IMAGE_SIZE = 8 * 1024 * 1024;

export const quoteSchema = z.object({
  name: z.string().trim().min(3, "Escribe tu nombre y apellidos.").max(100, "El nombre no puede superar 100 caracteres."),
  phone: z
    .string()
    .trim()
    .min(7, "Escribe un teléfono de contacto.")
    .max(20, "El teléfono no puede superar 20 caracteres.")
    .regex(/^[+\d\s()-]+$/, "Utiliza solo números, espacios y los signos + ( ) -."),
  email: z.string().trim().email("Escribe un correo electrónico válido.").max(255, "El correo no puede superar 255 caracteres."),
  clientType: z.string().min(1, "Selecciona el tipo de cliente."),
  service: z.string().min(1, "Selecciona el tipo de servicio."),
  location: z.string().trim().min(3, "Indica la localidad y la provincia.").max(160, "La ubicación no puede superar 160 caracteres."),
  description: z.string().trim().min(20, "Describe el trabajo con al menos 20 caracteres.").max(2000, "La descripción no puede superar 2000 caracteres."),
  privacy: z.boolean().refine((value) => value, "Debes aceptar la política de privacidad."),
});

export type QuoteFormValues = z.infer<typeof quoteSchema>;

export const contactSchema = z.object({
  name: z.string().trim().min(3, "Escribe tu nombre.").max(100, "El nombre no puede superar 100 caracteres."),
  email: z.string().trim().email("Escribe un correo electrónico válido.").max(255, "El correo no puede superar 255 caracteres."),
  phone: z.string().trim().max(20, "El teléfono no puede superar 20 caracteres.").optional(),
  message: z.string().trim().min(10, "Cuéntanos brevemente qué necesitas.").max(1500, "El mensaje no puede superar 1500 caracteres."),
  privacy: z.boolean().refine((value) => value, "Debes aceptar la política de privacidad."),
});

export type ContactFormValues = z.infer<typeof contactSchema>;

export function validateImageFiles(files: File[]): string | null {
  if (files.length > MAX_INQUIRY_IMAGES) return `Puedes adjuntar un máximo de ${MAX_INQUIRY_IMAGES} fotografías.`;
  if (files.some((file) => !file.type.startsWith("image/"))) return "Solo puedes adjuntar archivos de imagen.";
  if (files.some((file) => file.size > MAX_IMAGE_SIZE)) return "Cada fotografía debe pesar menos de 8 MB.";
  return null;
}

export function buildInquiryEmail(subject: string, lines: string[]) {
  const body = [...lines, "", "Solicitud preparada desde la web de Aluminios Salazar."].join("\n");
  return `mailto:${siteConfig.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export async function sendInquiry(
  endpoint: string,
  fields: Record<string, string>,
  files: File[] = [],
): Promise<"preview" | "sent"> {
  if (!endpoint) return "preview";

  const payload = new FormData();
  Object.entries(fields).forEach(([key, value]) => payload.append(key, value));
  files.forEach((file) => payload.append("photos", file, file.name));

  const response = await fetch(endpoint, { method: "POST", body: payload });
  if (!response.ok) {
    const detail = await response.text();
    throw new Error(`No se pudo enviar la solicitud (${response.status}). ${detail}`.trim());
  }
  return "sent";
}
