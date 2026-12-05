import type { Metadata } from "next";
import { withPageOpenGraph } from "@/utils/pageOpenGraph";
import MeiClient from "./MeiClient";

export const metadata: Metadata = withPageOpenGraph({
  title: "Identidad Visual para MEI Uñas & Spa | Oscar Rendón Visual",
  description:
    "Proyecto de identidad visual, redes sociales, fachada y piezas comerciales desarrollado para MEI Uñas & Spa por Oscar Rendón Visual.",
  alternates: {
    canonical: "https://www.oscarrendonvisual.com/portfolio/mei/",
  },
});

const projectSchema = {
  "@context": "https://schema.org",
  "@type": "CreativeWork",
  "@id": "https://www.oscarrendonvisual.com/portfolio/mei/#project",
  "name": "Identidad Visual para MEI Uñas & Spa",
  "description": "Proyecto de identidad visual, redes sociales, fachada y piezas comerciales desarrollado para MEI Uñas & Spa por Oscar Rendón Visual.",
  "url": "https://www.oscarrendonvisual.com/portfolio/mei/",
  "inLanguage": "es",
  "creator": {
    "@id": "https://www.oscarrendonvisual.com/#organization"
  }
};

export default function MeiPortfolioPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(projectSchema) }} />
      <MeiClient />
    </>
  );
}
