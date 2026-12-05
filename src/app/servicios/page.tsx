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

export default function ServiciosPage() {
  return (
    <>
      <Header />
      <ServiciosIndexClient />
      <Footer />
    </>
  );
}
