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
import { toast } from "sonner";
import { describe, expect, it, vi } from "vitest";
import { ConciliacaoPage } from "@/features/conciliacao/conciliacao-page";

function renderConciliacaoPage(): void {
  const rootRoute = createRootRoute({
    component: (): ReactElement => <Outlet />,
  });
  const conciliacaoRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: "/conciliacao",
    component: ConciliacaoPage,
  });
  const processosRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: "/processos",
    component: (): ReactElement => <div>Processos</div>,
  });
  const router = createRouter({
    routeTree: rootRoute.addChildren([conciliacaoRoute, processosRoute]),
    history: createMemoryHistory({ initialEntries: ["/conciliacao"] }),
  });
  render(<RouterProvider router={router} />);
}

describe("Módulo Conciliação", () => {
  it("renderiza acordos fictícios em BRL e filtra por cliente ou processo", async () => {
    renderConciliacaoPage();

    expect(await screen.findByRole("heading", { name: "Conciliação" })).toBeInTheDocument();
    expect(screen.getAllByText("Maria Aparecida Silva").length).toBeGreaterThan(0);
    expect(screen.getAllByText("João Carlos de Oliveira").length).toBeGreaterThan(0);

    const searchInput = screen.getByLabelText(
      "Buscar conciliação por cliente, processo ou parte contrária",
    );
    fireEvent.change(searchInput, { target: { value: "5001234-89" } });

    expect(screen.getAllByText("João Carlos de Oliveira").length).toBeGreaterThan(0);
    expect(screen.queryByText("Maria Aparecida Silva")).not.toBeInTheDocument();
  });

  it("abre detalhes com cálculo de recuperação, líquido ao cliente e link com processo", async () => {
    renderConciliacaoPage();

    const detailButtons = await screen.findAllByRole("button", { name: "Detalhes" });
    const firstButton = detailButtons[0];
    if (firstButton !== undefined) {
      fireEvent.click(firstButton);
    }

    expect(await screen.findByText("Histórico cronológico de propostas")).toBeInTheDocument();
    expect(screen.getAllByText("67,2%").length).toBeGreaterThan(0);
    expect(screen.getAllByText(/16\.125,00/u).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/5\.375,00/u).length).toBeGreaterThan(0);
    expect(screen.getByRole("link", { name: "Ver processo vinculado" })).toHaveAttribute(
      "href",
      "/processos?processo=1002345-67.2026.8.26.0100",
    );
  });

  it("registra nova contraproposta com parcelamento e exibe estado vazio ao filtrar sem match", async () => {
    const toastSpy = vi.spyOn(toast, "success");
    renderConciliacaoPage();

    const proposalButtons = await screen.findAllByRole("button", { name: "Contraproposta" });
    const firstProposalButton = proposalButtons[0];
    if (firstProposalButton !== undefined) {
      fireEvent.click(firstProposalButton);
    }

    expect(await screen.findByText("Nova contraproposta")).toBeInTheDocument();
    fireEvent.change(screen.getByLabelText("Valor da proposta (R$)"), {
      target: { value: "25500" },
    });
    fireEvent.change(screen.getByLabelText("Parcelamento / condição"), {
      target: { value: "3x mensais sem juros" },
    });
    fireEvent.change(screen.getByLabelText("Observações da rodada"), {
      target: { value: "Oferta ajustada em teste unitário." },
    });
    fireEvent.click(screen.getByRole("button", { name: "Registrar rodada" }));

    expect(screen.getAllByText(/25\.500,00/u).length).toBeGreaterThan(0);
    expect(toastSpy).toHaveBeenCalledWith(
      "Contraproposta registrada em memória (simulação fictícia).",
    );
    toastSpy.mockRestore();

    fireEvent.change(
      screen.getByLabelText("Buscar conciliação por cliente, processo ou parte contrária"),
      { target: { value: "nao-existe-acordo" } },
    );
    expect(screen.getByText("Nenhuma negociação encontrada")).toBeInTheDocument();
  });
});
