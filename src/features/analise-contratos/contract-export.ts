import { calculateContractRevision } from "@/features/analise-contratos/contract-revision";
import type { ContractAnalysis } from "@/features/analise-contratos/types";
import { formatContractBrl, formatMonthlyRate } from "@/features/analise-contratos/types";

const FORMULA_PREFIX_RE = /^[=+\-@\t\r]/u;
const CSV_QUOTE_RE = /[;"\n\r,]/u;

export function sanitizeCsvCell(rawValue: string): string {
  const safeText = FORMULA_PREFIX_RE.test(rawValue) ? `'${rawValue}` : rawValue;
  if (CSV_QUOTE_RE.test(safeText)) {
    return `"${safeText.replaceAll('"', '""')}"`;
  }
  return safeText;
}

export function buildContractsCsv(items: ReadonlyArray<ContractAnalysis>): string {
  const headers = [
    "Codigo",
    "Cliente",
    "Banco",
    "Modalidade",
    "Amortizacao",
    "Taxa Aplicada (% a.m.)",
    "Taxa Referencia (% a.m.)",
    "CET (% a.m.)",
    "Valor Financiado (BRL)",
    "Potencial Revisional (BRL)",
    "Parcelas Pagas",
    "Total Parcelas",
    "Valor Parcela (BRL)",
    "Risco",
    "Responsavel",
  ];
  const rows = items.map((item) =>
    [
      item.contractCode,
      item.clientName,
      item.bankName,
      item.modality,
      item.amortizationSystem,
      item.appliedMonthlyRate.toFixed(2),
      item.referenceMonthlyRate.toFixed(2),
      item.cetMonthlyRate.toFixed(2),
      item.financedAmountBrl.toFixed(2),
      item.revisionPotentialBrl.toFixed(2),
      String(item.installmentsPaid),
      String(item.installmentsTotal),
      item.installmentValueBrl.toFixed(2),
      item.risk,
      item.responsible,
    ]
      .map((cell) => sanitizeCsvCell(cell))
      .join(";"),
  );
  return `\uFEFF${[headers.join(";"), ...rows].join("\n")}`;
}

export function exportContractsCsv(items: ReadonlyArray<ContractAnalysis>): boolean {
  if (items.length === 0) {
    return false;
  }
  const csvContent = buildContractsCsv(items);
  try {
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const objectUrl = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = objectUrl;
    link.download = "analise-contratos-ficticio.csv";
    document.body.append(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(objectUrl);
    return true;
  } catch {
    return false;
  }
}

export function formatContractSummaryText(
  analysis: ContractAnalysis,
  simulatedReferenceRate: number,
): string {
  const revision = calculateContractRevision(analysis, simulatedReferenceRate);
  const diffSign = revision.rateDifferencePp > 0 ? "+" : "";
  return [
    `Análise Contratual (Simulação Fictícia) — ${analysis.contractCode}`,
    `Cliente: ${analysis.clientName} | Instituição: ${analysis.bankName}`,
    `Modalidade: ${analysis.modality} (${analysis.amortizationSystem}) | Risco: ${analysis.risk}`,
    `Taxa aplicada: ${formatMonthlyRate(analysis.appliedMonthlyRate)} | Taxa simulada: ${formatMonthlyRate(simulatedReferenceRate)}`,
    `Diferença de juros: ${diffSign}${revision.rateDifferencePp.toFixed(2).replace(".", ",")} p.p.`,
    `Economia mensal estimada: ${formatContractBrl(revision.monthlySavingsBrl)}`,
    `Economia total (${revision.remainingInstallments} parcelas restantes): ${formatContractBrl(revision.totalRemainingSavingsBrl)}`,
    `Potencial revisional apontado: ${formatContractBrl(analysis.revisionPotentialBrl)}`,
  ].join("\n");
}

export async function copyContractSummaryText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return false;
  }
}
