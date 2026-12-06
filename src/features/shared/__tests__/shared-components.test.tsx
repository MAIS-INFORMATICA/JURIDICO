import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { DemoBanner } from "@/features/shared/components/demo-banner";
import { DemoRoleBadge } from "@/features/shared/components/demo-role-badge";
import { MetricStrip } from "@/features/shared/components/metric-strip";
import type { MetricStripItem } from "@/features/shared/components/metric-strip";
import { PageHeader } from "@/features/shared/components/page-header";
import { ScreenState } from "@/features/shared/components/screen-state";

describe("Componentes compartilhados responsivos", () => {
  it("renderiza PageHeader com breadcrumb, subtítulo e ações sem cortar título", () => {
    render(
      <PageHeader
        title="Análise Previdenciária"
        subtitle="Simulação visual de regras"
        actions={
          <div>
            <button type="button">Exportar CSV (fictício)</button>
            <button type="button">Nova análise</button>
          </div>
        }
      />,
    );

    const heading = screen.getByRole("heading", { name: "Análise Previdenciária" });
    expect(heading).toBeInTheDocument();
    expect(heading.className).not.toContain("break-words");
    expect(screen.getByText("Simulação visual de regras")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Exportar CSV (fictício)" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Nova análise" })).toBeInTheDocument();
  });

  it("renderiza DemoBanner com seletores fluidos sem largura fixa no mobile", () => {
    const onOfficeChange = vi.fn<() => void>();
    const onViewStateChange = vi.fn<() => void>();

    render(
      <DemoBanner
        officeId="silva-associados"
        onOfficeChange={onOfficeChange}
        viewState="normal"
        onViewStateChange={onViewStateChange}
      />,
    );

    const officeTrigger = screen.getByLabelText("Selecionar escritório fictício");
    const qaTrigger = screen.getByLabelText("Simular estado de visualização QA");

    expect(officeTrigger.className).toContain("w-full");
    expect(officeTrigger.className).toContain("sm:w-[240px]");
    expect(qaTrigger.className).toContain("w-full");
    expect(qaTrigger.className).toContain("sm:w-[150px]");
  });

  it("renderiza MetricStrip com grid responsivo e valores tabulares", () => {
    const items: ReadonlyArray<MetricStripItem> = [
      { id: "total", label: "Clientes ativos", value: "128", hint: "Base demonstrativa", tone: "gold" },
    ];

    render(<MetricStrip items={items} />);

    const region = screen.getByLabelText("Indicadores principais");
    const value = screen.getByText("128");

    expect(region.className).toContain("grid-cols-1");
    expect(region.className).toContain("sm:grid-cols-2");
    expect(region.className).toContain("xl:grid-cols-4");
    expect(value.className).toContain("tabular-nums");
    expect(value.className).toContain("break-words");
  });

  it("renderiza ScreenState nos estados loading, empty e error", () => {
    const onEmptyAction = vi.fn<() => void>();
    const onRetry = vi.fn<() => void>();

    const { rerender } = render(<ScreenState state="loading" />);
    expect(screen.getByRole("status")).toBeInTheDocument();

    rerender(
      <ScreenState
        state="empty"
        emptyActionLabel="Limpar filtros"
        onEmptyAction={onEmptyAction}
      />,
    );
    fireEvent.click(screen.getByRole("button", { name: "Limpar filtros" }));
    expect(onEmptyAction).toHaveBeenCalledTimes(1);

    rerender(<ScreenState state="error" onRetry={onRetry} />);
    fireEvent.click(screen.getByRole("button", { name: "Tentar novamente" }));
    expect(onRetry).toHaveBeenCalledTimes(1);
  });

  it("mantém DemoRoleBadge com quebra segura em contêineres estreitos", () => {
    render(<DemoRoleBadge officeId="nucleo-tocantins" role="Advogado" />);

    const badge = screen.getByLabelText("Escritório e papel demonstrativo ativos");
    expect(badge.className).toContain("max-w-full");
    expect(badge.className).toContain("min-w-0");
  });
});
