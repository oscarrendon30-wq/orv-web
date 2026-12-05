import type { Metadata } from "next";
import { withPageOpenGraph } from "@/utils/pageOpenGraph";
import DentalTechniquesClient from "./DentalTechniquesClient";

export const metadata: Metadata = withPageOpenGraph({
  title: "Branding y Diseño Web para Dental Techniques | Oscar Rendón Visual",
  description:
    "Proyecto de branding, diseño web y piezas comerciales para Dental Techniques, desarrollado por Oscar Rendón Visual.",
  alternates: {
    canonical: "https://www.oscarrendonvisual.com/portfolio/dental-techniques/",
  },
});

const projectSchema = {
  "@context": "https://schema.org",
  "@type": "CreativeWork",
  "@id": "https://www.oscarrendonvisual.com/portfolio/dental-techniques/#project",
  "name": "Branding y Diseño Web para Dental Techniques",
  "description": "Proyecto de branding, diseño web y piezas comerciales para Dental Techniques, desarrollado por Oscar Rendón Visual.",
  "url": "https://www.oscarrendonvisual.com/portfolio/dental-techniques/",
  "inLanguage": "es",
  "creator": {
    "@id": "https://www.oscarrendonvisual.com/#organization"
  }
};

export default function DentalTechniquesPortfolioPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(projectSchema) }} />
      <DentalTechniquesClient />
    </>
  );
}
