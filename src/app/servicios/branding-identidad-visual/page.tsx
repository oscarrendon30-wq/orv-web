import type { Metadata } from "next";
import { withPageOpenGraph } from "@/utils/pageOpenGraph";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import BrandingIdentidadVisualClient from "./BrandingIdentidadVisualClient";

export const metadata: Metadata = withPageOpenGraph({
  title: "Branding e Identidad Visual en Pereira | Oscar Rendón Visual",
  description:
    "Diseño de branding e identidad visual para empresas y emprendedores en Pereira. Logotipos, sistemas gráficos y aplicaciones de marca con enfoque profesional.",
  alternates: {
    canonical: "https://www.oscarrendonvisual.com/servicios/branding-identidad-visual/",
  },
});

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": "https://www.oscarrendonvisual.com/servicios/branding-identidad-visual/#service",
  "name": "Branding e identidad visual",
  "description": "Diseño de logotipos, sistemas gráficos, manuales de identidad y aplicaciones de marca para empresas y emprendimientos en Pereira y Dosquebradas.",
  "url": "https://www.oscarrendonvisual.com/servicios/branding-identidad-visual/",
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

export default function BrandingIdentidadVisualPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <Header />
      <BrandingIdentidadVisualClient />
      <Footer />
    </>
  );
}
