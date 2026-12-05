import type { AgreementRecord } from "@/features/conciliacao/types";
import {
  calculateAgreementBreakdown,
  formatConciliacaoCurrency,
  formatRecoveryPercent,
} from "@/features/conciliacao/utils";

const FORMULA_PREFIX_PATTERN = /^[=+\-@\t\r]/u;
const CSV_QUOTE_PATTERN = /[",\n\r]/u;

const CSV_HEADERS: ReadonlyArray<string> = [
  "Cliente",
  "Processo CNJ",
  "Parte contrária",
  "Área",
  "Status",
  "Valor pretendido (BRL)",
  "Oferta atual (BRL)",
  "% Recuperação",
  "Parcelas",
  "Honorários (%)",
  "Líquido estimado (BRL)",
  "Responsável",
];

export function escapeConciliacaoCsvCell(value: string | number): string {
  const raw = String(value);
  const sanitized = FORMULA_PREFIX_PATTERN.test(raw) ? `'${raw}` : raw;
  if (CSV_QUOTE_PATTERN.test(sanitized)) {
    return `"${sanitized.replaceAll('"', '""')}"`;
  }
  return sanitized;
}

export function buildConciliacaoCsv(agreements: ReadonlyArray<AgreementRecord>): string {
  const headerLine = CSV_HEADERS.map((header) => escapeConciliacaoCsvCell(header)).join(",");
  const rows = agreements.map((item) => {
    const breakdown = calculateAgreementBreakdown(
      item.claimedAmount,
      item.currentOfferAmount,
      item.attorneyFeesPercent,
    );
    const cells: ReadonlyArray<string | number> = [
      item.clientName,
      item.processNumber,
      item.opposingParty,
      item.area,
      item.status,
      formatConciliacaoCurrency(item.claimedAmount),
      formatConciliacaoCurrency(item.currentOfferAmount),
      formatRecoveryPercent(breakdown.recoveryPercent),
      item.installmentsCount <= 1 ? "Parcela única" : `${item.installmentsCount}x`,
      `${item.attorneyFeesPercent}%`,
      formatConciliacaoCurrency(breakdown.clientNetAmount),
      item.responsible,
    ];
    return cells.map((cell) => escapeConciliacaoCsvCell(cell)).join(",");
  });
  return [headerLine, ...rows].join("\r\n");
}

export function downloadConciliacaoCsv(
  agreements: ReadonlyArray<AgreementRecord>,
  fileName = "conciliacao-acordos-ficticios.csv",
): string {
  const csvContent = buildConciliacaoCsv(agreements);
  if (typeof document === "undefined" || typeof URL === "undefined") {
    return csvContent;
  }
  if (!("createObjectURL" in URL)) {
    return csvContent;
  }
  const blob = new Blob([`\uFEFF${csvContent}`], { type: "text/csv;charset=utf-8;" });
  const objectUrl = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = objectUrl;
  anchor.download = fileName;
  anchor.style.display = "none";
  document.body.append(anchor);
  anchor.click();
  anchor.remove();
  if ("revokeObjectURL" in URL) {
    URL.revokeObjectURL(objectUrl);
  }
  return csvContent;
}
