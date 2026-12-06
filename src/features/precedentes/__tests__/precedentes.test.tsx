import { fireEvent, render, screen, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { createPrecedentCatalogAdapter } from "@/features/precedentes/catalog-adapter";
import { PrecedentesPage } from "@/features/precedentes/precedentes-page";
import { STJ_ATTRIBUTION } from "@/features/precedentes/snapshot-data";

const VALID_CSV_WITH_ACCENTS_AND_DUPES = [
  "\uFEFFTema/Número;Espécie/Recurso;Situação;Assunto;Tese/Questão submetida;Data da fonte;Link oficial STJ",
  "952;Recurso Repetitivo;Trânsito em julgado;Revisão de cláusula bancária;É vedada a venda casada de seguro em cédula de crédito.;2026-11-25;https://processo.stj.jus.br/repetitivos/952",
  "Tema 952;Recurso Repetitivo;Trânsito em julgado;Duplicado;Registro duplicado deve ser descartado.;2026-11-25;https://processo.stj.jus.br/repetitivos/952-dup",
  "1070;Recurso Repetitivo;Afetado;Benefício previdenciário;Cômputo integral de contribuições concomitantes no cálculo.;20/11/2026;https://processo.stj.jus.br/repetitivos/1070",
].join("\r\n");

describe("Adaptador de snapshot oficial STJ (/precedentes)", () => {
  it("deduplica por número do tema, preserva acentuação UTF-8 e identifica tema ausente", () => {
    const adapter = createPrecedentCatalogAdapter(
      VALID_CSV_WITH_ACCENTS_AND_DUPES,
      new Date("2026-12-01T12:00:00Z"),
    );
    const state = adapter.getState();

    expect(state.records).toHaveLength(2);
    expect(state.metadata.deduplicatedCount).toBe(1);
    expect(state.metadata.attribution).toBe(STJ_ATTRIBUTION);
    expect(state.metadata.staleWarning).toBe(false);

    const matchedByAccentlessQuery = adapter.search({
      search: "revisao clausula",
      situation: "all",
      species: "all",
    });
    expect(matchedByAccentlessQuery.map((item) => item.themeNumber)).toEqual(["952"]);
    expect(matchedByAccentlessQuery[0]?.subject).toBe("Revisão de cláusula bancária");
    expect(adapter.findByThemeNumber("999999")).toBeUndefined();
  });

  it("preserva último snapshot válido quando CSV ou cabeçalho é inválido e sinaliza desatualização", () => {
    const adapter = createPrecedentCatalogAdapter(
      VALID_CSV_WITH_ACCENTS_AND_DUPES,
      new Date("2026-12-01T12:00:00Z"),
    );
    const previousRecords = adapter.getState().records;

    const afterInvalidHeader = adapter.updateFromCsv(
      "Tema;Assunto\n999;Sem colunas obrigatórias",
      new Date("2026-12-01T12:00:00Z"),
    );
    expect(afterInvalidHeader.records).toEqual(previousRecords);
    expect(afterInvalidHeader.metadata.preservedPreviousSnapshot).toBe(true);
    expect(afterInvalidHeader.metadata.lastParseError).toContain("Cabeçalho CSV inválido");

    const afterCorruptedEncoding = adapter.updateFromCsv(
      "Tema/Número;Espécie/Recurso;Situação;Assunto;Tese/Questão submetida;Data da fonte;Link oficial STJ\n10;Súmula;Afetado;A\uFFFDo;Texto;2026-11-25;https://stj.jus.br",
      new Date("2027-02-01T12:00:00Z"),
    );
    expect(afterCorruptedEncoding.records).toEqual(previousRecords);
    expect(afterCorruptedEncoding.metadata.preservedPreviousSnapshot).toBe(true);
    expect(afterCorruptedEncoding.metadata.lastParseError).toContain("Codificação inválida");
    expect(afterCorruptedEncoding.metadata.staleWarning).toBe(true);
  });
});

describe("Tela de Precedentes Qualificados (/precedentes)", () => {
  it("filtra por tema/situação/espécie, exibe vazio para tema inexistente e abre ficha com atribuição CC-BY", () => {
    render(<PrecedentesPage />);

    expect(screen.getAllByText(STJ_ATTRIBUTION).length).toBeGreaterThan(0);
    expect(screen.getAllByText("Tema 952").length).toBeGreaterThan(0);

    const searchInput = screen.getByLabelText("Buscar precedentes");
    fireEvent.change(searchInput, { target: { value: "999999" } });
    expect(
      screen.getByText("Nenhum precedente encontrado para os filtros aplicados"),
    ).toBeInTheDocument();

    const clearButton = screen.getAllByRole("button", { name: "Limpar filtros" })[0];
    expect(clearButton).toBeDefined();
    if (clearButton !== undefined) {
      fireEvent.click(clearButton);
    }
    expect(screen.getAllByText("Tema 952").length).toBeGreaterThan(0);

    fireEvent.click(screen.getByRole("combobox", { name: "Filtrar por situação" }));
    fireEvent.click(screen.getByRole("option", { name: "Afetado" }));
    expect(screen.getAllByText("Tema 1124").length).toBeGreaterThan(0);
    expect(screen.queryByText("Tema 952")).toBeNull();

    fireEvent.click(screen.getByRole("combobox", { name: "Filtrar por situação" }));
    fireEvent.click(screen.getByRole("option", { name: "Todas as situações" }));
    fireEvent.click(screen.getByRole("combobox", { name: "Filtrar por espécie" }));
    fireEvent.click(screen.getByRole("option", { name: "IAC" }));
    expect(screen.getAllByText("Tema IAC-10").length).toBeGreaterThan(0);

    fireEvent.click(screen.getByRole("button", { name: "Limpar filtros" }));
    fireEvent.change(searchInput, { target: { value: "952" } });
    fireEvent.click(screen.getByRole("button", { name: "Abrir ficha do Tema 952" }));

    const sheetDialog = screen.getByRole("dialog");
    expect(within(sheetDialog).getByText("Resumo da tese / questão submetida")).toBeInTheDocument();
    expect(
      within(sheetDialog).getByText(/consumidor não pode ser compelido a contratar seguro/u),
    ).toBeInTheDocument();
    expect(within(sheetDialog).getByRole("link", { name: /Abrir no STJ/u })).toHaveAttribute(
      "href",
      expect.stringContaining("stj.jus.br"),
    );

    const writeTextSpy = vi.fn((): Promise<void> => Promise.resolve());
    Object.defineProperty(navigator, "clipboard", {
      configurable: true,
      value: { writeText: writeTextSpy },
    });
    fireEvent.click(screen.getByRole("button", { name: /Copiar referência/u }));
    expect(writeTextSpy).toHaveBeenCalledWith(expect.stringContaining(STJ_ATTRIBUTION));
  });
});
