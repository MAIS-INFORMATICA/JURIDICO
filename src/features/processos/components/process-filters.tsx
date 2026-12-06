import { RotateCcw, Search } from "lucide-react";
import type { ReactElement } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ProcessFilterSelects } from "@/features/processos/components/process-filter-selects";
import type { ProcessFilters } from "@/features/processos/types";

export interface ProcessFiltersBarProps {
  readonly filters: ProcessFilters;
  readonly onFiltersChange: (nextFilters: ProcessFilters) => void;
  readonly onReset: () => void;
}

export function ProcessFiltersBar({
  filters,
  onFiltersChange,
  onReset,
}: ProcessFiltersBarProps): ReactElement {
  const hasActiveFilter =
    filters.search.trim().length > 0 ||
    filters.area !== "all" ||
    filters.phase !== "all" ||
    filters.status !== "all" ||
    filters.priority !== "all" ||
    filters.courtSystem !== "all";

  return (
    <section
      aria-label="Filtros de processos"
      className="dashboard-card mb-5 flex flex-col gap-3 p-4"
    >
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
        <div className="relative min-w-0 flex-1">
          <Search
            size={15}
            className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-muted-foreground"
          />
          <Input
            aria-label="Buscar processos"
            placeholder="Buscar por número CNJ, cliente, parte contrária ou assunto"
            value={filters.search}
            onChange={(event) => {
              onFiltersChange({ ...filters, search: event.target.value });
            }}
            className="w-full min-w-0 pl-9 text-xs"
          />
        </div>
        {hasActiveFilter && (
          <Button
            type="button"
            variant="outline"
            size="sm"
            className="w-full shrink-0 sm:w-auto sm:self-start lg:self-auto"
            onClick={onReset}
          >
            <RotateCcw size={13} />
            Limpar filtros
          </Button>
        )}
      </div>
      <ProcessFilterSelects filters={filters} onFiltersChange={onFiltersChange} />
    </section>
  );
}
