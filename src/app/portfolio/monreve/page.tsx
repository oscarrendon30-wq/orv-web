import type { Metadata } from "next";
import { withPageOpenGraph } from "@/utils/pageOpenGraph";
import MonreveClient from "./MonreveClient";

export const metadata: Metadata = withPageOpenGraph({
  title: "Branding y Diseño Web para Monreve | Oscar Rendón Visual",
  description:
    "Identidad corporativa, diseño web bilingüe y comunicación digital para Monreve Solutions LLC, empresa de limpieza de Estados Unidos, por Oscar Rendón Visual.",
  alternates: {
    canonical: "https://www.oscarrendonvisual.com/portfolio/monreve/",
  },
});

const projectSchema = {
  "@context": "https://schema.org",
  "@type": "CreativeWork",
  "@id": "https://www.oscarrendonvisual.com/portfolio/monreve/#project",
  "name": "Branding y Diseño Web para Monreve",
  "description": "Identidad corporativa, diseño web bilingüe y comunicación digital para Monreve Solutions LLC, empresa de limpieza de Estados Unidos, por Oscar Rendón Visual.",
  "url": "https://www.oscarrendonvisual.com/portfolio/monreve/",
  "inLanguage": "es",
  "creator": {
    "@id": "https://www.oscarrendonvisual.com/#organization"
  }
};

export default function MonrevePortfolioPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(projectSchema) }} />
      <MonreveClient />
    </>
  );
}
