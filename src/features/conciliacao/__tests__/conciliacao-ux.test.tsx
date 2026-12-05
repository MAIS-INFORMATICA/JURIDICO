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
import { afterEach, describe, expect, it, vi } from "vitest";
import { ConciliacaoPage } from "@/features/conciliacao/conciliacao-page";
import { buildConciliacaoCsv, escapeConciliacaoCsvCell } from "@/features/conciliacao/csv-export";
import { SILVA_AGREEMENTS_PRIMARY } from "@/features/conciliacao/fixtures-silva";
import type { AgreementRecord } from "@/features/conciliacao/types";
import { simulateAgreementInstallment } from "@/features/conciliacao/utils";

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

describe("Conciliação UX — simulador, recuperação, CSV e toasts", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("calcula parcelamento e honorários dentro dos limites permitidos", () => {
    const simulated = simulateAgreementInstallment(21_500, 10, 20);
    expect(simulated.installmentsCount).toBe(10);
    expect(simulated.attorneyFeesPercent).toBe(20);
    expect(simulated.monthlyInstallmentAmount).toBe(2150);
    expect(simulated.attorneyFeesAmount).toBe(4300);
    expect(simulated.clientNetAmount).toBe(17_200);

    const clamped = simulateAgreementInstallment(10_000, 99, 5);
    expect(clamped.installmentsCount).toBe(36);
    expect(clamped.attorneyFeesPercent).toBe(10);
  });

  it("exibe indicador de recuperação e simula parcelamento/honorários ao vivo na ficha", async () => {
    const toastSpy = vi.spyOn(toast, "success");
    renderConciliacaoPage();

    const recoveryIndicators = await screen.findAllByLabelText(
      "Percentual de recuperação: 67,2%",
    );
    expect(recoveryIndicators.length).toBeGreaterThanOrEqual(2);

    const detailButtons = await screen.findAllByRole("button", { name: "Detalhes" });
    const firstButton = detailButtons[0];
    if (firstButton !== undefined) {
      fireEvent.click(firstButton);
    }

    expect(
      await screen.findByLabelText("Simulador de parcelamento e honorários"),
    ).toBeInTheDocument();

    fireEvent.change(screen.getByLabelText("Simular parcelas (1 a 36)"), {
      target: { value: "10" },
    });
    fireEvent.change(screen.getByLabelText("Simular percentual de honorários (10% a 35%)"), {
      target: { value: "20" },
    });

    expect(screen.getByText(/2\.150,00/u)).toBeInTheDocument();
    expect(screen.getByText(/4\.300,00/u)).toBeInTheDocument();
    expect(screen.getByText(/17\.200,00/u)).toBeInTheDocument();
    expect(screen.getByText("Parcela única")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Aplicar na ficha" }));
    expect(screen.getByText("10x mensais")).toBeInTheDocument();
    expect(toastSpy).toHaveBeenCalledWith("Simulação aplicada à ficha em memória.");
  });

  it("protege CSV contra formula injection e exporta acordos filtrados com toast", async () => {
    expect(escapeConciliacaoCsvCell("=CMD()")).toBe("'=CMD()");
    expect(escapeConciliacaoCsvCell("+123")).toBe("'+123");
    expect(escapeConciliacaoCsvCell("-123")).toBe("'-123");
    expect(escapeConciliacaoCsvCell("@SUM(A1)")).toBe("'@SUM(A1)");
    expect(escapeConciliacaoCsvCell('Texto, com "aspas"')).toBe('"Texto, com ""aspas"""');

    const base = SILVA_AGREEMENTS_PRIMARY[0];
    if (base !== undefined) {
      const injected: AgreementRecord = { ...base, clientName: "=HYPERLINK(\"http://evil\")" };
      const csv = buildConciliacaoCsv([injected]);
      expect(csv).toContain('"\'=HYPERLINK(""http://evil"")"');
    }

    const toastSpy = vi.spyOn(toast, "success");
    renderConciliacaoPage();

    const searchInput = await screen.findByLabelText(
      "Buscar conciliação por cliente, processo ou parte contrária",
    );
    fireEvent.change(searchInput, { target: { value: "Maria Aparecida" } });
    fireEvent.click(screen.getByRole("button", { name: "Exportar CSV (fictício)" }));

    expect(toastSpy).toHaveBeenCalledWith("1 acordo(s) fictício(s) exportado(s) em CSV.");
  });
});
