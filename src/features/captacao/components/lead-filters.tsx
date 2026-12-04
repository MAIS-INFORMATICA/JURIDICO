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
import type { CaptacaoCanal, CaptacaoEtapa, CaptacaoFilters } from "@/features/captacao/types";
import {
  CAPTACAO_AREAS,
  CAPTACAO_CANAIS,
  CAPTACAO_ETAPAS,
} from "@/features/captacao/constants";
import type { AreaJuridica } from "@/features/shared/types";

export interface LeadFiltersProps {
  readonly filters: CaptacaoFilters;
  readonly onChange: (nextFilters: CaptacaoFilters) => void;
  readonly onReset: () => void;
}

function findArea(value: string): AreaJuridica | "todas" {
  return CAPTACAO_AREAS.find((area) => area === value) ?? "todas";
}

function findChannel(value: string): CaptacaoCanal | "todos" {
  return CAPTACAO_CANAIS.find((channel) => channel === value) ?? "todos";
}

function findStage(value: string): CaptacaoEtapa | "todas" {
  return CAPTACAO_ETAPAS.find((stage) => stage === value) ?? "todas";
}

export function LeadFilters({ filters, onChange, onReset }: LeadFiltersProps): ReactElement {
  const hasActiveFilter =
    filters.query.trim().length > 0 ||
    filters.area !== "todas" ||
    filters.channel !== "todos" ||
    filters.stage !== "todas";

  return (
    <section
      aria-label="Filtros de captação"
      className="dashboard-card mb-5 grid grid-cols-1 gap-3 p-4 md:grid-cols-2 xl:grid-cols-5"
    >
      <div className="relative xl:col-span-2">
        <Search
          size={15}
          className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-muted-foreground"
        />
        <Input
          aria-label="Buscar captação por nome ou assunto"
          placeholder="Buscar por nome ou assunto..."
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
        <SelectTrigger aria-label="Filtrar por área jurídica" className="text-xs">
          <SelectValue placeholder="Área jurídica" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="todas" className="text-xs">Todas as áreas</SelectItem>
          {CAPTACAO_AREAS.map((area) => (
            <SelectItem key={area} value={area} className="text-xs">{area}</SelectItem>
          ))}
        </SelectContent>
      </Select>

      <Select
        value={filters.channel}
        onValueChange={(value) => {
          onChange({ ...filters, channel: findChannel(value) });
        }}
      >
        <SelectTrigger aria-label="Filtrar por canal de origem" className="text-xs">
          <SelectValue placeholder="Canal" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="todos" className="text-xs">Todos os canais</SelectItem>
          {CAPTACAO_CANAIS.map((channel) => (
            <SelectItem key={channel} value={channel} className="text-xs">{channel}</SelectItem>
          ))}
        </SelectContent>
      </Select>

      <div className="flex items-center gap-2">
        <Select
          value={filters.stage}
          onValueChange={(value) => {
            onChange({ ...filters, stage: findStage(value) });
          }}
        >
          <SelectTrigger aria-label="Filtrar por etapa" className="text-xs">
            <SelectValue placeholder="Etapa" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="todas" className="text-xs">Todas as etapas</SelectItem>
            {CAPTACAO_ETAPAS.map((stage) => (
              <SelectItem key={stage} value={stage} className="text-xs">{stage}</SelectItem>
            ))}
          </SelectContent>
        </Select>
        {hasActiveFilter && (
          <Button
            type="button"
            variant="ghost"
            size="icon"
            aria-label="Limpar filtros de captação"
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
