export type PrecedentSpecies =
  | "Recurso Repetitivo"
  | "IAC"
  | "Súmula"
  | "Controvérsia";

export type PrecedentSituation =
  | "Trânsito em julgado"
  | "Mérito julgado"
  | "Afetado"
  | "Sobrestado"
  | "Cancelado";

export interface PrecedentItem {
  readonly id: string;
  readonly themeNumber: string;
  readonly species: PrecedentSpecies;
  readonly situation: PrecedentSituation;
  readonly subject: string;
  readonly thesis: string;
  readonly sourceDate: string;
  readonly officialUrl: string;
}

export interface PrecedentSnapshotMetadata {
  readonly attribution: string;
  readonly license: string;
  readonly portalUrl: string;
  readonly sourceDate: string;
  readonly staleWarning: boolean;
  readonly staleReason?: string | undefined;
  readonly deduplicatedCount: number;
  readonly lastParseError?: string | undefined;
  readonly preservedPreviousSnapshot: boolean;
}

export type PrecedentSnapshotResult =
  | {
      readonly ok: true;
      readonly records: ReadonlyArray<PrecedentItem>;
      readonly sourceDate: string;
      readonly deduplicatedCount: number;
    }
  | {
      readonly ok: false;
      readonly error: string;
    };

export interface PrecedentCatalogState {
  readonly records: ReadonlyArray<PrecedentItem>;
  readonly metadata: PrecedentSnapshotMetadata;
}

export interface PrecedentFilters {
  readonly search: string;
  readonly situation: "all" | PrecedentSituation;
  readonly species: "all" | PrecedentSpecies;
}

export interface PrecedentCatalogAdapter {
  readonly getState: () => PrecedentCatalogState;
  readonly updateFromCsv: (csvText: string, referenceDate?: Date) => PrecedentCatalogState;
  readonly search: (filters: PrecedentFilters) => ReadonlyArray<PrecedentItem>;
  readonly findByThemeNumber: (themeNumber: string) => PrecedentItem | undefined;
}
