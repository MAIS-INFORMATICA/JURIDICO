import type { ContractAnalysis } from "@/features/analise-contratos/types";

export const TOCANTINS_CONTRACT_ANALYSES: ReadonlyArray<ContractAnalysis> = [
  {
    id: "ctr-005",
    officeId: "nucleo-tocantins",
    contractCode: "CCB-2026-7721",
    clientName: "Raimundo Nonato Aires",
    bankName: "Banco Cerrado Norte (fictício)",
    modality: "Consignado",
    appliedMonthlyRate: 2.95,
    referenceMonthlyRate: 1.72,
<<<<<<< HEAD
    cetMonthlyRate: 3.31,
=======
>>>>>>> feat/estrutura-e-telas-front
    financedAmountBrl: 28_000,
    revisionPotentialBrl: 9870,
    installmentsTotal: 84,
    installmentsPaid: 22,
<<<<<<< HEAD
    installmentValueBrl: 892.4,
    contractDate: "18/02/2025",
    amortizationSystem: "Price",
    responsible: "Dra. Beatriz Miranda",
=======
>>>>>>> feat/estrutura-e-telas-front
    risk: "Alto",
    analyzedAt: "04/12/2026",
    note: "Contrato vinculado a benefício rural com seguro prestamista não solicitado.",
    clauses: [
      {
        id: "cl-005-a",
        title: "Seguro prestamista embutido (venda casada)",
        attention: "Crítico",
        summary: "Prêmio parcelado embutido no principal financiado sem autorização expressa.",
        estimatedImpactBrl: 4120,
      },
      {
        id: "cl-005-b",
        title: "Diferença de taxa sobre referência fictícia",
        attention: "Crítico",
        summary: "Diferença de 1,23 p.p. ao mês em simulação de recálculo simples.",
        estimatedImpactBrl: 5750,
      },
    ],
  },
  {
    id: "ctr-006",
    officeId: "nucleo-tocantins",
    contractCode: "VEI-2026-3095",
    clientName: "Francisca das Chagas Mota",
    bankName: "Financeira Araguaia (fictícia)",
    modality: "Veículo",
    appliedMonthlyRate: 2.1,
    referenceMonthlyRate: 1.88,
<<<<<<< HEAD
    cetMonthlyRate: 2.42,
=======
>>>>>>> feat/estrutura-e-telas-front
    financedAmountBrl: 38_500,
    revisionPotentialBrl: 3490,
    installmentsTotal: 48,
    installmentsPaid: 11,
<<<<<<< HEAD
    installmentValueBrl: 1248.75,
    contractDate: "09/01/2026",
    amortizationSystem: "SAC",
    responsible: "Dr. Tiago Carvalho",
=======
>>>>>>> feat/estrutura-e-telas-front
    risk: "Médio",
    analyzedAt: "02/12/2026",
    note: "Tarifa de cadastro e serviços de terceiros sinalizados para conferência.",
    clauses: [
      {
        id: "cl-006-a",
        title: "Tarifa de cadastro e serviços de terceiros",
        attention: "Moderado",
        summary: "Encargo inicial sem discriminação objetiva dos serviços prestados.",
        estimatedImpactBrl: 3490,
      },
    ],
  },
];
