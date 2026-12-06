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
  const router = createRouter({
    routeTree: rootRoute.addChildren([captacaoRoute]),
    history: createMemoryHistory({ initialEntries: ["/captacao"] }),
  });
  render(<RouterProvider router={router} />);
}

describe("Captação — UX, ações rápidas e exportação CSV", () => {
  it("alterna entre Quadro e Lista preservando filtros e exibe progresso do checklist", async () => {
    renderCaptacaoPage();

    expect(await screen.findByLabelText("Quadro de captação por etapas")).toBeInTheDocument();
    expect(screen.getByText("1/3 concluídos")).toBeInTheDocument();

    fireEvent.change(screen.getByLabelText("Buscar captação por nome ou assunto"), {
      target: { value: "consignado" },
    });
    expect(screen.getByText("Renata Almeida Moura")).toBeInTheDocument();
    expect(screen.queryByText("Eduardo Teixeira Nogueira")).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Lista" }));
    expect(screen.getByLabelText("Lista de captação em tabela")).toBeInTheDocument();
    expect(screen.getAllByText("Renata Almeida Moura").length).toBeGreaterThan(0);
    expect(screen.getAllByText("1/3 concluídos").length).toBeGreaterThan(0);
    expect(screen.queryByText("Eduardo Teixeira Nogueira")).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Quadro" }));
    expect(screen.getByLabelText("Quadro de captação por etapas")).toBeInTheDocument();
  });

  it("converte em cliente (simulação), duplica com prefixo e arquiva lead em memória", async () => {
    const successSpy = vi.spyOn(toast, "success");
    const infoSpy = vi.spyOn(toast, "info");
    renderCaptacaoPage();

    const detailButtons = await screen.findAllByRole("button", { name: "Detalhes" });
    const firstButton = detailButtons[0];
    if (firstButton !== undefined) {
      fireEvent.click(firstButton);
    }

    fireEvent.click(await screen.findByRole("button", { name: "Converter em cliente (simulação)" }));
    expect(screen.getByText("Lead convertido em cliente (simulação em memória).")).toBeInTheDocument();
    expect(successSpy).toHaveBeenCalledWith(
      expect.stringContaining("simulação em memória"),
    );

    fireEvent.click(screen.getByRole("button", { name: "Duplicar lead" }));
    const duplicatedHeadings = await screen.findAllByText("(Cópia) Renata Almeida Moura");
    expect(duplicatedHeadings.length).toBeGreaterThan(0);
    expect(successSpy).toHaveBeenCalledWith(expect.stringContaining("(Cópia) Renata Almeida Moura"));

    fireEvent.click(screen.getByRole("button", { name: "Arquivar lead" }));
    expect(screen.queryByText("(Cópia) Renata Almeida Moura")).not.toBeInTheDocument();
    expect(infoSpy).toHaveBeenCalledWith(expect.stringContaining("arquivada"));
  });

  it("exporta CSV fictício dos leads filtrados e dispara feedback com toast", async () => {
    const successSpy = vi.spyOn(toast, "success");
    const createObjectUrlSpy = vi.fn(() => "blob:mock-captacao");
    const revokeObjectUrlSpy = vi.fn();
    Object.defineProperty(URL, "createObjectURL", { writable: true, value: createObjectUrlSpy });
    Object.defineProperty(URL, "revokeObjectURL", { writable: true, value: revokeObjectUrlSpy });
    const clickSpy = vi.spyOn(HTMLAnchorElement.prototype, "click").mockImplementation(() => {});

    renderCaptacaoPage();

    fireEvent.change(await screen.findByLabelText("Buscar captação por nome ou assunto"), {
      target: { value: "consignado" },
    });
    fireEvent.click(screen.getByRole("button", { name: "Exportar CSV (fictício)" }));

    expect(createObjectUrlSpy).toHaveBeenCalledTimes(1);
    expect(clickSpy).toHaveBeenCalledTimes(1);
    expect(revokeObjectUrlSpy).toHaveBeenCalledWith("blob:mock-captacao");
    expect(successSpy).toHaveBeenCalledWith("CSV fictício exportado (1 captações).");
    clickSpy.mockRestore();
  });
});
