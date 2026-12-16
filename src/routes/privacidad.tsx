import { createFileRoute } from "@tanstack/react-router";
import { LegalLayout, LegalSection } from "@/components/legal/LegalLayout";
import { siteConfig } from "@/config/site";

const description = "Información sobre el tratamiento de datos, formularios y analítica de visitantes de la web de Aluminios Salazar.";

export const Route = createFileRoute("/privacidad")({
  component: PrivacyPage,
  head: () => ({
    meta: [
      { title: "Política de privacidad | Aluminios Salazar" },
      { name: "description", content: description },
      { property: "og:title", content: "Política de privacidad | Aluminios Salazar" },
      { property: "og:description", content: description },
      { property: "og:type", content: "article" },
      { property: "og:url", content: "/privacidad" },
      { name: "twitter:card", content: "summary" },
    ],
    links: [{ rel: "canonical", href: "/privacidad" }],
  }),
});

function PrivacyPage() {
  return (
    <LegalLayout eyebrow="Información legal · Privacidad" title="Política de privacidad" intro="Esta página explica qué datos intervienen al visitar la web, preparar una consulta o contactar con Aluminios Salazar. Los datos identificativos pendientes deben completarse antes de la publicación comercial.">
      <LegalSection title="Responsable del tratamiento">
        <p>Responsable: ALUMINIOS SALAZAR, titular autónomo. NIF y domicilio profesional: pendientes de facilitar por el titular. Email de contacto: {siteConfig.email}.</p>
        <p>No se han incluido datos fiscales ni una dirección que no hayan sido confirmados.</p>
      </LegalSection>
      <LegalSection title="Datos y finalidad">
        <p>Los formularios recogen los datos que la persona usuaria escribe: nombre, datos de contacto, tipo de cliente y servicio, localidad, descripción del trabajo y, si lo decide, fotografías.</p>
        <p>La finalidad es revisar y responder la consulta, preparar un presupuesto y gestionar la comunicación solicitada. La base es el consentimiento manifestado al enviar la consulta y, cuando corresponda, la aplicación de medidas precontractuales.</p>
      </LegalSection>
      <LegalSection title="Funcionamiento actual de los formularios">
        <p>Sin un sistema de recepción configurado, la web funciona en modo demostración: prepara un borrador en la aplicación de correo de la persona usuaria. La web no envía ni guarda los datos en una base de datos. Las fotografías permanecen en el dispositivo y deben adjuntarse manualmente al correo.</p>
        <p>El envío solo se produce cuando la persona usuaria confirma el correo en su propia aplicación. A partir de ese momento, los datos son tratados por los proveedores de correo del remitente y del destinatario conforme a sus propias políticas.</p>
        <p>Si posteriormente se configura un sistema de recepción, esta información deberá actualizarse para identificar al proveedor, su ubicación, las condiciones de conservación y cualquier transferencia aplicable.</p>
      </LegalSection>
      <LegalSection title="Conservación y derechos">
        <p>La web en modo demostración no conserva las consultas. Los correos que finalmente se envíen se conservarán durante el tiempo necesario para atender la solicitud y las obligaciones legales aplicables.</p>
        <p>Puedes solicitar acceso, rectificación, supresión, oposición, limitación o portabilidad escribiendo a {siteConfig.email}. También puedes retirar tu consentimiento y reclamar ante la Agencia Española de Protección de Datos.</p>
      </LegalSection>
      <LegalSection title="Analítica de visitantes de Lovable">
        <p>La analítica de Lovable no utiliza cookies, no almacena nada en el dispositivo, no conserva direcciones IP y no identifica a las personas visitantes. Lovable recopila estos datos por nosotros. La <a href="https://lovable.dev/privacy" target="_blank" rel="noreferrer" className="text-foreground underline underline-offset-4">política de privacidad de Lovable</a> explica cómo los trata.</p>
        <p>Registra las páginas visitadas, la procedencia, el país, el navegador, el sistema operativo, el tipo de dispositivo, el tiempo de permanencia, la velocidad de carga, los errores y los clics en botones y enlaces. Los datos detallados se conservan 90 días y los resúmenes diarios durante un año.</p>
        <p>Registramos clics y otras acciones para cada visitante, salvo que el navegador envíe una señal Global Privacy Control. Contamos estadísticas básicas de cada visita —páginas, tiempo, velocidad y errores— sin cookies ni identificación personal. La vista previa del editor no se contabiliza.</p>
      </LegalSection>
      <LegalSection title="Otros servicios y cookies de funcionamiento">
        <p>Nuestro proveedor de alojamiento instala una cookie estrictamente necesaria para que todas las páginas cargadas procedan de la misma versión del sitio. No contiene información sobre ti y caduca en un plazo máximo de 7 días.</p>
        <p>Las tipografías se cargan desde Google Fonts, que recibe la solicitud técnica necesaria para servir esos archivos. Si se configura WhatsApp, al abrir su enlace se accede a un servicio externo sometido a sus propias condiciones y política de privacidad.</p>
      </LegalSection>
    </LegalLayout>
  );
}
