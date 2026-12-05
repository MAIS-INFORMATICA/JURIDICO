import { describe, expect, it } from "vitest";
import { buildProcessesCsv, escapeProcessCsvCell } from "@/features/processos/process-csv";
import type { LegalProcess } from "@/features/processos/types";

describe("Exportação CSV de Processos", () => {
  it("protege células contra formula injection e aplica escape RFC-4180", () => {
    expect(escapeProcessCsvCell("=SUM(A1:A2)")).toBe("'=SUM(A1:A2)");
    expect(escapeProcessCsvCell("+cmd|calc")).toBe("'+cmd|calc");
    expect(escapeProcessCsvCell("-10+2")).toBe("'-10+2");
    expect(escapeProcessCsvCell("@evil")).toBe("'@evil");
    expect(escapeProcessCsvCell('Texto com "aspas", e vírgula')).toBe(
      '"Texto com ""aspas"", e vírgula"',
    );
  });

  it("gera CSV completo com cabeçalhos e proteção aplicada", () => {
    const syntheticRows: ReadonlyArray<LegalProcess> = [
      {
        id: "proc-csv-1",
        officeId: "silva-associados",
        cnjNumber: "1002345-67.2026.8.26.0100",
        clientId: "cli-1",
        clientName: '=HYPERLINK("http://x")',
        opposingParty: "Banco Teste",
        area: "Direito bancário",
        subject: "Assunto, com vírgula",
        proceduralClass: "Comum",
        court: "1ª Vara",
        courtSystem: "e-SAJ",
        instance: "1º Grau",
        caseValueBrl: 12_000,
        distributionDate: "04/12/2026",
        priority: "Normal",
        secretJustice: false,
        lastMovement: "Inicial",
        phase: "Inicial",
        status: "Em andamento",
        responsible: "Dra. Helena",
        updatedAt: "04/12/2026",
        deadlines: [],
        syntheticDocumentTitle: "Peça",
        syntheticDocumentPreview: "Prévia",
      },
    ];
    const csv = buildProcessesCsv(syntheticRows);
    expect(csv).toContain("\"'=HYPERLINK(\"\"http://x\"\")\"");
    expect(csv).toContain('"Assunto, com vírgula"');
  });
});
