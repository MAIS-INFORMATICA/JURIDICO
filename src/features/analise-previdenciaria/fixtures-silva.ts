import type { PrevAnalysis } from "@/features/analise-previdenciaria/types";

export const SILVA_PREV_ANALYSES: ReadonlyArray<PrevAnalysis> = [
  {
    id: "prev-001",
    officeId: "silva-associados",
    protocolCode: "PREV-2026-1102",
    insuredName: "João Carlos de Oliveira",
    maskedCpf: "***.218.409-**",
<<<<<<< HEAD
    birthDate: "14/03/1961",
    ageYears: 65,
    gender: "Masculino",
    nitPis: "124.58012.33-9",
=======
>>>>>>> feat/estrutura-e-telas-front
    species: "Tempo de Contribuição",
    status: "Apto à concessão",
    contributionYears: 35,
    contributionMonths: 4,
    carenciaMonths: 412,
    estimatedRmiBrl: 4890,
    simulatedDer: "04/12/2026",
<<<<<<< HEAD
    dibSimulated: "04/12/2026",
    specialActivityTime: "Não aplicável",
    responsible: "Dra. Camila Duarte",
=======
>>>>>>> feat/estrutura-e-telas-front
    note: "Tempo completo apurado em simulação após cômputo de vínculo em CTPS.",
    checklist: [
      { id: "d-1a", label: "CNIS atualizado", required: true, checked: true },
      { id: "d-1b", label: "CTPS digitalizada", required: true, checked: true },
      { id: "d-1c", label: "Documento de identificação e CPF", required: true, checked: true },
      { id: "d-1d", label: "Comprovante de residência", required: false, checked: true },
    ],
    rules: [
      {
        id: "r-1a",
        ruleName: "Transição por pontos (simulada)",
        requirement: "102 pontos + 35a contribuição",
        simulatedSituation: "103 pontos atingidos",
        eligible: true,
      },
      {
        id: "r-1b",
        ruleName: "Pedágio 50% (simulada)",
        requirement: "35a + adicional de 50%",
        simulatedSituation: "Requisito superado em 4m",
        eligible: true,
      },
    ],
  },
  {
    id: "prev-002",
    officeId: "silva-associados",
    protocolCode: "PREV-2026-1148",
    insuredName: "José Roberto Lima",
    maskedCpf: "***.745.120-**",
<<<<<<< HEAD
    birthDate: "22/07/1965",
    ageYears: 61,
    gender: "Masculino",
    nitPis: "128.90411.72-4",
=======
>>>>>>> feat/estrutura-e-telas-front
    species: "Especial",
    status: "Pendência documental",
    contributionYears: 26,
    contributionMonths: 2,
    carenciaMonths: 314,
    estimatedRmiBrl: 5420,
    simulatedDer: "02/12/2026",
<<<<<<< HEAD
    dibSimulated: "15/12/2026",
    specialActivityTime: "18a 6m (ruído e químico)",
    responsible: "Dra. Camila Duarte",
=======
>>>>>>> feat/estrutura-e-telas-front
    note: "Aguardando entrega de PPP retificado para período exposto a agente nocivo.",
    checklist: [
      { id: "d-2a", label: "CNIS atualizado", required: true, checked: true },
      { id: "d-2b", label: "CTPS física integral", required: true, checked: true },
      { id: "d-2c", label: "PPP retificado (2012-2019)", required: true, checked: false },
      { id: "d-2d", label: "LTCAT complementar", required: false, checked: false },
    ],
    rules: [
      {
        id: "r-2a",
        ruleName: "Aposentadoria Especial 25 anos (simulada)",
        requirement: "25a exposição + 86 pontos",
        simulatedSituation: "87 pontos com PPP pendente",
        eligible: false,
      },
      {
        id: "r-2b",
        ruleName: "Conversão especial + comum (simulada)",
        requirement: "35a equivalentes até 2019",
        simulatedSituation: "33a 8m apurados sem PPP",
        eligible: false,
      },
    ],
  },
  {
    id: "prev-003",
    officeId: "silva-associados",
    protocolCode: "PREV-2026-1190",
    insuredName: "Carlos Eduardo Souza",
    maskedCpf: "***.903.551-**",
<<<<<<< HEAD
    birthDate: "09/11/1978",
    ageYears: 48,
    gender: "Masculino",
    nitPis: "131.22489.05-1",
    nbNumber: "31/644.129.880-2",
=======
>>>>>>> feat/estrutura-e-telas-front
    species: "Auxílio-Doença",
    status: "Indeferido / Recurso",
    contributionYears: 14,
    contributionMonths: 7,
    carenciaMonths: 175,
    estimatedRmiBrl: 2680,
    simulatedDer: "28/11/2026",
<<<<<<< HEAD
    dibSimulated: "28/11/2026",
    specialActivityTime: "Não aplicável",
    responsible: "Dra. Helena Vasconcelos",
=======
>>>>>>> feat/estrutura-e-telas-front
    note: "Recurso administrativo em preparação com juntada de laudo ortopédico.",
    checklist: [
      { id: "d-3a", label: "CNIS atualizado", required: true, checked: true },
      { id: "d-3b", label: "Laudo médico com CID e prazo", required: true, checked: true },
      { id: "d-3c", label: "Exames de imagem recentes", required: true, checked: false },
      { id: "d-3d", label: "Carta de indeferimento administrativo", required: true, checked: true },
    ],
    rules: [
      {
        id: "r-3a",
        ruleName: "Incapacidade temporária (simulada)",
        requirement: "12 meses carência + incapacidade > 15d",
        simulatedSituation: "Carência cumprida; perícia contestada",
        eligible: true,
      },
    ],
  },
];
