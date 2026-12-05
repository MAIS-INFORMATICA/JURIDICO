import { describe, expect, it } from "vitest";
import { escapeCsvCell, serializeCsvSafe } from "@/features/catalogo/csv-export";
import {
  CNJ_TPU_PROVENANCE,
  TPU_CLASSES_FIXTURES,
  TPU_MOVEMENTS_FIXTURES,
  TPU_SUBJECTS_FIXTURES,
  createOfflineTpuAdapter,
} from "@/features/catalogo/tpu-fixtures";
import type { SourceProvenance } from "@/features/catalogo/types";

function expectValidProvenance(provenance: SourceProvenance): void {
  expect(provenance.sourceName.trim().length).toBeGreaterThan(0);
  expect(provenance.version.trim().length).toBeGreaterThan(0);
  expect(provenance.retrievedAt.trim().length).toBeGreaterThan(0);
  expect(provenance.officialUrl.startsWith("https://")).toBe(true);
  expect(provenance.license.trim().length).toBeGreaterThan(0);
}

describe("Catálogo TPU/CNJ offline", () => {
  it("expõe proveniência obrigatória CNJ SGT/TPU em todos os registros", () => {
    const adapter = createOfflineTpuAdapter();
    expectValidProvenance(CNJ_TPU_PROVENANCE);
    expectValidProvenance(adapter.provenance);
    for (const item of TPU_CLASSES_FIXTURES) {
      expectValidProvenance(item.provenance);
    }
    for (const item of TPU_SUBJECTS_FIXTURES) {
      expectValidProvenance(item.provenance);
    }
    for (const item of TPU_MOVEMENTS_FIXTURES) {
      expectValidProvenance(item.provenance);
    }
  });

  it("filtra classes, assuntos e movimentos por área jurídica", () => {
    const adapter = createOfflineTpuAdapter();
    const bankingClasses = adapter.searchClasses({ area: "Direito bancário" });
    const prevSubjects = adapter.searchSubjects({ area: "Direito previdenciário" });
    const prevMovements = adapter.searchMovements({ area: "Direito previdenciário" });

    expect(bankingClasses.length).toBeGreaterThan(0);
    expect(bankingClasses.every((item) => item.area === "Direito bancário")).toBe(true);
    expect(prevSubjects.length).toBeGreaterThan(0);
    expect(prevSubjects.every((item) => item.area === "Direito previdenciário")).toBe(true);
    expect(prevMovements.length).toBeGreaterThan(0);
    expect(prevMovements.every((item) => item.area === "Direito previdenciário")).toBe(true);
  });

  it("localiza registros offline por termo sem acento e por código TPU", () => {
    const adapter = createOfflineTpuAdapter();

    const byAccentlessTerm = adapter.searchSubjects({ query: "revisao de juros" });
    expect(byAccentlessTerm.map((item) => item.code)).toContain(10_431);

    const byCodeQuery = adapter.searchClasses({ query: "1208" });
    expect(byCodeQuery.map((item) => item.code)).toEqual([1208]);

    expect(adapter.findClassByCode(7)?.name).toBe("Procedimento Comum Cível");
    expect(adapter.findSubjectByCode(6096)?.area).toBe("Direito previdenciário");
    expect(adapter.findMovementByCode(848)?.name).toBe("Trânsito em Julgado");
    expect(adapter.findClassByCode(999_999)).toBeUndefined();
  });
});

describe("Exportação CSV segura (RFC-4180 + anti-formula injection)", () => {
  it("neutraliza prefixos perigosos de formula injection com apóstrofo", () => {
    expect(escapeCsvCell("=CMD|'/C calc'!A0")).toBe("'=CMD|'/C calc'!A0");
    expect(escapeCsvCell("+1+1")).toBe("'+1+1");
    expect(escapeCsvCell("-2+3")).toBe("'-2+3");
    expect(escapeCsvCell("@SUM(A1:A2)")).toBe("'@SUM(A1:A2)");
    expect(escapeCsvCell("\t=1+1")).toBe("'\t=1+1");
    expect(escapeCsvCell("\r=1+1")).toBe('"\'\r=1+1"');
  });

  it("escapa aspas duplas, vírgulas e quebras de linha conforme RFC-4180", () => {
    expect(escapeCsvCell('Cláusula "abusiva", item 2')).toBe('"Cláusula ""abusiva"", item 2"');
    expect(escapeCsvCell("Linha 1\nLinha 2")).toBe('"Linha 1\nLinha 2"');
    expect(escapeCsvCell("Linha A\r\nLinha B")).toBe('"Linha A\r\nLinha B"');
    const missingList: ReadonlyArray<string> = [];
    expect(escapeCsvCell(null)).toBe("");
    expect(escapeCsvCell(missingList[0])).toBe("");
    expect(escapeCsvCell(10_431)).toBe("10431");
  });

  it("serializa cabeçalho e linhas com CRLF e proteção combinada", () => {
    const csv = serializeCsvSafe(
      ["Código", "Descrição", "Observação"],
      [
        [10_431, "Revisão de Juros", '=HYPERLINK("http://exemplo.invalid","clique")'],
        [6096, 'Benefício "especial", regra 1', "Sem alertas\nLinha extra"],
      ],
    );

    const lines = csv.split("\r\n");
    expect(lines).toHaveLength(3);
    expect(lines[0]).toBe("Código,Descrição,Observação");
    expect(lines[1]).toBe(
      '10431,Revisão de Juros,"\'=HYPERLINK(""http://exemplo.invalid"",""clique"")"',
    );
    expect(lines[2]).toBe('6096,"Benefício ""especial"", regra 1","Sem alertas\nLinha extra"');
  });
});
