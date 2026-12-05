import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { toast } from "sonner";
import { afterEach, describe, expect, it, vi } from "vitest";
import { AnalisePrevidenciariaPage } from "@/features/analise-previdenciaria/analise-previdenciaria-page";
import { INITIAL_PREV_ANALYSES } from "@/features/analise-previdenciaria/fixtures";
import { buildPrevCsv, sanitizePrevCsvCell } from "@/features/analise-previdenciaria/prev-export";
import { calculatePrevPointsSimulation } from "@/features/analise-previdenciaria/prev-points-calc";

describe("AnalisePrevidenciaria UX e produtividade", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("exibe e recalcula simulador visual de regra de pontos e carência na ficha", () => {
    render(<AnalisePrevidenciariaPage />);

    fireEvent.change(screen.getByRole("textbox", { name: "Buscar por segurado ou benefício" }), {
      target: { value: "José Roberto" },
    });
    const viewBtn = screen.getAllByRole("button", { name: "Ver ficha" })[0];
    if (viewBtn !== undefined) {
      fireEvent.click(viewBtn);
    }

    expect(screen.getByTestId("prev-sim-points-value")).toHaveTextContent("87,2 / 102 pts");
    expect(screen.getByTestId("prev-sim-points-delta")).toHaveTextContent("Faltam 14,8 pontos");
    expect(screen.getByTestId("prev-sim-carencia-value")).toHaveTextContent("314 / 180 meses");
    expect(screen.getByTestId("prev-sim-carencia-delta")).toHaveTextContent(
      "Carência mínima de 180 meses atingida.",
    );

    fireEvent.click(screen.getByRole("button", { name: "86 pts (Esp.)" }));
    expect(screen.getByTestId("prev-sim-points-value")).toHaveTextContent("87,2 / 86 pts");
    expect(screen.getByTestId("prev-sim-points-delta")).toHaveTextContent(
      "Meta atingida (+1,2 pontos",
    );
  });

  it("copia resumo previdenciário e exporta CSV fictício das análises filtradas", async () => {
    const writeTextSpy = vi.fn((_text: string) => Promise.resolve());
    Object.defineProperty(navigator, "clipboard", {
      configurable: true,
      value: { writeText: writeTextSpy },
    });
    Object.defineProperty(URL, "createObjectURL", {
      configurable: true,
      value: vi.fn(() => "blob:mock-prev"),
    });
    Object.defineProperty(URL, "revokeObjectURL", {
      configurable: true,
      value: vi.fn(),
    });
    vi.spyOn(HTMLAnchorElement.prototype, "click").mockImplementation(() => {});
    const toastSpy = vi.spyOn(toast, "success");

    render(<AnalisePrevidenciariaPage />);

    fireEvent.change(screen.getByRole("textbox", { name: "Buscar por segurado ou benefício" }), {
      target: { value: "João Carlos" },
    });
    fireEvent.click(screen.getByRole("button", { name: "Exportar CSV (fictício)" }));
    expect(toastSpy).toHaveBeenCalledWith("CSV fictício exportado (1 análises filtradas).");

    const viewBtn = screen.getAllByRole("button", { name: "Ver ficha" })[0];
    if (viewBtn !== undefined) {
      fireEvent.click(viewBtn);
    }
    fireEvent.click(screen.getByRole("button", { name: "Copiar resumo previdenciário" }));

    await waitFor(() => {
      expect(writeTextSpy).toHaveBeenCalledTimes(1);
    });
    expect(writeTextSpy.mock.calls[0]?.[0]).toContain("João Carlos de Oliveira");
    expect(toastSpy).toHaveBeenCalledWith("Resumo previdenciário copiado (simulação fictícia).");
  });

  it("protege células CSV contra formula injection e calcula pontos e carência", () => {
    expect(sanitizePrevCsvCell("@IMPORT")).toBe("'@IMPORT");
    expect(sanitizePrevCsvCell("-100")).toBe("'-100");
    const first = INITIAL_PREV_ANALYSES[0];
    expect(first).toBeDefined();
    if (first !== undefined) {
      const csv = buildPrevCsv([first]);
      expect(csv).toContain(first.protocolCode);
      const sim = calculatePrevPointsSimulation(first, 102);
      expect(sim.currentPoints).toBe(100.3);
      expect(sim.missingPoints).toBe(1.7);
      expect(sim.missingCarenciaMonths).toBe(0);
    }
  });
});
