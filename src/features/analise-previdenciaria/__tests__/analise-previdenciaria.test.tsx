import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { AnalisePrevidenciariaPage } from "@/features/analise-previdenciaria/analise-previdenciaria-page";

describe("AnalisePrevidenciariaPage", () => {
  it("renderiza indicadores, lista inicial e filtra por segurado", () => {
    render(<AnalisePrevidenciariaPage />);

    expect(screen.getByRole("heading", { name: "Análise Previdenciária" })).toBeInTheDocument();
    expect(screen.getAllByText("João Carlos de Oliveira").length).toBeGreaterThan(0);
    expect(screen.getAllByText("José Roberto Lima").length).toBeGreaterThan(0);

    const searchInput = screen.getByRole("textbox", { name: "Buscar por segurado ou benefício" });
    fireEvent.change(searchInput, { target: { value: "José Roberto" } });

    expect(screen.getAllByText("José Roberto Lima").length).toBeGreaterThan(0);
    expect(screen.queryByText("João Carlos de Oliveira")).not.toBeInTheDocument();
  });

  it("abre ficha lateral e atualiza progresso do checklist documental em memória", () => {
    render(<AnalisePrevidenciariaPage />);

    const searchInput = screen.getByRole("textbox", { name: "Buscar por segurado ou benefício" });
    fireEvent.change(searchInput, { target: { value: "José Roberto" } });

    const detailButtons = screen.getAllByRole("button", { name: "Ver ficha" });
    const firstButton = detailButtons[0];
    expect(firstButton).toBeDefined();
    if (firstButton !== undefined) {
      fireEvent.click(firstButton);
    }

    expect(screen.getByText("Checklist documental (memória local)")).toBeInTheDocument();
    expect(screen.getByText("2 de 4 (50%)")).toBeInTheDocument();
    expect(screen.getByText("Quadro comparativo de regras fictícias")).toBeInTheDocument();

    const pppCheckbox = screen.getByRole("checkbox", { name: /PPP retificado/u });
    fireEvent.click(pppCheckbox);

    expect(screen.getByText("3 de 4 (75%)")).toBeInTheDocument();
  });

  it("cadastra nova análise previdenciária fictícia em memória local", () => {
    render(<AnalisePrevidenciariaPage />);

    fireEvent.click(screen.getByRole("button", { name: "Nova análise" }));
    expect(screen.getByText("Nova análise previdenciária fictícia")).toBeInTheDocument();

    fireEvent.change(screen.getByLabelText("Segurado (fictício)"), {
      target: { value: "Antônia Ferreira Teste" },
    });
    fireEvent.click(screen.getByRole("button", { name: "Salvar análise" }));

    expect(screen.getAllByText("Antônia Ferreira Teste").length).toBeGreaterThan(0);
  });

  it("exibe estados QA de carregamento, erro com retry e vazio", () => {
    render(<AnalisePrevidenciariaPage />);

    fireEvent.click(screen.getByRole("combobox", { name: "Simular estado de visualização QA" }));
    fireEvent.click(screen.getByRole("option", { name: "QA: Carregando" }));
    expect(screen.getByRole("status")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("combobox", { name: "Simular estado de visualização QA" }));
    fireEvent.click(screen.getByRole("option", { name: "QA: Erro" }));
    expect(screen.getByRole("alert")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Tentar novamente" }));
    expect(screen.getAllByText("João Carlos de Oliveira").length).toBeGreaterThan(0);

    fireEvent.click(screen.getByRole("combobox", { name: "Simular estado de visualização QA" }));
    fireEvent.click(screen.getByRole("option", { name: "QA: Vazio" }));
    expect(screen.getByText("Nenhuma análise previdenciária encontrada")).toBeInTheDocument();
  });
});
