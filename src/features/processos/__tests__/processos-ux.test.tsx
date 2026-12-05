import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { toast } from "sonner";
import { afterEach, describe, expect, it, vi } from "vitest";
import { ProcessosPage } from "@/features/processos/processos-page";

describe("UX e Produtividade em Processos (/processos)", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("alterna para Agenda de Prazos, filtra fatais/pendentes/cumpridos e alterna cumprimento", () => {
    const toastSpy = vi.spyOn(toast, "success");
    render(<ProcessosPage />);

    expect(screen.getByText("Prazos fatais pendentes")).toBeInTheDocument();
    expect(screen.getByText("0 prazo(s) cumprido(s)")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: /Agenda de Prazos/u }));

    expect(screen.getByRole("region", { name: "Agenda consolidada de prazos" })).toBeInTheDocument();
    expect(screen.getByText(/Protocolo de manifestação sobre contestação bancária/u)).toBeInTheDocument();
    expect(screen.getByText(/Audiência preliminar de conciliação/u)).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: /Somente fatais/u }));
    expect(screen.getByText(/Protocolo de manifestação sobre contestação bancária/u)).toBeInTheDocument();
    expect(screen.queryByText(/Audiência preliminar de conciliação/u)).toBeNull();

    const toggleCheckbox = screen.getByRole("checkbox", {
      name: /Marcar prazo Contestação do processo 1002345-67\.2026\.8\.26\.0100 como cumprido/u,
    });
    fireEvent.click(toggleCheckbox);

    expect(toastSpy).toHaveBeenCalledWith("Prazo marcado como cumprido em memória.");
    expect(screen.getByText("1 prazo(s) cumprido(s)")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: /Cumpridos/u }));
    expect(screen.getByText(/Protocolo de manifestação sobre contestação bancária/u)).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: /Pendentes/u }));
    expect(screen.queryByText(/Protocolo de manifestação sobre contestação bancária/u)).toBeNull();
    expect(screen.getByText(/Réplica à contestação da autarquia/u)).toBeInTheDocument();
  });

  it("permite marcar prazo como cumprido dentro da ficha do processo e atualiza contadores", () => {
    const toastSpy = vi.spyOn(toast, "success");
    render(<ProcessosPage />);

    fireEvent.click(
      screen.getByRole("button", { name: "Abrir ficha do processo 1002345-67.2026.8.26.0100" }),
    );
    expect(screen.getByText("1 pendente(s) · 0 cumprido(s)")).toBeInTheDocument();

    fireEvent.click(
      screen.getByRole("checkbox", { name: "Marcar prazo Contestação como cumprido" }),
    );
    expect(screen.getByText("0 pendente(s) · 1 cumprido(s)")).toBeInTheDocument();
    expect(toastSpy).toHaveBeenCalledWith("Prazo marcado como cumprido em memória.");

    fireEvent.click(
      screen.getByRole("checkbox", { name: "Desmarcar prazo Contestação como cumprido" }),
    );
    expect(screen.getByText("1 pendente(s) · 0 cumprido(s)")).toBeInTheDocument();
    expect(toastSpy).toHaveBeenCalledWith("Prazo reaberto como pendente em memória.");
  });

  it("copia CNJ na listagem e na ficha usando clipboard e fallback seguro", async () => {
    const toastSpy = vi.spyOn(toast, "success");
    const writeTextMock = vi.fn(() => Promise.resolve());
    Object.defineProperty(navigator, "clipboard", {
      configurable: true,
      value: { writeText: writeTextMock },
    });

    render(<ProcessosPage />);

    fireEvent.click(screen.getByRole("button", { name: "Copiar CNJ 1002345-67.2026.8.26.0100" }));
    await waitFor(() => {
      expect(writeTextMock).toHaveBeenCalledWith("1002345-67.2026.8.26.0100");
      expect(toastSpy).toHaveBeenCalledWith("Número CNJ copiado: 1002345-67.2026.8.26.0100");
    });

    Object.defineProperty(navigator, "clipboard", {
      configurable: true,
      value: undefined,
    });
    fireEvent.click(
      screen.getByRole("button", { name: "Abrir ficha do processo 5001234-89.2026.4.03.6100" }),
    );
    const sheetButtons = screen.getAllByRole("button", { name: "Copiar CNJ" });
    const lastButton = sheetButtons.at(-1);
    expect(lastButton).toBeDefined();
    if (lastButton !== undefined) {
      fireEvent.click(lastButton);
    }
    expect(toastSpy).toHaveBeenCalledWith(
      "Número CNJ copiado em memória: 5001234-89.2026.4.03.6100",
    );
  });

  it("dispara exportação CSV dos processos filtrados com toast de confirmação", () => {
    const toastSpy = vi.spyOn(toast, "success");
    render(<ProcessosPage />);

    fireEvent.change(screen.getByLabelText("Buscar processos"), {
      target: { value: "5001234-89.2026.4.03.6100" },
    });
    fireEvent.click(screen.getByRole("button", { name: "Exportar CSV (fictício)" }));

    expect(toastSpy).toHaveBeenCalledWith("Exportação CSV (fictício) gerada com 1 processo(s).");
  });
});
