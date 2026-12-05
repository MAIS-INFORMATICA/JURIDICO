<<<<<<< HEAD
import { SILVA_AGREEMENTS_PRIMARY } from "@/features/conciliacao/fixtures-silva";
import { SILVA_AGREEMENTS_EXTRA } from "@/features/conciliacao/fixtures-silva-extra";
import { TOCANTINS_AGREEMENTS } from "@/features/conciliacao/fixtures-tocantins";
import type { AgreementRecord } from "@/features/conciliacao/types";

export const INITIAL_AGREEMENTS: ReadonlyArray<AgreementRecord> = [
  ...SILVA_AGREEMENTS_PRIMARY,
  ...SILVA_AGREEMENTS_EXTRA,
=======
import { TOCANTINS_AGREEMENTS } from "@/features/conciliacao/fixtures-tocantins";
import type { AgreementRecord } from "@/features/conciliacao/types";

const SILVA_AGREEMENTS: ReadonlyArray<AgreementRecord> = [
  {
    id: "agr-sa-1",
    officeId: "silva-associados",
    clientName: "Maria Aparecida Silva",
    processNumber: "1002345-67.2026.8.26.0100",
    opposingParty: "Banco Atlântico S.A. (fictício)",
    area: "Direito bancário",
    status: "Em negociação",
    claimedAmount: 32_000,
    currentOfferAmount: 21_500,
    nextHearingLabel: "18/12/2026 · 14:00 (CEJUSC)",
    history: [
      {
        id: "rnd-1",
        dateLabel: "02/12/2026 · 10:15",
        author: "Escritório",
        amount: 26_000,
        notes: "Proposta inicial para quitação de encargos abusivos.",
        resultingStatus: "Proposta enviada",
      },
      {
        id: "rnd-2",
        dateLabel: "04/12/2026 · 11:40",
        author: "Parte contrária",
        amount: 21_500,
        notes: "Contraproposta fictícia para pagamento em parcela única.",
        resultingStatus: "Em negociação",
      },
    ],
  },
  {
    id: "agr-sa-2",
    officeId: "silva-associados",
    clientName: "João Carlos de Oliveira",
    processNumber: "5001234-89.2026.4.03.6100",
    opposingParty: "Instituto Previdenciário Nacional (simulação)",
    area: "Direito previdenciário",
    status: "Proposta enviada",
    claimedAmount: 48_000,
    currentOfferAmount: 39_600,
    nextHearingLabel: "21/12/2026 · 09:30 (JEF)",
    history: [
      {
        id: "rnd-3",
        dateLabel: "01/12/2026 · 15:00",
        author: "Escritório",
        amount: 39_600,
        notes: "Cálculo demonstrativo de atrasados enviado em mesa virtual.",
        resultingStatus: "Proposta enviada",
      },
    ],
  },
  {
    id: "agr-sa-3",
    officeId: "silva-associados",
    clientName: "Ana Paula Santos",
    processNumber: "1005678-12.2026.8.26.0100",
    opposingParty: "Financeira Horizonte Ltda. (fictício)",
    area: "Direito bancário",
    status: "Acordo homologado",
    claimedAmount: 19_400,
    currentOfferAmount: 16_800,
    nextHearingLabel: "Homologado em 28/11/2026",
    history: [
      {
        id: "rnd-4",
        dateLabel: "25/11/2026 · 09:30",
        author: "Parte contrária",
        amount: 15_000,
        notes: "Oferta inicial em audiência preliminar.",
        resultingStatus: "Em negociação",
      },
      {
        id: "rnd-5",
        dateLabel: "28/11/2026 · 16:10",
        author: "Conciliador",
        amount: 16_800,
        notes: "Termo consensual homologado em simulação sem ônus.",
        resultingStatus: "Acordo homologado",
      },
    ],
  },
  {
    id: "agr-sa-4",
    officeId: "silva-associados",
    clientName: "Fernanda Costa",
    processNumber: "1007890-34.2026.8.26.0100",
    opposingParty: "CrediSul Cartões S.A. (fictício)",
    area: "Direito bancário",
    status: "Sem acordo",
    claimedAmount: 24_900,
    currentOfferAmount: 9500,
    nextHearingLabel: "Encerrada sem composição",
    history: [
      {
        id: "rnd-6",
        dateLabel: "29/11/2026 · 13:20",
        author: "Parte contrária",
        amount: 9500,
        notes: "Valor abaixo do piso definido pelo cliente fictício.",
        resultingStatus: "Sem acordo",
      },
    ],
  },
];

export const INITIAL_AGREEMENTS: ReadonlyArray<AgreementRecord> = [
  ...SILVA_AGREEMENTS,
>>>>>>> feat/estrutura-e-telas-front
  ...TOCANTINS_AGREEMENTS,
];
