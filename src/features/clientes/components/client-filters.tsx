import { RotateCcw, Search } from "lucide-react";
import type { ReactElement } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ClientFilterSelect } from "@/features/clientes/components/client-filter-select";
import type {
  ClientFilters,
  ClientStatus,
  PowerOfAttorneyStatus,
} from "@/features/clientes/types";
import type { AreaJuridica } from "@/features/shared/types";

const AREA_OPTIONS: ReadonlyArray<"all" | AreaJuridica> = [
  "all",
  "Direito bancário",
  "Direito previdenciário",
];

const STATUS_OPTIONS: ReadonlyArray<"all" | ClientStatus> = ["all", "Ativo", "Em triagem", "Inativo"];

const POA_OPTIONS: ReadonlyArray<"all" | PowerOfAttorneyStatus> = [
  "all",
  "Assinada",
  "Pendente",
  "Em revisão",
];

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
    filters.search.trim().length > 0 ||
    filters.area !== "all" ||
    filters.status !== "all" ||
    filters.powerOfAttorneyStatus !== "all";

  return (
    <section
      aria-label="Filtros de clientes"
      className="dashboard-card mb-5 flex flex-col gap-3 p-3.5 sm:p-4 xl:flex-row xl:items-center"
    >
      <div className="relative w-full min-w-0 xl:flex-1">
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
          className="w-full min-w-0 pl-9 text-xs"
        />
      </div>

      <div className="grid w-full min-w-0 grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3 xl:flex xl:w-auto xl:flex-wrap xl:items-center">
        <ClientFilterSelect
          label="Filtrar por área jurídica"
          placeholder="Área jurídica"
          value={filters.area}
          allLabel="Todas as áreas"
          options={AREA_OPTIONS}
          widthClass="w-full min-w-0 xl:w-[180px]"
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
          widthClass="w-full min-w-0 xl:w-[150px]"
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
          widthClass="w-full min-w-0 xl:w-[170px]"
          onChange={(powerOfAttorneyStatus) => {
            onFiltersChange({ ...filters, powerOfAttorneyStatus });
          }}
        />
        {hasActiveFilter && (
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={onReset}
            className="w-full min-w-0 lg:col-span-3 lg:justify-self-start lg:w-auto xl:col-span-1"
          >
            <RotateCcw size={13} className="shrink-0" />
            <span>Limpar filtros</span>
          </Button>
        )}
      </div>
    </section>
  );
}
