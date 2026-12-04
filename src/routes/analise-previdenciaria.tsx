import { createFileRoute } from "@tanstack/react-router";
import { PageTitle } from "@/components/dashboard/placeholder";
export const Route = createFileRoute("/analise-previdenciaria")({
  head: () => ({
    meta: [
      { title: "Análise Previdenciária | JurisFlow" },
      { name: "description", content: "Análise Previdenciária do escritório no JurisFlow." },
      { property: "og:title", content: "Análise Previdenciária | JurisFlow" },
      { property: "og:description", content: "Análise Previdenciária do escritório no JurisFlow." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: () => <PageTitle title="Análise Previdenciária" />,
});
