import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { TOCANTINS_PROCESSES } from "@/features/processos/fixtures-tocantins";
<<<<<<< HEAD
import { TOCANTINS_PROCESSES_EXTRA } from "@/features/processos/fixtures-tocantins-b";
=======
>>>>>>> feat/estrutura-e-telas-front
import { ProcessosPage } from "@/features/processos/processos-page";
import { validateCnjNumber } from "@/features/shared/cnj";

describe("Tela de Processos (/processos)", () => {
<<<<<<< HEAD
  it("mantém números CNJ válidos nas fixtures de núcleo-tocantins", () => {
    expect(TOCANTINS_PROCESSES.every((item) => validateCnjNumber(item.cnjNumber))).toBe(true);
    expect(TOCANTINS_PROCESSES_EXTRA.every((item) => validateCnjNumber(item.cnjNumber))).toBe(true);
=======
  it("mantém números CNJ válidos nas novas fixtures de núcleo-tocantins", () => {
    expect(TOCANTINS_PROCESSES.every((item) => validateCnjNumber(item.cnjNumber))).toBe(true);
>>>>>>> feat/estrutura-e-telas-front
  });

  it("renderiza processos do dashboard e filtra por termo de busca", () => {
    render(<ProcessosPage />);

    expect(screen.getAllByText("1002345-67.2026.8.26.0100").length).toBeGreaterThan(0);
    expect(screen.getAllByText("5001234-89.2026.4.03.6100").length).toBeGreaterThan(0);

    fireEvent.change(screen.getByLabelText("Buscar processos"), {
      target: { value: "5001234-89.2026.4.03.6100" },
    });

    expect(screen.getAllByText("5001234-89.2026.4.03.6100").length).toBeGreaterThan(0);
    expect(screen.queryByText("1002345-67.2026.8.26.0100")).toBeNull();
  });

  it("aplica filtro por cliente vindo da URL e permite limpar", () => {
    render(<ProcessosPage initialClientId="cli-maria-silva" />);

    expect(screen.getByText("Filtro ativo por cliente: Maria Aparecida Silva")).toBeInTheDocument();
    expect(screen.getAllByText("1002345-67.2026.8.26.0100").length).toBeGreaterThan(0);
    expect(screen.queryByText("5001234-89.2026.4.03.6100")).toBeNull();

    fireEvent.click(screen.getByRole("button", { name: /Limpar filtro da URL/u }));
    expect(screen.getAllByText("5001234-89.2026.4.03.6100").length).toBeGreaterThan(0);
  });

<<<<<<< HEAD
  it("abre automaticamente a ficha ao receber processo na URL com prazos e metadados", () => {
=======
  it("abre automaticamente a ficha ao receber processo na URL com prazos e documento sintético", () => {
>>>>>>> feat/estrutura-e-telas-front
    render(<ProcessosPage initialProcessId="proc-to-1011" />);

    expect(screen.getByText("Processo destacado pela URL: proc-to-1011")).toBeInTheDocument();
    expect(screen.getByText(/Prazos vinculados/u)).toBeInTheDocument();
<<<<<<< HEAD
    expect(screen.getByText(/Parte contrária: INSS/u)).toBeInTheDocument();
    expect(screen.getByText(/Peça sintética · Rol de Testemunhas/u)).toBeInTheDocument();
  });

  it("valida CNJ em tempo real e salva novos campos jurídicos em memória", () => {
=======
    expect(screen.getByText(/Documento sintético \(prévia demonstrativa\)/u)).toBeInTheDocument();
    expect(screen.getByText(/Peça sintética · Rol de Testemunhas/u)).toBeInTheDocument();
  });

  it("valida CNJ em tempo real no cadastro em memória e bloqueia CNJ inválido", () => {
>>>>>>> feat/estrutura-e-telas-front
    render(<ProcessosPage />);

    fireEvent.click(screen.getByRole("button", { name: /Novo processo/u }));

    const cnjInput = screen.getByLabelText("Número CNJ (validação módulo 97-10)");
    const submitButton = screen.getByRole("button", { name: "Cadastrar em memória" });

    fireEvent.change(cnjInput, { target: { value: "0000001-67.2026.8.26.0100" } });
<<<<<<< HEAD
    expect(screen.getByText(/Número CNJ inválido\. Confira os 20 dígitos/u)).toBeInTheDocument();
=======
    expect(
      screen.getByText(/Número CNJ inválido\. Confira os 20 dígitos/u),
    ).toBeInTheDocument();
>>>>>>> feat/estrutura-e-telas-front
    expect(submitButton).toBeDisabled();

    fireEvent.change(cnjInput, { target: { value: "00000016820268260100" } });
    expect(cnjInput).toHaveValue("0000001-68.2026.8.26.0100");
<<<<<<< HEAD
=======
    expect(screen.getByText(/CNJ válido \(dígito verificador confirmado\)/u)).toBeInTheDocument();
>>>>>>> feat/estrutura-e-telas-front
    expect(submitButton).toBeEnabled();

    fireEvent.change(screen.getByLabelText("Assunto"), {
      target: { value: "Ação revisional demonstrativa" },
    });
<<<<<<< HEAD
    fireEvent.change(screen.getByLabelText("Parte contrária"), {
      target: { value: "Banco Estrela S.A." },
    });
    fireEvent.change(screen.getByLabelText("Classe processual"), {
      target: { value: "Ação Declaratória" },
    });
    fireEvent.change(screen.getByLabelText("Valor da causa (R$)"), {
      target: { value: "45000" },
    });
    fireEvent.click(screen.getByLabelText("Segredo de justiça"));
    fireEvent.click(submitButton);

    expect(screen.getAllByText("0000001-68.2026.8.26.0100").length).toBeGreaterThan(0);
    expect(screen.getByText(/Parte contrária: Banco Estrela S\.A\./u)).toBeInTheDocument();
    expect(screen.getByText(/Classe: Ação Declaratória/u)).toBeInTheDocument();
    expect(screen.getAllByText("Segredo de justiça").length).toBeGreaterThan(0);
  }, 15_000);

  it("permite editar processo existente com validação CNJ e adicionar prazo vinculado", () => {
    render(<ProcessosPage />);

    fireEvent.click(
      screen.getByRole("button", { name: "Abrir ficha do processo 1002345-67.2026.8.26.0100" }),
    );

    fireEvent.click(screen.getByRole("button", { name: /Novo prazo vinculado/u }));
    fireEvent.change(screen.getByLabelText("Tipo do prazo"), { target: { value: "Memoriais" } });
    fireEvent.change(screen.getByLabelText("Data"), { target: { value: "15/12/2026" } });
    fireEvent.change(screen.getByLabelText("Horário"), { target: { value: "17:30" } });
    fireEvent.change(screen.getByLabelText("Descrição"), {
      target: { value: "Entrega de memoriais finais em memória." },
    });
    fireEvent.click(screen.getByLabelText("Prazo fatal"));
    fireEvent.click(screen.getByRole("button", { name: "Salvar prazo" }));

    expect(screen.getByText("Prazos vinculados (2)")).toBeInTheDocument();
    expect(screen.getByText("Entrega de memoriais finais em memória.")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: /Editar processo/u }));
    const cnjInput = screen.getByLabelText("Número CNJ (validação módulo 97-10)");
    fireEvent.change(cnjInput, { target: { value: "1002345-00.2026.8.26.0100" } });
    expect(screen.getByRole("button", { name: "Salvar alterações" })).toBeDisabled();

    fireEvent.change(cnjInput, { target: { value: "0000001-68.2026.8.26.0100" } });
    fireEvent.change(screen.getByLabelText("Assunto"), {
      target: { value: "Revisional de consignado atualizado" },
    });
    fireEvent.click(screen.getByRole("button", { name: "Salvar alterações" }));

    expect(screen.getAllByText("Revisional de consignado atualizado").length).toBeGreaterThan(0);
  }, 15_000);

  it("filtra processos por prioridade e sistema do tribunal", () => {
    render(<ProcessosPage />);

    fireEvent.click(screen.getByRole("combobox", { name: "Filtrar processos por prioridade" }));
    fireEvent.click(screen.getByRole("option", { name: "Doença grave" }));

    expect(screen.getAllByText("5003456-21.2026.4.03.6100").length).toBeGreaterThan(0);
    expect(screen.queryByText("1002345-67.2026.8.26.0100")).toBeNull();

    fireEvent.click(screen.getByRole("button", { name: "Limpar filtros" }));
    fireEvent.click(screen.getByRole("combobox", { name: "Filtrar processos por sistema" }));
    fireEvent.click(screen.getByRole("option", { name: "e-SAJ" }));

    expect(screen.getAllByText("1002345-67.2026.8.26.0100").length).toBeGreaterThan(0);
    expect(screen.queryByText("5001234-89.2026.4.03.6100")).toBeNull();
=======
    fireEvent.click(submitButton);

    expect(screen.getAllByText("0000001-68.2026.8.26.0100").length).toBeGreaterThan(0);
>>>>>>> feat/estrutura-e-telas-front
  });
});
