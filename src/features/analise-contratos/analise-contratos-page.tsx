import { FileSearch, Plus } from "lucide-react";
import type { ReactElement } from "react";
import { useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { ContractDetailSheet } from "@/features/analise-contratos/components/contract-detail-sheet";
import { ContractFilters } from "@/features/analise-contratos/components/contract-filters";
import { ContractFormDialog } from "@/features/analise-contratos/components/contract-form-dialog";
import { ContractList } from "@/features/analise-contratos/components/contract-list";
import {
  INITIAL_CONTRACT_ANALYSES,
  createSimulatedContractAnalysis,
} from "@/features/analise-contratos/fixtures";
import { buildContractMetrics, filterContractAnalyses } from "@/features/analise-contratos/metrics";
import type {
  ContractAnalysis,
  ContractModality,
  ContractRisk,
} from "@/features/analise-contratos/types";
import { DemoBanner } from "@/features/shared/components/demo-banner";
import { MetricStrip } from "@/features/shared/components/metric-strip";
import { PageHeader } from "@/features/shared/components/page-header";
import { ScreenState } from "@/features/shared/components/screen-state";
import { DEFAULT_DEMO_OFFICE_ID, getDemoOfficeById } from "@/features/shared/office-demo";
import type { DemoOfficeId, ScreenViewState } from "@/features/shared/types";

export function AnaliseContratosPage(): ReactElement {
  const [officeId, setOfficeId] = useState<DemoOfficeId>(DEFAULT_DEMO_OFFICE_ID);
  const [viewState, setViewState] = useState<ScreenViewState>("normal");
  const [analyses, setAnalyses] =
    useState<ReadonlyArray<ContractAnalysis>>(INITIAL_CONTRACT_ANALYSES);
  const [search, setSearch] = useState("");
  const [riskFilter, setRiskFilter] = useState<ContractRisk | "all">("all");
  const [modalityFilter, setModalityFilter] = useState<ContractModality | "all">("all");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [formOpen, setFormOpen] = useState(false);

  const office = getDemoOfficeById(officeId);
  const officeItems = useMemo(
    () => analyses.filter((item) => item.officeId === officeId),
    [analyses, officeId],
  );
  const filteredItems = useMemo(
    () => filterContractAnalyses(officeItems, search, riskFilter, modalityFilter),
    [officeItems, search, riskFilter, modalityFilter],
  );
  const metrics = useMemo(
    () => buildContractMetrics(officeItems, office.name),
    [officeItems, office.name],
  );
  const selectedAnalysis = useMemo(
    () => officeItems.find((item) => item.id === selectedId) ?? null,
    [officeItems, selectedId],
  );
  const hasActiveFilters =
    search.trim().length > 0 || riskFilter !== "all" || modalityFilter !== "all";
  const resolvedState: ScreenViewState =
    viewState === "normal" && filteredItems.length === 0 ? "empty" : viewState;

  function resetFilters(): void {
    setSearch("");
    setRiskFilter("all");
    setModalityFilter("all");
    setViewState("normal");
  }

  return (
    <div>
      <PageHeader
        title="Análise de Contratos"
        subtitle="Simulação visual de revisão bancária e sinalização de cláusulas em memória local."
        actions={
          <Button
            type="button"
            size="sm"
            onClick={() => {
              setFormOpen(true);
            }}
          >
            <Plus size={15} />
            Nova simulação
          </Button>
        }
      />
      <DemoBanner
        officeId={officeId}
        onOfficeChange={(nextOfficeId) => {
          setOfficeId(nextOfficeId);
          setSelectedId(null);
        }}
        viewState={viewState}
        onViewStateChange={setViewState}
      />
      <MetricStrip items={metrics} />
      <ContractFilters
        search={search}
        onSearchChange={setSearch}
        riskFilter={riskFilter}
        onRiskFilterChange={setRiskFilter}
        modalityFilter={modalityFilter}
        onModalityFilterChange={setModalityFilter}
        hasActiveFilters={hasActiveFilters}
        onClearFilters={resetFilters}
      />
      {resolvedState === "normal" ? (
        <ContractList
          items={filteredItems}
          onSelect={(item) => {
            setSelectedId(item.id);
          }}
        />
      ) : (
        <ScreenState
          state={resolvedState}
          loadingLabel="Carregando simulações contratuais fictícias..."
          emptyIcon={<FileSearch size={20} />}
          emptyTitle="Nenhuma análise contratual encontrada"
          emptyDescription="Ajuste os filtros aplicados ou registre uma nova simulação fictícia em memória."
          emptyActionLabel={hasActiveFilters ? "Limpar filtros" : "Restaurar visualização"}
          onEmptyAction={resetFilters}
          onRetry={() => {
            setViewState("normal");
          }}
        />
      )}
      <ContractDetailSheet
        analysis={selectedAnalysis}
        onOpenChange={(open) => {
          if (!open) {
            setSelectedId(null);
          }
        }}
      />
      <ContractFormDialog
        open={formOpen}
        onOpenChange={setFormOpen}
        onSubmit={(input) => {
          const created = createSimulatedContractAnalysis(officeId, input);
          setAnalyses((prev) => [created, ...prev]);
          setViewState("normal");
        }}
      />
    </div>
  );
}
