import { createFileRoute } from "@tanstack/react-router";
import { LegalLayout, LegalSection } from "@/components/legal/LegalLayout";
import { siteConfig } from "@/config/site";

const description = "Información sobre la cookie técnica de alojamiento, la analítica sin cookies y los servicios externos de Aluminios Salazar.";

export const Route = createFileRoute("/cookies")({
  component: CookiesPage,
  head: () => ({
    meta: [
      { title: "Política de cookies | Aluminios Salazar" },
      { name: "description", content: description },
      { property: "og:title", content: "Política de cookies | Aluminios Salazar" },
      { property: "og:description", content: description },
      { property: "og:type", content: "article" },
      { property: "og:url", content: "/cookies" },
      { name: "twitter:card", content: "summary" },
    ],
    links: [{ rel: "canonical", href: "/cookies" }],
  }),
});

function CookiesPage() {
  return (
    <LegalLayout eyebrow="Información legal · Cookies" title="Política de cookies" intro="Esta web diferencia la cookie técnica necesaria para servir las páginas de la analítica de visitas, que no utiliza cookies ni almacena información en tu dispositivo.">
      <LegalSection title="Qué es una cookie">
        <p>Una cookie es un pequeño archivo que un sitio web puede guardar en el navegador. No todas las tecnologías de medición utilizan cookies ni implican almacenar información en el dispositivo.</p>
      </LegalSection>
      <LegalSection title="Cookie técnica de alojamiento">
        <p>Nuestro proveedor de alojamiento instala una cookie estrictamente necesaria. Garantiza que cada página cargada proceda de la misma versión del sitio, evita que una actualización interrumpa la navegación, no contiene información sobre ti y caduca en un plazo máximo de 7 días.</p>
      </LegalSection>
      <LegalSection title="Analítica de Lovable sin cookies">
        <p>La analítica de Lovable no usa cookies, no almacena nada en tu dispositivo, no conserva direcciones IP y no te identifica. Registra páginas visitadas, procedencia, país, navegador, sistema operativo, tipo de dispositivo, permanencia, velocidad de carga, errores y clics. Los datos detallados se conservan 90 días y los resúmenes diarios un año.</p>
        <p>Registramos clics y otras acciones para cada visitante, salvo que el navegador envíe una señal Global Privacy Control. Las estadísticas básicas de páginas, tiempo, velocidad y errores se cuentan para cada visita sin cookies y sin identificarte.</p>
      </LegalSection>
      <LegalSection title="Formularios y servicios externos">
        <p>Preparar un correo desde los formularios no añade cookies propias ni guarda la consulta en esta web. El envío mediante tu aplicación de correo queda sujeto a las condiciones de tu proveedor.</p>
        <p>Google Fonts recibe la solicitud técnica para cargar las tipografías. Cuando se configure un enlace de WhatsApp, el servicio externo solo se abrirá si decides pulsarlo; a partir de ese momento se aplican sus propias condiciones y mecanismos de almacenamiento.</p>
      </LegalSection>
      <LegalSection title="Configuración del navegador">
        <p>Puedes consultar o eliminar las cookies desde la configuración de tu navegador y activar Global Privacy Control si deseas limitar el registro de interacciones. La cookie técnica de alojamiento es necesaria para mantener una versión coherente del sitio durante la visita.</p>
        <p>Para preguntas sobre esta política, escribe a {siteConfig.email}.</p>
      </LegalSection>
    </LegalLayout>
  );
}
