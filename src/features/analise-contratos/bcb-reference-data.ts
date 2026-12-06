export interface BcbSgsCatalogEntry {
  readonly competenceMonth: string;
  readonly monthlyRatePct: number;
  readonly updatedAt: string;
}

export const BCB_SGS_VEHICLE_SERIES_CODE = 25_471;
export const BCB_SGS_VEHICLE_SERIES_LABEL = "Aquisição de veículos – Pessoa Física";
export const BCB_SGS_VEHICLE_UNIT = "% a.m.";
export const BCB_REFERENCE_SOURCE = "Banco Central do Brasil (SGS)";
export const BCB_REFERENCE_DISCLAIMER =
  "Referência média estatística do BCB: não constitui limite legal de juros, taxa contratada ou CET nem recomendação automática.";

const BR_DATE_RE = /^(\d{2})\/(\d{2})\/(\d{4})$/u;
const ISO_DATE_RE = /^(\d{4})-(\d{2})-(\d{2})$/u;
const MONTH_YEAR_RE = /^(\d{2})\/(\d{4})$/u;

const SGS_25471_ENTRIES: ReadonlyArray<BcbSgsCatalogEntry> = [
  { competenceMonth: "01/2024", monthlyRatePct: 2.08, updatedAt: "04/12/2026" },
  { competenceMonth: "06/2024", monthlyRatePct: 1.97, updatedAt: "04/12/2026" },
  { competenceMonth: "12/2024", monthlyRatePct: 1.92, updatedAt: "04/12/2026" },
  { competenceMonth: "01/2025", monthlyRatePct: 1.95, updatedAt: "04/12/2026" },
  { competenceMonth: "03/2025", monthlyRatePct: 1.96, updatedAt: "04/12/2026" },
  { competenceMonth: "05/2025", monthlyRatePct: 1.94, updatedAt: "04/12/2026" },
  { competenceMonth: "08/2025", monthlyRatePct: 1.91, updatedAt: "04/12/2026" },
  { competenceMonth: "10/2025", monthlyRatePct: 1.89, updatedAt: "04/12/2026" },
  { competenceMonth: "12/2025", monthlyRatePct: 1.87, updatedAt: "04/12/2026" },
  { competenceMonth: "01/2026", monthlyRatePct: 1.86, updatedAt: "04/12/2026" },
  { competenceMonth: "06/2026", monthlyRatePct: 1.84, updatedAt: "04/12/2026" },
  { competenceMonth: "11/2026", monthlyRatePct: 1.82, updatedAt: "04/12/2026" },
  { competenceMonth: "12/2026", monthlyRatePct: 1.81, updatedAt: "04/12/2026" },
];

export const SGS_25471_CATALOG: ReadonlyMap<string, BcbSgsCatalogEntry> = new Map<
  string,
  BcbSgsCatalogEntry
>(SGS_25471_ENTRIES.map((entry) => [entry.competenceMonth, entry]));

function isValidMonthYear(monthText: string, yearText: string): boolean {
  const month = Number(monthText);
  const year = Number(yearText);
  return (
    Number.isInteger(month) && month >= 1 && month <= 12 && Number.isInteger(year) && year >= 1900
  );
}

export function extractCompetenceMonth(contractDate: string): string | null {
  const normalized = contractDate.trim();
  const brMatch = BR_DATE_RE.exec(normalized);
  if (brMatch !== null && brMatch[2] !== undefined && brMatch[3] !== undefined) {
    return isValidMonthYear(brMatch[2], brMatch[3]) ? `${brMatch[2]}/${brMatch[3]}` : null;
  }
  const isoMatch = ISO_DATE_RE.exec(normalized);
  if (isoMatch !== null && isoMatch[2] !== undefined && isoMatch[1] !== undefined) {
    return isValidMonthYear(isoMatch[2], isoMatch[1]) ? `${isoMatch[2]}/${isoMatch[1]}` : null;
  }
  const monthYearMatch = MONTH_YEAR_RE.exec(normalized);
  if (
    monthYearMatch !== null &&
    monthYearMatch[1] !== undefined &&
    monthYearMatch[2] !== undefined
  ) {
    return isValidMonthYear(monthYearMatch[1], monthYearMatch[2])
      ? `${monthYearMatch[1]}/${monthYearMatch[2]}`
      : null;
  }
  return null;
}
