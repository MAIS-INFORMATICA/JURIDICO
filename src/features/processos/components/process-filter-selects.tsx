import type { ReactElement } from "react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type {
  CourtSystem,
  ProcessFilters,
  ProcessPhase,
  ProcessPriority,
  ProcessStatus,
} from "@/features/processos/types";
import type { AreaJuridica } from "@/features/shared/types";

const AREA_OPTIONS: ReadonlyArray<"all" | AreaJuridica> = ["all", "Direito bancário", "Direito previdenciário"];
const PHASE_VALUES: ReadonlyArray<ProcessPhase> = ["Inicial", "Instrução", "Perícia", "Recursal", "Execução"];
const PHASE_OPTIONS: ReadonlyArray<"all" | ProcessPhase> = ["all", ...PHASE_VALUES];
const STATUS_VALUES: ReadonlyArray<ProcessStatus> = ["Em andamento", "Concluso", "Suspenso", "Sentenciado", "Finalizado"];
const STATUS_OPTIONS: ReadonlyArray<"all" | ProcessStatus> = ["all", ...STATUS_VALUES];
const PRIORITY_VALUES: ReadonlyArray<ProcessPriority> = ["Normal", "Idoso (60+)", "Doença grave", "Urgente / Liminar"];
const PRIORITY_OPTIONS: ReadonlyArray<"all" | ProcessPriority> = ["all", ...PRIORITY_VALUES];
const SYSTEM_VALUES: ReadonlyArray<CourtSystem> = ["PJe", "e-SAJ", "eproc", "Projudi"];
const SYSTEM_OPTIONS: ReadonlyArray<"all" | CourtSystem> = ["all", ...SYSTEM_VALUES];

export interface ProcessFilterSelectsProps {
  readonly filters: ProcessFilters;
  readonly onFiltersChange: (nextFilters: ProcessFilters) => void;
}

export function ProcessFilterSelects({
  filters,
  onFiltersChange,
}: ProcessFilterSelectsProps): ReactElement {
  return (
    <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
      <Select
        value={filters.area}
        onValueChange={(value) => {
          const matched = AREA_OPTIONS.find((item) => item === value);
          if (matched !== undefined) {
            onFiltersChange({ ...filters, area: matched });
          }
        }}
      >
        <SelectTrigger aria-label="Filtrar processos por área" className="h-9 w-full min-w-0 text-xs">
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
        <SelectTrigger aria-label="Filtrar processos por fase" className="h-9 w-full min-w-0 text-xs">
          <SelectValue placeholder="Fase" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">Todas as fases</SelectItem>
          {PHASE_VALUES.map((phase) => (<SelectItem key={phase} value={phase}>{phase}</SelectItem>))}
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
        <SelectTrigger aria-label="Filtrar processos por status" className="h-9 w-full min-w-0 text-xs">
          <SelectValue placeholder="Status" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">Todos os status</SelectItem>
          {STATUS_VALUES.map((status) => (<SelectItem key={status} value={status}>{status}</SelectItem>))}
        </SelectContent>
      </Select>
      <Select
        value={filters.priority}
        onValueChange={(value) => {
          const matched = PRIORITY_OPTIONS.find((item) => item === value);
          if (matched !== undefined) {
            onFiltersChange({ ...filters, priority: matched });
          }
        }}
      >
        <SelectTrigger aria-label="Filtrar processos por prioridade" className="h-9 w-full min-w-0 text-xs">
          <SelectValue placeholder="Prioridade" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">Todas as prioridades</SelectItem>
          {PRIORITY_VALUES.map((priority) => (<SelectItem key={priority} value={priority}>{priority}</SelectItem>))}
        </SelectContent>
      </Select>
      <Select
        value={filters.courtSystem}
        onValueChange={(value) => {
          const matched = SYSTEM_OPTIONS.find((item) => item === value);
          if (matched !== undefined) {
            onFiltersChange({ ...filters, courtSystem: matched });
          }
        }}
      >
        <SelectTrigger aria-label="Filtrar processos por sistema" className="h-9 w-full min-w-0 text-xs">
          <SelectValue placeholder="Sistema" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">Todos os sistemas</SelectItem>
          {SYSTEM_VALUES.map((system) => (<SelectItem key={system} value={system}>{system}</SelectItem>))}
        </SelectContent>
      </Select>
    </div>
  );
}
