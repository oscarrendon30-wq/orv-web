import type { Metadata } from "next";
import { withPageOpenGraph } from "@/utils/pageOpenGraph";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import DisenoWebClient from "./DisenoWebClient";

export const metadata: Metadata = withPageOpenGraph({
  title: "Diseño Web en Pereira | Oscar Rendón Visual",
  description:
    "Diseño web profesional en Pereira para empresas y emprendimientos. Sitios modernos, responsive y coherentes con la identidad visual de cada marca.",
  alternates: {
    canonical: "https://www.oscarrendonvisual.com/servicios/diseno-web/",
  },
});

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": "https://www.oscarrendonvisual.com/servicios/diseno-web/#service",
  "name": "Diseño web profesional",
  "description": "Diseño de sitios corporativos, páginas de presentación y landing pages adaptables a móviles, con integración de contacto y SEO técnico básico.",
  "url": "https://www.oscarrendonvisual.com/servicios/diseno-web/",
  "provider": {
    "@id": "https://www.oscarrendonvisual.com/#organization"
  },
  "areaServed": [
    {
      "@type": "City",
      "name": "Pereira"
    },
    {
      "@type": "City",
      "name": "Dosquebradas"
    }
  ]
};

export default function DisenoWebPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <Header />
      <DisenoWebClient />
      <Footer />
    </>
  );
}
