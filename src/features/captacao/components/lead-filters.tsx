import { Search, X } from "lucide-react";
import type { ReactElement } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
<<<<<<< HEAD
import { LeadFilterSelect } from "@/features/captacao/components/lead-filter-select";
=======
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { CaptacaoCanal, CaptacaoEtapa, CaptacaoFilters } from "@/features/captacao/types";
>>>>>>> feat/estrutura-e-telas-front
import {
  CAPTACAO_AREAS,
  CAPTACAO_CANAIS,
  CAPTACAO_ETAPAS,
<<<<<<< HEAD
  CAPTACAO_URGENCIAS,
} from "@/features/captacao/constants";
import type {
  CaptacaoCanal,
  CaptacaoEtapa,
  CaptacaoFilters,
  CaptacaoUrgencia,
} from "@/features/captacao/types";
=======
} from "@/features/captacao/constants";
>>>>>>> feat/estrutura-e-telas-front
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

<<<<<<< HEAD
function findUrgency(value: string): CaptacaoUrgencia | "todas" {
  return CAPTACAO_URGENCIAS.find((urgency) => urgency === value) ?? "todas";
}

=======
>>>>>>> feat/estrutura-e-telas-front
export function LeadFilters({ filters, onChange, onReset }: LeadFiltersProps): ReactElement {
  const hasActiveFilter =
    filters.query.trim().length > 0 ||
    filters.area !== "todas" ||
    filters.channel !== "todos" ||
<<<<<<< HEAD
    filters.stage !== "todas" ||
    filters.urgency !== "todas";
=======
    filters.stage !== "todas";
>>>>>>> feat/estrutura-e-telas-front

  return (
    <section
      aria-label="Filtros de captação"
<<<<<<< HEAD
      className="dashboard-card mb-5 grid grid-cols-1 gap-3 p-4 md:grid-cols-2 xl:grid-cols-6"
=======
      className="dashboard-card mb-5 grid grid-cols-1 gap-3 p-4 md:grid-cols-2 xl:grid-cols-5"
>>>>>>> feat/estrutura-e-telas-front
    >
      <div className="relative xl:col-span-2">
        <Search
          size={15}
          className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-muted-foreground"
        />
        <Input
          aria-label="Buscar captação por nome ou assunto"
<<<<<<< HEAD
          placeholder="Buscar por nome, assunto, cidade ou indicação..."
=======
          placeholder="Buscar por nome ou assunto..."
>>>>>>> feat/estrutura-e-telas-front
          className="pl-9 text-xs"
          value={filters.query}
          onChange={(event) => {
            onChange({ ...filters, query: event.target.value });
          }}
        />
      </div>

<<<<<<< HEAD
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

      <div className="flex items-center gap-2">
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
=======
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
>>>>>>> feat/estrutura-e-telas-front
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
