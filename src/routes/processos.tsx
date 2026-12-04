import { createFileRoute } from "@tanstack/react-router";
import type { ReactElement } from "react";
import { z } from "zod";
import { ProcessosPage } from "@/features/processos/processos-page";

const processosSearchSchema = z.object({
  cliente: z.string().optional(),
  processo: z.string().optional(),
});

function ProcessosRouteComponent(): ReactElement {
  const search = Route.useSearch();
  const navigate = Route.useNavigate();

  return (
    <ProcessosPage
      initialClientId={search.cliente}
      initialProcessId={search.processo}
      onClearRouteSearch={() => {
        void navigate({ to: "/processos", search: {} });
      }}
    />
  );
}

export const Route = createFileRoute("/processos")({
  validateSearch: processosSearchSchema,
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
  component: ProcessosRouteComponent,
});
