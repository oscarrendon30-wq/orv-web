import type { Metadata } from "next";
import { withPageOpenGraph } from "@/utils/pageOpenGraph";
import BeGoodClient from "./BeGoodClient";

export const metadata: Metadata = withPageOpenGraph({
  title: "Branding y Packaging para Be Good | Oscar Rendón Visual",
  description:
    "Proyecto de branding, identidad visual y diseño de empaques para Be Good, una marca de moda con propósito y presencia visual coherente.",
  alternates: {
    canonical: "https://www.oscarrendonvisual.com/portfolio/be-good/",
  },
});

const projectSchema = {
  "@context": "https://schema.org",
  "@type": "CreativeWork",
  "@id": "https://www.oscarrendonvisual.com/portfolio/be-good/#project",
  "name": "Branding y Packaging para Be Good",
  "description": "Proyecto de branding, identidad visual y diseño de empaques para Be Good, una marca de moda con propósito y presencia visual coherente.",
  "url": "https://www.oscarrendonvisual.com/portfolio/be-good/",
  "inLanguage": "es",
  "creator": {
    "@id": "https://www.oscarrendonvisual.com/#organization"
  }
};

export default function BeGoodPortfolioPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(projectSchema) }} />
      <BeGoodClient />
    </>
  );
}
