import { useState } from "react";
import type { ReactElement } from "react";
import { AgreementDetailSheet } from "@/features/conciliacao/components/agreement-detail-sheet";
import { AgreementFilters } from "@/features/conciliacao/components/agreement-filters";
import { AgreementList } from "@/features/conciliacao/components/agreement-list";
import { ProposalDialog } from "@/features/conciliacao/components/proposal-dialog";
import { INITIAL_AGREEMENTS } from "@/features/conciliacao/fixtures";
import type { AgreementRecord, ConciliacaoFilters } from "@/features/conciliacao/types";
import {
  appendProposalInMemory,
  buildConciliacaoMetrics,
  DEFAULT_CONCILIACAO_FILTERS,
  filterAgreements,
} from "@/features/conciliacao/utils";
import { DemoBanner } from "@/features/shared/components/demo-banner";
import { MetricStrip } from "@/features/shared/components/metric-strip";
import { PageHeader } from "@/features/shared/components/page-header";
import { ScreenState } from "@/features/shared/components/screen-state";
import { DEFAULT_DEMO_OFFICE_ID, getDemoOfficeById } from "@/features/shared/office-demo";
import type { DemoOfficeId, ScreenViewState } from "@/features/shared/types";

export function ConciliacaoPage(): ReactElement {
  const [officeId, setOfficeId] = useState<DemoOfficeId>(DEFAULT_DEMO_OFFICE_ID);
  const [viewState, setViewState] = useState<ScreenViewState>("normal");
  const [agreements, setAgreements] = useState<ReadonlyArray<AgreementRecord>>(INITIAL_AGREEMENTS);
  const [filters, setFilters] = useState<ConciliacaoFilters>(DEFAULT_CONCILIACAO_FILTERS);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [proposalTargetId, setProposalTargetId] = useState<string | null>(null);

  const office = getDemoOfficeById(officeId);
  const officeAgreements = agreements.filter((item) => item.officeId === officeId);
  const filteredAgreements = filterAgreements(agreements, officeId, filters);
  const selectedAgreement =
    selectedId === null ? undefined : officeAgreements.find((item) => item.id === selectedId);
  const proposalTarget =
    proposalTargetId === null
      ? undefined
      : officeAgreements.find((item) => item.id === proposalTargetId);
  const metrics = buildConciliacaoMetrics(officeAgreements);
  const effectiveState: ScreenViewState =
    viewState === "normal" && filteredAgreements.length === 0 ? "empty" : viewState;

  return (
    <div className="space-y-2">
      <PageHeader
        title="Conciliação"
        subtitle={`Mesa demonstrativa de acordos e contrapropostas — ${office.name}`}
      />
      <DemoBanner
        officeId={officeId}
        onOfficeChange={(nextOfficeId) => {
          setOfficeId(nextOfficeId);
          setSelectedId(null);
          setProposalTargetId(null);
        }}
        viewState={viewState}
        onViewStateChange={setViewState}
      />
      <MetricStrip items={metrics} />
      <AgreementFilters
        filters={filters}
        onChange={setFilters}
        onReset={() => {
          setFilters(DEFAULT_CONCILIACAO_FILTERS);
        }}
      />
      {effectiveState === "normal" ? (
        <AgreementList
          agreements={filteredAgreements}
          onSelectAgreement={(item) => {
            setSelectedId(item.id);
          }}
          onOpenProposal={(item) => {
            setProposalTargetId(item.id);
          }}
        />
      ) : (
        <ScreenState
          state={effectiveState}
          emptyTitle="Nenhuma negociação encontrada"
          emptyDescription="Nenhum acordo fictício corresponde aos filtros aplicados neste escritório."
          emptyActionLabel="Limpar filtros"
          onEmptyAction={() => {
            setFilters(DEFAULT_CONCILIACAO_FILTERS);
            setViewState("normal");
          }}
          onRetry={() => {
            setViewState("normal");
          }}
        />
      )}
      <AgreementDetailSheet
        agreement={selectedAgreement}
        open={selectedAgreement !== undefined}
        onOpenChange={(open) => {
          if (!open) {
            setSelectedId(null);
          }
        }}
        onOpenProposal={(item) => {
          setProposalTargetId(item.id);
        }}
      />
      <ProposalDialog
        agreement={proposalTarget}
        open={proposalTarget !== undefined}
        onOpenChange={(open) => {
          if (!open) {
            setProposalTargetId(null);
          }
        }}
        onSubmitProposal={(agreementId, input) => {
          setAgreements((current) => appendProposalInMemory(current, agreementId, input));
        }}
      />
    </div>
  );
}
