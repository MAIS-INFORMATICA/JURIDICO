import { describe, expect, it } from "vitest";
import { todayDeadlines, weekDays } from "@/data/dashboard";

describe("Calendário jurídico", () => {
  it("mostra os cinco dias úteis da semana atual", () => {
    const dates = weekDays(new Date(2026, 11, 4), 0);
    expect(dates.map((date) => date.getDay())).toEqual([1, 2, 3, 4, 5]);
    expect(dates.map((date) => date.getDate())).toEqual([30, 1, 2, 3, 4]);
  });
  it("navega para a semana anterior e seguinte", () => {
    expect(
      weekDays(new Date(2026, 11, 4), -1)
        .at(0)
        ?.getDate(),
    ).toBe(23);
    expect(
      weekDays(new Date(2026, 11, 4), 1)
        .at(0)
        ?.getDate(),
    ).toBe(7);
  });
  it("lista apenas prazos fatais do dia selecionado", () => {
    expect(todayDeadlines(new Date(2026, 11, 4)).map((item) => item.time)).toEqual([
      "10:00",
      "14:30",
      "16:00",
    ]);
    expect(todayDeadlines(new Date(2026, 11, 3)).map((item) => item.client)).toEqual([
      "Marcia Regina Ferreira",
    ]);
  });
  it("permite estado vazio quando não há prazo no dia", () => {
    expect(todayDeadlines(new Date(2026, 11, 5))).toEqual([]);
  });
});
