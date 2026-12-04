import {
  createMemoryHistory,
  createRootRoute,
  createRoute,
  createRouter,
  Outlet,
  RouterProvider,
} from "@tanstack/react-router";
import { fireEvent, render, screen } from "@testing-library/react";
import type { ReactElement } from "react";
import { describe, expect, it } from "vitest";
import { CaptacaoPage } from "@/features/captacao/captacao-page";

function renderCaptacaoPage(): void {
  const rootRoute = createRootRoute({
    component: (): ReactElement => <Outlet />,
  });
  const captacaoRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: "/captacao",
    component: CaptacaoPage,
  });
  const clientesRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: "/clientes",
    component: (): ReactElement => <div>Clientes</div>,
  });
  const router = createRouter({
    routeTree: rootRoute.addChildren([captacaoRoute, clientesRoute]),
    history: createMemoryHistory({ initialEntries: ["/captacao"] }),
  });
  render(<RouterProvider router={router} />);
}

describe("Módulo Captação", () => {
  it("renderiza leads fictícios e filtra por nome ou assunto", async () => {
    renderCaptacaoPage();

    expect(await screen.findByRole("heading", { name: "Captação" })).toBeInTheDocument();
    expect(screen.getByText("Renata Almeida Moura")).toBeInTheDocument();
    expect(screen.getByText("Eduardo Teixeira Nogueira")).toBeInTheDocument();

    const searchInput = screen.getByLabelText("Buscar captação por nome ou assunto");
    fireEvent.change(searchInput, { target: { value: "consignado" } });

    expect(screen.getByText("Renata Almeida Moura")).toBeInTheDocument();
    expect(screen.queryByText("Eduardo Teixeira Nogueira")).not.toBeInTheDocument();
  });

  it("avança etapa em memória e exibe ficha lateral com link para clientes", async () => {
    renderCaptacaoPage();

    const advanceButton = await screen.findByRole("button", {
      name: "Avançar Renata Almeida Moura para Triagem",
    });
    fireEvent.click(advanceButton);

    expect(
      screen.getByRole("button", { name: "Avançar Renata Almeida Moura para Proposta" }),
    ).toBeInTheDocument();

    const detailButtons = screen.getAllByRole("button", { name: "Detalhes" });
    const firstDetailButton = detailButtons[0];
    if (firstDetailButton !== undefined) {
      fireEvent.click(firstDetailButton);
    }

    expect(await screen.findByText("Checklist de triagem")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Abrir clientes" })).toHaveAttribute(
      "href",
      "/clientes",
    );
  });

  it("cadastra nova captação em memória e alterna estados QA", async () => {
    renderCaptacaoPage();

    fireEvent.click(await screen.findByRole("button", { name: "Nova captação" }));
    fireEvent.change(screen.getByLabelText("Nome fictício"), {
      target: { value: "Beatriz Ramos Teste" },
    });
    fireEvent.change(screen.getByLabelText("Assunto"), {
      target: { value: "Revisão de juros fictícia" },
    });
    fireEvent.click(screen.getByRole("button", { name: "Adicionar em memória" }));

    expect(screen.getByText("Beatriz Ramos Teste")).toBeInTheDocument();

    fireEvent.change(screen.getByLabelText("Buscar captação por nome ou assunto"), {
      target: { value: "termo-inexistente-qa" },
    });
    expect(screen.getByText("Nenhuma captação encontrada")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Limpar filtros" }));
    expect(screen.getByText("Beatriz Ramos Teste")).toBeInTheDocument();
  });
});
