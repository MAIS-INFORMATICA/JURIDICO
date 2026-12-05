import { RotateCcw, Search } from "lucide-react";
import type { ReactElement } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
<<<<<<< HEAD
import { ClientFilterSelect } from "@/features/clientes/components/client-filter-select";
import type {
  ClientFilters,
  ClientStatus,
  PowerOfAttorneyStatus,
} from "@/features/clientes/types";
=======
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { ClientFilters, ClientStatus } from "@/features/clientes/types";
>>>>>>> feat/estrutura-e-telas-front
import type { AreaJuridica } from "@/features/shared/types";

const AREA_OPTIONS: ReadonlyArray<"all" | AreaJuridica> = [
  "all",
  "Direito bancário",
  "Direito previdenciário",
];

const STATUS_OPTIONS: ReadonlyArray<"all" | ClientStatus> = ["all", "Ativo", "Em triagem", "Inativo"];

<<<<<<< HEAD
const POA_OPTIONS: ReadonlyArray<"all" | PowerOfAttorneyStatus> = [
  "all",
  "Assinada",
  "Pendente",
  "Em revisão",
];
=======
function isAreaFilter(value: string): value is "all" | AreaJuridica {
  return AREA_OPTIONS.some((option) => option === value);
}

function isStatusFilter(value: string): value is "all" | ClientStatus {
  return STATUS_OPTIONS.some((option) => option === value);
}
>>>>>>> feat/estrutura-e-telas-front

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
<<<<<<< HEAD
    filters.search.trim().length > 0 ||
    filters.area !== "all" ||
    filters.status !== "all" ||
    filters.powerOfAttorneyStatus !== "all";
=======
    filters.search.trim().length > 0 || filters.area !== "all" || filters.status !== "all";
>>>>>>> feat/estrutura-e-telas-front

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
<<<<<<< HEAD
        <ClientFilterSelect
          label="Filtrar por área jurídica"
          placeholder="Área jurídica"
          value={filters.area}
          allLabel="Todas as áreas"
          options={AREA_OPTIONS}
          widthClass="w-[180px]"
          onChange={(area) => {
            onFiltersChange({ ...filters, area });
          }}
        />
        <ClientFilterSelect
          label="Filtrar por status do cliente"
          placeholder="Status"
          value={filters.status}
          allLabel="Todos os status"
          options={STATUS_OPTIONS}
          widthClass="w-[150px]"
          onChange={(status) => {
            onFiltersChange({ ...filters, status });
          }}
        />
        <ClientFilterSelect
          label="Filtrar por status da procuração"
          placeholder="Procuração"
          value={filters.powerOfAttorneyStatus}
          allLabel="Procuração: Todas"
          options={POA_OPTIONS}
          widthClass="w-[170px]"
          onChange={(powerOfAttorneyStatus) => {
            onFiltersChange({ ...filters, powerOfAttorneyStatus });
          }}
        />
=======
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

>>>>>>> feat/estrutura-e-telas-front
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
