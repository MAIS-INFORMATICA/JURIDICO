import type { AreaJuridica } from "@/features/shared/types";

export interface SourceProvenance {
  readonly sourceName: string;
  readonly version: string;
  readonly retrievedAt: string;
  readonly officialUrl: string;
  readonly license: string;
}

export type TpuCatalogKind = "classe" | "assunto" | "movimento";

export interface TpuClassItem {
  readonly code: number;
  readonly name: string;
  readonly area: AreaJuridica;
  readonly instanceScope: string;
  readonly active: boolean;
  readonly provenance: SourceProvenance;
}

export interface TpuSubjectItem {
  readonly code: number;
  readonly name: string;
  readonly parentCode: number | null;
  readonly area: AreaJuridica;
  readonly active: boolean;
  readonly provenance: SourceProvenance;
}

export interface TpuMovementItem {
  readonly code: number;
  readonly name: string;
  readonly category: string;
  readonly area: AreaJuridica;
  readonly active: boolean;
  readonly provenance: SourceProvenance;
}

export interface CatalogSearchParams {
  readonly query?: string | undefined;
  readonly area?: AreaJuridica | undefined;
}

export interface CatalogLookupAdapter {
  readonly provenance: SourceProvenance;
  searchClasses: (params?: CatalogSearchParams) => ReadonlyArray<TpuClassItem>;
  searchSubjects: (params?: CatalogSearchParams) => ReadonlyArray<TpuSubjectItem>;
  searchMovements: (params?: CatalogSearchParams) => ReadonlyArray<TpuMovementItem>;
  findClassByCode: (code: number) => TpuClassItem | undefined;
  findSubjectByCode: (code: number) => TpuSubjectItem | undefined;
  findMovementByCode: (code: number) => TpuMovementItem | undefined;
}
