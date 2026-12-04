import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { AnaliseContratosPage } from "@/features/analise-contratos/analise-contratos-page";

describe("AnaliseContratosPage", () => {
  it("renderiza indicadores, lista inicial e alterna escritório fictício", () => {
    render(<AnaliseContratosPage />);

    expect(screen.getByRole("heading", { name: "Análise de Contratos" })).toBeInTheDocument();
    expect(screen.getAllByText("Maria Aparecida Silva").length).toBeGreaterThan(0);
    expect(screen.queryByText("Raimundo Nonato Aires")).not.toBeInTheDocument();

    const officeTrigger = screen.getByRole("combobox", { name: "Selecionar escritório fictício" });
    fireEvent.click(officeTrigger);
    fireEvent.click(screen.getByRole("option", { name: "Núcleo Previdenciário Tocantins" }));

    expect(screen.getAllByText("Raimundo Nonato Aires").length).toBeGreaterThan(0);
    expect(screen.queryByText("Maria Aparecida Silva")).not.toBeInTheDocument();
  });

  it("filtra por busca e abre ficha lateral com cláusulas sinalizadas", () => {
    render(<AnaliseContratosPage />);

    const searchInput = screen.getByRole("textbox", {
      name: "Buscar por cliente, banco ou contrato",
    });
    fireEvent.change(searchInput, { target: { value: "Ana Paula" } });

    expect(screen.getAllByText("Ana Paula Santos").length).toBeGreaterThan(0);
    expect(screen.queryByText("Maria Aparecida Silva")).not.toBeInTheDocument();

    const detailButtons = screen.getAllByRole("button", { name: "Ver ficha" });
    const firstButton = detailButtons[0];
    expect(firstButton).toBeDefined();
    if (firstButton !== undefined) {
      fireEvent.click(firstButton);
    }

    expect(
      screen.getByText("Comparativo taxa aplicada vs. referência fictícia"),
    ).toBeInTheDocument();
    expect(screen.getByText("Desconto mínimo perpétuo sem amortização clara")).toBeInTheDocument();
  });

  it("registra nova simulação contratual fictícia em memória local", () => {
    render(<AnaliseContratosPage />);

    fireEvent.click(screen.getByRole("button", { name: "Nova simulação" }));
    expect(screen.getByText("Nova simulação contratual fictícia")).toBeInTheDocument();

    fireEvent.change(screen.getByLabelText("Cliente (fictício)"), {
      target: { value: "Beatriz Almeida Teste" },
    });
    fireEvent.change(screen.getByLabelText("Código do contrato"), {
      target: { value: "CCB-2026-9901" },
    });
    fireEvent.change(screen.getByLabelText("Instituição fictícia"), {
      target: { value: "Banco Horizonte S.A." },
    });
    fireEvent.click(screen.getByRole("button", { name: "Salvar simulação" }));

    expect(screen.getAllByText("Beatriz Almeida Teste").length).toBeGreaterThan(0);
  });

  it("exibe estados QA de carregamento, erro com retry e vazio", () => {
    render(<AnaliseContratosPage />);

    const qaTrigger = screen.getByRole("combobox", { name: "Simular estado de visualização QA" });
    fireEvent.click(qaTrigger);
    fireEvent.click(screen.getByRole("option", { name: "QA: Carregando" }));
    expect(screen.getByRole("status")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("combobox", { name: "Simular estado de visualização QA" }));
    fireEvent.click(screen.getByRole("option", { name: "QA: Erro" }));
    expect(screen.getByRole("alert")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Tentar novamente" }));
    expect(screen.getAllByText("Maria Aparecida Silva").length).toBeGreaterThan(0);

    fireEvent.click(screen.getByRole("combobox", { name: "Simular estado de visualização QA" }));
    fireEvent.click(screen.getByRole("option", { name: "QA: Vazio" }));
    expect(screen.getByText("Nenhuma análise contratual encontrada")).toBeInTheDocument();
  });
});
