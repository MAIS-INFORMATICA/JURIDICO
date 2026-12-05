import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { toast } from "sonner";
import { afterEach, describe, expect, it, vi } from "vitest";
import { AnaliseContratosPage } from "@/features/analise-contratos/analise-contratos-page";
import { buildContractsCsv, sanitizeCsvCell } from "@/features/analise-contratos/contract-export";
import { calculateContractRevision } from "@/features/analise-contratos/contract-revision";
import { INITIAL_CONTRACT_ANALYSES } from "@/features/analise-contratos/fixtures";

describe("AnaliseContratos UX e produtividade", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("recalcula simulador interativo de revisão ao ajustar taxa na ficha", () => {
    render(<AnaliseContratosPage />);

    fireEvent.change(screen.getByRole("textbox", { name: "Buscar por cliente, banco ou contrato" }), {
      target: { value: "Maria Aparecida" },
    });
    const viewButtons = screen.getAllByRole("button", { name: "Ver ficha" });
    const firstBtn = viewButtons[0];
    if (firstBtn !== undefined) {
      fireEvent.click(firstBtn);
    }

    expect(screen.getByTestId("contract-sim-rate-diff")).toHaveTextContent("+1,13 p.p.");
    const initialMonthly = screen.getByTestId("contract-sim-monthly-savings").textContent ?? "";

    const rateInput = screen.getByRole("spinbutton", {
      name: "Taxa de referência mensal simulada (% a.m.)",
    });
    fireEvent.change(rateInput, { target: { value: "1.20" } });

    expect(screen.getByTestId("contract-sim-rate-diff")).toHaveTextContent("+1,65 p.p.");
    const updatedMonthly = screen.getByTestId("contract-sim-monthly-savings").textContent ?? "";
    expect(updatedMonthly).not.toBe(initialMonthly);
    expect(screen.getByText(/44 parcelas restantes/u)).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Restaurar referência" }));
    expect(screen.getByTestId("contract-sim-rate-diff")).toHaveTextContent("+1,13 p.p.");
  });

  it("copia resumo da análise e exporta CSV fictício com proteção de fórmula", async () => {
    const writeTextSpy = vi.fn((_text: string) => Promise.resolve());
    Object.defineProperty(navigator, "clipboard", {
      configurable: true,
      value: { writeText: writeTextSpy },
    });
    Object.defineProperty(URL, "createObjectURL", {
      configurable: true,
      value: vi.fn(() => "blob:mock-contratos"),
    });
    Object.defineProperty(URL, "revokeObjectURL", {
      configurable: true,
      value: vi.fn(),
    });
    vi.spyOn(HTMLAnchorElement.prototype, "click").mockImplementation(() => {});
    const toastSpy = vi.spyOn(toast, "success");

    render(<AnaliseContratosPage />);

    fireEvent.change(screen.getByRole("textbox", { name: "Buscar por cliente, banco ou contrato" }), {
      target: { value: "Ana Paula" },
    });
    fireEvent.click(screen.getByRole("button", { name: "Exportar CSV (fictício)" }));
    expect(toastSpy).toHaveBeenCalledWith("CSV fictício exportado (1 contratos filtrados).");

    const viewBtn = screen.getAllByRole("button", { name: "Ver ficha" })[0];
    if (viewBtn !== undefined) {
      fireEvent.click(viewBtn);
    }
    fireEvent.click(screen.getByRole("button", { name: "Copiar resumo da análise" }));

    await waitFor(() => {
      expect(writeTextSpy).toHaveBeenCalledTimes(1);
    });
    expect(writeTextSpy.mock.calls[0]?.[0]).toContain("Ana Paula Santos");
    expect(toastSpy).toHaveBeenCalledWith("Resumo da análise copiado (simulação fictícia).");
  });

  it("protege células CSV contra formula injection e calcula revisão pura", () => {
    expect(sanitizeCsvCell("=CMD('calc')")).toBe("'=CMD('calc')");
    expect(sanitizeCsvCell("+123")).toBe("'+123");
    const first = INITIAL_CONTRACT_ANALYSES[0];
    expect(first).toBeDefined();
    if (first !== undefined) {
      const csv = buildContractsCsv([first]);
      expect(csv).toContain(first.contractCode);
      const rev = calculateContractRevision(first, first.appliedMonthlyRate);
      expect(rev.monthlySavingsBrl).toBe(0);
      expect(rev.totalRemainingSavingsBrl).toBe(0);
    }
  });
});
