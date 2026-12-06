import { fireEvent, render, screen } from "@testing-library/react";
import { createElement } from "react";
import { beforeEach, describe, expect, it } from "vitest";
import { AnaliseContratosPage } from "@/features/analise-contratos/analise-contratos-page";
import {
  BCB_REFERENCE_DISCLAIMER,
  BCB_SGS_VEHICLE_SERIES_CODE,
  clearBcbReferenceCache,
  extractCompetenceMonth,
  lookupBcbReference,
} from "@/features/analise-contratos/bcb-reference";
import { ContractSimulator } from "@/features/analise-contratos/components/contract-simulator";
import { INITIAL_CONTRACT_ANALYSES } from "@/features/analise-contratos/fixtures";
import type { ContractModality } from "@/features/analise-contratos/types";

describe("Referência BCB SGS 25471 na Análise de Contratos", () => {
  beforeEach(() => {
    clearBcbReferenceCache();
  });

  it("consulta série 25471 para modalidade Veículo com competência, unidade % a.m. e cache em memória", () => {
    expect(extractCompetenceMonth("05/05/2025")).toBe("05/2025");
    expect(extractCompetenceMonth("2026-01-09")).toBe("01/2026");

    const firstLookup = lookupBcbReference({
      modality: "Veículo",
      contractDate: "05/05/2025",
    });
    expect(firstLookup.status).toBe("available");
    if (firstLookup.status === "available") {
      expect(firstLookup.seriesCode).toBe(BCB_SGS_VEHICLE_SERIES_CODE);
      expect(firstLookup.unit).toBe("% a.m.");
      expect(firstLookup.competenceMonth).toBe("05/2025");
      expect(firstLookup.monthlyRatePct).toBe(1.94);
      expect(firstLookup.source).toBe("Banco Central do Brasil (SGS)");
      expect(firstLookup.disclaimer).toBe(BCB_REFERENCE_DISCLAIMER);
      expect(firstLookup.fromCache).toBe(false);
    }

    const cachedLookup = lookupBcbReference({
      modality: "Veículo",
      contractDate: "28/05/2025",
    });
    expect(cachedLookup.status).toBe("available");
    if (cachedLookup.status === "available") {
      expect(cachedLookup.fromCache).toBe(true);
    }
  });

  it("retorna indisponível para outras modalidades sem reaproveitar SGS 25471", () => {
    const otherModalities: ReadonlyArray<ContractModality> = [
      "Consignado",
      "Cartão RMC",
      "Capital de giro",
    ];
    for (const modality of otherModalities) {
      const result = lookupBcbReference({
        modality,
        contractDate: "05/05/2025",
      });
      expect(result.status).toBe("unavailable");
      expect(result.monthlyRatePct).toBeNull();
      if (result.status === "unavailable") {
        expect(result.reasonCode).toBe("unsupported_modality");
        expect(result.reason).toContain("exclusivamente à modalidade Veículo");
        expect(result.disclaimer).toBe(BCB_REFERENCE_DISCLAIMER);
      }
    }
  });

  it("retorna indisponível para mês sem correspondência ou data inválida sem assumir zero", () => {
    const missingMonth = lookupBcbReference({
      modality: "Veículo",
      contractDate: "15/02/2023",
    });
    expect(missingMonth.status).toBe("unavailable");
    expect(missingMonth.monthlyRatePct).toBeNull();
    expect(missingMonth.monthlyRatePct).not.toBe(0);
    if (missingMonth.status === "unavailable") {
      expect(missingMonth.reasonCode).toBe("missing_competence");
      expect(missingMonth.competenceMonth).toBe("02/2023");
    }

    const invalidDate = lookupBcbReference({
      modality: "Veículo",
      contractDate: "data-invalida",
    });
    expect(invalidDate.status).toBe("unavailable");
    expect(invalidDate.monthlyRatePct).toBeNull();
    if (invalidDate.status === "unavailable") {
      expect(invalidDate.reasonCode).toBe("invalid_date");
    }
  });

  it("exibe referência e advertência sem recomendação automática e só aplica no simulador após ação manual", () => {
    render(createElement(AnaliseContratosPage));

    fireEvent.change(
      screen.getByRole("textbox", { name: "Buscar por cliente, banco ou contrato" }),
      {
        target: { value: "Fernanda Costa" },
      },
    );
    const viewBtn = screen.getAllByRole("button", { name: "Ver ficha" })[0];
    expect(viewBtn).toBeDefined();
    if (viewBtn !== undefined) {
      fireEvent.click(viewBtn);
    }

    expect(screen.getByTestId("bcb-reference-rate")).toHaveTextContent("1,94% a.m.");
    expect(screen.getByText(BCB_REFERENCE_DISCLAIMER)).toBeInTheDocument();
    expect(screen.getByTestId("contract-sim-rate-diff")).toHaveTextContent("+0,37 p.p.");

    fireEvent.click(screen.getByRole("button", { name: "Aplicar taxa BCB no simulador" }));
    expect(screen.getByTestId("contract-sim-rate-diff")).toHaveTextContent("+0,31 p.p.");
  });

  it("oculta ação de aplicação quando modalidade não é Veículo", () => {
    const consignado = INITIAL_CONTRACT_ANALYSES[0];
    expect(consignado).toBeDefined();
    if (consignado === undefined) {
      return;
    }

    render(
      createElement(ContractSimulator, {
        analysis: consignado,
        simulatedRate: consignado.referenceMonthlyRate,
        onSimulatedRateChange: () => {},
      }),
    );

    expect(screen.getAllByText("Indisponível para esta modalidade/mês").length).toBeGreaterThan(0);
    expect(screen.getByText(BCB_REFERENCE_DISCLAIMER)).toBeInTheDocument();
    expect(
      screen.queryByRole("button", { name: "Aplicar taxa BCB no simulador" }),
    ).not.toBeInTheDocument();
  });
});
