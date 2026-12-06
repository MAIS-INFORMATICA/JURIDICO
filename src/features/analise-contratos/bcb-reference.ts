import {
  BCB_REFERENCE_DISCLAIMER,
  BCB_REFERENCE_SOURCE,
  BCB_SGS_VEHICLE_SERIES_CODE,
  BCB_SGS_VEHICLE_SERIES_LABEL,
  BCB_SGS_VEHICLE_UNIT,
  SGS_25471_CATALOG,
  extractCompetenceMonth,
} from "@/features/analise-contratos/bcb-reference-data";
import type { BcbSgsCatalogEntry } from "@/features/analise-contratos/bcb-reference-data";
import type { ContractModality } from "@/features/analise-contratos/types";

export {
  BCB_REFERENCE_DISCLAIMER,
  BCB_REFERENCE_SOURCE,
  BCB_SGS_VEHICLE_SERIES_CODE,
  BCB_SGS_VEHICLE_SERIES_LABEL,
  BCB_SGS_VEHICLE_UNIT,
  extractCompetenceMonth,
};
export type { BcbSgsCatalogEntry };

export interface BcbReferenceQuery {
  readonly modality: ContractModality;
  readonly contractDate: string;
}

export interface BcbReferenceAvailable {
  readonly status: "available";
  readonly seriesCode: typeof BCB_SGS_VEHICLE_SERIES_CODE;
  readonly seriesLabel: string;
  readonly unit: string;
  readonly competenceMonth: string;
  readonly monthlyRatePct: number;
  readonly source: string;
  readonly updatedAt: string;
  readonly disclaimer: string;
  readonly fromCache: boolean;
}

export type BcbReferenceUnavailableReason =
  "unsupported_modality" | "invalid_date" | "missing_competence";

export interface BcbReferenceUnavailable {
  readonly status: "unavailable";
  readonly reasonCode: BcbReferenceUnavailableReason;
  readonly reason: string;
  readonly competenceMonth: string | null;
  readonly monthlyRatePct: null;
  readonly source: string;
  readonly disclaimer: string;
}

export type BcbReferenceResult = BcbReferenceAvailable | BcbReferenceUnavailable;

const vehicleSgsMemoryCache = new Map<string, BcbSgsCatalogEntry>();

function buildUnavailable(
  reasonCode: BcbReferenceUnavailableReason,
  reason: string,
  competenceMonth: string | null,
): BcbReferenceUnavailable {
  return {
    status: "unavailable",
    reasonCode,
    reason,
    competenceMonth,
    monthlyRatePct: null,
    source: BCB_REFERENCE_SOURCE,
    disclaimer: BCB_REFERENCE_DISCLAIMER,
  };
}

export function clearBcbReferenceCache(): void {
  vehicleSgsMemoryCache.clear();
}

export function lookupBcbReference(query: BcbReferenceQuery): BcbReferenceResult {
  const competenceMonth = extractCompetenceMonth(query.contractDate);
  if (query.modality !== "Veículo") {
    return buildUnavailable(
      "unsupported_modality",
      `Série BCB SGS ${String(BCB_SGS_VEHICLE_SERIES_CODE)} aplica-se exclusivamente à modalidade Veículo; não reaproveitada para ${query.modality}.`,
      competenceMonth,
    );
  }
  if (competenceMonth === null) {
    return buildUnavailable(
      "invalid_date",
      "Data de contratação inválida para competência MM/AAAA; taxa não assumida como zero.",
      null,
    );
  }
  const cachedEntry = vehicleSgsMemoryCache.get(competenceMonth);
  const catalogEntry = cachedEntry ?? SGS_25471_CATALOG.get(competenceMonth);
  if (catalogEntry === undefined) {
    return buildUnavailable(
      "missing_competence",
      `Competência ${competenceMonth} sem registro no catálogo demonstrativo BCB SGS ${String(BCB_SGS_VEHICLE_SERIES_CODE)}; taxa não assumida como zero.`,
      competenceMonth,
    );
  }
  if (cachedEntry === undefined) {
    vehicleSgsMemoryCache.set(competenceMonth, catalogEntry);
  }
  return {
    status: "available",
    seriesCode: BCB_SGS_VEHICLE_SERIES_CODE,
    seriesLabel: BCB_SGS_VEHICLE_SERIES_LABEL,
    unit: BCB_SGS_VEHICLE_UNIT,
    competenceMonth: catalogEntry.competenceMonth,
    monthlyRatePct: catalogEntry.monthlyRatePct,
    source: BCB_REFERENCE_SOURCE,
    updatedAt: catalogEntry.updatedAt,
    disclaimer: BCB_REFERENCE_DISCLAIMER,
    fromCache: cachedEntry !== undefined,
  };
}
