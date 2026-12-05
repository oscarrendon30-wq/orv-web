import type { Metadata } from "next";
import { withPageOpenGraph } from "@/utils/pageOpenGraph";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import DisenoEmpaquesEtiquetasClient from "./DisenoEmpaquesEtiquetasClient";

export const metadata: Metadata = withPageOpenGraph({
  title: "Diseño de Empaques y Etiquetas en Pereira | Oscar Rendón Visual",
  description:
    "Diseño profesional de empaques y etiquetas en Pereira para productos y marcas. Packaging, etiquetas, marquillas y aplicaciones gráficas con identidad visual coherente.",
  alternates: {
    canonical: "https://www.oscarrendonvisual.com/servicios/empaques-etiquetas/",
  },
});

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": "https://www.oscarrendonvisual.com/servicios/empaques-etiquetas/#service",
  "name": "Diseño de empaques y etiquetas",
  "description": "Diseño de empaques, etiquetas, marquillas y aplicaciones gráficas para productos y marcas, con identidad visual coherente.",
  "url": "https://www.oscarrendonvisual.com/servicios/empaques-etiquetas/",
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

export default function DisenoEmpaquesEtiquetasPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <Header />
      <DisenoEmpaquesEtiquetasClient />
      <Footer />
    </>
  );
}
