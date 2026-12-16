import { describe, expect, it } from "vitest";
import { buildInquiryEmail, MAX_IMAGE_SIZE, MAX_INQUIRY_IMAGES, sendInquiry, validateImageFiles } from "@/lib/inquiry";

const image = (name = "trabajo.jpg") => new File(["imagen"], name, { type: "image/jpeg" });

describe("Solicitudes comerciales", () => {
  it("mantiene el modo demostración cuando no hay un sistema de recepción", async () => {
    await expect(sendInquiry("", { nombre: "Prueba" })).resolves.toBe("preview");
  });

  it("limita los adjuntos a cinco fotografías", () => {
    const files = Array.from({ length: MAX_INQUIRY_IMAGES + 1 }, (_, index) => image(`${index}.jpg`));
    expect(validateImageFiles(files)).toBe("Puedes adjuntar un máximo de 5 fotografías.");
  });

  it("rechaza una fotografía que supere 8 MB", () => {
    const large = new File([new Uint8Array(MAX_IMAGE_SIZE + 1)], "grande.jpg", { type: "image/jpeg" });
    expect(validateImageFiles([large])).toBe("Cada fotografía debe pesar menos de 8 MB.");
  });

  it("acepta cinco imágenes dentro del límite", () => {
    expect(validateImageFiles(Array.from({ length: 5 }, () => image()))).toBeNull();
  });

  it("prepara un correo dirigido a la dirección comercial", () => {
    const href = buildInquiryEmail("Solicitud de presupuesto", ["Nombre: Persona de prueba"]);
    expect(href.startsWith("mailto:aluminiossalazar2019@gmail.com")).toBe(true);
    expect(decodeURIComponent(href)).toContain("Nombre: Persona de prueba");
  });
});
