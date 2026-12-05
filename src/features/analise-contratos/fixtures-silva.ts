import type { ContractAnalysis } from "@/features/analise-contratos/types";

export const SILVA_CONTRACT_ANALYSES: ReadonlyArray<ContractAnalysis> = [
  {
    id: "ctr-001",
    officeId: "silva-associados",
    contractCode: "CCB-2026-4410",
    clientName: "Maria Aparecida Silva",
    bankName: "Banco Auriverde S.A. (fictício)",
    modality: "Consignado",
    appliedMonthlyRate: 2.85,
    referenceMonthlyRate: 1.72,
<<<<<<< HEAD
    cetMonthlyRate: 3.18,
=======
>>>>>>> feat/estrutura-e-telas-front
    financedAmountBrl: 42_000,
    revisionPotentialBrl: 14_820,
    installmentsTotal: 72,
    installmentsPaid: 28,
<<<<<<< HEAD
    installmentValueBrl: 1290.5,
    contractDate: "12/08/2024",
    amortizationSystem: "Price",
    responsible: "Dra. Helena Vasconcelos",
=======
>>>>>>> feat/estrutura-e-telas-front
    risk: "Alto",
    analyzedAt: "04/12/2026",
    note: "Taxa mensal 65% acima da referência fictícia de mercado para consignado INSS.",
    clauses: [
      {
        id: "cl-001-a",
        title: "Seguro prestamista embutido (venda casada)",
        attention: "Crítico",
        summary: "Adesão automática sem opção destacada de recusa pelo consumidor.",
        estimatedImpactBrl: 3420,
      },
      {
        id: "cl-001-b",
        title: "Juros capitalizados com anatocismo mensal",
        attention: "Crítico",
        summary: "Divergência entre taxa nominal informada e CET simulado nas parcelas.",
        estimatedImpactBrl: 10_200,
      },
      {
        id: "cl-001-c",
        title: "Tarifa de cadastro administrativa",
        attention: "Moderado",
        summary: "Cobrança duplicada em operação de refinanciamento interno fictício.",
        estimatedImpactBrl: 1200,
      },
    ],
  },
  {
    id: "ctr-002",
    officeId: "silva-associados",
    contractCode: "RMC-2025-8832",
    clientName: "Ana Paula Santos",
    bankName: "Banco Meridional Digital (fictício)",
    modality: "Cartão RMC",
    appliedMonthlyRate: 5.4,
    referenceMonthlyRate: 2.35,
<<<<<<< HEAD
    cetMonthlyRate: 5.95,
=======
>>>>>>> feat/estrutura-e-telas-front
    financedAmountBrl: 18_500,
    revisionPotentialBrl: 11_450,
    installmentsTotal: 60,
    installmentsPaid: 34,
<<<<<<< HEAD
    installmentValueBrl: 745.8,
    contractDate: "19/02/2024",
    amortizationSystem: "Simples",
    responsible: "Dra. Helena Vasconcelos",
=======
>>>>>>> feat/estrutura-e-telas-front
    risk: "Alto",
    analyzedAt: "03/12/2026",
    note: "Reserva de margem consignável operada como empréstimo rotativo contínuo.",
    clauses: [
      {
        id: "cl-002-a",
        title: "Desconto mínimo perpétuo sem amortização clara",
        attention: "Crítico",
        summary: "Faturas simuladas indicam quitação apenas de encargos rotativos.",
        estimatedImpactBrl: 9650,
      },
      {
        id: "cl-002-b",
        title: "Anuidade e taxa de emissão de plástico",
        attention: "Moderado",
        summary: "Encargo acessório sem comprovação de desbloqueio ou uso em compras.",
        estimatedImpactBrl: 1800,
      },
    ],
  },
<<<<<<< HEAD
=======
  {
    id: "ctr-003",
    officeId: "silva-associados",
    contractCode: "VEI-2025-1904",
    clientName: "Fernanda Costa",
    bankName: "Financeira Sulcred (fictícia)",
    modality: "Veículo",
    appliedMonthlyRate: 2.25,
    referenceMonthlyRate: 1.88,
    financedAmountBrl: 64_000,
    revisionPotentialBrl: 6340,
    installmentsTotal: 48,
    installmentsPaid: 19,
    risk: "Médio",
    analyzedAt: "02/12/2026",
    note: "Sobretaxa moderada acompanhada de tarifas acessórias de avaliação de bem.",
    clauses: [
      {
        id: "cl-003-a",
        title: "Tarifa de avaliação de bem sem laudo anexo",
        attention: "Moderado",
        summary: "Valor cobrado no ato da contratação sem documento técnico correspondente.",
        estimatedImpactBrl: 2140,
      },
      {
        id: "cl-003-b",
        title: "Tarifa de registro de gravame",
        attention: "Informativo",
        summary: "Cobrança compatível com faixa média simulada, requer conferência de guia.",
        estimatedImpactBrl: 950,
      },
    ],
  },
  {
    id: "ctr-004",
    officeId: "silva-associados",
    contractCode: "GIRO-2026-0711",
    clientName: "Lucia Helena Pereira",
    bankName: "Cooperativa Crédito Paulista (fictícia)",
    modality: "Capital de giro",
    appliedMonthlyRate: 1.92,
    referenceMonthlyRate: 1.85,
    financedAmountBrl: 95_000,
    revisionPotentialBrl: 2180,
    installmentsTotal: 36,
    installmentsPaid: 14,
    risk: "Baixo",
    analyzedAt: "01/12/2026",
    note: "Taxa próxima à referência fictícia; atenção pontual apenas à comissão de abertura.",
    clauses: [
      {
        id: "cl-004-a",
        title: "Comissão de abertura de crédito PJ",
        attention: "Informativo",
        summary: "Cláusula padrão em linha empresarial, com margem reduzida para revisão.",
        estimatedImpactBrl: 2180,
      },
    ],
  },
>>>>>>> feat/estrutura-e-telas-front
];
