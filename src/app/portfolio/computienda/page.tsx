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

export default function CompuTiendaPortfolioPage() {
  return <CompuTiendaClient />;
}
