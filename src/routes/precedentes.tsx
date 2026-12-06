import { createFileRoute } from "@tanstack/react-router";
import { PrecedentesPage } from "@/features/precedentes/precedentes-page";

export const Route = createFileRoute("/precedentes")({
  head: () => ({
    meta: [
      { title: "Precedentes Qualificados STJ | JurisFlow" },
      { name: "description", content: "Catálogo público somente leitura de Precedentes Qualificados do STJ no JurisFlow." },
      { property: "og:title", content: "Precedentes Qualificados STJ | JurisFlow" },
      { property: "og:description", content: "Catálogo público somente leitura de Precedentes Qualificados do STJ no JurisFlow." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: PrecedentesPage,
});
