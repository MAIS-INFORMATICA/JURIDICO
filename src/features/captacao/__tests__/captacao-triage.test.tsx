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
import { beforeAll, describe, expect, it, vi } from "vitest";
import { CaptacaoPage } from "@/features/captacao/captacao-page";
import { INITIAL_CAPTACAO_LEADS } from "@/features/captacao/fixtures";
import { convertLeadToClientInMemory } from "@/features/captacao/lead-quick-actions";
import { buildTriageSuggestion, findDuplicateCandidates } from "@/features/captacao/triage-rules";

beforeAll(() => {
  Object.defineProperty(HTMLElement.prototype, "scrollIntoView", {
    writable: true,
    configurable: true,
    value: vi.fn(),
  });
});

function renderCaptacaoPage(): void {
  const rootRoute = createRootRoute({ component: (): ReactElement => <Outlet /> });
  const captacaoRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: "/captacao",
    component: CaptacaoPage,
  });
  const clientesRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: "/clientes",
    component: (): ReactElement => <div>Clientes</div>,
  });
  const router = createRouter({
    routeTree: rootRoute.addChildren([captacaoRoute, clientesRoute]),
    history: createMemoryHistory({ initialEntries: ["/captacao"] }),
  });
  render(<RouterProvider router={router} />);
}

describe("Captação — triagem por regras, duplicatas e conversão idempotente", () => {
  it("sugere checklist e responsável com justificativa e exige confirmação humana sem alterar urgência", async () => {
    const prevLead = INITIAL_CAPTACAO_LEADS.find((lead) => lead.id === "lead-nt-1");
    expect(prevLead).toBeDefined();
    if (prevLead !== undefined) {
      const suggestion = buildTriageSuggestion(prevLead);
      expect(suggestion.justification).toContain("Sugestão automática por regra — requer confirmação humana");
      expect(suggestion.missingChecklist.some((item) => item.includes("CNIS"))).toBe(true);
    }

    renderCaptacaoPage();
    const detailButtons = await screen.findAllByRole("button", { name: "Detalhes" });
    if (detailButtons[0] !== undefined) {
      fireEvent.click(detailButtons[0]);
    }

    expect(
      await screen.findByText(/Sugestão automática por regra — requer confirmação humana/u),
    ).toBeInTheDocument();
    expect(screen.getByText("Nenhuma confirmação de triagem registrada ainda.")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Confirmar sugestão de triagem" }));
    expect(screen.getByText(/Sugestão confirmada:/u)).toBeInTheDocument();
    expect(screen.getAllByText("Urgência Alta").length).toBeGreaterThan(0);

    fireEvent.click(screen.getByRole("button", { name: /itens padrão no checklist/u }));
    expect(screen.getByText("Checklist padrão completo para a área.")).toBeInTheDocument();
    expect(screen.getByText(/Checklist padrão aplicado/u)).toBeInTheDocument();
  });

  it("isola detecção de duplicata por officeId no motor e no formulário sem vazar outro escritório", async () => {
    const crossOffice = findDuplicateCandidates(
      { officeId: "silva-associados", name: "Valdete Ferreira dos Santos", phone: "(63) 99000-5566" },
      INITIAL_CAPTACAO_LEADS,
    );
    expect(crossOffice).toHaveLength(0);

    const sameOffice = findDuplicateCandidates(
      { officeId: "silva-associados", name: "Renata Moura", phone: "(11) 99000-1122" },
      INITIAL_CAPTACAO_LEADS,
    );
    expect(sameOffice).toHaveLength(1);
    expect(sameOffice[0]?.leadId).toBe("lead-sa-1");

    renderCaptacaoPage();
    fireEvent.click(await screen.findByRole("button", { name: "Nova captação" }));
    fireEvent.change(screen.getByLabelText("Nome fictício"), {
      target: { value: "Valdete Ferreira dos Santos" },
    });
    fireEvent.change(screen.getByLabelText("Telefone fictício"), {
      target: { value: "(63) 99000-5566" },
    });
    expect(screen.queryByLabelText("Alerta de possível duplicata no escritório ativo")).not.toBeInTheDocument();

    fireEvent.change(screen.getByLabelText("Nome fictício"), { target: { value: "Renata Moura" } });
    fireEvent.change(screen.getByLabelText("Telefone fictício"), { target: { value: "(11) 99000-1122" } });
    const alert = await screen.findByLabelText("Alerta de possível duplicata no escritório ativo");
    expect(alert).toHaveTextContent("Renata Almeida Moura");
  });

  it("executa conversão idempotente com cliques repetidos preservando histórico e exibe fila por escritório", async () => {
    const firstPass = convertLeadToClientInMemory(INITIAL_CAPTACAO_LEADS, "lead-sa-1");
    const secondPass = convertLeadToClientInMemory(firstPass, "lead-sa-1");
    const convertedLead = secondPass.find((lead) => lead.id === "lead-sa-1");
    expect(convertedLead?.convertedClientId).toBe("cli-sim-silva-associados-lead-sa-1");
    expect(convertedLead?.notesHistory).toHaveLength(2);
    expect(convertedLead?.triageHistory).toHaveLength(1);

    renderCaptacaoPage();
    fireEvent.click(await screen.findByRole("button", { name: "Ver fila de triagem" }));
    expect(screen.getAllByText(/checklist pendente/u).length).toBeGreaterThan(0);
    expect(screen.queryByText("Valdete Ferreira dos Santos")).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Ocultar fila" }));

    const detailButtons = screen.getAllByRole("button", { name: "Detalhes" });
    if (detailButtons[0] !== undefined) {
      fireEvent.click(detailButtons[0]);
    }

    fireEvent.click(await screen.findByRole("button", { name: "Converter em cliente (simulação)" }));
    const convertedButton = screen.getByRole("button", { name: "Convertido (simulação)" });
    expect(convertedButton).toBeDisabled();
    fireEvent.click(convertedButton);
    expect(
      screen.getByText("Cliente simulado vinculado: cli-sim-silva-associados-lead-sa-1"),
    ).toBeInTheDocument();
    expect(
      screen.getByText("Conversão idempotente concluída (cli-sim-silva-associados-lead-sa-1)"),
    ).toBeInTheDocument();
    expect(screen.getAllByText("Lead convertido em cliente (simulação em memória).")).toHaveLength(1);
  });
});
