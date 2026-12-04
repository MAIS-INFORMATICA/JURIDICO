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

  it("abre a ficha lateral com processos vinculados e link para /processos", async () => {
    await renderClientesPage();

    fireEvent.click(screen.getByRole("button", { name: "Ver ficha de Maria Aparecida Silva" }));

    expect(screen.getByText(/1002345-67\.2026\.8\.26\.0100/u)).toBeInTheDocument();
    const link = screen.getByRole("link", { name: /Ver processos do cliente/u });
    expect(link).toHaveAttribute("href", "/processos?cliente=cli-maria-silva");
  });

  it("permite cadastrar e editar cliente em memória com aviso de simulação", async () => {
    await renderClientesPage();

    fireEvent.click(screen.getByRole("button", { name: /Novo cliente/u }));
    expect(
      screen.getByText(/Simulação em memória local: nenhuma informação é salva/u),
    ).toBeInTheDocument();

    fireEvent.change(screen.getByLabelText("Nome completo ou razão social"), {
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
  });
});
