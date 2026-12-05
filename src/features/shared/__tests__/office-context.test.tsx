import { fireEvent, render, screen } from "@testing-library/react";
import type { ReactElement } from "react";
import { describe, expect, it, vi } from "vitest";
import { DemoRoleBadge } from "@/features/shared/components/demo-role-badge";
import { TablePagination } from "@/features/shared/components/table-pagination";
import { DemoOfficeProvider, useDemoOffice } from "@/features/shared/office-context";

function OfficeContextHarness(): ReactElement {
  const { officeId, office, role, setOfficeId, setRole } = useDemoOffice();

  return (
    <div>
      <p data-testid="office-id">{officeId}</p>
      <p data-testid="office-name">{office.name}</p>
      <p data-testid="role-value">{role}</p>
      <DemoRoleBadge />
      <button
        type="button"
        onClick={() => {
          setOfficeId("nucleo-tocantins");
        }}
      >
        Alternar escritório
      </button>
      <button
        type="button"
        onClick={() => {
          setRole("Advogado");
        }}
      >
        Selecionar Advogado
      </button>
      <button
        type="button"
        onClick={() => {
          setRole("Estagiário");
        }}
      >
        Selecionar Estagiário
      </button>
    </div>
  );
}

describe("DemoOfficeProvider e DemoRoleBadge", () => {
  it("fornece fallback seguro fora do DemoOfficeProvider", () => {
    render(<OfficeContextHarness />);

    expect(screen.getByTestId("office-id")).toHaveTextContent("silva-associados");
    expect(screen.getByTestId("office-name")).toHaveTextContent("Escritório Silva & Associados");
    expect(screen.getByTestId("role-value")).toHaveTextContent("Administrador");

    fireEvent.click(screen.getByRole("button", { name: "Alternar escritório" }));
    fireEvent.click(screen.getByRole("button", { name: "Selecionar Advogado" }));

    expect(screen.getByTestId("office-id")).toHaveTextContent("silva-associados");
    expect(screen.getByTestId("role-value")).toHaveTextContent("Administrador");
  });

  it("alterna escritório e papel em memória dentro do DemoOfficeProvider", () => {
    render(
      <DemoOfficeProvider>
        <OfficeContextHarness />
      </DemoOfficeProvider>,
    );

    const badge = screen.getByLabelText("Escritório e papel demonstrativo ativos");
    expect(badge).toHaveTextContent("Escritório Silva & Associados");
    expect(badge).toHaveTextContent("Administrador");

    fireEvent.click(screen.getByRole("button", { name: "Alternar escritório" }));
    expect(screen.getByTestId("office-id")).toHaveTextContent("nucleo-tocantins");
    expect(badge).toHaveTextContent("Núcleo Previdenciário Tocantins");

    fireEvent.click(screen.getByRole("button", { name: "Selecionar Advogado" }));
    expect(badge).toHaveTextContent("Advogado");

    fireEvent.click(screen.getByRole("button", { name: "Selecionar Estagiário" }));
    expect(badge).toHaveTextContent("Estagiário");
  });

  it("permite sobrescrever escritório e papel no DemoRoleBadge por props", () => {
    render(<DemoRoleBadge officeId="nucleo-tocantins" role="Estagiário" />);

    const badge = screen.getByLabelText("Escritório e papel demonstrativo ativos");
    expect(badge).toHaveTextContent("Núcleo Previdenciário Tocantins");
    expect(badge).toHaveTextContent("Estagiário");
  });
});

describe("TablePagination", () => {
  it("desabilita Anterior na primeira página e avança para a próxima", () => {
    const onPageChange = vi.fn<(page: number) => void>();

    render(
      <TablePagination
        currentPage={1}
        totalPages={3}
        totalItems={24}
        itemLabel="clientes"
        onPageChange={onPageChange}
      />,
    );

    expect(screen.getByText("Página 1 de 3")).toBeInTheDocument();
    expect(screen.getByText("· 24 clientes")).toBeInTheDocument();

    const prevButton = screen.getByRole("button", { name: "Anterior" });
    const nextButton = screen.getByRole("button", { name: "Próxima" });

    expect(prevButton).toBeDisabled();
    expect(nextButton).toBeEnabled();

    fireEvent.click(nextButton);
    expect(onPageChange).toHaveBeenCalledWith(2);
  });

  it("desabilita Próxima na última página e permite voltar", () => {
    const onPageChange = vi.fn<(page: number) => void>();

    render(<TablePagination currentPage={3} totalPages={3} onPageChange={onPageChange} />);

    const prevButton = screen.getByRole("button", { name: "Anterior" });
    const nextButton = screen.getByRole("button", { name: "Próxima" });

    expect(prevButton).toBeEnabled();
    expect(nextButton).toBeDisabled();

    fireEvent.click(prevButton);
    expect(onPageChange).toHaveBeenCalledWith(2);
  });

  it("normaliza totalPages menor que 1 para Página 1 de 1", () => {
    const onPageChange = vi.fn<(page: number) => void>();

    render(<TablePagination currentPage={2} totalPages={0} onPageChange={onPageChange} />);

    expect(screen.getByText("Página 1 de 1")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Anterior" })).toBeDisabled();
    expect(screen.getByRole("button", { name: "Próxima" })).toBeDisabled();
  });
});
