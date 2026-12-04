import type {
  AgreementRecord,
  ConciliacaoFilters,
  ConciliacaoStatus,
  NewProposalInput,
  ProposalAuthor,
  ProposalRound,
} from "@/features/conciliacao/types";
import type { MetricStripItem } from "@/features/shared/components/metric-strip";
import type { AreaJuridica, DemoOfficeId } from "@/features/shared/types";

export const CONCILIACAO_AREAS: ReadonlyArray<AreaJuridica> = [
  "Direito bancário",
  "Direito previdenciário",
];

export const CONCILIACAO_STATUSES: ReadonlyArray<ConciliacaoStatus> = [
  "Em negociação",
  "Proposta enviada",
  "Acordo homologado",
  "Sem acordo",
];

export const PROPOSAL_AUTHORS: ReadonlyArray<ProposalAuthor> = [
  "Escritório",
  "Parte contrária",
  "Conciliador",
];

export const DEFAULT_CONCILIACAO_FILTERS: ConciliacaoFilters = {
  query: "",
  area: "todas",
  status: "todos",
};

const CURRENCY_BRL = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });

export function formatConciliacaoCurrency(value: number): string {
  return CURRENCY_BRL.format(value);
}

export function appendProposalInMemory(
  agreements: ReadonlyArray<AgreementRecord>,
  agreementId: string,
  input: NewProposalInput,
): Array<AgreementRecord> {
  const newRound: ProposalRound = {
    id: `rnd-mem-${Date.now()}`,
    dateLabel: "Agora (em memória)",
    author: input.author,
    amount: input.amount,
    notes: input.notes,
    resultingStatus: input.resultingStatus,
  };
  return agreements.map((item) => {
    if (item.id !== agreementId) {
      return item;
    }
    return {
      ...item,
      status: input.resultingStatus,
      currentOfferAmount: input.amount,
      history: [...item.history, newRound],
    };
  });
}

export function filterAgreements(
  agreements: ReadonlyArray<AgreementRecord>,
  officeId: DemoOfficeId,
  filters: ConciliacaoFilters,
): Array<AgreementRecord> {
  const normalizedQuery = filters.query.trim().toLowerCase();
  return agreements.filter((agreement) => {
    if (agreement.officeId !== officeId) {
      return false;
    }
    if (filters.area !== "todas" && agreement.area !== filters.area) {
      return false;
    }
    if (filters.status !== "todos" && agreement.status !== filters.status) {
      return false;
    }
    if (normalizedQuery.length > 0) {
      return (
        agreement.clientName.toLowerCase().includes(normalizedQuery) ||
        agreement.processNumber.toLowerCase().includes(normalizedQuery) ||
        agreement.opposingParty.toLowerCase().includes(normalizedQuery)
      );
    }
    return true;
  });
}

export function buildConciliacaoMetrics(
  agreements: ReadonlyArray<AgreementRecord>,
): Array<MetricStripItem> {
  const negotiatingCount = agreements.filter(
    (item) => item.status === "Em negociação" || item.status === "Proposta enviada",
  ).length;
  const approvedCount = agreements.filter((item) => item.status === "Acordo homologado").length;
  const closedCount = agreements.filter(
    (item) => item.status === "Acordo homologado" || item.status === "Sem acordo",
  ).length;
  const successRate = closedCount > 0 ? Math.round((approvedCount / closedCount) * 100) : 0;
  const negotiatedTotal = agreements
    .filter((item) => item.status !== "Sem acordo")
    .reduce((sum, item) => sum + item.currentOfferAmount, 0);

  return [
    { id: "em-negociacao", label: "Acordos em negociação", value: String(negotiatingCount), tone: "gold" },
    { id: "homologados", label: "Homologados", value: String(approvedCount), tone: "success" },
    {
      id: "valor-negociado",
      label: "Valor total negociado fictício",
      value: formatConciliacaoCurrency(negotiatedTotal),
      tone: "default",
    },
    {
      id: "taxa-exito",
      label: "Taxa de êxito fictícia",
      value: `${successRate}%`,
      hint: `${approvedCount} de ${closedCount} concluído(s)`,
      tone: "default",
    },
  ];
}
