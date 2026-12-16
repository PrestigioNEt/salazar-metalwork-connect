import { createFileRoute } from "@tanstack/react-router";
import { LegalLayout, LegalSection } from "@/components/legal/LegalLayout";
import { siteConfig } from "@/config/site";

const description = "Aviso legal, titularidad y condiciones de uso del sitio web de Aluminios Salazar.";

export const Route = createFileRoute("/aviso-legal")({
  component: LegalNoticePage,
  head: () => ({
    meta: [
      { title: "Aviso legal | Aluminios Salazar" },
      { name: "description", content: description },
      { property: "og:title", content: "Aviso legal | Aluminios Salazar" },
      { property: "og:description", content: description },
      { property: "og:type", content: "article" },
      { property: "og:url", content: "/aviso-legal" },
      { name: "twitter:card", content: "summary" },
    ],
    links: [{ rel: "canonical", href: "/aviso-legal" }],
  }),
});

function LegalNoticePage() {
  return (
    <LegalLayout eyebrow="Información legal · Titularidad" title="Aviso legal" intro="Información sobre la titularidad y las condiciones generales de uso de esta web. Los campos pendientes requieren los datos fiscales reales del titular antes de su publicación comercial.">
      <LegalSection title="Titular del sitio">
        <p>Nombre comercial: ALUMINIOS SALAZAR. Titular: profesional autónomo del sector de la cerrajería y la carpintería metálica. NIF: pendiente de facilitar. Domicilio profesional: pendiente de facilitar.</p>
        <p>Base operativa: Región de Murcia. Cobertura declarada: Murcia y resto de España. Email: {siteConfig.email}. Teléfono: pendiente de facilitar.</p>
      </LegalSection>
      <LegalSection title="Objeto y uso">
        <p>La web presenta servicios de cerrajería, fabricación, instalación, reparación y mantenimiento de elementos metálicos, y permite preparar solicitudes de contacto o presupuesto.</p>
        <p>La persona usuaria debe utilizar los contenidos de forma lícita y facilitar información veraz en sus consultas. La navegación no crea por sí misma una relación contractual ni confirma la aceptación de un trabajo.</p>
      </LegalSection>
      <LegalSection title="Solicitudes, presupuestos y urgencias">
        <p>Las solicitudes se revisan antes de plantear una solución o propuesta económica. La web no genera precios automáticos ni analiza fotografías mediante inteligencia artificial. Un presupuesto solo será vinculante en los términos que se confirmen expresamente entre las partes.</p>
        <p>Los servicios urgentes están sujetos a disponibilidad y ubicación. Preparar o enviar un formulario no garantiza una hora de atención ni la aceptación del servicio.</p>
      </LegalSection>
      <LegalSection title="Contenidos e imágenes">
        <p>Los textos, la identidad visual y los elementos propios de la web no pueden reutilizarse con fines comerciales sin autorización. Las imágenes identificadas como referencias del sector son provisionales y no documentan trabajos realizados por Aluminios Salazar.</p>
      </LegalSection>
      <LegalSection title="Responsabilidad y enlaces">
        <p>Se procura que la información sea clara y esté actualizada, sin perjuicio de correcciones o cambios en los servicios. Los enlaces a servicios externos, como correo o WhatsApp, están sujetos a las condiciones de sus respectivos titulares.</p>
        <p>Para cualquier consulta sobre este aviso puedes escribir a {siteConfig.email}.</p>
      </LegalSection>
    </LegalLayout>
  );
}
