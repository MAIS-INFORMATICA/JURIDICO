import { SILVA_PREV_ANALYSES } from "@/features/analise-previdenciaria/fixtures-silva";
import { TOCANTINS_PREV_ANALYSES } from "@/features/analise-previdenciaria/fixtures-tocantins";
import type {
  BenefitSpecies,
  ChecklistDocItem,
  NewPrevAnalysisInput,
  PrevAnalysis,
} from "@/features/analise-previdenciaria/types";
import type { DemoOfficeId } from "@/features/shared/types";

export const INITIAL_PREV_ANALYSES: ReadonlyArray<PrevAnalysis> = [
  ...SILVA_PREV_ANALYSES,
  ...TOCANTINS_PREV_ANALYSES,
];

function buildDefaultChecklist(
  prefix: string,
  species: BenefitSpecies,
): ReadonlyArray<ChecklistDocItem> {
  const base: Array<ChecklistDocItem> = [
    { id: `${prefix}-cnis`, label: "CNIS atualizado", required: true, checked: true },
    { id: `${prefix}-ctps`, label: "CTPS digitalizada", required: true, checked: false },
  ];
  if (species === "Especial") {
    base.push({ id: `${prefix}-ppp`, label: "PPP / LTCAT", required: true, checked: false });
  }
  if (species === "Auxílio-Doença" || species === "BPC/LOAS") {
    base.push({
      id: `${prefix}-laudo`,
      label: "Laudo médico detalhado",
      required: true,
      checked: false,
    });
  }
  if (species === "BPC/LOAS") {
    base.push({
      id: `${prefix}-cad`,
      label: "Folha resumo CadÚnico",
      required: true,
      checked: false,
    });
  }
  return base;
}

export function createSimulatedPrevAnalysis(
  officeId: DemoOfficeId,
  input: NewPrevAnalysisInput,
): PrevAnalysis {
  const timestamp = Date.now().toString().slice(-6);
  const eligible = input.status === "Apto à concessão";
<<<<<<< HEAD
  const trimmedNb = (input.nbNumber ?? "").trim();
  const created: PrevAnalysis = {
=======
  return {
>>>>>>> feat/estrutura-e-telas-front
    id: `prev-sim-${timestamp}`,
    officeId,
    protocolCode: `PREV-SIM-${timestamp}`,
    insuredName: input.insuredName.trim(),
<<<<<<< HEAD
    maskedCpf: input.maskedCpf.trim(),
    birthDate: input.birthDate.trim(),
    ageYears: input.ageYears,
    gender: input.gender,
    nitPis: input.nitPis.trim(),
=======
    maskedCpf: "***.000.111-**",
>>>>>>> feat/estrutura-e-telas-front
    species: input.species,
    status: input.status,
    contributionYears: input.contributionYears,
    contributionMonths: input.contributionMonths,
    carenciaMonths: input.carenciaMonths,
    estimatedRmiBrl: input.estimatedRmiBrl,
<<<<<<< HEAD
    simulatedDer: input.simulatedDer.trim(),
    dibSimulated: input.dibSimulated.trim(),
    specialActivityTime: input.specialActivityTime.trim(),
    responsible: input.responsible.trim(),
=======
    simulatedDer: "04/12/2026",
>>>>>>> feat/estrutura-e-telas-front
    note: input.note.trim(),
    checklist: buildDefaultChecklist(timestamp, input.species),
    rules: [
      {
        id: `rule-sim-${timestamp}`,
        ruleName: `Regra simulada · ${input.species}`,
        requirement: "Conferência de tempo, carência e documentação em memória",
        simulatedSituation: `${input.contributionYears}a ${input.contributionMonths}m e ${input.carenciaMonths}m carência`,
        eligible,
      },
    ],
  };
<<<<<<< HEAD
  if (trimmedNb.length > 0) {
    return { ...created, nbNumber: trimmedNb };
  }
  return created;
}

export function applyPrevEdit(
  analysis: PrevAnalysis,
  input: NewPrevAnalysisInput,
): PrevAnalysis {
  const { nbNumber: _previousNb, ...base } = analysis;
  const trimmedNb = (input.nbNumber ?? "").trim();
  const updated: PrevAnalysis = {
    ...base,
    insuredName: input.insuredName.trim(),
    maskedCpf: input.maskedCpf.trim(),
    birthDate: input.birthDate.trim(),
    ageYears: input.ageYears,
    gender: input.gender,
    nitPis: input.nitPis.trim(),
    species: input.species,
    status: input.status,
    contributionYears: input.contributionYears,
    contributionMonths: input.contributionMonths,
    carenciaMonths: input.carenciaMonths,
    estimatedRmiBrl: input.estimatedRmiBrl,
    simulatedDer: input.simulatedDer.trim(),
    dibSimulated: input.dibSimulated.trim(),
    specialActivityTime: input.specialActivityTime.trim(),
    responsible: input.responsible.trim(),
    note: input.note.trim(),
  };
  if (trimmedNb.length > 0) {
    return { ...updated, nbNumber: trimmedNb };
  }
  return updated;
=======
>>>>>>> feat/estrutura-e-telas-front
}
