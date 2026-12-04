import { UserRoundPlus } from "lucide-react";
import { useState } from "react";
import type { ReactElement } from "react";
import { Button } from "@/components/ui/button";
import { CaptacaoOverlays } from "@/features/captacao/components/captacao-overlays";
import { LeadBoard } from "@/features/captacao/components/lead-board";
import { LeadFilters } from "@/features/captacao/components/lead-filters";
import { DEFAULT_CAPTACAO_FILTERS } from "@/features/captacao/constants";
import { INITIAL_CAPTACAO_LEADS } from "@/features/captacao/fixtures";
import {
  advanceLeadInMemory,
  createLeadInMemory,
  updateLeadInMemory,
} from "@/features/captacao/lead-mutations";
import type { CaptacaoFilters, LeadCaptacao, LeadFormValues } from "@/features/captacao/types";
import { buildCaptacaoMetrics, filterCaptacaoLeads } from "@/features/captacao/utils";
import { DemoBanner } from "@/features/shared/components/demo-banner";
import { MetricStrip } from "@/features/shared/components/metric-strip";
import { PageHeader } from "@/features/shared/components/page-header";
import { ScreenState } from "@/features/shared/components/screen-state";
import { DEFAULT_DEMO_OFFICE_ID, getDemoOfficeById } from "@/features/shared/office-demo";
import type { DemoOfficeId, ScreenViewState } from "@/features/shared/types";

export function CaptacaoPage(): ReactElement {
  const [officeId, setOfficeId] = useState<DemoOfficeId>(DEFAULT_DEMO_OFFICE_ID);
  const [viewState, setViewState] = useState<ScreenViewState>("normal");
  const [leads, setLeads] = useState<ReadonlyArray<LeadCaptacao>>(INITIAL_CAPTACAO_LEADS);
  const [filters, setFilters] = useState<CaptacaoFilters>(DEFAULT_CAPTACAO_FILTERS);
  const [selectedLeadId, setSelectedLeadId] = useState<string | null>(null);
  const [editingLeadId, setEditingLeadId] = useState<string | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const office = getDemoOfficeById(officeId);
  const defaultResponsible =
    office.primaryArea === "Direito bancário" ? "Dra. Camila Duarte" : "Dr. Lucas Andrade";
  const officeLeads = leads.filter((lead) => lead.officeId === officeId);
  const filteredLeads = filterCaptacaoLeads(leads, officeId, filters);
  const selectedLead =
    selectedLeadId === null ? undefined : officeLeads.find((lead) => lead.id === selectedLeadId);
  const editingLead =
    editingLeadId === null ? undefined : officeLeads.find((lead) => lead.id === editingLeadId);
  const metrics = buildCaptacaoMetrics(officeLeads);
  const effectiveState: ScreenViewState =
    viewState === "normal" && filteredLeads.length === 0 ? "empty" : viewState;

  function handleSaveLead(values: LeadFormValues, targetId: string | null): void {
    if (targetId === null) {
      const createdLead = createLeadInMemory(officeId, values);
      setLeads((current) => [createdLead, ...current]);
    } else {
      setLeads((current) => updateLeadInMemory(current, targetId, values));
    }
    setViewState("normal");
    setEditingLeadId(null);
  }

  return (
    <div className="space-y-2">
      <PageHeader
        title="Captação"
        subtitle={`Funil demonstrativo de triagem inicial — ${office.name}`}
        actions={
          <Button
            type="button"
            size="sm"
            onClick={() => {
              setEditingLeadId(null);
              setIsDialogOpen(true);
            }}
          >
            <UserRoundPlus size={15} />
            Nova captação
          </Button>
        }
      />
      <DemoBanner
        officeId={officeId}
        onOfficeChange={(nextOfficeId) => {
          setOfficeId(nextOfficeId);
          setSelectedLeadId(null);
          setEditingLeadId(null);
        }}
        viewState={viewState}
        onViewStateChange={setViewState}
      />
      <MetricStrip items={metrics} />
      <LeadFilters
        filters={filters}
        onChange={setFilters}
        onReset={() => {
          setFilters(DEFAULT_CAPTACAO_FILTERS);
        }}
      />
      {effectiveState === "normal" ? (
        <LeadBoard
          leads={filteredLeads}
          onSelectLead={(lead) => {
            setSelectedLeadId(lead.id);
          }}
          onAdvanceStage={(leadId) => {
            setLeads((current) => advanceLeadInMemory(current, leadId));
          }}
        />
      ) : (
        <ScreenState
          state={effectiveState}
          emptyTitle="Nenhuma captação encontrada"
          emptyDescription="Nenhum lead fictício corresponde aos filtros atuais neste escritório demonstrativo."
          emptyActionLabel="Limpar filtros"
          onEmptyAction={() => {
            setFilters(DEFAULT_CAPTACAO_FILTERS);
            setViewState("normal");
          }}
          onRetry={() => {
            setViewState("normal");
          }}
        />
      )}
      <CaptacaoOverlays
        selectedLead={selectedLead}
        editingLead={editingLead}
        isDialogOpen={isDialogOpen}
        defaultResponsible={defaultResponsible}
        defaultArea={office.primaryArea}
        setLeads={setLeads}
        onCloseDetail={() => {
          setSelectedLeadId(null);
        }}
        onEditLead={(lead) => {
          setEditingLeadId(lead.id);
          setIsDialogOpen(true);
        }}
        onDialogOpenChange={(open) => {
          setIsDialogOpen(open);
          if (!open) {
            setEditingLeadId(null);
          }
        }}
        onSaveLead={handleSaveLead}
      />
    </div>
  );
}
