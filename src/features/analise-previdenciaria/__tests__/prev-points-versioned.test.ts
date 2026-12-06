import { fireEvent, render, screen } from "@testing-library/react";
import { createElement } from "react";
import { describe, expect, it } from "vitest";
import { AnalisePrevidenciariaPage } from "@/features/analise-previdenciaria/analise-previdenciaria-page";
import { INITIAL_PREV_ANALYSES } from "@/features/analise-previdenciaria/fixtures";
import { RGPS_GENERAL_POINTS_TABLE } from "@/features/analise-previdenciaria/prev-rules-table";
import { evaluateVersionedPointsRule } from "@/features/analise-previdenciaria/prev-rules-versioned";
import type { BenefitSpecies, PrevAnalysis } from "@/features/analise-previdenciaria/types";

const BASE = INITIAL_PREV_ANALYSES[0];

function makeAnalysis(overrides: Partial<PrevAnalysis>): PrevAnalysis {
  if (BASE === undefined) {
    throw new Error("Fixture inicial previdenciária ausente.");
  }
  return { ...BASE, ...overrides };
}

function eval26(overrides: Partial<PrevAnalysis>) {
  return evaluateVersionedPointsRule(
    makeAnalysis(overrides),
    "rgps_pontos_geral",
    "2026-12-31",
    "resumido",
  );
}

describe("Regras versionadas RGPS por pontos (EC 103/2019)", () => {
  it("mantém tabela versionada 2024..2027 até teto 100/105", () => {
    const byYear = new Map(RGPS_GENERAL_POINTS_TABLE.map((row) => [row.year, row]));
    expect(byYear.get(2024)).toEqual({ year: 2024, femalePoints: 91, malePoints: 101 });
    expect(byYear.get(2025)).toEqual({ year: 2025, femalePoints: 92, malePoints: 102 });
    expect(byYear.get(2026)).toEqual({ year: 2026, femalePoints: 93, malePoints: 103 });
    expect(byYear.get(2027)).toEqual({ year: 2027, femalePoints: 94, malePoints: 104 });
    expect(byYear.get(2033)).toEqual({ year: 2033, femalePoints: 100, malePoints: 105 });
    const cap = evaluateVersionedPointsRule(
      makeAnalysis({ gender: "Feminino" }),
      "rgps_pontos_geral",
      "2036-06-01",
      "resumido",
    );
    expect(cap.requiredPoints).toBe(100);
  });

  it("reflete virada 31/12/2026 -> 01/01/2027 (93/103 -> 94/104)", () => {
    const woman = makeAnalysis({
      gender: "Feminino",
      ageYears: 63,
      contributionYears: 30,
      contributionMonths: 0,
      carenciaMonths: 180,
    });
    const w26 = evaluateVersionedPointsRule(woman, "rgps_pontos_geral", "2026-12-31", "resumido");
    const w27 = evaluateVersionedPointsRule(woman, "rgps_pontos_geral", "2027-01-01", "resumido");
    expect(w26).toMatchObject({ requiredPoints: 93, eligible: true, isEstimate: true });
    expect(w26.statusLabel).toContain("validação humana");
    expect(w27).toMatchObject({ requiredPoints: 94, missingPoints: 1, eligible: false });

    const man = makeAnalysis({
      gender: "Masculino",
      ageYears: 68,
      contributionYears: 35,
      contributionMonths: 0,
      carenciaMonths: 180,
    });
    const m26 = evaluateVersionedPointsRule(man, "rgps_pontos_geral", "2026-12-31", "resumido");
    const m27 = evaluateVersionedPointsRule(man, "rgps_pontos_geral", "2027-01-01", "resumido");
    expect(m26).toMatchObject({ requiredPoints: 103, eligible: true });
    expect(m27).toMatchObject({ requiredPoints: 104, missingPoints: 1, eligible: false });
  });

  it("bloqueia pontuação atingida sem tempo mínimo ou sem carência", () => {
    const noMinTime = eval26({
      gender: "Feminino",
      ageYears: 66,
      contributionYears: 28,
      contributionMonths: 0,
      carenciaMonths: 336,
    });
    expect(noMinTime).toMatchObject({
      pointsMet: true,
      minContributionMet: false,
      eligible: false,
      eligibilityStatus: "requirements_not_met",
    });

    const noCarencia = eval26({
      gender: "Masculino",
      ageYears: 70,
      contributionYears: 35,
      contributionMonths: 0,
      carenciaMonths: 160,
    });
    expect(noCarencia).toMatchObject({ pointsMet: true, carenciaMet: false, eligible: false });
  });

  it("bloqueia dados incompletos/CNIS, valida dias exatos e bloqueia espécie fora do escopo", () => {
    const noCnis = eval26({
      ageYears: 68,
      contributionYears: 36,
      checklist: [{ id: "d-cnis", label: "CNIS atualizado", required: true, checked: false }],
    });
    expect(noCnis).toMatchObject({ eligible: false, eligibilityStatus: "blocked_incomplete_data" });

    const exactOk = evaluateVersionedPointsRule(
      makeAnalysis({ gender: "Feminino", ageYears: 63, carenciaMonths: 180 }),
      "rgps_pontos_geral",
      "2026-12-31",
      "dias_exatos",
      { contributionTotalDays: 10_950, ageExtraDays: 10 },
    );
    expect(exactOk).toMatchObject({ isEstimate: false, eligible: true, minContributionMet: true });

    const outOfScope: ReadonlyArray<BenefitSpecies> = ["Especial", "BPC/LOAS", "Auxílio-Doença"];
    for (const species of outOfScope) {
      const res = eval26({ species, ageYears: 70, contributionYears: 40, carenciaMonths: 400 });
      expect(res).toMatchObject({ eligible: false, eligibilityStatus: "blocked_out_of_scope" });
    }
  });

  it("exibe controles versionados, virada 2026->2027, dias exatos e bloqueio na ficha", () => {
    render(createElement(AnalisePrevidenciariaPage));
    fireEvent.change(screen.getByRole("textbox", { name: "Buscar por segurado ou benefício" }), {
      target: { value: "José Roberto" },
    });
    const viewBtn = screen.getAllByRole("button", { name: "Ver ficha" })[0];
    if (viewBtn !== undefined) {
      fireEvent.click(viewBtn);
    }
    expect(screen.getByTestId("prev-versioned-status")).toHaveTextContent("Espécie fora do escopo");
    expect(screen.getByTestId("prev-versioned-points-value")).toHaveTextContent("87,2 / 103 pts");
    expect(screen.getByTestId("prev-versioned-min-time-value")).toHaveTextContent("26,2 / 35 anos");
    expect(screen.getByTestId("prev-versioned-carencia-value")).toHaveTextContent(
      "314 / 180 meses",
    );
    expect(screen.getByTestId("prev-versioned-notice")).toHaveTextContent("validação humana");

    fireEvent.click(screen.getByRole("button", { name: "01/01/2027" }));
    expect(screen.getByTestId("prev-versioned-points-value")).toHaveTextContent("87,2 / 104 pts");

    fireEvent.click(screen.getByRole("button", { name: "Dias exatos" }));
    expect(screen.getByLabelText("Dias exatos de contribuição")).toBeInTheDocument();
  });
});
