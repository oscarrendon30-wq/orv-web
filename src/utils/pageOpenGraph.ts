import type { Metadata } from "next";

type CanonicalPageMetadata = Metadata & {
  title: string;
  description: string;
  alternates: { canonical: string };
};

// Keep each page's social URL aligned with its canonical URL.
export function withPageOpenGraph(metadata: CanonicalPageMetadata): Metadata {
  return {
    ...metadata,
    openGraph: {
      title: metadata.title,
      description: metadata.description,
      url: metadata.alternates.canonical,
      siteName: "Oscar Rendón Visual",
      locale: "es_CO",
      type: "website",
      images: [
        {
          url: "/images/home/hero-oscar-rendon-home.webp",
          width: 1672,
          height: 941,
          alt: "Oscar Rendón - Diseñador Gráfico Senior en Pereira",
        },
      ],
    },
  };
}
