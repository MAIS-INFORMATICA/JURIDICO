import type {
  CaptacaoEtapa,
  CaptacaoFilters,
  LeadCaptacao,
} from "@/features/captacao/types";
import type { MetricStripItem } from "@/features/shared/components/metric-strip";
import type { DemoOfficeId } from "@/features/shared/types";

const BRL_FORMATTER = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });

export function formatCaptacaoCurrency(value: number): string {
  return BRL_FORMATTER.format(value);
}

const NEXT_STAGE_MAP: Record<CaptacaoEtapa, CaptacaoEtapa | null> = {
  "Novo contato": "Triagem",
  Triagem: "Proposta",
  Proposta: "Convertido",
  Convertido: null,
};

export function getNextCaptacaoStage(stage: CaptacaoEtapa): CaptacaoEtapa | null {
  return NEXT_STAGE_MAP[stage];
}

export function filterCaptacaoLeads(
  leads: ReadonlyArray<LeadCaptacao>,
  officeId: DemoOfficeId,
  filters: CaptacaoFilters,
): Array<LeadCaptacao> {
  const normalizedQuery = filters.query.trim().toLowerCase();
  return leads.filter((lead) => {
    if (lead.officeId !== officeId) {
      return false;
    }
    if (filters.area !== "todas" && lead.area !== filters.area) {
      return false;
    }
    if (filters.channel !== "todos" && lead.channel !== filters.channel) {
      return false;
    }
    if (filters.stage !== "todas" && lead.stage !== filters.stage) {
      return false;
    }
    if (filters.urgency !== "todas" && lead.urgency !== filters.urgency) {
      return false;
    }
    if (normalizedQuery.length > 0) {
      return (
        lead.name.toLowerCase().includes(normalizedQuery) ||
        lead.subject.toLowerCase().includes(normalizedQuery) ||
        lead.city.toLowerCase().includes(normalizedQuery) ||
        lead.referredBy.toLowerCase().includes(normalizedQuery)
      );
    }
    return true;
  });
}

export function buildCaptacaoMetrics(leads: ReadonlyArray<LeadCaptacao>): Array<MetricStripItem> {
  const activeCount = leads.filter((lead) => lead.stage !== "Convertido").length;
  const triageCount = leads.filter((lead) => lead.stage === "Triagem").length;
  const convertedCount = leads.filter((lead) => lead.stage === "Convertido").length;
  const conversionRate = leads.length > 0 ? Math.round((convertedCount / leads.length) * 100) : 0;
  const totalEstimated = leads.reduce((sum, lead) => sum + lead.estimatedValue, 0);

  return [
    { id: "leads-ativos", label: "Leads ativos", value: String(activeCount), tone: "default" },
    { id: "triagens-semana", label: "Triagens da semana", value: String(triageCount), tone: "gold" },
    {
      id: "taxa-conversao",
      label: "Taxa de conversão fictícia",
      value: `${conversionRate}%`,
      hint: `${convertedCount} de ${leads.length} convertidas`,
      tone: "success",
    },
    {
      id: "potencial-estimado",
      label: "Potencial estimado fictício",
      value: formatCaptacaoCurrency(totalEstimated),
      tone: "default",
    },
  ];
}
