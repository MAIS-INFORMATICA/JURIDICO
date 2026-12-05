import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { AnalisePrevidenciariaPage } from "@/features/analise-previdenciaria/analise-previdenciaria-page";

describe("AnalisePrevidenciariaPage", () => {
<<<<<<< HEAD
  it("renderiza indicadores, lista inicial e alterna escritório fictício", () => {
=======
  it("renderiza indicadores, lista inicial e filtra por segurado", () => {
>>>>>>> feat/estrutura-e-telas-front
    render(<AnalisePrevidenciariaPage />);

    expect(screen.getByRole("heading", { name: "Análise Previdenciária" })).toBeInTheDocument();
    expect(screen.getAllByText("João Carlos de Oliveira").length).toBeGreaterThan(0);
<<<<<<< HEAD

    fireEvent.click(screen.getByRole("combobox", { name: "Selecionar escritório fictício" }));
    fireEvent.click(screen.getByRole("option", { name: "Núcleo Previdenciário Tocantins" }));

    expect(screen.getAllByText("Sebastião Pereira Borges").length).toBeGreaterThan(0);
    expect(screen.queryByText("João Carlos de Oliveira")).not.toBeInTheDocument();
  });

  it("abre ficha, altera status, marca checklist e adiciona documento personalizado", () => {
=======
    expect(screen.getAllByText("José Roberto Lima").length).toBeGreaterThan(0);

    const searchInput = screen.getByRole("textbox", { name: "Buscar por segurado ou benefício" });
    fireEvent.change(searchInput, { target: { value: "José Roberto" } });

    expect(screen.getAllByText("José Roberto Lima").length).toBeGreaterThan(0);
    expect(screen.queryByText("João Carlos de Oliveira")).not.toBeInTheDocument();
  });

  it("abre ficha lateral e atualiza progresso do checklist documental em memória", () => {
>>>>>>> feat/estrutura-e-telas-front
    render(<AnalisePrevidenciariaPage />);

    const searchInput = screen.getByRole("textbox", { name: "Buscar por segurado ou benefício" });
    fireEvent.change(searchInput, { target: { value: "José Roberto" } });

<<<<<<< HEAD
    const firstButton = screen.getAllByRole("button", { name: "Ver ficha" })[0];
=======
    const detailButtons = screen.getAllByRole("button", { name: "Ver ficha" });
    const firstButton = detailButtons[0];
>>>>>>> feat/estrutura-e-telas-front
    expect(firstButton).toBeDefined();
    if (firstButton !== undefined) {
      fireEvent.click(firstButton);
    }

<<<<<<< HEAD
    expect(screen.getByText("22/07/1965 (61 anos)")).toBeInTheDocument();
    expect(screen.getByText("18a 6m (ruído e químico)")).toBeInTheDocument();
    expect(screen.getByText("2 de 4 (50%)")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("checkbox", { name: /PPP retificado/u }));
    expect(screen.getByText("3 de 4 (75%)")).toBeInTheDocument();

    fireEvent.change(screen.getByLabelText("Adicionar documento personalizado"), {
      target: { value: "Perfil Profissiográfico complementar" },
    });
    fireEvent.click(screen.getByRole("button", { name: "Adicionar" }));

    expect(screen.getByText("Perfil Profissiográfico complementar")).toBeInTheDocument();
    expect(screen.getByText("3 de 5 (60%)")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("combobox", { name: "Alterar status da análise" }));
    fireEvent.click(screen.getByRole("option", { name: "Apto à concessão" }));
    expect(screen.getAllByText("Apto à concessão").length).toBeGreaterThan(0);
  });

  it("cadastra nova análise previdenciária com novos campos e edita em memória", () => {
    render(<AnalisePrevidenciariaPage />);

    fireEvent.click(screen.getByRole("button", { name: "Nova análise" }));
    fireEvent.change(screen.getByLabelText("Segurado (fictício)"), {
      target: { value: "Antônia Ferreira Teste" },
    });
    fireEvent.change(screen.getByLabelText("CPF mascarado (fictício)"), {
      target: { value: "***.888.777-**" },
    });
    fireEvent.change(screen.getByLabelText("Data de nascimento"), {
      target: { value: "10/04/1962" },
    });
    fireEvent.change(screen.getByLabelText("Idade (anos)"), { target: { value: "64" } });
    fireEvent.change(screen.getByLabelText("NIT / PIS (fictício)"), {
      target: { value: "127.55123.44-0" },
    });
    fireEvent.change(screen.getByLabelText("NB fictício (opcional)"), {
      target: { value: "42/777.888.999-1" },
    });
    fireEvent.change(screen.getByLabelText("DER simulada"), { target: { value: "05/12/2026" } });
    fireEvent.change(screen.getByLabelText("DIB estimada"), { target: { value: "06/12/2026" } });
    fireEvent.change(screen.getByLabelText("Tempo especial"), {
      target: { value: "4a 2m (ruído)" },
    });
    fireEvent.change(screen.getByLabelText("Responsável"), {
      target: { value: "Dr. Tiago Carvalho" },
    });
    fireEvent.click(screen.getByRole("button", { name: "Salvar análise" }));

    expect(screen.getAllByText("Antônia Ferreira Teste").length).toBeGreaterThan(0);

    const viewBtn = screen.getAllByRole("button", { name: "Ver ficha" })[0];
    if (viewBtn !== undefined) {
      fireEvent.click(viewBtn);
    }
    expect(screen.getByText("10/04/1962 (64 anos)")).toBeInTheDocument();
    expect(screen.getByText("42/777.888.999-1")).toBeInTheDocument();
    expect(screen.getByText("4a 2m (ruído)")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Editar análise" }));
    fireEvent.change(screen.getByLabelText("Responsável"), {
      target: { value: "Dra. Beatriz Miranda" },
    });
    fireEvent.click(screen.getByRole("button", { name: "Salvar alterações" }));

    expect(screen.getByText("Dra. Beatriz Miranda")).toBeInTheDocument();
=======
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
>>>>>>> feat/estrutura-e-telas-front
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
