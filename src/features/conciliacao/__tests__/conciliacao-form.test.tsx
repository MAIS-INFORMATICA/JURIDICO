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

describe("Módulo Conciliação — criação e edição de negociação", () => {
  it(
    "cria nova negociação / acordo em memória com cálculo demonstrativo na ficha",
    async () => {
      const toastSpy = vi.spyOn(toast, "success");
      renderConciliacaoPage();

      fireEvent.click(await screen.findByRole("button", { name: "Nova negociação / acordo" }));
      expect(
        await screen.findByRole("heading", { name: "Nova negociação / acordo" }),
      ).toBeInTheDocument();

      fireEvent.change(screen.getByLabelText("Cliente fictício"), {
        target: { value: "Lúcia Helena Fictícia" },
      });
      fireEvent.change(screen.getByLabelText("Número CNJ / processo"), {
        target: { value: "1008888-22.2026.8.26.0100" },
      });
      fireEvent.change(screen.getByLabelText("Parte contrária"), {
        target: { value: "Banco Nacional Demo S.A." },
      });
      fireEvent.change(screen.getByLabelText("Valor pretendido (R$)"), {
        target: { value: "40000" },
      });
      fireEvent.change(screen.getByLabelText("Oferta atual/inicial (R$)"), {
        target: { value: "30000" },
      });
      fireEvent.change(screen.getByLabelText("Honorários sobre acordo (%)"), {
        target: { value: "20" },
      });
      fireEvent.click(screen.getByRole("button", { name: "Cadastrar negociação" }));

      expect(toastSpy).toHaveBeenCalledWith("Negociação criada em memória (simulação fictícia).");
      toastSpy.mockRestore();
      expect(screen.getAllByText("Lúcia Helena Fictícia").length).toBeGreaterThan(0);

      const detailButtons = screen.getAllByRole("button", { name: "Detalhes" });
      const firstButton = detailButtons[0];
      if (firstButton !== undefined) {
        fireEvent.click(firstButton);
      }

      expect(await screen.findByText("Histórico cronológico de propostas")).toBeInTheDocument();
      expect(screen.getAllByText("75,0%").length).toBeGreaterThan(0);
      expect(screen.getAllByText(/24\.000,00/u).length).toBeGreaterThan(0);
      expect(screen.getAllByText(/6\.000,00/u).length).toBeGreaterThan(0);
    },
    15_000,
  );

  it(
    "edita negociação existente em memória pela ficha lateral",
    async () => {
      const toastSpy = vi.spyOn(toast, "success");
      renderConciliacaoPage();

      const detailButtons = await screen.findAllByRole("button", { name: "Detalhes" });
      const firstButton = detailButtons[0];
      if (firstButton !== undefined) {
        fireEvent.click(firstButton);
      }

      fireEvent.click(await screen.findByRole("button", { name: "Editar negociação" }));
      expect(await screen.findByText("Editar negociação / acordo")).toBeInTheDocument();

      fireEvent.change(screen.getByLabelText("Local / sala fictícia"), {
        target: { value: "Sala Virtual Atualizada 09" },
      });
      fireEvent.click(screen.getByRole("button", { name: "Salvar alterações" }));

      expect(toastSpy).toHaveBeenCalledWith("Negociação atualizada em memória (simulação fictícia).");
      toastSpy.mockRestore();
      expect(screen.getByText("Sala Virtual Atualizada 09")).toBeInTheDocument();
    },
    15_000,
  );
});
