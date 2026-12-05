import type { Metadata } from "next";
import { withPageOpenGraph } from "@/utils/pageOpenGraph";
import EditorialClient from "./EditorialClient";

export const metadata: Metadata = withPageOpenGraph({
  title: "Diseño Editorial y Diagramación | Oscar Rendón Visual",
  description:
    "Portafolio de diseño editorial, diagramación, revistas, periódicos, publicaciones y piezas impresas desarrollado por Oscar Rendón Visual.",
  alternates: {
    canonical: "https://www.oscarrendonvisual.com/portfolio/editorial/",
  },
});

const projectSchema = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  "@id": "https://www.oscarrendonvisual.com/portfolio/editorial/#project",
  "name": "Diseño Editorial y Diagramación",
  "description": "Portafolio de diseño editorial, diagramación, revistas, periódicos, publicaciones y piezas impresas desarrollado por Oscar Rendón Visual.",
  "url": "https://www.oscarrendonvisual.com/portfolio/editorial/",
  "inLanguage": "es",
  "creator": {
    "@id": "https://www.oscarrendonvisual.com/#organization"
  }
};

export default function EditorialPortfolioPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(projectSchema) }} />
      <EditorialClient />
    </>
  );
}
