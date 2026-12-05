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
        "flex flex-col gap-2 border-t border-border pt-3 sm:flex-row sm:items-center sm:justify-between",
        className,
      )}
    >
      <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
        <span aria-live="polite">
          Página {safeCurrentPage} de {safeTotalPages}
        </span>
        {totalItems !== undefined && (
          <span>
            · {totalItems} {itemLabel}
          </span>
        )}
      </div>

      <div className="flex items-center gap-2">
        <Button
          type="button"
          variant="outline"
          size="sm"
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
