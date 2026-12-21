import type { Metadata } from "next";
import { withPageOpenGraph } from "@/utils/pageOpenGraph";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Authority from "@/components/Authority";
import InteractiveServices from "@/components/InteractiveServices";
import TransitionBand from "@/components/TransitionBand";
import Portfolio from "@/components/Portfolio";
import Cases from "@/components/Cases";
import Reviews from "@/components/Reviews";
import Process from "@/components/Process";
import About from "@/components/About";
import Faq from "@/components/Faq";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export const metadata: Metadata = withPageOpenGraph({
  title: "Oscar Rendón Visual | Diseñador Gráfico en Pereira",
  description:
    "Oscar Rendón Visual: diseñador gráfico en Pereira y Dosquebradas. Branding, identidad visual, diseño editorial, web y redes sociales, con 30 años de experiencia. Consulta tu proyecto.",
  alternates: {
    canonical: "https://www.oscarrendonvisual.com/",
  },
});

export default function Home() {
  return (
    <>
      {/* Header Navigation */}
      <Header />

      {/* Main Page Layout */}
      <main className="flex-grow">
        {/* 1. Hero Principal */}
        <Hero />

        {/* 2. Servicios / Especialidades */}
        <InteractiveServices />

        {/* 2.5 Banda de Transición Editorial */}
        <TransitionBand />

        {/* 3. Bloque de Autoridad */}
        <Authority />

        {/* 4. Portafolio Visual de Proyectos */}
        <Portfolio />

        {/* 5. Casos de Estudio Destacados */}
        <Cases />

        {/* 6. Reseñas verificadas / Prueba Social */}
        <Reviews />

        {/* 7. Proceso de Trabajo / Metodología */}
        <Process />

        {/* 8. Sobre Mí / Biografía */}
        <About />

        {/* 9. Preguntas Frecuentes (FAQ) */}
        <Faq />

        {/* 10. Contacto y Formularios */}
        <Contact />
      </main>

      {/* Footer Profesional */}
      <Footer />
    </>
  );
}
