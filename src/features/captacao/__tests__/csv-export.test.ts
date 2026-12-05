import { describe, expect, it } from "vitest";
import {
  buildCaptacaoCsvContent,
  escapeCsvCell,
  sanitizeCsvFormula,
} from "@/features/captacao/csv-export";
import { INITIAL_CAPTACAO_LEADS } from "@/features/captacao/fixtures";

describe("Exportação CSV de Captação (RFC-4180 e anti-fórmula)", () => {
  it("neutraliza prefixos de fórmula (=, +, -, @, tab e CR)", () => {
    expect(sanitizeCsvFormula("=SUM(A1:A2)")).toBe("'=SUM(A1:A2)");
    expect(sanitizeCsvFormula("+11999990000")).toBe("'+11999990000");
    expect(sanitizeCsvFormula("-1500")).toBe("'-1500");
    expect(sanitizeCsvFormula("@cmd")).toBe("'@cmd");
    expect(sanitizeCsvFormula("Texto normal")).toBe("Texto normal");
  });

  it("aplica escape RFC-4180 para vírgulas, aspas duplas e quebras de linha", () => {
    expect(escapeCsvCell('Valor "A", com vírgula')).toBe('"Valor ""A"", com vírgula"');
    expect(escapeCsvCell("Linha 1\nLinha 2")).toBe('"Linha 1\nLinha 2"');
    expect(escapeCsvCell("=1+1, teste")).toBe('"\'=1+1, teste"');
  });

  it("gera cabeçalho e linhas formatadas apenas com os leads filtrados", () => {
    const firstLead = INITIAL_CAPTACAO_LEADS[0];
    expect(firstLead).toBeDefined();
    if (firstLead === undefined) {
      return;
    }
    const content = buildCaptacaoCsvContent([firstLead]);
    const lines = content.split("\r\n");

    expect(lines).toHaveLength(2);
    expect(lines[0]).toContain("ID,Nome,Área jurídica");
    expect(lines[1]).toContain(firstLead.name);
    expect(lines[1]).toContain("1/3");
  });
});
