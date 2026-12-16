import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { FloatingWhatsApp } from "@/components/layout/FloatingWhatsApp";
import { Hero } from "@/components/landing/Hero";
import { Services } from "@/components/landing/Services";
import { Solutions } from "@/components/landing/Solutions";
import { Gallery } from "@/components/landing/Gallery";
import { Process } from "@/components/landing/Process";
import { About } from "@/components/landing/About";
import { QuoteSection } from "@/components/landing/QuoteSection";
import { ContactSection } from "@/components/landing/ContactSection";
import { FinalCta } from "@/components/landing/FinalCta";
import { services } from "@/config/content";
import { siteConfig } from "@/config/site";

const description = "Cerrajería y carpintería metálica en Murcia y toda España. Puertas, ventanas, persianas, soldadura, estructuras, rejas y mantenimiento. Solicita presupuesto.";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "Aluminios Salazar | Cerrajería y carpintería metálica en Murcia" },
      { name: "description", content: description },
      { property: "og:title", content: "Aluminios Salazar | Soluciones en metal a medida" },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/" }],
    scripts: [{
      type: "application/ld+json",
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "LocalBusiness",
        name: siteConfig.name,
        description,
        email: siteConfig.email,
        address: { "@type": "PostalAddress", addressRegion: "Región de Murcia", addressCountry: "ES" },
        areaServed: [
          { "@type": "AdministrativeArea", name: "Región de Murcia" },
          { "@type": "Country", name: "España" },
        ],
        knowsAbout: services.map((service) => service.title),
      }),
    }],
  }),
});

function Index() {
  const [selectedService, setSelectedService] = useState("");

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <Hero />
        <Services onRequestService={setSelectedService} />
        <Solutions />
        <Gallery />
        <Process />
        <About />
        <QuoteSection selectedService={selectedService} />
        <ContactSection />
        <FinalCta />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
