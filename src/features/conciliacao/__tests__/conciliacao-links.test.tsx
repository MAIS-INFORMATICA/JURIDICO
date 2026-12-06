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

describe("Conciliação — vínculo com Processo e aviso de rascunho (Issue #45)", () => {
  it("permite vincular processo fictício do escritório ativo e exibe link por processId na ficha", async () => {
    renderConciliacaoPage();

    fireEvent.click(await screen.findByRole("button", { name: "Nova negociação / acordo" }));
    fireEvent.click(await screen.findByRole("combobox", { name: "Processo fictício vinculado" }));
    fireEvent.click(
      screen.getByRole("option", { name: /1008901-45\.2026\.8\.26\.0100 · Lucia Helena Pereira/u }),
    );

    expect(screen.getByLabelText("Cliente fictício")).toHaveValue("Lucia Helena Pereira");
    expect(screen.getByLabelText("Número CNJ / processo")).toHaveValue("1008901-45.2026.8.26.0100");

    fireEvent.click(screen.getByRole("button", { name: "Cadastrar negociação" }));

    const detailButtons = screen.getAllByRole("button", { name: "Detalhes" });
    const firstButton = detailButtons[0];
    if (firstButton !== undefined) {
      fireEvent.click(firstButton);
    }

    expect(await screen.findByRole("link", { name: "Abrir ficha (proc-1008901)" })).toHaveAttribute(
      "href",
      "/processos?processo=proc-1008901",
    );
    expect(
      screen.getByText(
        "Simulação e contraproposta operam como rascunho em memória e não gravam nem enviam ao banco/parte contrária.",
      ),
    ).toBeInTheDocument();
  }, 15_000);

  it("exibe alerta quando vínculo de processo está ausente no escritório ativo e reforça rascunho na contraproposta", async () => {
    renderConciliacaoPage();

    fireEvent.click(await screen.findByRole("combobox", { name: "Selecionar escritório fictício" }));
    fireEvent.click(screen.getByRole("option", { name: "Núcleo Previdenciário Tocantins" }));

    const detailButtons = screen.getAllByRole("button", { name: "Detalhes" });
    const firstButton = detailButtons[0];
    if (firstButton !== undefined) {
      fireEvent.click(firstButton);
    }

    expect(
      await screen.findByText(
        "Vínculo ausente no escritório ativo — selecione ou confira o processo manualmente.",
      ),
    ).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Registrar contraproposta" }));
    const draftNotices = await screen.findAllByText(
      /Simulação e contraproposta operam como rascunho em memória e não gravam nem enviam ao banco\/parte contrária\./u,
    );
    expect(draftNotices.length).toBeGreaterThanOrEqual(2);
  }, 15_000);
});
