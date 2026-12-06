import { STJ_ATTRIBUTION, STJ_LICENSE, STJ_PORTAL_URL, STJ_SNAPSHOT_CSV } from "@/features/precedentes/snapshot-data";
import { normalizeLookupText, normalizeThemeNumber } from "@/features/precedentes/snapshot-normalizers";
import { parsePrecedentSnapshotCsv } from "@/features/precedentes/snapshot-parser";
import type {
  PrecedentCatalogAdapter,
  PrecedentCatalogState,
  PrecedentFilters,
  PrecedentItem,
} from "@/features/precedentes/types";

const MILLISECONDS_PER_DAY = 86_400_000;
const STALE_THRESHOLD_DAYS = 30;

export const EMPTY_PRECEDENT_FILTERS: PrecedentFilters = {
  search: "",
  situation: "all",
  species: "all",
};

export interface PrecedentStaleStatus {
  readonly staleWarning: boolean;
  readonly staleReason?: string | undefined;
}

export function computeStaleStatus(
  sourceDate: string,
  referenceDate: Date = new Date(),
): PrecedentStaleStatus {
  const parsedTime = Date.parse(`${sourceDate}T00:00:00Z`);
  if (Number.isNaN(parsedTime)) {
    return {
      staleWarning: true,
      staleReason: "Data da fonte ausente ou inválida no snapshot do STJ.",
    };
  }

  const diffDays = Math.trunc((referenceDate.getTime() - parsedTime) / MILLISECONDS_PER_DAY);
  if (diffDays > STALE_THRESHOLD_DAYS) {
    return {
      staleWarning: true,
      staleReason: `Snapshot com ${diffDays} dias desde a última coleta (acima de ${STALE_THRESHOLD_DAYS} dias).`,
    };
  }

  return { staleWarning: false };
}

export function applySnapshotCsv(
  previousState: PrecedentCatalogState,
  csvText: string,
  referenceDate: Date = new Date(),
): PrecedentCatalogState {
  const parsed = parsePrecedentSnapshotCsv(csvText);
  if (!parsed.ok) {
    const stale = computeStaleStatus(previousState.metadata.sourceDate, referenceDate);
    return {
      records: previousState.records,
      metadata: {
        ...previousState.metadata,
        staleWarning: stale.staleWarning,
        staleReason: stale.staleReason,
        lastParseError: parsed.error,
        preservedPreviousSnapshot: true,
      },
    };
  }

  const stale = computeStaleStatus(parsed.sourceDate, referenceDate);
  return {
    records: parsed.records,
    metadata: {
      attribution: STJ_ATTRIBUTION,
      license: STJ_LICENSE,
      portalUrl: STJ_PORTAL_URL,
      sourceDate: parsed.sourceDate,
      staleWarning: stale.staleWarning,
      staleReason: stale.staleReason,
      deduplicatedCount: parsed.deduplicatedCount,
      preservedPreviousSnapshot: false,
    },
  };
}

export function filterPrecedents(
  records: ReadonlyArray<PrecedentItem>,
  filters: PrecedentFilters,
): ReadonlyArray<PrecedentItem> {
  const query = normalizeLookupText(filters.search);
  return records.filter((item) => {
    if (filters.situation !== "all" && item.situation !== filters.situation) {
      return false;
    }
    if (filters.species !== "all" && item.species !== filters.species) {
      return false;
    }
    if (query.length === 0) {
      return true;
    }
    const searchable = normalizeLookupText(
      `${item.themeNumber} ${item.species} ${item.situation} ${item.subject} ${item.thesis}`,
    );
    const tokens = query.split(/\s+/u).filter((token) => token.length > 0);
    return tokens.every((token) => searchable.includes(token));
  });
}

export function createPrecedentCatalogAdapter(
  initialCsv: string = STJ_SNAPSHOT_CSV,
  referenceDate: Date = new Date(),
): PrecedentCatalogAdapter {
  const initialParsed = parsePrecedentSnapshotCsv(initialCsv);
  if (!initialParsed.ok) {
    throw new Error(initialParsed.error);
  }

  const initialStale = computeStaleStatus(initialParsed.sourceDate, referenceDate);
  let state: PrecedentCatalogState = {
    records: initialParsed.records,
    metadata: {
      attribution: STJ_ATTRIBUTION,
      license: STJ_LICENSE,
      portalUrl: STJ_PORTAL_URL,
      sourceDate: initialParsed.sourceDate,
      staleWarning: initialStale.staleWarning,
      staleReason: initialStale.staleReason,
      deduplicatedCount: initialParsed.deduplicatedCount,
      preservedPreviousSnapshot: false,
    },
  };

  return {
    getState: (): PrecedentCatalogState => state,
    updateFromCsv: (csvText: string, nextReferenceDate: Date = new Date()): PrecedentCatalogState => {
      state = applySnapshotCsv(state, csvText, nextReferenceDate);
      return state;
    },
    search: (filters: PrecedentFilters): ReadonlyArray<PrecedentItem> =>
      filterPrecedents(state.records, filters),
    findByThemeNumber: (themeNumber: string): PrecedentItem | undefined => {
      const normalized = normalizeThemeNumber(themeNumber);
      return state.records.find((item) => item.themeNumber === normalized);
    },
  };
}
