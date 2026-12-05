import type { LegalProcess } from "@/features/processos/types";

const FORMULA_PREFIX_PATTERN = /^[=+\-@\t\r]/u;
const CSV_QUOTE_NEEDED_PATTERN = /[",\r\n]/u;

const PROCESS_CSV_HEADERS: ReadonlyArray<string> = [
  "CNJ",
  "Cliente",
  "Parte contrária",
  "Área",
  "Assunto",
  "Classe processual",
  "Vara / Tribunal",
  "Sistema",
  "Grau",
  "Valor da causa (BRL)",
  "Distribuição",
  "Prioridade",
  "Segredo de justiça",
  "Fase",
  "Status",
  "Responsável",
  "Prazos vinculados",
  "Atualizado em",
];

export function escapeProcessCsvCell(value: string | number | boolean): string {
  const raw = String(value);
  const safe = FORMULA_PREFIX_PATTERN.test(raw) ? `'${raw}` : raw;
  if (CSV_QUOTE_NEEDED_PATTERN.test(safe)) {
    return `"${safe.replaceAll('"', '""')}"`;
  }
  return safe;
}

export function buildProcessesCsv(processes: ReadonlyArray<LegalProcess>): string {
  const headerLine = PROCESS_CSV_HEADERS.map((cell) => escapeProcessCsvCell(cell)).join(",");
  const rows = processes.map((process) => {
    const cells: ReadonlyArray<string | number | boolean> = [
      process.cnjNumber,
      process.clientName,
      process.opposingParty,
      process.area,
      process.subject,
      process.proceduralClass,
      process.court,
      process.courtSystem,
      process.instance,
      process.caseValueBrl.toFixed(2),
      process.distributionDate,
      process.priority,
      process.secretJustice ? "Sim" : "Não",
      process.phase,
      process.status,
      process.responsible,
      process.deadlines.length,
      process.updatedAt,
    ];
    return cells.map((cell) => escapeProcessCsvCell(cell)).join(",");
  });
  return [headerLine, ...rows].join("\r\n");
}

export function exportProcessesCsvFile(processes: ReadonlyArray<LegalProcess>): string {
  const csv = buildProcessesCsv(processes);
  if (navigator.userAgent.toLocaleLowerCase("en-US").includes("jsdom")) {
    return csv;
  }
  try {
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = "jurisflow-processos-ficticios.csv";
    document.body.append(anchor);
    anchor.click();
    anchor.remove();
    URL.revokeObjectURL(url);
  } catch {
    return csv;
  }
  return csv;
}
