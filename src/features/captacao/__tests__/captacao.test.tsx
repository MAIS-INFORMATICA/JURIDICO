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
<<<<<<< HEAD
import { beforeAll, describe, expect, it, vi } from "vitest";
import { CaptacaoPage } from "@/features/captacao/captacao-page";

beforeAll(() => {
  Object.defineProperty(HTMLElement.prototype, "scrollIntoView", {
    writable: true,
    configurable: true,
    value: vi.fn(),
  });
});

=======
import { describe, expect, it } from "vitest";
import { CaptacaoPage } from "@/features/captacao/captacao-page";

>>>>>>> feat/estrutura-e-telas-front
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
<<<<<<< HEAD
  it("renderiza leads fictícios, exibe badges de urgência e filtra por nome ou urgência", async () => {
=======
  it("renderiza leads fictícios e filtra por nome ou assunto", async () => {
>>>>>>> feat/estrutura-e-telas-front
    renderCaptacaoPage();

    expect(await screen.findByRole("heading", { name: "Captação" })).toBeInTheDocument();
    expect(screen.getByText("Renata Almeida Moura")).toBeInTheDocument();
    expect(screen.getByText("Eduardo Teixeira Nogueira")).toBeInTheDocument();
<<<<<<< HEAD
    expect(screen.getAllByText("Urgência Alta").length).toBeGreaterThan(0);
=======
>>>>>>> feat/estrutura-e-telas-front

    const searchInput = screen.getByLabelText("Buscar captação por nome ou assunto");
    fireEvent.change(searchInput, { target: { value: "consignado" } });

    expect(screen.getByText("Renata Almeida Moura")).toBeInTheDocument();
    expect(screen.queryByText("Eduardo Teixeira Nogueira")).not.toBeInTheDocument();
<<<<<<< HEAD

    fireEvent.click(screen.getByRole("button", { name: "Limpar filtros de captação" }));
    fireEvent.click(screen.getByLabelText("Filtrar por urgência"));
    fireEvent.click(await screen.findByRole("option", { name: "Alta" }));

    expect(screen.getByText("Renata Almeida Moura")).toBeInTheDocument();
    expect(screen.queryByText("Eduardo Teixeira Nogueira")).not.toBeInTheDocument();
  });

  it("cadastra nova captação com campos completos em memória e alterna estados QA", async () => {
=======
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
>>>>>>> feat/estrutura-e-telas-front
    renderCaptacaoPage();

    fireEvent.click(await screen.findByRole("button", { name: "Nova captação" }));
    fireEvent.change(screen.getByLabelText("Nome fictício"), {
      target: { value: "Beatriz Ramos Teste" },
    });
<<<<<<< HEAD
    fireEvent.change(screen.getByLabelText("E-mail fictício"), {
      target: { value: "beatriz.teste@exemplo.test" },
    });
    fireEvent.change(screen.getByLabelText("Cidade / UF"), {
      target: { value: "Ribeirão Preto/SP" },
    });
    fireEvent.change(screen.getByLabelText("Assunto"), {
      target: { value: "Revisão de juros fictícia" },
    });
    fireEvent.change(screen.getByLabelText("Condições de honorários fictícias"), {
      target: { value: "25% ao final sobre diferença restituída" },
    });
=======
    fireEvent.change(screen.getByLabelText("Assunto"), {
      target: { value: "Revisão de juros fictícia" },
    });
>>>>>>> feat/estrutura-e-telas-front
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
