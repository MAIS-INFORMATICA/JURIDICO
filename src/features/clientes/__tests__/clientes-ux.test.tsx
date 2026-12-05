import {
  RouterProvider,
  createMemoryHistory,
  createRootRoute,
  createRoute,
  createRouter,
} from "@tanstack/react-router";
import { fireEvent, render, screen } from "@testing-library/react";
import { toast } from "sonner";
import { afterEach, describe, expect, it, vi } from "vitest";
import { calculateClientCompleteness } from "@/features/clientes/client-completeness";
import { buildClientsCsv, sanitizeCsvCell } from "@/features/clientes/client-csv";
import { ClientesPage } from "@/features/clientes/clientes-page";
import { SILVA_CLIENTS_BANKING } from "@/features/clientes/fixtures-silva";

async function renderClientesUxPage(): Promise<void> {
  const rootRoute = createRootRoute({ component: () => <ClientesPage /> });
  const clientesRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: "/clientes",
    component: () => <ClientesPage />,
  });
  const processosRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: "/processos",
    component: () => <div>Processos</div>,
  });
  const router = createRouter({
    routeTree: rootRoute.addChildren([clientesRoute, processosRoute]),
    history: createMemoryHistory({ initialEntries: ["/clientes"] }),
  });
  await router.load();
  render(<RouterProvider router={router} />);
}

afterEach(() => {
  vi.restoreAllMocks();
});

describe("UX e Produtividade em Clientes", () => {
  it("filtra clientes pelo status da procuração na barra de filtros", async () => {
    await renderClientesUxPage();

    fireEvent.click(screen.getByRole("combobox", { name: "Filtrar por status da procuração" }));
    fireEvent.click(screen.getByRole("option", { name: "Pendente" }));

    expect(screen.getAllByText("Fernanda Costa").length).toBeGreaterThan(0);
    expect(screen.queryByText("Maria Aparecida Silva")).toBeNull();

    fireEvent.click(screen.getByRole("combobox", { name: "Filtrar por status da procuração" }));
    fireEvent.click(screen.getByRole("option", { name: "Em revisão" }));

    expect(screen.getAllByText("Carlos Eduardo Souza").length).toBeGreaterThan(0);
    expect(screen.queryByText("Fernanda Costa")).toBeNull();

    fireEvent.click(screen.getByRole("combobox", { name: "Filtrar por status da procuração" }));
    fireEvent.click(screen.getByRole("option", { name: "Procuração: Todas" }));

    expect(screen.getAllByText("Maria Aparecida Silva").length).toBeGreaterThan(0);
  });

  it("calcula e exibe a completude cadastral e documental na listagem e na ficha", async () => {
    const completeClient = SILVA_CLIENTS_BANKING[0];
    const baseIncomplete = SILVA_CLIENTS_BANKING[2];
    expect(completeClient).toBeDefined();
    expect(baseIncomplete).toBeDefined();
    if (completeClient === undefined || baseIncomplete === undefined) {
      return;
    }
    const incompleteClient = { ...baseIncomplete, email: "", phone: "" };
    expect(calculateClientCompleteness(completeClient).percentage).toBe(100);
    expect(calculateClientCompleteness(incompleteClient).percentage).toBe(64);

    const toastSpy = vi.spyOn(toast, "success");
    await renderClientesUxPage();

    expect(screen.getAllByText("100%").length).toBeGreaterThan(0);
    expect(screen.getAllByText("79%").length).toBeGreaterThan(0);

    fireEvent.click(screen.getByRole("button", { name: "Ver ficha de Fernanda Costa" }));
    expect(screen.getByText(/10\/10 campos essenciais preenchidos/u)).toBeInTheDocument();
    expect(screen.getByText(/1\/4 documentos conferidos/u)).toBeInTheDocument();

    fireEvent.click(screen.getByLabelText(/Comprovante de residência/u));
    expect(screen.getByText(/2\/4 documentos conferidos/u)).toBeInTheDocument();
    expect(toastSpy).toHaveBeenCalledWith(expect.stringContaining("Comprovante de residência"));
  });

  it("sanitiza células CSV contra formula injection e exporta clientes filtrados com toast", async () => {
    expect(sanitizeCsvCell("=CMD('calc')")).toBe("'=CMD('calc')");
    expect(sanitizeCsvCell("+SUM(A1:A2)")).toBe("'+SUM(A1:A2)");
    expect(sanitizeCsvCell("-10+20")).toBe("'-10+20");
    expect(sanitizeCsvCell('@"teste",ok')).toBe(`"'@""teste"",ok"`);

    const completeClient = SILVA_CLIENTS_BANKING[0];
    expect(completeClient).toBeDefined();
    if (completeClient === undefined) {
      return;
    }
    const csv = buildClientsCsv([completeClient]);
    expect(csv).toContain("Completude (%)");
    expect(csv).toContain("Maria Aparecida Silva");
    expect(csv).toContain("100%");

    const toastSpy = vi.spyOn(toast, "success");
    const clickSpy = vi.spyOn(HTMLAnchorElement.prototype, "click").mockImplementation(() => {});
    await renderClientesUxPage();

    fireEvent.click(screen.getByRole("combobox", { name: "Filtrar por status da procuração" }));
    fireEvent.click(screen.getByRole("option", { name: "Pendente" }));
    fireEvent.click(screen.getByRole("button", { name: /Exportar CSV \(fictício\)/u }));

    expect(clickSpy).toHaveBeenCalledTimes(1);
    expect(toastSpy).toHaveBeenCalledWith(expect.stringContaining("exportado(s) em CSV"));
  });

  it("exibe toast de feedback ao cadastrar e editar cliente em memória", async () => {
    const toastSpy = vi.spyOn(toast, "success");
    await renderClientesUxPage();

    fireEvent.click(screen.getByRole("button", { name: /Novo cliente/u }));
    fireEvent.change(screen.getByLabelText("Nome completo ou razão social"), {
      target: { value: "Cliente Teste Toast" },
    });
    fireEvent.click(screen.getByRole("button", { name: "Cadastrar em memória" }));
    expect(toastSpy).toHaveBeenCalledWith("Cliente Cliente Teste Toast cadastrado em memória.");

    fireEvent.click(screen.getByRole("button", { name: /Editar cadastro/u }));
    fireEvent.click(screen.getByRole("button", { name: "Salvar alterações" }));
    expect(toastSpy).toHaveBeenCalledWith(
      "Cadastro de Cliente Teste Toast atualizado em memória.",
    );
  }, 15_000);
});
