import { createFileRoute } from "@tanstack/react-router";
import { AnaliseContratosPage } from "@/features/analise-contratos/analise-contratos-page";

export const Route = createFileRoute("/analise-contratos")({
  head: () => ({
    meta: [
      { title: "Análise de Contratos | JurisFlow" },
      { name: "description", content: "Análise de Contratos do escritório no JurisFlow." },
      { property: "og:title", content: "Análise de Contratos | JurisFlow" },
      { property: "og:description", content: "Análise de Contratos do escritório no JurisFlow." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AnaliseContratosPage,
});
