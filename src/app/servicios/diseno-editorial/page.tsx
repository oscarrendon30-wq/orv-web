import type { Metadata } from "next";
import { withPageOpenGraph } from "@/utils/pageOpenGraph";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import DisenoEditorialClient from "./DisenoEditorialClient";

export const metadata: Metadata = withPageOpenGraph({
  title: "Diseño Editorial y Diagramación en Pereira | Oscar Rendón Visual",
  description:
    "Diseño editorial y diagramación profesional en Pereira para revistas, periódicos, catálogos, informes y publicaciones impresas o digitales.",
  alternates: {
    canonical: "https://www.oscarrendonvisual.com/servicios/diseno-editorial/",
  },
});

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": "https://www.oscarrendonvisual.com/servicios/diseno-editorial/#service",
  "name": "Diseño editorial y diagramación",
  "description": "Diagramación profesional de revistas, periódicos, catálogos, informes y publicaciones impresas y digitales.",
  "url": "https://www.oscarrendonvisual.com/servicios/diseno-editorial/",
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

export default function DisenoEditorialPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <Header />
      <DisenoEditorialClient />
      <Footer />
    </>
  );
}
