import type { PrecedentSituation, PrecedentSpecies } from "@/features/precedentes/types";

const DIACRITICS_REGEX = /\p{Diacritic}/gu;
const THEME_PREFIX_REGEX = /^tema\s+/iu;
const ISO_DATE_REGEX = /^(\d{4})-(\d{2})-(\d{2})$/u;
const BR_DATE_REGEX = /^(\d{2})\/(\d{2})\/(\d{4})$/u;

export function normalizeLookupText(value: string): string {
  return value.normalize("NFD").replaceAll(DIACRITICS_REGEX, "").toLowerCase().trim();
}

export function normalizeThemeNumber(raw: string): string {
  return raw.trim().replace(THEME_PREFIX_REGEX, "").replaceAll(/\s+/gu, " ").toUpperCase();
}

export function mapSpecies(raw: string): PrecedentSpecies | undefined {
  const normalized = normalizeLookupText(raw);
  if (normalized.includes("repetitivo") || normalized === "resp" || normalized === "recurso especial") {
    return "Recurso Repetitivo";
  }
  if (normalized === "iac" || normalized.includes("assuncao de competencia")) {
    return "IAC";
  }
  if (normalized.includes("sumula")) {
    return "Súmula";
  }
  if (normalized.includes("controversia")) {
    return "Controvérsia";
  }
  return undefined;
}

export function mapSituation(raw: string): PrecedentSituation | undefined {
  const normalized = normalizeLookupText(raw);
  if (normalized.includes("transito")) {
    return "Trânsito em julgado";
  }
  if (normalized.includes("merito")) {
    return "Mérito julgado";
  }
  if (normalized.includes("afetado")) {
    return "Afetado";
  }
  if (normalized.includes("sobrestado") || normalized.includes("suspenso")) {
    return "Sobrestado";
  }
  if (normalized.includes("cancelado") || normalized.includes("superado")) {
    return "Cancelado";
  }
  return undefined;
}

export function normalizeSourceDate(raw: string): string | undefined {
  const trimmed = raw.trim();
  const isoMatch = ISO_DATE_REGEX.exec(trimmed);
  if (isoMatch !== null) {
    const [, year, month, day] = isoMatch;
    if (year !== undefined && month !== undefined && day !== undefined) {
      return `${year}-${month}-${day}`;
    }
  }
  const brMatch = BR_DATE_REGEX.exec(trimmed);
  if (brMatch !== null) {
    const [, day, month, year] = brMatch;
    if (year !== undefined && month !== undefined && day !== undefined) {
      return `${year}-${month}-${day}`;
    }
  }
  return undefined;
}

export function normalizeOfficialUrl(raw: string): string | undefined {
  const trimmed = raw.trim();
  try {
    const parsed = new URL(trimmed);
    const isHttps = parsed.protocol === "https:";
    const isStjHost = parsed.hostname === "stj.jus.br" || parsed.hostname.endsWith(".stj.jus.br");
    if (isHttps && isStjHost) {
      return parsed.toString();
    }
    return undefined;
  } catch {
    return undefined;
  }
}
