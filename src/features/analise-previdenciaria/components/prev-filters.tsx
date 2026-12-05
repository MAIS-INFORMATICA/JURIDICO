import { Search, X } from "lucide-react";
import type { ReactElement } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { BENEFIT_SPECIES, PREV_STATUSES } from "@/features/analise-previdenciaria/types";
import type { BenefitSpecies, PrevAnalysisStatus } from "@/features/analise-previdenciaria/types";

export interface PrevFiltersProps {
  readonly search: string;
  readonly onSearchChange: (value: string) => void;
  readonly speciesFilter: BenefitSpecies | "all";
  readonly onSpeciesFilterChange: (value: BenefitSpecies | "all") => void;
  readonly statusFilter: PrevAnalysisStatus | "all";
  readonly onStatusFilterChange: (value: PrevAnalysisStatus | "all") => void;
  readonly hasActiveFilters: boolean;
  readonly onClearFilters: () => void;
}

function findSpeciesFilter(value: string): BenefitSpecies | "all" | undefined {
  if (value === "all") {
    return "all";
  }
  return BENEFIT_SPECIES.find((item) => item === value);
}

function findStatusFilter(value: string): PrevAnalysisStatus | "all" | undefined {
  if (value === "all") {
    return "all";
  }
  return PREV_STATUSES.find((item) => item === value);
}

export function PrevFilters({
  search,
  onSearchChange,
  speciesFilter,
  onSpeciesFilterChange,
  statusFilter,
  onStatusFilterChange,
  hasActiveFilters,
  onClearFilters,
}: PrevFiltersProps): ReactElement {
  return (
    <section
      aria-label="Filtros de análise previdenciária"
      className="dashboard-card mb-5 flex flex-col gap-3 p-3 sm:p-4 lg:flex-row lg:items-center"
    >
      <div className="relative w-full min-w-0 flex-1">
        <Search
          size={15}
          className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-muted-foreground"
        />
        <Input
          aria-label="Buscar por segurado ou benefício"
          value={search}
          onChange={(event) => {
            onSearchChange(event.target.value);
          }}
          placeholder="Buscar por segurado, benefício ou protocolo..."
          className="w-full min-w-0 pl-9"
        />
      </div>

      <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center">
        <Select
          value={speciesFilter}
          onValueChange={(value) => {
            const matched = findSpeciesFilter(value);
            if (matched !== undefined) {
              onSpeciesFilterChange(matched);
            }
          }}
        >
          <SelectTrigger aria-label="Filtrar por espécie" className="w-full min-w-0 sm:w-[215px]">
            <SelectValue placeholder="Espécie" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Todas as espécies</SelectItem>
            {BENEFIT_SPECIES.map((species) => (
              <SelectItem key={species} value={species}>
                {species}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Select
          value={statusFilter}
          onValueChange={(value) => {
            const matched = findStatusFilter(value);
            if (matched !== undefined) {
              onStatusFilterChange(matched);
            }
          }}
        >
          <SelectTrigger
            aria-label="Filtrar por status previdenciário"
            className="w-full min-w-0 sm:w-[195px]"
          >
            <SelectValue placeholder="Status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Todos os status</SelectItem>
            {PREV_STATUSES.map((status) => (
              <SelectItem key={status} value={status}>
                {status}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        {hasActiveFilters && (
          <Button
            type="button"
            variant="ghost"
            size="sm"
            className="w-full sm:w-auto"
            onClick={onClearFilters}
          >
            <X size={14} />
            Limpar
          </Button>
        )}
      </div>
    </section>
  );
}
