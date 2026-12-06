import { ChevronLeft, ChevronRight } from "lucide-react";
import type { ReactElement } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export interface TablePaginationProps {
  readonly currentPage: number;
  readonly totalPages: number;
  readonly onPageChange: (page: number) => void;
  readonly totalItems?: number | undefined;
  readonly itemLabel?: string | undefined;
  readonly className?: string | undefined;
}

export function TablePagination({
  currentPage,
  totalPages,
  onPageChange,
  totalItems,
  itemLabel = "registros",
  className,
}: TablePaginationProps): ReactElement {
  const safeTotalPages = Math.max(1, Math.trunc(totalPages));
  const safeCurrentPage = Math.min(Math.max(1, Math.trunc(currentPage)), safeTotalPages);
  const canGoPrevious = safeCurrentPage > 1;
  const canGoNext = safeCurrentPage < safeTotalPages;

  return (
    <nav
      aria-label="Paginação da tabela"
      className={cn(
        "flex min-w-0 flex-col gap-2 border-t border-border pt-3 sm:flex-row sm:items-center sm:justify-between",
        className,
      )}
    >
      <div className="flex min-w-0 flex-wrap items-center gap-2 text-xs text-muted-foreground">
        <span aria-live="polite" className="break-words">
          Página {safeCurrentPage} de {safeTotalPages}
        </span>
        {totalItems !== undefined && (
          <span className="break-words">
            · {totalItems} {itemLabel}
          </span>
        )}
      </div>

      <div className="flex w-full items-center gap-2 sm:w-auto sm:shrink-0">
        <Button
          type="button"
          variant="outline"
          size="sm"
          className="flex-1 sm:flex-none"
          disabled={!canGoPrevious}
          onClick={() => {
            onPageChange(safeCurrentPage - 1);
          }}
        >
          <ChevronLeft size={14} aria-hidden="true" />
          Anterior
        </Button>
        <Button
          type="button"
          variant="outline"
          size="sm"
          className="flex-1 sm:flex-none"
          disabled={!canGoNext}
          onClick={() => {
            onPageChange(safeCurrentPage + 1);
          }}
        >
          Próxima
          <ChevronRight size={14} aria-hidden="true" />
        </Button>
      </div>
    </nav>
  );
}
