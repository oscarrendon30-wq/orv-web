"use client";

import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

const PROJECT_SERVICES: Record<string, { slug: string; es: string; en: string }[]> = {
  "be-good": [{ slug: "branding-identidad-visual", es: "Branding e identidad visual", en: "Branding and visual identity" }, { slug: "empaques-etiquetas", es: "Diseño de empaques y etiquetas", en: "Packaging and label design" }],
  monreve: [{ slug: "branding-identidad-visual", es: "Branding e identidad visual", en: "Branding and visual identity" }, { slug: "diseno-web", es: "Diseño web", en: "Web design" }, { slug: "diseno-redes-sociales", es: "Diseño para redes sociales", en: "Social media design" }],
  mei: [{ slug: "branding-identidad-visual", es: "Branding e identidad visual", en: "Branding and visual identity" }, { slug: "diseno-redes-sociales", es: "Diseño para redes sociales", en: "Social media design" }],
  editorial: [{ slug: "diseno-editorial", es: "Diseño editorial y diagramación", en: "Editorial design and layout" }],
  "dental-techniques": [{ slug: "branding-identidad-visual", es: "Branding e identidad visual", en: "Branding and visual identity" }, { slug: "diseno-web", es: "Diseño web", en: "Web design" }],
  "ancla-salud": [{ slug: "branding-identidad-visual", es: "Branding e identidad visual", en: "Branding and visual identity" }, { slug: "diseno-web", es: "Diseño web", en: "Web design" }],
  computienda: [{ slug: "branding-identidad-visual", es: "Branding e identidad visual", en: "Branding and visual identity" }],
};

const PROJECTS_ORDER = [
  "be-good",
  "monreve",
  "mei",
  "editorial",
  "dental-techniques",
  "ancla-salud",
  "computienda"
];

interface ProjectNavigationProps {
  currentProject: string;
}

export default function ProjectNavigation({ currentProject }: ProjectNavigationProps) {
  const { t, language } = useLanguage();
  
  const currentIndex = PROJECTS_ORDER.indexOf(currentProject);
  const nextIndex = currentIndex === -1 || currentIndex === PROJECTS_ORDER.length - 1 ? 0 : currentIndex + 1;
  const nextProject = PROJECTS_ORDER[nextIndex];

  const services = PROJECT_SERVICES[currentProject] ?? [];

  return (
    <div className="w-full">
      {services.length > 0 && (
        <nav aria-label={language === "en" ? "Related services" : "Servicios relacionados"} className="mb-8 text-center">
          <p className="text-white/80 text-sm font-semibold mb-4">{language === "en" ? "Explore the services behind this project" : "Conoce los servicios de este proyecto"}</p>
          <div className="flex flex-wrap justify-center gap-3">
            {services.map((service) => (
              <Link key={service.slug} href={`/servicios/${service.slug}/`} className="rounded-full border border-white/20 px-4 py-2 text-sm text-white hover:border-[#00A3FF] hover:text-[#00A3FF] transition-colors">{language === "en" ? service.en : service.es}</Link>
            ))}
          </div>
        </nav>
      )}
    <div className="w-full flex flex-col sm:flex-row items-center justify-between gap-8 pt-8 border-t border-white/10">
      <Link
        href="/#portafolio"
        className="inline-flex items-center gap-3 text-white/50 hover:text-white transition-colors font-sans text-xs font-bold tracking-[0.2em] uppercase group"
      >
        <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
        {t("portfolio.nav.back_to_portfolio") || "Volver al portafolio"}
      </Link>
      
      <Link
        href={`/portfolio/${nextProject}/`}
        className="inline-flex items-center gap-3 text-white/50 hover:text-[#00A3FF] transition-colors font-sans text-xs font-bold tracking-[0.2em] uppercase group"
      >
        {t("portfolio.nav.next_project") || "Siguiente proyecto"}
        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
      </Link>
    </div>
    </div>
  );
}
