import {
  RouterProvider,
  createMemoryHistory,
  createRootRoute,
  createRoute,
  createRouter,
} from "@tanstack/react-router";
import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ClientesPage } from "@/features/clientes/clientes-page";
import {
  lookupCepEnrichment,
  lookupCnpjEnrichment,
} from "@/features/shared/enrichment-adapter";

async function renderClientesPage(): Promise<void> {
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

describe("Enriquecimento opcional CNPJ/CEP e validação em Clientes", () => {
  it("consulta CNPJ numérico e alfanumérico 2026 com confirmação seletiva", async () => {
    await renderClientesPage();
    fireEvent.click(screen.getByRole("button", { name: /Novo cliente/u }));

    fireEvent.change(screen.getByLabelText("Nome completo ou razão social"), {
      target: { value: "Nome Editado Manualmente" },
    });
    fireEvent.change(screen.getByLabelText("CPF/CNPJ mascarado (fictício)"), {
      target: { value: "12.ABC.345/01DE-35" },
    });
    expect(screen.getByText(/CNPJ alfanumérico \(2026\) válido localmente/u)).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Consultar CNPJ" }));
    expect(screen.getByText(/BrasilAPI \(simulação\)/u)).toBeInTheDocument();
    expect(screen.getByText("Inovação Digital 2026 Ltda (simulação)")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("checkbox", { name: /Endereço/u }));
    fireEvent.click(screen.getByRole("button", { name: "Aplicar selecionados" }));

    expect(screen.getByLabelText("Nome completo ou razão social")).toHaveValue("Nome Editado Manualmente");
    expect(screen.getByLabelText("Endereço completo (fictício)")).toHaveValue("Rua da Consolação, 930 · Consolação");

    fireEvent.change(screen.getByLabelText("CPF/CNPJ mascarado (fictício)"), {
      target: { value: "11.222.333/0001-81" },
    });
    fireEvent.click(screen.getByRole("button", { name: "Consultar CNPJ" }));
    expect(screen.getByText("Comercial Paulista Demonstrativa Ltda")).toBeInTheDocument();
  }, 15_000);

  it("consulta CEP com confirmação seletiva preservando cidade editada manualmente", async () => {
    await renderClientesPage();
    fireEvent.click(screen.getByRole("button", { name: /Novo cliente/u }));

    fireEvent.change(screen.getByLabelText("Cidade / UF"), {
      target: { value: "Campinas · SP" },
    });
    fireEvent.change(screen.getByLabelText("CEP"), {
      target: { value: "01310-200" },
    });
    fireEvent.click(screen.getByRole("button", { name: "Consultar CEP" }));

    expect(screen.getByText(/ViaCEP \(simulação\)/u)).toBeInTheDocument();
    fireEvent.click(screen.getByRole("checkbox", { name: /Endereço/u }));
    fireEvent.click(screen.getByRole("button", { name: "Aplicar selecionados" }));

    expect(screen.getByLabelText("Endereço completo (fictício)")).toHaveValue(
      "Av. Paulista, 1500 · Bela Vista · CEP 01310-200",
    );
    expect(screen.getByLabelText("Cidade / UF")).toHaveValue("Campinas · SP");
  }, 15_000);

  it("marca resultado como vencido ao alterar CNPJ ou CEP após a consulta", async () => {
    await renderClientesPage();
    fireEvent.click(screen.getByRole("button", { name: /Novo cliente/u }));

    fireEvent.change(screen.getByLabelText("CEP"), { target: { value: "01310-200" } });
    fireEvent.click(screen.getByRole("button", { name: "Consultar CEP" }));
    expect(screen.getByText(/Sugestão opcional/u)).toBeInTheDocument();

    fireEvent.change(screen.getByLabelText("CEP"), { target: { value: "77001-090" } });
    expect(screen.getByText("Resultado vencido")).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Aplicar selecionados" })).toBeNull();
  }, 15_000);

  it("lida com indisponibilidade de CNPJ e CEP sem bloquear salvamento em memória", async () => {
    const cnpjUnavailable = lookupCnpjEnrichment("12.ABC.345/01DE-35", { simulateUnavailable: true });
    expect(cnpjUnavailable.ok).toBe(false);
    const cepUnavailable = lookupCepEnrichment("01310-200", { simulateUnavailable: true });
    expect(cepUnavailable.ok).toBe(false);

    await renderClientesPage();
    fireEvent.click(screen.getByRole("button", { name: /Novo cliente/u }));

    fireEvent.change(screen.getByLabelText("Nome completo ou razão social"), {
      target: { value: "Cliente Sem Enriquecimento Ltda" },
    });
    fireEvent.change(screen.getByLabelText("CPF/CNPJ mascarado (fictício)"), {
      target: { value: "99.999.999/0001-91" },
    });
    fireEvent.click(screen.getByRole("button", { name: "Consultar CNPJ" }));
    expect(screen.getByText(/indisponível no momento/u)).toBeInTheDocument();

    fireEvent.change(screen.getByLabelText("CEP"), { target: { value: "99999-999" } });
    fireEvent.click(screen.getByRole("button", { name: "Consultar CEP" }));
    expect(screen.getByText(/ViaCEP \(simulação\) indisponível/u)).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Cadastrar em memória" }));
    expect(screen.getAllByText("Cliente Sem Enriquecimento Ltda").length).toBeGreaterThan(0);
  }, 15_000);
});
