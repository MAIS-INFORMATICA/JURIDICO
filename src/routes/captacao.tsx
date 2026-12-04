import { createFileRoute } from "@tanstack/react-router";
import { CaptacaoPage } from "@/features/captacao/captacao-page";

export const Route = createFileRoute("/captacao")({
  head: () => ({
    meta: [
      { title: "Captação | JurisFlow" },
      { name: "description", content: "Captação do escritório no JurisFlow." },
      { property: "og:title", content: "Captação | JurisFlow" },
      { property: "og:description", content: "Captação do escritório no JurisFlow." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: CaptacaoPage,
});
