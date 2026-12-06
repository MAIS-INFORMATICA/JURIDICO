import { RotateCcw, Search } from "lucide-react";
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
import type {
  PrecedentFilters,
  PrecedentSituation,
  PrecedentSpecies,
} from "@/features/precedentes/types";

const SITUATION_OPTIONS: ReadonlyArray<"all" | PrecedentSituation> = [
  "all",
  "Trânsito em julgado",
  "Mérito julgado",
  "Afetado",
  "Sobrestado",
  "Cancelado",
];

const SPECIES_OPTIONS: ReadonlyArray<"all" | PrecedentSpecies> = [
  "all",
  "Recurso Repetitivo",
  "IAC",
  "Súmula",
  "Controvérsia",
];

export interface PrecedentFiltersBarProps {
  readonly filters: PrecedentFilters;
  readonly onFiltersChange: (nextFilters: PrecedentFilters) => void;
  readonly onReset: () => void;
}

export function PrecedentFiltersBar({
  filters,
  onFiltersChange,
  onReset,
}: PrecedentFiltersBarProps): ReactElement {
  const hasActiveFilter =
    filters.search.trim().length > 0 ||
    filters.situation !== "all" ||
    filters.species !== "all";

  return (
    <section
      aria-label="Filtros do catálogo de precedentes"
      className="dashboard-card mb-5 flex flex-col gap-3 p-3.5 sm:p-4 xl:flex-row xl:items-center"
    >
      <div className="relative w-full min-w-0 xl:flex-1">
        <Search
          size={15}
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-muted-foreground"
        />
        <Input
          aria-label="Buscar precedentes"
          placeholder="Buscar por tema, assunto ou tese (ex: 952, revisão, seguro)"
          value={filters.search}
          onChange={(event) => {
            onFiltersChange({ ...filters, search: event.target.value });
          }}
          className="w-full min-w-0 pl-9 text-xs"
        />
      </div>

      <div className="grid w-full min-w-0 grid-cols-1 gap-2 sm:grid-cols-2 xl:flex xl:w-auto xl:flex-wrap xl:items-center">
        <Select
          value={filters.situation}
          onValueChange={(value) => {
            const matched = SITUATION_OPTIONS.find((item) => item === value);
            if (matched !== undefined) {
              onFiltersChange({ ...filters, situation: matched });
            }
          }}
        >
          <SelectTrigger aria-label="Filtrar por situação" className="h-9 w-full min-w-0 text-xs xl:w-[190px]">
            <SelectValue placeholder="Situação" />
          </SelectTrigger>
          <SelectContent>
            {SITUATION_OPTIONS.map((option) => (
              <SelectItem key={option} value={option}>
                {option === "all" ? "Todas as situações" : option}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Select
          value={filters.species}
          onValueChange={(value) => {
            const matched = SPECIES_OPTIONS.find((item) => item === value);
            if (matched !== undefined) {
              onFiltersChange({ ...filters, species: matched });
            }
          }}
        >
          <SelectTrigger aria-label="Filtrar por espécie" className="h-9 w-full min-w-0 text-xs xl:w-[190px]">
            <SelectValue placeholder="Espécie" />
          </SelectTrigger>
          <SelectContent>
            {SPECIES_OPTIONS.map((option) => (
              <SelectItem key={option} value={option}>
                {option === "all" ? "Todas as espécies" : option}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        {hasActiveFilter && (
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={onReset}
            className="w-full min-w-0 sm:col-span-2 sm:justify-self-start sm:w-auto xl:col-span-1"
          >
            <RotateCcw size={13} className="shrink-0" />
            <span>Limpar filtros</span>
          </Button>
        )}
      </div>
    </section>
  );
}
