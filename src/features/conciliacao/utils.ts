import type {
<<<<<<< HEAD
  AgreementFinancialBreakdown,
  AgreementRecord,
  ConciliacaoFilters,
  InstallmentSimulation,
} from "@/features/conciliacao/types";
import type { MetricStripItem } from "@/features/shared/components/metric-strip";
import type { DemoOfficeId } from "@/features/shared/types";
=======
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
>>>>>>> feat/estrutura-e-telas-front

const CURRENCY_BRL = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });

export function formatConciliacaoCurrency(value: number): string {
  return CURRENCY_BRL.format(value);
}

<<<<<<< HEAD
export function calculateAgreementBreakdown(
  claimedAmount: number,
  currentOfferAmount: number,
  attorneyFeesPercent: number,
): AgreementFinancialBreakdown {
  const safePercent = Math.min(100, Math.max(0, attorneyFeesPercent));
  const recoveryPercent =
    claimedAmount > 0 ? Math.round((currentOfferAmount / claimedAmount) * 1000) / 10 : 0;
  const attorneyFeesAmount = Math.round(currentOfferAmount * (safePercent / 100) * 100) / 100;
  const clientNetAmount = Math.max(
    0,
    Math.round((currentOfferAmount - attorneyFeesAmount) * 100) / 100,
  );
  return {
    recoveryPercent,
    attorneyFeesAmount,
    clientNetAmount,
  };
}

export function formatRecoveryPercent(value: number): string {
  return `${value.toFixed(1).replaceAll(".", ",")}%`;
}

export function simulateAgreementInstallment(
  offerAmount: number,
  installmentsCount: number,
  attorneyFeesPercent: number,
): InstallmentSimulation {
  const safeOffer = Math.max(0, offerAmount);
  const safeInstallments = Math.min(36, Math.max(1, Math.round(installmentsCount)));
  const safeFeesPercent = Math.min(35, Math.max(10, attorneyFeesPercent));
  const monthlyInstallmentAmount = Math.round((safeOffer / safeInstallments) * 100) / 100;
  const attorneyFeesAmount = Math.round(safeOffer * (safeFeesPercent / 100) * 100) / 100;
  const clientNetAmount = Math.max(0, Math.round((safeOffer - attorneyFeesAmount) * 100) / 100);
  return {
    installmentsCount: safeInstallments,
    attorneyFeesPercent: safeFeesPercent,
    monthlyInstallmentAmount,
    attorneyFeesAmount,
    clientNetAmount,
  };
=======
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
>>>>>>> feat/estrutura-e-telas-front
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
