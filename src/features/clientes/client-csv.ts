import { calculateClientCompleteness } from "@/features/clientes/client-completeness";
import type { ClientProfile } from "@/features/clientes/types";

const FORMULA_PREFIX_PATTERN = /^[=+\-@\t\r]/u;
const CSV_QUOTE_PATTERN = /[",\r\n]/u;

const CLIENT_CSV_HEADERS: ReadonlyArray<string> = [
  "ID",
  "Nome",
  "Tipo",
  "Documento",
  "Área",
  "Status",
  "Procuração",
  "Completude (%)",
  "Responsável",
  "Cidade",
  "E-mail",
  "Telefone",
  "Processos vinculados",
];

export function sanitizeCsvCell(value: string): string {
  const safeValue = FORMULA_PREFIX_PATTERN.test(value) ? `'${value}` : value;
  if (CSV_QUOTE_PATTERN.test(safeValue)) {
    return `"${safeValue.replaceAll('"', '""')}"`;
  }
  return safeValue;
}

export function buildClientsCsv(clients: ReadonlyArray<ClientProfile>): string {
  const headerLine = CLIENT_CSV_HEADERS.map((header) => sanitizeCsvCell(header)).join(",");
  const rows = clients.map((client) => {
    const completeness = calculateClientCompleteness(client);
    const cells: ReadonlyArray<string> = [
      client.id,
      client.name,
      client.personType,
      client.maskedDocument,
      client.area,
      client.status,
      client.powerOfAttorneyStatus,
      `${completeness.percentage}%`,
      client.responsible,
      client.city,
      client.email,
      client.phone,
      String(client.linkedProcesses.length),
    ];
    return cells.map((cell) => sanitizeCsvCell(cell)).join(",");
  });
  return [headerLine, ...rows].join("\r\n");
}

export function downloadClientsCsv(
  clients: ReadonlyArray<ClientProfile>,
  officeId: string,
): string {
  const csv = buildClientsCsv(clients);
  if ("createObjectURL" in URL && "revokeObjectURL" in URL) {
    const blob = new Blob(["\uFEFF", csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `clientes-${officeId}-ficticio.csv`;
    document.body.append(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  }
  return csv;
}
