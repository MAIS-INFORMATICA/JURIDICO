import { Download, Handshake } from "lucide-react";
import type { ReactElement } from "react";
import { Button } from "@/components/ui/button";
import { AgreementFilters } from "@/features/conciliacao/components/agreement-filters";
import { AgreementList } from "@/features/conciliacao/components/agreement-list";
import { ConciliacaoOverlays } from "@/features/conciliacao/components/conciliacao-overlays";
import { DEFAULT_CONCILIACAO_FILTERS } from "@/features/conciliacao/constants";
import { useConciliacaoState } from "@/features/conciliacao/use-conciliacao-state";
import { DemoBanner } from "@/features/shared/components/demo-banner";
import { MetricStrip } from "@/features/shared/components/metric-strip";
import { PageHeader } from "@/features/shared/components/page-header";
import { ScreenState } from "@/features/shared/components/screen-state";

export function ConciliacaoPage(): ReactElement {
  const state = useConciliacaoState();

  return (
    <div className="min-w-0 space-y-2">
      <PageHeader
        title="Conciliação"
        subtitle={`Mesa demonstrativa de acordos e contrapropostas — ${state.office.name}`}
        actions={
          <div className="flex w-full flex-wrap items-center gap-2 sm:w-auto">
            <Button
              type="button"
              variant="outline"
              size="sm"
              className="w-full sm:w-auto"
              disabled={state.filteredAgreements.length === 0}
              onClick={state.handleExportCsv}
            >
              <Download size={15} />
              Exportar CSV (fictício)
            </Button>
            <Button
              type="button"
              size="sm"
              className="w-full sm:w-auto"
              onClick={state.handleOpenCreate}
            >
              <Handshake size={15} />
              Nova negociação / acordo
            </Button>
          </div>
        }
      />
      <DemoBanner
        officeId={state.officeId}
        onOfficeChange={state.handleOfficeChange}
        viewState={state.viewState}
        onViewStateChange={state.setViewState}
      />
      <MetricStrip items={state.metrics} />
      <AgreementFilters
        filters={state.filters}
        onChange={state.setFilters}
        onReset={() => {
          state.setFilters(DEFAULT_CONCILIACAO_FILTERS);
        }}
      />
      {state.effectiveState === "normal" ? (
        <AgreementList
          agreements={state.filteredAgreements}
          onSelectAgreement={(item) => {
            state.setSelectedId(item.id);
          }}
          onOpenProposal={(item) => {
            state.setProposalTargetId(item.id);
          }}
        />
      ) : (
        <ScreenState
          state={state.effectiveState}
          emptyTitle="Nenhuma negociação encontrada"
          emptyDescription="Nenhum acordo fictício corresponde aos filtros aplicados neste escritório."
          emptyActionLabel="Limpar filtros"
          onEmptyAction={() => {
            state.setFilters(DEFAULT_CONCILIACAO_FILTERS);
            state.setViewState("normal");
          }}
          onRetry={() => {
            state.setViewState("normal");
          }}
        />
      )}
      <ConciliacaoOverlays
        officeId={state.officeId}
        selectedAgreement={state.selectedAgreement}
        proposalTarget={state.proposalTarget}
        editingAgreement={state.editingAgreement}
        isFormOpen={state.isFormOpen}
        defaultResponsible={state.defaultResponsible}
        defaultArea={state.office.primaryArea}
        setAgreements={state.setAgreements}
        onCloseDetail={() => {
          state.setSelectedId(null);
        }}
        onOpenProposal={(item) => {
          state.setProposalTargetId(item.id);
        }}
        onCloseProposal={() => {
          state.setProposalTargetId(null);
        }}
        onEditAgreement={state.handleOpenEdit}
        onApplySimulation={state.handleApplySimulation}
        onFormOpenChange={state.handleFormOpenChange}
        onSaveAgreement={state.handleSaveAgreement}
      />
    </div>
  );
}
