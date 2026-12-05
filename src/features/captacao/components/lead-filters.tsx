import { Search, X } from "lucide-react";
import type { ReactElement } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { LeadFilterSelect } from "@/features/captacao/components/lead-filter-select";
import {
  CAPTACAO_AREAS,
  CAPTACAO_CANAIS,
  CAPTACAO_ETAPAS,
  CAPTACAO_URGENCIAS,
} from "@/features/captacao/constants";
import type {
  CaptacaoCanal,
  CaptacaoEtapa,
  CaptacaoFilters,
  CaptacaoUrgencia,
} from "@/features/captacao/types";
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

function findUrgency(value: string): CaptacaoUrgencia | "todas" {
  return CAPTACAO_URGENCIAS.find((urgency) => urgency === value) ?? "todas";
}

export function LeadFilters({ filters, onChange, onReset }: LeadFiltersProps): ReactElement {
  const hasActiveFilter =
    filters.query.trim().length > 0 ||
    filters.area !== "todas" ||
    filters.channel !== "todos" ||
    filters.stage !== "todas" ||
    filters.urgency !== "todas";

  return (
    <section
      aria-label="Filtros de captação"
      className="dashboard-card mb-5 grid min-w-0 grid-cols-1 gap-3 p-3.5 sm:p-4 md:grid-cols-2 xl:grid-cols-6"
    >
      <div className="relative min-w-0 md:col-span-2 xl:col-span-2">
        <Search
          size={15}
          className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-muted-foreground"
        />
        <Input
          aria-label="Buscar captação por nome ou assunto"
          placeholder="Buscar por nome, assunto, cidade ou indicação..."
          className="w-full min-w-0 pl-9 text-xs"
          value={filters.query}
          onChange={(event) => {
            onChange({ ...filters, query: event.target.value });
          }}
        />
      </div>

      <LeadFilterSelect
        value={filters.area}
        ariaLabel="Filtrar por área jurídica"
        placeholder="Área jurídica"
        allValue="todas"
        allLabel="Todas as áreas"
        options={CAPTACAO_AREAS}
        onValueChange={(value) => {
          onChange({ ...filters, area: findArea(value) });
        }}
      />

      <LeadFilterSelect
        value={filters.channel}
        ariaLabel="Filtrar por canal de origem"
        placeholder="Canal"
        allValue="todos"
        allLabel="Todos os canais"
        options={CAPTACAO_CANAIS}
        onValueChange={(value) => {
          onChange({ ...filters, channel: findChannel(value) });
        }}
      />

      <LeadFilterSelect
        value={filters.stage}
        ariaLabel="Filtrar por etapa"
        placeholder="Etapa"
        allValue="todas"
        allLabel="Todas as etapas"
        options={CAPTACAO_ETAPAS}
        onValueChange={(value) => {
          onChange({ ...filters, stage: findStage(value) });
        }}
      />

      <div className="flex min-w-0 items-center gap-2">
        <LeadFilterSelect
          value={filters.urgency}
          ariaLabel="Filtrar por urgência"
          placeholder="Urgência"
          allValue="todas"
          allLabel="Todas as urgências"
          options={CAPTACAO_URGENCIAS}
          onValueChange={(value) => {
            onChange({ ...filters, urgency: findUrgency(value) });
          }}
        />
        {hasActiveFilter && (
          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="shrink-0"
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
