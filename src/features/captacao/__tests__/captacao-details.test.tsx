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
import { beforeAll, describe, expect, it, vi } from "vitest";
import { CaptacaoPage } from "@/features/captacao/captacao-page";

beforeAll(() => {
  Object.defineProperty(HTMLElement.prototype, "scrollIntoView", {
    writable: true,
    configurable: true,
    value: vi.fn(),
  });
});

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

describe("Módulo Captação — ficha, edição, checklist e anotações", () => {
  it("exibe ficha com campos completos, troca etapa, adiciona item ao checklist e registra anotação", async () => {
    renderCaptacaoPage();

    const detailButtons = await screen.findAllByRole("button", { name: "Detalhes" });
    const firstDetailButton = detailButtons[0];
    if (firstDetailButton !== undefined) {
      fireEvent.click(firstDetailButton);
    }

    expect(await screen.findByText("renata.moura@exemplo.test")).toBeInTheDocument();
    expect(screen.getByText("***.412.890-**")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Abrir clientes" })).toHaveAttribute(
      "href",
      "/clientes",
    );

    fireEvent.click(screen.getByLabelText("Alterar etapa da captação"));
    fireEvent.click(await screen.findByRole("option", { name: "Proposta" }));
    expect(screen.getByRole("button", { name: "Avançar para Convertido" })).toBeInTheDocument();

    fireEvent.change(screen.getByLabelText("Novo item do checklist"), {
      target: { value: "Conferir comprovante de renda fictício" },
    });
    fireEvent.click(screen.getByRole("button", { name: "Adicionar item" }));
    expect(screen.getByText("Conferir comprovante de renda fictício")).toBeInTheDocument();

    fireEvent.change(screen.getByLabelText("Nova anotação de atendimento"), {
      target: { value: "Cliente confirmou envio dos extratos amanhã." },
    });
    fireEvent.click(screen.getByRole("button", { name: "Registrar anotação" }));
    expect(screen.getByText("Cliente confirmou envio dos extratos amanhã.")).toBeInTheDocument();
  });

  it("edita captação existente em memória a partir da ficha lateral", async () => {
    renderCaptacaoPage();

    const detailButtons = await screen.findAllByRole("button", { name: "Detalhes" });
    const firstDetailButton = detailButtons[0];
    if (firstDetailButton !== undefined) {
      fireEvent.click(firstDetailButton);
    }

    fireEvent.click(await screen.findByRole("button", { name: "Editar captação" }));
    expect(await screen.findByText("Editar captação fictícia")).toBeInTheDocument();

    fireEvent.change(screen.getByLabelText("Nome fictício"), {
      target: { value: "Renata Almeida Editada" },
    });
    fireEvent.change(screen.getByLabelText("Cidade / UF"), {
      target: { value: "Jundiaí/SP" },
    });
    fireEvent.click(screen.getByRole("button", { name: "Salvar alterações" }));

    expect(screen.getAllByText("Renata Almeida Editada").length).toBeGreaterThan(0);
    expect(screen.getByText("Jundiaí/SP")).toBeInTheDocument();
  });
});
