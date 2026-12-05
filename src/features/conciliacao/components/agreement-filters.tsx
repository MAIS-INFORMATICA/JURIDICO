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
<<<<<<< HEAD
import { CONCILIACAO_AREAS, CONCILIACAO_STATUSES } from "@/features/conciliacao/constants";
import type { ConciliacaoFilters, ConciliacaoStatus } from "@/features/conciliacao/types";
=======
import type { ConciliacaoFilters, ConciliacaoStatus } from "@/features/conciliacao/types";
import { CONCILIACAO_AREAS, CONCILIACAO_STATUSES } from "@/features/conciliacao/utils";
>>>>>>> feat/estrutura-e-telas-front
import type { AreaJuridica } from "@/features/shared/types";

export interface AgreementFiltersProps {
  readonly filters: ConciliacaoFilters;
  readonly onChange: (nextFilters: ConciliacaoFilters) => void;
  readonly onReset: () => void;
}

function findArea(value: string): AreaJuridica | "todas" {
  if (value === "todas") {
    return "todas";
  }
  return CONCILIACAO_AREAS.find((area) => area === value) ?? "todas";
}

function findStatus(value: string): ConciliacaoStatus | "todos" {
  if (value === "todos") {
    return "todos";
  }
  return CONCILIACAO_STATUSES.find((status) => status === value) ?? "todos";
}

export function AgreementFilters({
  filters,
  onChange,
  onReset,
}: AgreementFiltersProps): ReactElement {
  const hasActiveFilter =
    filters.query.trim().length > 0 ||
    filters.area !== "todas" ||
    filters.status !== "todos";

  return (
    <section
      aria-label="Filtros de conciliação"
      className="dashboard-card mb-5 grid grid-cols-1 gap-3 p-4 md:grid-cols-2 xl:grid-cols-4"
    >
      <div className="relative xl:col-span-2">
        <Search
          size={15}
          className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-muted-foreground"
        />
        <Input
          aria-label="Buscar conciliação por cliente, processo ou parte contrária"
          placeholder="Buscar por cliente, processo CNJ ou parte contrária..."
          className="pl-9 text-xs"
          value={filters.query}
          onChange={(event) => {
            onChange({ ...filters, query: event.target.value });
          }}
        />
      </div>

      <Select
        value={filters.area}
        onValueChange={(value) => {
          onChange({ ...filters, area: findArea(value) });
        }}
      >
        <SelectTrigger aria-label="Filtrar conciliação por área" className="text-xs">
          <SelectValue placeholder="Área jurídica" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="todas" className="text-xs">
            Todas as áreas
          </SelectItem>
          {CONCILIACAO_AREAS.map((area) => (
            <SelectItem key={area} value={area} className="text-xs">
              {area}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      <div className="flex items-center gap-2">
        <Select
          value={filters.status}
          onValueChange={(value) => {
            onChange({ ...filters, status: findStatus(value) });
          }}
        >
          <SelectTrigger aria-label="Filtrar conciliação por status" className="text-xs">
            <SelectValue placeholder="Status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="todos" className="text-xs">
              Todos os status
            </SelectItem>
            {CONCILIACAO_STATUSES.map((status) => (
              <SelectItem key={status} value={status} className="text-xs">
                {status}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        {hasActiveFilter && (
          <Button
            type="button"
            variant="ghost"
            size="icon"
            aria-label="Limpar filtros de conciliação"
            title="Limpar filtros"
            onClick={onReset}
          >
            <X size={15} />
          </Button>
        )}
      </div>
    </section>
  );
}
