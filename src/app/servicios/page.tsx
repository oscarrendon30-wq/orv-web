import type { Metadata } from "next";
import { withPageOpenGraph } from "@/utils/pageOpenGraph";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ServiciosIndexClient from "./ServiciosIndexClient";

export const metadata: Metadata = withPageOpenGraph({
  title: "Servicios de Diseño Gráfico en Pereira | Oscar Rendón Visual",
  description:
    "11 servicios de diseño gráfico en Pereira y Dosquebradas: logotipos, branding, diseño web, editorial, publicidad, redes sociales y diagnóstico visual.",
  alternates: {
    canonical: "https://www.oscarrendonvisual.com/servicios/",
  },
});

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": "https://www.oscarrendonvisual.com/servicios/#service",
  "name": "Servicios de diseño gráfico y comunicación visual",
  "url": "https://www.oscarrendonvisual.com/servicios/",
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
    },
    {
      "@type": "Country",
      "name": "Colombia"
    }
  ],
  "hasOfferCatalog": {
    "@type": "OfferCatalog",
    "name": "Catálogo de servicios Oscar Rendón Visual",
    "itemListElement": [
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Branding e Identidad Visual",
          "url": "https://www.oscarrendonvisual.com/servicios/branding-identidad-visual/",
          "provider": {
            "@id": "https://www.oscarrendonvisual.com/#organization"
          }
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Diseño Editorial y Diagramación",
          "url": "https://www.oscarrendonvisual.com/servicios/diseno-editorial/",
          "provider": {
            "@id": "https://www.oscarrendonvisual.com/#organization"
          }
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Diseño para Redes Sociales",
          "url": "https://www.oscarrendonvisual.com/servicios/diseno-redes-sociales/",
          "provider": {
            "@id": "https://www.oscarrendonvisual.com/#organization"
          }
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Diseño Web Profesional",
          "url": "https://www.oscarrendonvisual.com/servicios/diseno-web/",
          "provider": {
            "@id": "https://www.oscarrendonvisual.com/#organization"
          }
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Diseño de Empaques y Etiquetas",
          "url": "https://www.oscarrendonvisual.com/servicios/empaques-etiquetas/",
          "provider": {
            "@id": "https://www.oscarrendonvisual.com/#organization"
          }
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Diseño de logotipos",
          "url": "https://www.oscarrendonvisual.com/servicios/#logotipos",
          "provider": {
            "@id": "https://www.oscarrendonvisual.com/#organization"
          }
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Diseño publicitario y comercial",
          "url": "https://www.oscarrendonvisual.com/servicios/#publicidad",
          "provider": {
            "@id": "https://www.oscarrendonvisual.com/#organization"
          }
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Presentaciones profesionales",
          "url": "https://www.oscarrendonvisual.com/servicios/#presentaciones",
          "provider": {
            "@id": "https://www.oscarrendonvisual.com/#organization"
          }
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Material corporativo",
          "url": "https://www.oscarrendonvisual.com/servicios/#corporativo",
          "provider": {
            "@id": "https://www.oscarrendonvisual.com/#organization"
          }
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Optimización de presencia digital",
          "url": "https://www.oscarrendonvisual.com/servicios/#presencia",
          "provider": {
            "@id": "https://www.oscarrendonvisual.com/#organization"
          }
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Asesoría y diagnóstico visual",
          "url": "https://www.oscarrendonvisual.com/servicios/#diagnostico",
          "provider": {
            "@id": "https://www.oscarrendonvisual.com/#organization"
          }
        }
      }
    ]
  }
};

export default function ServiciosPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <Header />
      <ServiciosIndexClient />
      <Footer />
    </>
  );
}
