import { createFileRoute } from "@tanstack/react-router";
import type { ReactElement } from "react";
import { ClientesPage } from "@/features/clientes/clientes-page";

function ClientesRouteComponent(): ReactElement {
  return <ClientesPage />;
}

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
  component: ClientesRouteComponent,
});
