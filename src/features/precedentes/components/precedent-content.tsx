import { BookOpen } from "lucide-react";
import type { ReactElement } from "react";
import { PrecedentList } from "@/features/precedentes/components/precedent-list";
import type { PrecedentItem } from "@/features/precedentes/types";
import { ScreenState } from "@/features/shared/components/screen-state";
import type { ScreenViewState } from "@/features/shared/types";

export interface PrecedentContentProps {
  readonly viewState: ScreenViewState;
  readonly items: ReadonlyArray<PrecedentItem>;
  readonly currentPage: number;
  readonly totalPages: number;
  readonly totalItems: number;
  readonly onPageChange: (page: number) => void;
  readonly onResetViewState: () => void;
  readonly onClearFilters: () => void;
  readonly onSelectItem: (item: PrecedentItem) => void;
}

export function PrecedentContent({
  viewState,
  items,
  currentPage,
  totalPages,
  totalItems,
  onPageChange,
  onResetViewState,
  onClearFilters,
  onSelectItem,
}: PrecedentContentProps): ReactElement {
  if (viewState !== "normal") {
    return (
      <ScreenState
        state={viewState}
        loadingLabel="Carregando catálogo de precedentes do STJ..."
        emptyActionLabel="Voltar para catálogo"
        onEmptyAction={onResetViewState}
        onRetry={onResetViewState}
      />
    );
  }

  if (totalItems === 0) {
    return (
      <ScreenState
        state="empty"
        emptyIcon={<BookOpen size={20} />}
        emptyTitle="Nenhum precedente encontrado para os filtros aplicados"
        emptyDescription="Nenhum tema, assunto ou tese corresponde à busca atual no snapshot do STJ."
        emptyActionLabel="Limpar filtros"
        onEmptyAction={onClearFilters}
      />
    );
  }

  return (
    <PrecedentList
      items={items}
      currentPage={currentPage}
      totalPages={totalPages}
      totalItems={totalItems}
      onPageChange={onPageChange}
      onSelectItem={onSelectItem}
    />
  );
}
