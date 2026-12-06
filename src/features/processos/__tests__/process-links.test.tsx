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
import { Header } from "@/components/dashboard/header";
import { SILVA_CLIENTS_BANKING } from "@/features/clientes/fixtures-silva";
import { buildInitialProcessFormValues } from "@/features/processos/process-form-helpers";
import { ProcessosPage } from "@/features/processos/processos-page";
import { DemoOfficeProvider } from "@/features/shared/office-context";
import type { DemoOfficeId } from "@/features/shared/types";

function renderHeaderWithRouter(officeId?: DemoOfficeId): void {
  const rootRoute = createRootRoute({
    component: (): ReactElement => (
      <div>
        <Header />
        <Outlet />
      </div>
    ),
  });
  const indexRoute = createRoute({ getParentRoute: () => rootRoute, path: "/", component: (): ReactElement => <div /> });
  const clientesRoute = createRoute({ getParentRoute: () => rootRoute, path: "/clientes", component: (): ReactElement => <div /> });
  const processosRoute = createRoute({ getParentRoute: () => rootRoute, path: "/processos", component: (): ReactElement => <div /> });
  const router = createRouter({
    routeTree: rootRoute.addChildren([indexRoute, clientesRoute, processosRoute]),
    history: createMemoryHistory({ initialEntries: ["/"] }),
  });

  if (officeId === undefined) {
    render(<RouterProvider router={router} />);
    return;
  }
  render(
    <DemoOfficeProvider initialOfficeId={officeId}>
      <RouterProvider router={router} />
    </DemoOfficeProvider>,
  );
}

describe("Vínculos Cliente → Processo e Busca Global (Issue #45)", () => {
  it("pré-seleciona cliente apenas quando pertence ao escritório ativo e evita fallback silencioso", () => {
    const valid = buildInitialProcessFormValues(SILVA_CLIENTS_BANKING, undefined, "cli-ana-santos");
    expect(valid.clientId).toBe("cli-ana-santos");
    expect(valid.clientName).toBe("Ana Paula Santos");

    const crossOffice = buildInitialProcessFormValues(SILVA_CLIENTS_BANKING, undefined, "cli-to-raimundo");
    expect(crossOffice.clientId).toBe("");
    expect(crossOffice.clientName).toBe("");

    const obsolete = buildInitialProcessFormValues(SILVA_CLIENTS_BANKING, undefined, "cli-obsoleto");
    expect(obsolete.clientId).toBe("");
  });

  it("exibe alerta explícito para referência cruzada/obsoleta sem revelar outro escritório e exige seleção manual", () => {
    render(<ProcessosPage initialOfficeId="silva-associados" initialClientId="cli-to-raimundo" />);

    expect(
      screen.getByText("Vínculo não encontrado no escritório ativo — selecione manualmente"),
    ).toBeInTheDocument();
    expect(screen.queryByText(/Raimundo Nonato Ribeiro/u)).toBeNull();

    fireEvent.click(screen.getByRole("button", { name: /Novo processo/u }));
    expect(
      screen.getByText(/Vínculo não encontrado no escritório ativo — selecione manualmente o cliente antes de salvar\./u),
    ).toBeInTheDocument();

    fireEvent.change(screen.getByLabelText("Número CNJ (validação módulo 97-10)"), {
      target: { value: "0000001-68.2026.8.26.0100" },
    });
    expect(screen.getByRole("button", { name: "Cadastrar em memória" })).toBeDisabled();

    fireEvent.click(screen.getByRole("button", { name: "Cancelar" }));
    fireEvent.click(screen.getByRole("button", { name: /Limpar filtro da URL/u }));
    expect(screen.getAllByText("1002345-67.2026.8.26.0100").length).toBeGreaterThan(0);
  }, 15_000);

  it("sinaliza vínculo ausente quando processo da URL pertence a outro escritório", () => {
    render(<ProcessosPage initialOfficeId="silva-associados" initialProcessId="proc-to-1011" />);

    expect(
      screen.getByText("Vínculo não encontrado no escritório ativo — selecione manualmente"),
    ).toBeInTheDocument();
    expect(screen.queryByText(/Raimundo Nonato Ribeiro/u)).toBeNull();
  });

  it("filtra busca global do Header pelo escritório ativo com tipos Cliente, Processo e Prazo", async () => {
    renderHeaderWithRouter();

    const searchInput = await screen.findByLabelText("Buscar cliente, processo ou prazo");
    fireEvent.change(searchInput, { target: { value: "Maria Aparecida" } });

    expect(screen.getByText("Cliente")).toBeInTheDocument();
    expect(screen.getByText("Processo")).toBeInTheDocument();
    expect(screen.getByText("Prazo")).toBeInTheDocument();

    const links = screen.getAllByRole("link");
    expect(links.some((link) => link.getAttribute("href") === "/clientes")).toBe(true);
    expect(links.some((link) => link.getAttribute("href") === "/processos?processo=proc-1002345")).toBe(true);

    fireEvent.change(searchInput, { target: { value: "Raimundo" } });
    expect(
      screen.getByText("Nenhum cliente, processo ou prazo encontrado neste escritório."),
    ).toBeInTheDocument();
  });

  it("atualiza resultados da busca global quando DemoOfficeProvider usa nucleo-tocantins", async () => {
    renderHeaderWithRouter("nucleo-tocantins");

    const searchInput = await screen.findByLabelText("Buscar cliente, processo ou prazo");
    fireEvent.change(searchInput, { target: { value: "Raimundo" } });

    expect(screen.getByText("Cliente")).toBeInTheDocument();
    expect(screen.getByText("Processo")).toBeInTheDocument();
    expect(screen.getByText("Prazo")).toBeInTheDocument();

    const links = screen.getAllByRole("link");
    expect(links.some((link) => link.getAttribute("href") === "/processos?processo=proc-to-1011")).toBe(true);

    fireEvent.change(searchInput, { target: { value: "Maria Aparecida" } });
    expect(
      screen.getByText("Nenhum cliente, processo ou prazo encontrado neste escritório."),
    ).toBeInTheDocument();
  });
});
