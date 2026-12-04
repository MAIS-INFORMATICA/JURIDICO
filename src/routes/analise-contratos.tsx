import { createFileRoute } from "@tanstack/react-router";
import { PageTitle } from "@/components/dashboard/placeholder";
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
  component: () => <PageTitle title="Análise de Contratos" />,
});
