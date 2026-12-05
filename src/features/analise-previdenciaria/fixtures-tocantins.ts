import type { PrevAnalysis } from "@/features/analise-previdenciaria/types";

export const TOCANTINS_PREV_ANALYSES: ReadonlyArray<PrevAnalysis> = [
  {
    id: "prev-004",
    officeId: "nucleo-tocantins",
    protocolCode: "PREV-2026-2015",
    insuredName: "Sebastião Pereira Borges",
    maskedCpf: "***.614.228-**",
<<<<<<< HEAD
    birthDate: "03/05/1961",
    ageYears: 65,
    gender: "Masculino",
    nitPis: "122.41908.66-3",
=======
>>>>>>> feat/estrutura-e-telas-front
    species: "Aposentadoria por Idade",
    status: "Apto à concessão",
    contributionYears: 18,
    contributionMonths: 5,
    carenciaMonths: 221,
    estimatedRmiBrl: 2190,
    simulatedDer: "03/12/2026",
<<<<<<< HEAD
    dibSimulated: "03/12/2026",
    specialActivityTime: "4a 2m (atividade rural)",
    responsible: "Dra. Beatriz Miranda",
=======
>>>>>>> feat/estrutura-e-telas-front
    note: "Segurado urbano/rural misto com requisito etário e carência atingidos.",
    checklist: [
      { id: "d-4a", label: "CNIS atualizado", required: true, checked: true },
      { id: "d-4b", label: "Autodeclaração rural assinada", required: true, checked: true },
      { id: "d-4c", label: "CTPS e carnês GPS", required: true, checked: true },
    ],
    rules: [
      {
        id: "r-4a",
        ruleName: "Idade Urbana/Híbrida (simulada)",
        requirement: "65 anos + 180 meses carência",
        simulatedSituation: "65 anos e 221 meses cumpridos",
        eligible: true,
      },
    ],
  },
  {
    id: "prev-005",
    officeId: "nucleo-tocantins",
    protocolCode: "PREV-2026-2041",
    insuredName: "Terezinha Lopes Gama",
    maskedCpf: "***.330.819-**",
<<<<<<< HEAD
    birthDate: "19/09/1958",
    ageYears: 68,
    gender: "Feminino",
    nitPis: "120.77431.19-0",
=======
>>>>>>> feat/estrutura-e-telas-front
    species: "BPC/LOAS",
    status: "Pendência documental",
    contributionYears: 3,
    contributionMonths: 0,
    carenciaMonths: 36,
    estimatedRmiBrl: 1518,
    simulatedDer: "01/12/2026",
<<<<<<< HEAD
    dibSimulated: "01/12/2026",
    specialActivityTime: "Não aplicável",
    responsible: "Dr. Tiago Carvalho",
=======
>>>>>>> feat/estrutura-e-telas-front
    note: "Aguardando atualização do CadÚnico familiar e relatório socioeconômico.",
    checklist: [
      { id: "d-5a", label: "Folha resumo CadÚnico", required: true, checked: false },
      { id: "d-5b", label: "Laudo médico biopsicossocial", required: true, checked: true },
      {
        id: "d-5c",
        label: "Comprovantes de renda do grupo familiar",
        required: true,
        checked: false,
      },
    ],
    rules: [
      {
        id: "r-5a",
        ruleName: "Critério assistencial LOAS (simulada)",
        requirement: "CadÚnico ativo + renda per capita <= 1/4 SM",
        simulatedSituation: "Renda compatível; CadÚnico pendente",
        eligible: false,
      },
    ],
  },
  {
    id: "prev-006",
    officeId: "nucleo-tocantins",
    protocolCode: "PREV-2026-2088",
    insuredName: "Manoel Messias Duarte",
    maskedCpf: "***.119.473-**",
<<<<<<< HEAD
    birthDate: "28/02/1960",
    ageYears: 66,
    gender: "Masculino",
    nitPis: "125.63014.90-7",
    nbNumber: "41/198.442.110-5",
=======
>>>>>>> feat/estrutura-e-telas-front
    species: "Aposentadoria por Idade",
    status: "Em revisão",
    contributionYears: 16,
    contributionMonths: 2,
    carenciaMonths: 194,
    estimatedRmiBrl: 2450,
    simulatedDer: "30/11/2026",
<<<<<<< HEAD
    dibSimulated: "12/06/2025",
    specialActivityTime: "Não aplicável",
    responsible: "Dra. Beatriz Miranda",
=======
>>>>>>> feat/estrutura-e-telas-front
    note: "Revisão de salários de contribuição pós-1994 para apuração de RMI fictícia.",
    checklist: [
      { id: "d-6a", label: "CNIS atualizado", required: true, checked: true },
      { id: "d-6b", label: "Carta de concessão original", required: true, checked: true },
      { id: "d-6c", label: "Memória de cálculo fictícia", required: true, checked: true },
    ],
    rules: [
      {
        id: "r-6a",
        ruleName: "Revisão de vínculo não computado (simulada)",
        requirement: "Inclusão de 18 salários entre 2001 e 2003",
        simulatedSituation: "Impacto positivo estimado em R$ 340,00",
        eligible: true,
      },
    ],
  },
];
