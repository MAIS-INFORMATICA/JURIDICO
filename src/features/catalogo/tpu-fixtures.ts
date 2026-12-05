import type {
  CatalogLookupAdapter,
  CatalogSearchParams,
  SourceProvenance,
  TpuClassItem,
  TpuMovementItem,
  TpuSubjectItem,
} from "@/features/catalogo/types";
import type { AreaJuridica } from "@/features/shared/types";

const DIACRITICS_PATTERN = /\p{Diacritic}/gu;

export const CNJ_TPU_PROVENANCE: SourceProvenance = {
  sourceName: "CNJ — Sistema de Gestão de Tabelas Processuais Unificadas (SGT/TPU)",
  version: "TPU-SGT 2026.1 (fixture offline contratual)",
  retrievedAt: "2026-03-15T00:00:00Z",
  officialUrl: "https://www.cnj.jus.br/sgt/consulta_publica_classes.php",
  license: "Dados públicos oficiais CNJ — uso informativo e referencial",
};

function buildClassItem(
  code: number,
  name: string,
  area: AreaJuridica,
  instanceScope: string,
): TpuClassItem {
  return {
    code,
    name,
    area,
    instanceScope,
    active: true,
    provenance: CNJ_TPU_PROVENANCE,
  };
}

function buildSubjectItem(
  code: number,
  name: string,
  parentCode: number | null,
  area: AreaJuridica,
): TpuSubjectItem {
  return {
    code,
    name,
    parentCode,
    area,
    active: true,
    provenance: CNJ_TPU_PROVENANCE,
  };
}

function buildMovementItem(
  code: number,
  name: string,
  category: string,
  area: AreaJuridica,
): TpuMovementItem {
  return {
    code,
    name,
    category,
    area,
    active: true,
    provenance: CNJ_TPU_PROVENANCE,
  };
}

export const TPU_CLASSES_FIXTURES: ReadonlyArray<TpuClassItem> = [
  buildClassItem(7, "Procedimento Comum Cível", "Direito bancário", "1º Grau"),
  buildClassItem(81, "Busca e Apreensão em Alienação Fiduciária", "Direito bancário", "1º Grau"),
  buildClassItem(1208, "Execução de Título Extrajudicial", "Direito bancário", "1º Grau"),
  buildClassItem(1469, "Procedimento do Juizado Especial Cível", "Direito previdenciário", "JEF"),
  buildClassItem(120, "Mandado de Segurança Cível", "Direito previdenciário", "1º Grau"),
  buildClassItem(1009, "Recurso Inominado Cível", "Direito previdenciário", "Turma Recursal"),
];

export const TPU_SUBJECTS_FIXTURES: ReadonlyArray<TpuSubjectItem> = [
  buildSubjectItem(9607, "Contratos Bancários", 9580, "Direito bancário"),
  buildSubjectItem(10_431, "Revisão de Juros Remuneratórios", 9607, "Direito bancário"),
  buildSubjectItem(10_437, "Capitalização / Anatocismo", 9607, "Direito bancário"),
  buildSubjectItem(6096, "Aposentadoria por Tempo de Contribuição", 6094, "Direito previdenciário"),
  buildSubjectItem(6101, "Auxílio por Incapacidade Temporária", 6094, "Direito previdenciário"),
  buildSubjectItem(
    6114,
    "Benefício Assistencial (Art. 203, V CF/88)",
    6094,
    "Direito previdenciário",
  ),
];

export const TPU_MOVEMENTS_FIXTURES: ReadonlyArray<TpuMovementItem> = [
  buildMovementItem(26, "Distribuição", "Serventia", "Direito bancário"),
  buildMovementItem(51, "Conclusão para Decisão", "Magistrado", "Direito bancário"),
  buildMovementItem(193, "Julgado Procedente em Parte o Pedido", "Magistrado", "Direito bancário"),
  buildMovementItem(85, "Juntada de Laudo Pericial", "Serventia", "Direito previdenciário"),
  buildMovementItem(219, "Julgado Procedente o Pedido", "Magistrado", "Direito previdenciário"),
  buildMovementItem(848, "Trânsito em Julgado", "Serventia", "Direito previdenciário"),
];

function normalizeSearchText(value: string): string {
  return value.normalize("NFD").replaceAll(DIACRITICS_PATTERN, "").toLowerCase().trim();
}

function filterCatalogItems<
  T extends { readonly code: number; readonly name: string; readonly area: AreaJuridica },
>(items: ReadonlyArray<T>, params?: CatalogSearchParams): ReadonlyArray<T> {
  const area = params?.area;
  const normalizedQuery = normalizeSearchText(params?.query ?? "");
  return items.filter((item) => {
    if (area !== undefined && item.area !== area) {
      return false;
    }
    if (normalizedQuery.length === 0) {
      return true;
    }
    const matchesName = normalizeSearchText(item.name).includes(normalizedQuery);
    const matchesCode = String(item.code).includes(normalizedQuery);
    return matchesName || matchesCode;
  });
}

export function createOfflineTpuAdapter(): CatalogLookupAdapter {
  return {
    provenance: CNJ_TPU_PROVENANCE,
    searchClasses: (params?: CatalogSearchParams): ReadonlyArray<TpuClassItem> =>
      filterCatalogItems(TPU_CLASSES_FIXTURES, params),
    searchSubjects: (params?: CatalogSearchParams): ReadonlyArray<TpuSubjectItem> =>
      filterCatalogItems(TPU_SUBJECTS_FIXTURES, params),
    searchMovements: (params?: CatalogSearchParams): ReadonlyArray<TpuMovementItem> =>
      filterCatalogItems(TPU_MOVEMENTS_FIXTURES, params),
    findClassByCode: (code: number): TpuClassItem | undefined =>
      TPU_CLASSES_FIXTURES.find((item) => item.code === code),
    findSubjectByCode: (code: number): TpuSubjectItem | undefined =>
      TPU_SUBJECTS_FIXTURES.find((item) => item.code === code),
    findMovementByCode: (code: number): TpuMovementItem | undefined =>
      TPU_MOVEMENTS_FIXTURES.find((item) => item.code === code),
  };
}
