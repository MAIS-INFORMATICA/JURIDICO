import { createFileRoute } from "@tanstack/react-router";
import { PageTitle } from "@/components/dashboard/placeholder";
export const Route = createFileRoute("/processos")({
  head: () => ({
    meta: [
      { title: "Processos | JurisFlow" },
      { name: "description", content: "Processos do escritório no JurisFlow." },
      { property: "og:title", content: "Processos | JurisFlow" },
      { property: "og:description", content: "Processos do escritório no JurisFlow." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: () => <PageTitle title="Processos" />,
});
