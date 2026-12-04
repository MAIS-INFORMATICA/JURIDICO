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
  return {
    id: `prev-sim-${timestamp}`,
    officeId,
    protocolCode: `PREV-SIM-${timestamp}`,
    insuredName: input.insuredName.trim(),
    maskedCpf: "***.000.111-**",
    species: input.species,
    status: input.status,
    contributionYears: input.contributionYears,
    contributionMonths: input.contributionMonths,
    carenciaMonths: input.carenciaMonths,
    estimatedRmiBrl: input.estimatedRmiBrl,
    simulatedDer: "04/12/2026",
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
}
