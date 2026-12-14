import type { Metadata } from "next";
import { withPageOpenGraph } from "@/utils/pageOpenGraph";
import CompuTiendaClient from "./CompuTiendaClient";

export const metadata: Metadata = withPageOpenGraph({
  title: "Identidad Visual para CompuTienda | Oscar Rendón Visual",
  description:
    "Identidad visual, piezas comerciales y aplicaciones gráficas para CompuTienda, desarrolladas por Oscar Rendón Visual.",
  alternates: {
    canonical: "https://www.oscarrendonvisual.com/portfolio/computienda/",
  },
});

const projectSchema = {
  "@context": "https://schema.org",
  "@type": "CreativeWork",
  "@id": "https://www.oscarrendonvisual.com/portfolio/computienda/#project",
  "name": "Identidad Visual para CompuTienda",
  "description": "Identidad visual, piezas comerciales y aplicaciones gráficas para CompuTienda, desarrolladas por Oscar Rendón Visual.",
  "url": "https://www.oscarrendonvisual.com/portfolio/computienda/",
  "inLanguage": "es",
  "creator": {
    "@id": "https://www.oscarrendonvisual.com/#organization"
  }
};

export default function CompuTiendaPortfolioPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(projectSchema) }} />
      <CompuTiendaClient />
    </>
  );
}
