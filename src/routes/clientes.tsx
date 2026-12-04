import { createFileRoute } from "@tanstack/react-router";
import { PageTitle } from "@/components/dashboard/placeholder";
export const Route = createFileRoute("/clientes")({
  head: () => ({
    meta: [
      { title: "Clientes | JurisFlow" },
      { name: "description", content: "Clientes do escritório no JurisFlow." },
      { property: "og:title", content: "Clientes | JurisFlow" },
      { property: "og:description", content: "Clientes do escritório no JurisFlow." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: () => <PageTitle title="Clientes" />,
});
