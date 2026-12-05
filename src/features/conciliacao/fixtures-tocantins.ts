import type { AgreementRecord } from "@/features/conciliacao/types";

export const TOCANTINS_AGREEMENTS: ReadonlyArray<AgreementRecord> = [
  {
    id: "agr-nt-1",
    officeId: "nucleo-tocantins",
    clientName: "Raimundo Nonato Pereira",
    processNumber: "0000101-62.2026.4.01.4300",
    opposingParty: "Instituto Previdenciário Nacional (simulação)",
    area: "Direito previdenciário",
    status: "Em negociação",
    claimedAmount: 41_000,
    currentOfferAmount: 34_200,
<<<<<<< HEAD
    modality: "Videoconferência",
    mediatorOrChamber: "CEJUSC Palmas TRF1 — Mediador Sérgio Lima",
    locationOrRoom: "Sala Virtual TRF1-TO",
    nextHearingLabel: "19/12/2026 · 10:00 (CEJUSC Palmas)",
    installmentsCount: 1,
    paymentDueDate: "30/01/2027",
    attorneyFeesPercent: 30,
    responsible: "Dr. Lucas Andrade",
    agreementSummary: "Composição sobre 85% dos atrasados calculados e implantação imediata.",
=======
    nextHearingLabel: "19/12/2026 · 10:00 (CEJUSC Palmas)",
>>>>>>> feat/estrutura-e-telas-front
    history: [
      {
        id: "rnd-nt-1",
        dateLabel: "03/12/2026 · 14:00",
        author: "Conciliador",
        amount: 34_200,
<<<<<<< HEAD
        installmentCondition: "Parcela única via RPV",
=======
>>>>>>> feat/estrutura-e-telas-front
        notes: "Sugestão de pagamento de 85% dos valores calculados.",
        resultingStatus: "Em negociação",
      },
    ],
  },
  {
    id: "agr-nt-2",
    officeId: "nucleo-tocantins",
    clientName: "Tereza Cristina Borges",
    processNumber: "0000202-02.2026.4.01.4300",
    opposingParty: "Instituto Previdenciário Nacional (simulação)",
    area: "Direito previdenciário",
    status: "Acordo homologado",
    claimedAmount: 29_500,
    currentOfferAmount: 26_100,
<<<<<<< HEAD
    modality: "Presencial",
    mediatorOrChamber: "CEJUSC Justiça Federal Palmas",
    locationOrRoom: "Sala de Conciliação 03",
    nextHearingLabel: "Homologado em 01/12/2026",
    installmentsCount: 1,
    paymentDueDate: "10/01/2027",
    attorneyFeesPercent: 30,
    responsible: "Dra. Beatriz Nogueira",
    agreementSummary: "Acordo homologado com reconhecimento integral do período rural.",
=======
    nextHearingLabel: "Homologado em 01/12/2026",
>>>>>>> feat/estrutura-e-telas-front
    history: [
      {
        id: "rnd-nt-2",
        dateLabel: "01/12/2026 · 11:20",
        author: "Conciliador",
        amount: 26_100,
<<<<<<< HEAD
        installmentCondition: "Parcela única em até 60 dias",
=======
>>>>>>> feat/estrutura-e-telas-front
        notes: "Acordo previdenciário homologado em simulação.",
        resultingStatus: "Acordo homologado",
      },
    ],
  },
  {
    id: "agr-nt-3",
    officeId: "nucleo-tocantins",
    clientName: "Gilmar Soares Pinto",
    processNumber: "0000303-76.2026.8.27.0001",
    opposingParty: "Banco Cerrado S.A. (fictício)",
    area: "Direito bancário",
    status: "Proposta enviada",
    claimedAmount: 18_000,
    currentOfferAmount: 14_400,
<<<<<<< HEAD
    modality: "Extrajudicial",
    mediatorOrChamber: "Plataforma Consumidor / Mesa Direta TJTO",
    locationOrRoom: "Atendimento Digital 01",
    nextHearingLabel: "22/12/2026 · 15:30 (TJTO)",
    installmentsCount: 3,
    paymentDueDate: "05/02/2027",
    attorneyFeesPercent: 25,
    responsible: "Dr. Lucas Andrade",
    agreementSummary: "Devolução em 3 parcelas mensais e cancelamento de seguro prestamista.",
=======
    nextHearingLabel: "22/12/2026 · 15:30 (TJTO)",
>>>>>>> feat/estrutura-e-telas-front
    history: [
      {
        id: "rnd-nt-3",
        dateLabel: "04/12/2026 · 09:05",
        author: "Escritório",
        amount: 14_400,
<<<<<<< HEAD
        installmentCondition: "3x mensais de R$ 4.800,00",
=======
>>>>>>> feat/estrutura-e-telas-front
        notes: "Proposta de revisão de parcelas consignadas.",
        resultingStatus: "Proposta enviada",
      },
    ],
  },
];
