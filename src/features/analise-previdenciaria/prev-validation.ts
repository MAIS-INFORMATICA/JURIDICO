import type {
  BenefitSpecies,
  InsuredGender,
  NewPrevAnalysisInput,
  PrevAnalysis,
  PrevAnalysisStatus,
} from "@/features/analise-previdenciaria/types";

export interface RawPrevFormValues {
  readonly insuredName: string;
  readonly maskedCpf: string;
  readonly birthDate: string;
  readonly ageYears: string;
  readonly gender: InsuredGender;
  readonly nitPis: string;
  readonly nbNumber: string;
  readonly species: BenefitSpecies;
  readonly status: PrevAnalysisStatus;
  readonly years: string;
  readonly months: string;
  readonly carencia: string;
  readonly rmi: string;
  readonly simulatedDer: string;
  readonly dibSimulated: string;
  readonly specialActivityTime: string;
  readonly responsible: string;
  readonly note: string;
}

export function buildPrevFormValues(editingAnalysis: PrevAnalysis | null): RawPrevFormValues {
  if (editingAnalysis === null) {
    return {
      insuredName: "",
      maskedCpf: "***.000.111-**",
      birthDate: "15/06/1963",
      ageYears: "63",
      gender: "Feminino",
      nitPis: "120.44012.18-7",
      nbNumber: "",
      species: "Aposentadoria por Idade",
      status: "Pendência documental",
      years: "18",
      months: "6",
      carencia: "210",
      rmi: "2400",
      simulatedDer: "04/12/2026",
      dibSimulated: "04/12/2026",
      specialActivityTime: "Não aplicável",
      responsible: "Dra. Camila Duarte",
      note: "",
    };
  }
  return {
    insuredName: editingAnalysis.insuredName,
    maskedCpf: editingAnalysis.maskedCpf,
    birthDate: editingAnalysis.birthDate,
    ageYears: String(editingAnalysis.ageYears),
    gender: editingAnalysis.gender,
    nitPis: editingAnalysis.nitPis,
    nbNumber: editingAnalysis.nbNumber ?? "",
    species: editingAnalysis.species,
    status: editingAnalysis.status,
    years: String(editingAnalysis.contributionYears),
    months: String(editingAnalysis.contributionMonths),
    carencia: String(editingAnalysis.carenciaMonths),
    rmi: String(editingAnalysis.estimatedRmiBrl),
    simulatedDer: editingAnalysis.simulatedDer,
    dibSimulated: editingAnalysis.dibSimulated,
    specialActivityTime: editingAnalysis.specialActivityTime,
    responsible: editingAnalysis.responsible,
    note: editingAnalysis.note,
  };
}

export function validatePrevForm(
  raw: RawPrevFormValues,
): { readonly input: NewPrevAnalysisInput } | { readonly error: string } {
  const missingRequired =
    raw.insuredName.trim().length === 0 ||
    raw.maskedCpf.trim().length === 0 ||
    raw.birthDate.trim().length === 0 ||
    raw.nitPis.trim().length === 0 ||
    raw.simulatedDer.trim().length === 0 ||
    raw.dibSimulated.trim().length === 0 ||
    raw.specialActivityTime.trim().length === 0 ||
    raw.responsible.trim().length === 0;
  if (missingRequired) {
    return {
      error: "Preencha segurado, CPF, nascimento, NIT/PIS, DER, DIB, tempo especial e responsável.",
    };
  }
  const parsedAge = Number(raw.ageYears);
  const parsedYears = Number(raw.years);
  const parsedMonths = Number(raw.months);
  const parsedCarencia = Number(raw.carencia);
  const parsedRmi = Number(raw.rmi.replace(",", "."));
  const invalidNumbers =
    !Number.isInteger(parsedAge) ||
    parsedAge <= 0 ||
    parsedAge > 120 ||
    Number.isNaN(parsedYears) ||
    Number.isNaN(parsedMonths) ||
    Number.isNaN(parsedCarencia) ||
    Number.isNaN(parsedRmi) ||
    parsedYears < 0 ||
    parsedMonths < 0 ||
    parsedMonths > 11 ||
    parsedCarencia < 0 ||
    parsedRmi <= 0;
  if (invalidNumbers) {
    return {
      error: "Informe idade, tempo de contribuição, carência e RMI fictícia válidos.",
    };
  }
  const trimmedNb = raw.nbNumber.trim();
  const baseInput: NewPrevAnalysisInput = {
    insuredName: raw.insuredName,
    maskedCpf: raw.maskedCpf,
    birthDate: raw.birthDate,
    ageYears: parsedAge,
    gender: raw.gender,
    nitPis: raw.nitPis,
    species: raw.species,
    status: raw.status,
    contributionYears: parsedYears,
    contributionMonths: parsedMonths,
    carenciaMonths: parsedCarencia,
    estimatedRmiBrl: parsedRmi,
    simulatedDer: raw.simulatedDer,
    dibSimulated: raw.dibSimulated,
    specialActivityTime: raw.specialActivityTime,
    responsible: raw.responsible,
    note:
      raw.note.trim().length > 0
        ? raw.note
        : "Análise registrada manualmente em memória local para validação visual.",
  };
  if (trimmedNb.length > 0) {
    return { input: { ...baseInput, nbNumber: trimmedNb } };
  }
  return { input: baseInput };
}
