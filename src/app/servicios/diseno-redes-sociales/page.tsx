import type { Metadata } from "next";
import { withPageOpenGraph } from "@/utils/pageOpenGraph";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import DisenoRedesSocialesClient from "./DisenoRedesSocialesClient";

export const metadata: Metadata = withPageOpenGraph({
  title: "Diseño para Redes Sociales en Pereira | Oscar Rendón Visual",
  description:
    "Diseño profesional para redes sociales en Pereira: posts, historias, carruseles, campañas y piezas visuales para marcas, empresas y emprendimientos.",
  alternates: {
    canonical: "https://www.oscarrendonvisual.com/servicios/diseno-redes-sociales/",
  },
});

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": "https://www.oscarrendonvisual.com/servicios/diseno-redes-sociales/#service",
  "name": "Diseño para redes sociales",
  "description": "Diseño profesional de publicaciones, historias, carruseles, campañas y piezas visuales para marcas y empresas.",
  "url": "https://www.oscarrendonvisual.com/servicios/diseno-redes-sociales/",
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

export default function DisenoRedesSocialesPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <Header />
      <DisenoRedesSocialesClient />
      <Footer />
    </>
  );
}
