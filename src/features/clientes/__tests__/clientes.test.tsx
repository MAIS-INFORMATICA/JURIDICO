import {
  RouterProvider,
  createMemoryHistory,
  createRootRoute,
  createRoute,
  createRouter,
} from "@tanstack/react-router";
import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ClientesPage } from "@/features/clientes/clientes-page";

async function renderClientesPage(): Promise<void> {
  const rootRoute = createRootRoute({ component: () => <ClientesPage /> });
  const clientesRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: "/clientes",
    component: () => <ClientesPage />,
  });
  const processosRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: "/processos",
    component: () => <div>Processos</div>,
  });
  const router = createRouter({
    routeTree: rootRoute.addChildren([clientesRoute, processosRoute]),
    history: createMemoryHistory({ initialEntries: ["/clientes"] }),
  });
  await router.load();
  render(<RouterProvider router={router} />);
}

describe("Tela de Clientes (/clientes)", () => {
  it("renderiza os clientes do dashboard e filtra por busca com estado vazio recuperável", async () => {
    await renderClientesPage();

    expect(screen.getAllByText("Maria Aparecida Silva").length).toBeGreaterThan(0);
    expect(screen.getAllByText("João Carlos de Oliveira").length).toBeGreaterThan(0);

    const searchInput = screen.getByLabelText("Buscar clientes");
    fireEvent.change(searchInput, { target: { value: "Maria" } });

    expect(screen.getAllByText("Maria Aparecida Silva").length).toBeGreaterThan(0);
    expect(screen.queryByText("João Carlos de Oliveira")).toBeNull();

    fireEvent.change(searchInput, { target: { value: "InexistenteXYZ" } });
    expect(
      screen.getByText("Nenhum cliente encontrado para os filtros aplicados"),
    ).toBeInTheDocument();

    const clearButtons = screen.getAllByRole("button", { name: "Limpar filtros" });
    const emptyClearButton = clearButtons.at(-1);
    expect(emptyClearButton).toBeDefined();
    if (emptyClearButton !== undefined) {
      fireEvent.click(emptyClearButton);
    }
    expect(screen.getAllByText("João Carlos de Oliveira").length).toBeGreaterThan(0);
  });

<<<<<<< HEAD
  it("exibe ficha jurídica completa e alterna checklist documental em memória", async () => {
    await renderClientesPage();

    fireEvent.click(screen.getByRole("button", { name: "Ver ficha de Fernanda Costa" }));

    expect(screen.getByText(/1007890-34\.2026\.8\.26\.0100/u)).toBeInTheDocument();
    expect(screen.getByText(/RG 41\.908\.331-X/u)).toBeInTheDocument();
    expect(screen.getByText(/Checklist documental \(1\/4\)/u)).toBeInTheDocument();
    expect(screen.getAllByText("Procuração: Pendente").length).toBeGreaterThan(0);

    const residenceCheckbox = screen.getByLabelText(/Comprovante de residência/u);
    fireEvent.click(residenceCheckbox);
    expect(screen.getByText(/Checklist documental \(2\/4\)/u)).toBeInTheDocument();

    const link = screen.getByRole("link", { name: /Ver processos do cliente/u });
    expect(link).toHaveAttribute("href", "/processos?cliente=cli-fernanda-costa");
  });

  it("expõe email, telefone e novos campos PF/PJ ao cadastrar e editar em memória", async () => {
=======
  it("abre a ficha lateral com processos vinculados e link para /processos", async () => {
    await renderClientesPage();

    fireEvent.click(screen.getByRole("button", { name: "Ver ficha de Maria Aparecida Silva" }));

    expect(screen.getByText(/1002345-67\.2026\.8\.26\.0100/u)).toBeInTheDocument();
    const link = screen.getByRole("link", { name: /Ver processos do cliente/u });
    expect(link).toHaveAttribute("href", "/processos?cliente=cli-maria-silva");
  });

  it("permite cadastrar e editar cliente em memória com aviso de simulação", async () => {
>>>>>>> feat/estrutura-e-telas-front
    await renderClientesPage();

    fireEvent.click(screen.getByRole("button", { name: /Novo cliente/u }));
    expect(
      screen.getByText(/Simulação em memória local: nenhuma informação é salva/u),
    ).toBeInTheDocument();

    fireEvent.change(screen.getByLabelText("Nome completo ou razão social"), {
<<<<<<< HEAD
      target: { value: "Empresa Alfa Fictícia Ltda" },
    });
    fireEvent.change(screen.getByLabelText("E-mail"), {
      target: { value: "juridico.alfa@exemplo.invalid" },
    });
    fireEvent.change(screen.getByLabelText("Telefone"), {
      target: { value: "(11) 3333-4444" },
    });
    fireEvent.change(screen.getByLabelText("WhatsApp"), {
      target: { value: "(11) 98888-7777" },
    });
    fireEvent.change(screen.getByLabelText("RG / Inscrição Estadual (sintético)"), {
      target: { value: "IE 110.220.330.440" },
    });
    fireEvent.change(screen.getByLabelText("Profissão / Ramo de atuação"), {
      target: { value: "Transportes rodoviários" },
    });
    fireEvent.change(screen.getByLabelText("Endereço completo (fictício)"), {
      target: { value: "Av. Paulista Simulada, 1500 · CEP 01310-200" },
    });
    fireEvent.change(screen.getByLabelText("Origem do cliente"), {
      target: { value: "Parceria empresarial" },
    });

    fireEvent.click(screen.getByRole("button", { name: "Cadastrar em memória" }));
    expect(screen.getAllByText("Empresa Alfa Fictícia Ltda").length).toBeGreaterThan(0);
    expect(screen.getByText("juridico.alfa@exemplo.invalid")).toBeInTheDocument();
    expect(screen.getByText(/\(11\) 3333-4444/u)).toBeInTheDocument();
    expect(screen.getByText(/IE 110\.220\.330\.440/u)).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: /Editar cadastro/u }));
    fireEvent.change(screen.getByLabelText("Nome completo ou razão social"), {
      target: { value: "Empresa Alfa Atualizada Ltda" },
    });
    fireEvent.change(screen.getByLabelText("E-mail"), {
      target: { value: "contato.alfa@exemplo.invalid" },
    });
    fireEvent.click(screen.getByRole("button", { name: "Salvar alterações" }));
    expect(screen.getAllByText("Empresa Alfa Atualizada Ltda").length).toBeGreaterThan(0);
    expect(screen.getByText("contato.alfa@exemplo.invalid")).toBeInTheDocument();
  }, 15_000);

  it("exibe cliente PJ nas fixtures do segundo escritório (Núcleo Tocantins)", async () => {
    await renderClientesPage();

    fireEvent.click(screen.getByRole("combobox", { name: "Selecionar escritório fictício" }));
    fireEvent.click(screen.getByRole("option", { name: /Núcleo Previdenciário Tocantins/u }));
    expect(screen.getAllByText("Comercial Cerrado Ltda").length).toBeGreaterThan(0);
    fireEvent.click(screen.getByRole("button", { name: "Ver ficha de Comercial Cerrado Ltda" }));
    expect(screen.getByText(/IE 29\.012\.345-6/u)).toBeInTheDocument();
    expect(screen.getByText(/Estado civil: Não aplicável/u)).toBeInTheDocument();
=======
      target: { value: "Juliana Ferreira Lima" },
    });
    fireEvent.click(screen.getByRole("button", { name: "Cadastrar em memória" }));
    expect(screen.getAllByText("Juliana Ferreira Lima").length).toBeGreaterThan(0);

    fireEvent.click(screen.getByRole("button", { name: /Editar cadastro/u }));
    fireEvent.change(screen.getByLabelText("Nome completo ou razão social"), {
      target: { value: "Juliana Ferreira Atualizada" },
    });
    fireEvent.click(screen.getByRole("button", { name: "Salvar alterações" }));
    expect(screen.getAllByText("Juliana Ferreira Atualizada").length).toBeGreaterThan(0);
>>>>>>> feat/estrutura-e-telas-front
  });
});
