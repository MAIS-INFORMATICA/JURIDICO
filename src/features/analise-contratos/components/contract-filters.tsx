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
import { CONTRACT_MODALITIES, CONTRACT_RISKS } from "@/features/analise-contratos/types";
import type { ContractModality, ContractRisk } from "@/features/analise-contratos/types";

export interface ContractFiltersProps {
  readonly search: string;
  readonly onSearchChange: (value: string) => void;
  readonly riskFilter: ContractRisk | "all";
  readonly onRiskFilterChange: (value: ContractRisk | "all") => void;
  readonly modalityFilter: ContractModality | "all";
  readonly onModalityFilterChange: (value: ContractModality | "all") => void;
  readonly hasActiveFilters: boolean;
  readonly onClearFilters: () => void;
}

function findRiskFilter(value: string): ContractRisk | "all" | undefined {
  if (value === "all") {
    return "all";
  }
  return CONTRACT_RISKS.find((item) => item === value);
}

function findModalityFilter(value: string): ContractModality | "all" | undefined {
  if (value === "all") {
    return "all";
  }
  return CONTRACT_MODALITIES.find((item) => item === value);
}

export function ContractFilters({
  search,
  onSearchChange,
  riskFilter,
  onRiskFilterChange,
  modalityFilter,
  onModalityFilterChange,
  hasActiveFilters,
  onClearFilters,
}: ContractFiltersProps): ReactElement {
  return (
    <section
      aria-label="Filtros de análise contratual"
      className="dashboard-card mb-5 flex flex-col gap-3 p-3 sm:p-4 lg:flex-row lg:items-center"
    >
      <div className="relative w-full min-w-0 flex-1">
        <Search
          size={15}
          className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-muted-foreground"
        />
        <Input
          aria-label="Buscar por cliente, banco ou contrato"
          value={search}
          onChange={(event) => {
            onSearchChange(event.target.value);
          }}
          placeholder="Buscar por cliente, banco ou código do contrato..."
          className="w-full min-w-0 pl-9"
        />
      </div>

      <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center">
        <Select
          value={riskFilter}
          onValueChange={(value) => {
            const matched = findRiskFilter(value);
            if (matched !== undefined) {
              onRiskFilterChange(matched);
            }
          }}
        >
          <SelectTrigger aria-label="Filtrar por risco" className="w-full min-w-0 sm:w-[165px]">
            <SelectValue placeholder="Risco" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Todos os riscos</SelectItem>
            {CONTRACT_RISKS.map((risk) => (
              <SelectItem key={risk} value={risk}>
                Risco {risk}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Select
          value={modalityFilter}
          onValueChange={(value) => {
            const matched = findModalityFilter(value);
            if (matched !== undefined) {
              onModalityFilterChange(matched);
            }
          }}
        >
          <SelectTrigger
            aria-label="Filtrar por modalidade"
            className="w-full min-w-0 sm:w-[195px]"
          >
            <SelectValue placeholder="Modalidade" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Todas as modalidades</SelectItem>
            {CONTRACT_MODALITIES.map((modality) => (
              <SelectItem key={modality} value={modality}>
                {modality}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        {hasActiveFilters && (
          <Button
            type="button"
            variant="ghost"
            size="sm"
            className="w-full sm:w-auto"
            onClick={onClearFilters}
          >
            <X size={14} />
            Limpar
          </Button>
        )}
      </div>
    </section>
  );
}
