const normalizePhone = (value: string | undefined) => value?.replace(/[^\d+]/g, "") ?? "";

export const siteConfig = {
  name: "Aluminios Salazar",
  legalName: "ALUMINIOS SALAZAR",
  email: "aluminiossalazar2019@gmail.com",
  phone: normalizePhone(import.meta.env["VITE_PHONE_NUMBER"]),
  whatsapp: normalizePhone(import.meta.env["VITE_WHATSAPP_NUMBER"]),
  base: "Región de Murcia",
  coverage: "Murcia y resto de España",
  inquiryEndpoint: import.meta.env["VITE_INQUIRY_ENDPOINT"] ?? "",
} as const;

export const navigation = [
  { label: "Inicio", href: "#inicio" },
  { label: "Servicios", href: "#servicios" },
  { label: "Soluciones", href: "#soluciones" },
  { label: "Proceso de trabajo", href: "#proceso" },
  { label: "Sobre nosotros", href: "#nosotros" },
  { label: "Contacto", href: "#contacto" },
] as const;

export const clientTypes = [
  "Particular",
  "Empresa o comercio",
  "Comunidad de propietarios",
  "Constructora",
  "Administración pública",
] as const;

export const whatsappUrl = siteConfig.whatsapp
  ? `https://wa.me/${siteConfig.whatsapp.replace("+", "")}?text=${encodeURIComponent(
      "Hola, me gustaría solicitar un presupuesto para un trabajo de cerrajería o carpintería metálica.",
    )}`
  : "";
