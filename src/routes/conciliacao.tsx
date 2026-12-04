import { createFileRoute } from "@tanstack/react-router";
import { ConciliacaoPage } from "@/features/conciliacao/conciliacao-page";

export const Route = createFileRoute("/conciliacao")({
  head: () => ({
    meta: [
      { title: "Conciliação | JurisFlow" },
      { name: "description", content: "Conciliação do escritório no JurisFlow." },
      { property: "og:title", content: "Conciliação | JurisFlow" },
      { property: "og:description", content: "Conciliação do escritório no JurisFlow." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ConciliacaoPage,
});
