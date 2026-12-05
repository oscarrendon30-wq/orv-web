import type { Metadata } from "next";
import { withPageOpenGraph } from "@/utils/pageOpenGraph";
import AnclaSaludClient from "./AnclaSaludClient";

export const metadata: Metadata = withPageOpenGraph({
  title: "Identidad Visual para Ancla Salud | Oscar Rendón Visual",
  description:
    "Proyecto de identidad visual y comunicación gráfica para Ancla Salud, desarrollado por Oscar Rendón Visual.",
  alternates: {
    canonical: "https://www.oscarrendonvisual.com/portfolio/ancla-salud/",
  },
});

const projectSchema = {
  "@context": "https://schema.org",
  "@type": "CreativeWork",
  "@id": "https://www.oscarrendonvisual.com/portfolio/ancla-salud/#project",
  "name": "Identidad Visual para Ancla Salud",
  "description": "Proyecto de identidad visual y comunicación gráfica para Ancla Salud, desarrollado por Oscar Rendón Visual.",
  "url": "https://www.oscarrendonvisual.com/portfolio/ancla-salud/",
  "inLanguage": "es",
  "creator": {
    "@id": "https://www.oscarrendonvisual.com/#organization"
  }
};

export default function AnclaSaludPortfolioPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(projectSchema) }} />
      <AnclaSaludClient />
    </>
  );
}
