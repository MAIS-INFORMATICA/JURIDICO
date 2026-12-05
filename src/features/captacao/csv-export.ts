import type { LeadCaptacao } from "@/features/captacao/types";
import { formatCaptacaoCurrency } from "@/features/captacao/utils";

const FORMULA_PREFIX_REGEX = /^[=+\-@\t\r]/u;
const CSV_QUOTE_TRIGGER_REGEX = /[",\r\n]/u;
const SLUG_NON_ALNUM_REGEX = /[^a-z0-9]+/gu;
const SLUG_EDGE_DASH_REGEX = /^-+|-+$/gu;

const CSV_HEADERS: ReadonlyArray<string> = [
  "ID",
  "Nome",
  "Área jurídica",
  "Canal",
  "Etapa",
  "Urgência",
  "Assunto",
  "Cidade/UF",
  "Telefone",
  "E-mail",
  "Responsável",
  "Potencial estimado",
  "Checklist",
  "Próximo retorno",
];

export function sanitizeCsvFormula(value: string): string {
  if (FORMULA_PREFIX_REGEX.test(value)) {
    return `'${value}`;
  }
  return value;
}

export function escapeCsvCell(value: string): string {
  const safeValue = sanitizeCsvFormula(value);
  if (CSV_QUOTE_TRIGGER_REGEX.test(safeValue)) {
    return `"${safeValue.replaceAll('"', '""')}"`;
  }
  return safeValue;
}

function formatChecklistSummary(lead: LeadCaptacao): string {
  const doneCount = lead.checklist.filter((entry) => entry.done).length;
  return `${doneCount}/${lead.checklist.length}`;
}

export function buildCaptacaoCsvContent(leads: ReadonlyArray<LeadCaptacao>): string {
  const headerLine = CSV_HEADERS.map((header) => escapeCsvCell(header)).join(",");
  const rowLines = leads.map((lead) =>
    [
      lead.id,
      lead.name,
      lead.area,
      lead.channel,
      lead.stage,
      lead.urgency,
      lead.subject,
      lead.city,
      lead.phone,
      lead.email,
      lead.responsible,
      formatCaptacaoCurrency(lead.estimatedValue),
      formatChecklistSummary(lead),
      lead.nextFollowUpLabel,
    ]
      .map((cell) => escapeCsvCell(cell))
      .join(","),
  );
  return [headerLine, ...rowLines].join("\r\n");
}

function buildOfficeSlug(officeName: string): string {
  const normalized = officeName
    .toLowerCase()
    .normalize("NFD")
    .replaceAll(/[\u0300-\u036F]/gu, "")
    .replaceAll(SLUG_NON_ALNUM_REGEX, "-")
    .replaceAll(SLUG_EDGE_DASH_REGEX, "");
  return normalized.length > 0 ? normalized : "escritorio";
}

export function exportCaptacaoLeadsCsv(
  leads: ReadonlyArray<LeadCaptacao>,
  officeName: string,
): string {
  const csvContent = buildCaptacaoCsvContent(leads);
  const fileName = `captacao-${buildOfficeSlug(officeName)}-ficticio.csv`;
  const blob = new Blob(["\uFEFF", csvContent], { type: "text/csv;charset=utf-8;" });
  const objectUrl = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = objectUrl;
  anchor.download = fileName;
  anchor.style.display = "none";
  document.body.append(anchor);
  anchor.click();
  anchor.remove();
  URL.revokeObjectURL(objectUrl);
  return fileName;
}
