import { createFileRoute } from "@tanstack/react-router";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";
import { CalendarDays } from "lucide-react";
import { useEffect, useState } from "react";
import type { ReactElement } from "react";
import { CaptacoesSemana } from "@/components/dashboard/captacoes-semana";
import { PrazosHoje } from "@/components/dashboard/prazos-hoje";
import { PrazosSemana } from "@/components/dashboard/prazos-semana";
import { ProcessosFinalizados } from "@/components/dashboard/processos-finalizados";
import { Recebimentos } from "@/components/dashboard/recebimentos";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Início | JurisFlow" },
      {
        name: "description",
        content: "Prazos, captações, processos e recebimentos do seu escritório em um só lugar.",
      },
      { property: "og:title", content: "Início | JurisFlow" },
      {
        property: "og:description",
        content: "Acompanhe os prazos e os resultados do seu escritório com JurisFlow.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index(): ReactElement {
  const [date, setDate] = useState(new Date(2026, 11, 4));
  useEffect(() => {
    setDate(new Date());
    const timer = window.setInterval(() => {
      setDate(new Date());
    }, 60_000);
    return () => {
      window.clearInterval(timer);
    };
  }, []);
  return (
    <>
      <div className="page-heading">
        <div className="min-w-0">
          <div className="breadcrumb">
            Meu escritório <span>/</span> Início
          </div>
          <h1>Início</h1>
          <p className="page-subtitle">
            Bom dia, Dr(a). Advogado. Vamos cuidar do que importa hoje.
          </p>
        </div>
        <div className="current-date min-w-0">
          <CalendarDays size={15} className="shrink-0" />
          <span className="min-w-0">
            {format(date, "EEEE, dd 'de' MMMM 'de' yyyy", { locale: ptBR })}
          </span>
        </div>
      </div>
      <div className="dashboard-grid">
        <PrazosHoje date={date} />
        <PrazosSemana date={date} />
        <CaptacoesSemana />
        <ProcessosFinalizados />
        <Recebimentos date={date} />
      </div>
    </>
  );
}
