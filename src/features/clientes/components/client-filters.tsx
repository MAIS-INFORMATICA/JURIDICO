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
import type { ClientFilters, ClientStatus } from "@/features/clientes/types";
import type { AreaJuridica } from "@/features/shared/types";

const AREA_OPTIONS: ReadonlyArray<"all" | AreaJuridica> = [
  "all",
  "Direito bancário",
  "Direito previdenciário",
];

const STATUS_OPTIONS: ReadonlyArray<"all" | ClientStatus> = ["all", "Ativo", "Em triagem", "Inativo"];

function isAreaFilter(value: string): value is "all" | AreaJuridica {
  return AREA_OPTIONS.some((option) => option === value);
}

function isStatusFilter(value: string): value is "all" | ClientStatus {
  return STATUS_OPTIONS.some((option) => option === value);
}

export interface ClientFiltersBarProps {
  readonly filters: ClientFilters;
  readonly onFiltersChange: (nextFilters: ClientFilters) => void;
  readonly onReset: () => void;
}

export function ClientFiltersBar({
  filters,
  onFiltersChange,
  onReset,
}: ClientFiltersBarProps): ReactElement {
  const hasActiveFilter =
    filters.search.trim().length > 0 || filters.area !== "all" || filters.status !== "all";

  return (
    <section
      aria-label="Filtros de clientes"
      className="dashboard-card mb-5 flex flex-col gap-3 p-4 lg:flex-row lg:items-center"
    >
      <div className="relative flex-1">
        <Search
          size={15}
          className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-muted-foreground"
        />
        <Input
          aria-label="Buscar clientes"
          placeholder="Buscar por nome, CPF/CNPJ mascarado, cidade ou responsável"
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
            if (isAreaFilter(value)) {
              onFiltersChange({ ...filters, area: value });
            }
          }}
        >
          <SelectTrigger aria-label="Filtrar por área jurídica" className="h-9 w-[190px] text-xs">
            <SelectValue placeholder="Área jurídica" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Todas as áreas</SelectItem>
            <SelectItem value="Direito bancário">Direito bancário</SelectItem>
            <SelectItem value="Direito previdenciário">Direito previdenciário</SelectItem>
          </SelectContent>
        </Select>

        <Select
          value={filters.status}
          onValueChange={(value) => {
            if (isStatusFilter(value)) {
              onFiltersChange({ ...filters, status: value });
            }
          }}
        >
          <SelectTrigger aria-label="Filtrar por status do cliente" className="h-9 w-[160px] text-xs">
            <SelectValue placeholder="Status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Todos os status</SelectItem>
            <SelectItem value="Ativo">Ativo</SelectItem>
            <SelectItem value="Em triagem">Em triagem</SelectItem>
            <SelectItem value="Inativo">Inativo</SelectItem>
          </SelectContent>
        </Select>

        {hasActiveFilter && (
          <Button type="button" variant="outline" size="sm" onClick={onReset}>
            <RotateCcw size={13} />
            Limpar filtros
          </Button>
        )}
      </div>
    </section>
  );
}
