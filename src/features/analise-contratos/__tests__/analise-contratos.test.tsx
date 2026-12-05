import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { AnaliseContratosPage } from "@/features/analise-contratos/analise-contratos-page";

describe("AnaliseContratosPage", () => {
  it("renderiza indicadores, lista inicial e alterna escritório fictício", () => {
    render(<AnaliseContratosPage />);

    expect(screen.getByRole("heading", { name: "Análise de Contratos" })).toBeInTheDocument();
    expect(screen.getAllByText("Maria Aparecida Silva").length).toBeGreaterThan(0);
    expect(screen.queryByText("Raimundo Nonato Aires")).not.toBeInTheDocument();

<<<<<<< HEAD
    fireEvent.click(screen.getByRole("combobox", { name: "Selecionar escritório fictício" }));
=======
    const officeTrigger = screen.getByRole("combobox", { name: "Selecionar escritório fictício" });
    fireEvent.click(officeTrigger);
>>>>>>> feat/estrutura-e-telas-front
    fireEvent.click(screen.getByRole("option", { name: "Núcleo Previdenciário Tocantins" }));

    expect(screen.getAllByText("Raimundo Nonato Aires").length).toBeGreaterThan(0);
    expect(screen.queryByText("Maria Aparecida Silva")).not.toBeInTheDocument();
  });

<<<<<<< HEAD
  it("abre ficha, exibe novos campos e adiciona cláusula recalculando potencial", () => {
=======
  it("filtra por busca e abre ficha lateral com cláusulas sinalizadas", () => {
>>>>>>> feat/estrutura-e-telas-front
    render(<AnaliseContratosPage />);

    const searchInput = screen.getByRole("textbox", {
      name: "Buscar por cliente, banco ou contrato",
    });
    fireEvent.change(searchInput, { target: { value: "Ana Paula" } });

<<<<<<< HEAD
    const firstButton = screen.getAllByRole("button", { name: "Ver ficha" })[0];
=======
    expect(screen.getAllByText("Ana Paula Santos").length).toBeGreaterThan(0);
    expect(screen.queryByText("Maria Aparecida Silva")).not.toBeInTheDocument();

    const detailButtons = screen.getAllByRole("button", { name: "Ver ficha" });
    const firstButton = detailButtons[0];
>>>>>>> feat/estrutura-e-telas-front
    expect(firstButton).toBeDefined();
    if (firstButton !== undefined) {
      fireEvent.click(firstButton);
    }

<<<<<<< HEAD
    expect(screen.getByText("19/02/2024")).toBeInTheDocument();
    expect(screen.getByText("5,95% a.m.")).toBeInTheDocument();
    expect(screen.getByText("Desconto mínimo perpétuo sem amortização clara")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Adicionar cláusula" }));
    fireEvent.change(screen.getByLabelText("Título da cláusula"), {
      target: { value: "Tarifa de avaliação irregular" },
    });
    fireEvent.change(screen.getByLabelText("Impacto estimado (R$)"), {
      target: { value: "1500" },
    });
    fireEvent.change(screen.getByLabelText("Resumo da cláusula"), {
      target: { value: "Cobrança sem prestação de serviço comprovada." },
    });
    fireEvent.click(screen.getByRole("button", { name: "Salvar cláusula" }));

    expect(screen.getByText("Tarifa de avaliação irregular")).toBeInTheDocument();
    expect(screen.getAllByText(/12\.950,00/u).length).toBeGreaterThan(0);
  });

  it("registra nova simulação com todos os campos e edita em memória", () => {
    render(<AnaliseContratosPage />);

    fireEvent.click(screen.getByRole("button", { name: "Nova simulação" }));
=======
    expect(
      screen.getByText("Comparativo taxa aplicada vs. referência fictícia"),
    ).toBeInTheDocument();
    expect(screen.getByText("Desconto mínimo perpétuo sem amortização clara")).toBeInTheDocument();
  });

  it("registra nova simulação contratual fictícia em memória local", () => {
    render(<AnaliseContratosPage />);

    fireEvent.click(screen.getByRole("button", { name: "Nova simulação" }));
    expect(screen.getByText("Nova simulação contratual fictícia")).toBeInTheDocument();

>>>>>>> feat/estrutura-e-telas-front
    fireEvent.change(screen.getByLabelText("Cliente (fictício)"), {
      target: { value: "Beatriz Almeida Teste" },
    });
    fireEvent.change(screen.getByLabelText("Código do contrato"), {
      target: { value: "CCB-2026-9901" },
    });
    fireEvent.change(screen.getByLabelText("Instituição fictícia"), {
      target: { value: "Banco Horizonte S.A." },
    });
<<<<<<< HEAD
    fireEvent.change(screen.getByLabelText("Total de parcelas"), { target: { value: "60" } });
    fireEvent.change(screen.getByLabelText("Parcelas pagas"), { target: { value: "15" } });
    fireEvent.change(screen.getByLabelText("Valor da parcela (R$)"), {
      target: { value: "1450" },
    });
    fireEvent.change(screen.getByLabelText("CET (% a.m.)"), { target: { value: "3.45" } });
    fireEvent.change(screen.getByLabelText("Data da contratação"), {
      target: { value: "10/01/2025" },
    });
    fireEvent.change(screen.getByLabelText("Advogado responsável"), {
      target: { value: "Dr. Lucas Andrade" },
    });
    fireEvent.click(screen.getByRole("combobox", { name: "Sistema de amortização" }));
    fireEvent.click(screen.getByRole("option", { name: "SAC" }));
    fireEvent.click(screen.getByRole("button", { name: "Salvar simulação" }));

    expect(screen.getAllByText("Beatriz Almeida Teste").length).toBeGreaterThan(0);

    const viewBtn = screen.getAllByRole("button", { name: "Ver ficha" })[0];
    if (viewBtn !== undefined) {
      fireEvent.click(viewBtn);
    }
    expect(screen.getByText("15 de 60")).toBeInTheDocument();
    expect(screen.getByText("10/01/2025")).toBeInTheDocument();
    expect(screen.getByText("Dr. Lucas Andrade")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Editar análise" }));
    fireEvent.change(screen.getByLabelText("Advogado responsável"), {
      target: { value: "Dra. Marina Farias" },
    });
    fireEvent.click(screen.getByRole("button", { name: "Salvar alterações" }));

    expect(screen.getByText("Dra. Marina Farias")).toBeInTheDocument();
=======
    fireEvent.click(screen.getByRole("button", { name: "Salvar simulação" }));

    expect(screen.getAllByText("Beatriz Almeida Teste").length).toBeGreaterThan(0);
>>>>>>> feat/estrutura-e-telas-front
  });

  it("exibe estados QA de carregamento, erro com retry e vazio", () => {
    render(<AnaliseContratosPage />);

<<<<<<< HEAD
    fireEvent.click(screen.getByRole("combobox", { name: "Simular estado de visualização QA" }));
=======
    const qaTrigger = screen.getByRole("combobox", { name: "Simular estado de visualização QA" });
    fireEvent.click(qaTrigger);
>>>>>>> feat/estrutura-e-telas-front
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
