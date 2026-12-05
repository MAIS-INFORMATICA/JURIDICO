import {
  calculatePrevPointsSimulation,
  getDefaultTargetPoints,
} from "@/features/analise-previdenciaria/prev-points-calc";
import type { PrevAnalysis } from "@/features/analise-previdenciaria/types";
import { formatContributionTime, formatPrevBrl } from "@/features/analise-previdenciaria/types";

const FORMULA_PREFIX_RE = /^[=+\-@\t\r]/u;
const CSV_QUOTE_RE = /[;"\n\r,]/u;

export function sanitizePrevCsvCell(rawValue: string): string {
  const safeText = FORMULA_PREFIX_RE.test(rawValue) ? `'${rawValue}` : rawValue;
  if (CSV_QUOTE_RE.test(safeText)) {
    return `"${safeText.replaceAll('"', '""')}"`;
  }
  return safeText;
}

export function buildPrevCsv(items: ReadonlyArray<PrevAnalysis>): string {
  const headers = [
    "Protocolo",
    "Segurado",
    "CPF Mascarado",
    "Sexo",
    "Idade",
    "Especie",
    "Status",
    "Tempo Contribuicao",
    "Carencia (meses)",
    "Pontos Simulados",
    "RMI Estimada (BRL)",
    "DER Simulada",
    "Responsavel",
  ];
  const rows = items.map((item) => {
    const sim = calculatePrevPointsSimulation(item, getDefaultTargetPoints(item));
    return [
      item.protocolCode,
      item.insuredName,
      item.maskedCpf,
      item.gender,
      String(item.ageYears),
      item.species,
      item.status,
      formatContributionTime(item.contributionYears, item.contributionMonths),
      String(item.carenciaMonths),
      sim.currentPoints.toFixed(1),
      item.estimatedRmiBrl.toFixed(2),
      item.simulatedDer,
      item.responsible,
    ]
      .map((cell) => sanitizePrevCsvCell(cell))
      .join(";");
  });
  return `\uFEFF${[headers.join(";"), ...rows].join("\n")}`;
}

export function exportPrevCsv(items: ReadonlyArray<PrevAnalysis>): boolean {
  if (items.length === 0) {
    return false;
  }
  const csvContent = buildPrevCsv(items);
  try {
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const objectUrl = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = objectUrl;
    link.download = "analise-previdenciaria-ficticia.csv";
    document.body.append(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(objectUrl);
    return true;
  } catch {
    return false;
  }
}

export function formatPrevSummaryText(analysis: PrevAnalysis, targetPoints: number): string {
  const sim = calculatePrevPointsSimulation(analysis, targetPoints);
  const pointsStatus =
    sim.missingPoints > 0
      ? `Faltam ${sim.missingPoints.toFixed(1).replace(".", ",")} pontos`
      : `Meta atingida (+${sim.surplusPoints.toFixed(1).replace(".", ",")} pontos)`;
  const carenciaStatus =
    sim.missingCarenciaMonths > 0
      ? `Faltam ${sim.missingCarenciaMonths} meses`
      : "Carência mínima de 180 meses atingida";
  return [
    `Análise Previdenciária (Simulação Fictícia) — ${analysis.protocolCode}`,
    `Segurado: ${analysis.insuredName} | CPF: ${analysis.maskedCpf} | Sexo: ${analysis.gender}`,
    `Espécie: ${analysis.species} | Status: ${analysis.status}`,
    `Idade: ${analysis.ageYears} anos | Tempo apurado: ${formatContributionTime(analysis.contributionYears, analysis.contributionMonths)}`,
    `Regra de pontos: ${sim.currentPoints.toFixed(1).replace(".", ",")} / ${sim.targetPoints} pts (${pointsStatus})`,
    `Carência: ${analysis.carenciaMonths} / ${sim.carenciaTargetMonths} meses (${carenciaStatus})`,
    `RMI estimada fictícia: ${formatPrevBrl(analysis.estimatedRmiBrl)} | Responsável: ${analysis.responsible}`,
  ].join("\n");
}

export async function copyPrevSummaryText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return false;
  }
}
