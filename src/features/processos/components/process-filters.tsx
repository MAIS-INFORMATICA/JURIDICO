import { RotateCcw, Search } from "lucide-react";
import type { ReactElement } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
<<<<<<< HEAD
import { ProcessFilterSelects } from "@/features/processos/components/process-filter-selects";
import type { ProcessFilters } from "@/features/processos/types";
=======
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { ProcessFilters, ProcessPhase, ProcessStatus } from "@/features/processos/types";
import type { AreaJuridica } from "@/features/shared/types";

const AREA_OPTIONS: ReadonlyArray<"all" | AreaJuridica> = [
  "all",
  "Direito bancário",
  "Direito previdenciário",
];
const PHASE_VALUES: ReadonlyArray<ProcessPhase> = [
  "Inicial",
  "Instrução",
  "Perícia",
  "Recursal",
  "Execução",
];
const PHASE_OPTIONS: ReadonlyArray<"all" | ProcessPhase> = ["all", ...PHASE_VALUES];
const STATUS_VALUES: ReadonlyArray<ProcessStatus> = [
  "Em andamento",
  "Concluso",
  "Suspenso",
  "Sentenciado",
  "Finalizado",
];
const STATUS_OPTIONS: ReadonlyArray<"all" | ProcessStatus> = ["all", ...STATUS_VALUES];
>>>>>>> feat/estrutura-e-telas-front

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
<<<<<<< HEAD
    filters.status !== "all" ||
    filters.priority !== "all" ||
    filters.courtSystem !== "all";
=======
    filters.status !== "all";
>>>>>>> feat/estrutura-e-telas-front

  return (
    <section
      aria-label="Filtros de processos"
<<<<<<< HEAD
      className="dashboard-card mb-5 flex flex-col gap-3 p-4"
    >
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
        <div className="relative flex-1">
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
            className="pl-9 text-xs"
          />
        </div>
=======
      className="dashboard-card mb-5 flex flex-col gap-3 p-4 xl:flex-row xl:items-center"
    >
      <div className="relative flex-1">
        <Search
          size={15}
          className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-muted-foreground"
        />
        <Input
          aria-label="Buscar processos"
          placeholder="Buscar por número CNJ, cliente ou assunto"
          value={filters.search}
          onChange={(event) => {
            onFiltersChange({ ...filters, search: event.target.value });
          }}
          className="pl-9 text-xs"
        />
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <Select
          value={filters.area}
          onValueChange={(value) => {
            const matched = AREA_OPTIONS.find((item) => item === value);
            if (matched !== undefined) {
              onFiltersChange({ ...filters, area: matched });
            }
          }}
        >
          <SelectTrigger aria-label="Filtrar processos por área" className="h-9 w-[180px] text-xs">
            <SelectValue placeholder="Área" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Todas as áreas</SelectItem>
            <SelectItem value="Direito bancário">Direito bancário</SelectItem>
            <SelectItem value="Direito previdenciário">Direito previdenciário</SelectItem>
          </SelectContent>
        </Select>

        <Select
          value={filters.phase}
          onValueChange={(value) => {
            const matched = PHASE_OPTIONS.find((item) => item === value);
            if (matched !== undefined) {
              onFiltersChange({ ...filters, phase: matched });
            }
          }}
        >
          <SelectTrigger aria-label="Filtrar processos por fase" className="h-9 w-[150px] text-xs">
            <SelectValue placeholder="Fase" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Todas as fases</SelectItem>
            {PHASE_VALUES.map((phase) => (
              <SelectItem key={phase} value={phase}>{phase}</SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Select
          value={filters.status}
          onValueChange={(value) => {
            const matched = STATUS_OPTIONS.find((item) => item === value);
            if (matched !== undefined) {
              onFiltersChange({ ...filters, status: matched });
            }
          }}
        >
          <SelectTrigger aria-label="Filtrar processos por status" className="h-9 w-[165px] text-xs">
            <SelectValue placeholder="Status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Todos os status</SelectItem>
            {STATUS_VALUES.map((status) => (
              <SelectItem key={status} value={status}>{status}</SelectItem>
            ))}
          </SelectContent>
        </Select>

>>>>>>> feat/estrutura-e-telas-front
        {hasActiveFilter && (
          <Button type="button" variant="outline" size="sm" onClick={onReset}>
            <RotateCcw size={13} />
            Limpar filtros
          </Button>
        )}
      </div>
<<<<<<< HEAD
      <ProcessFilterSelects filters={filters} onFiltersChange={onFiltersChange} />
=======
>>>>>>> feat/estrutura-e-telas-front
    </section>
  );
}
