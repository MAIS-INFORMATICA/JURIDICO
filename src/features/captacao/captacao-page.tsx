import { useState } from "react";
import type { ReactElement } from "react";
import { toast } from "sonner";
import { CaptacaoContent } from "@/features/captacao/components/captacao-content";
import { CaptacaoHeaderActions } from "@/features/captacao/components/captacao-header-actions";
import { CaptacaoOverlays } from "@/features/captacao/components/captacao-overlays";
import { LeadFilters } from "@/features/captacao/components/lead-filters";
import { DEFAULT_CAPTACAO_FILTERS } from "@/features/captacao/constants";
import { exportCaptacaoLeadsCsv } from "@/features/captacao/csv-export";
import { INITIAL_CAPTACAO_LEADS } from "@/features/captacao/fixtures";
import {
  advanceLeadInMemory,
  createLeadInMemory,
  updateLeadInMemory,
} from "@/features/captacao/lead-mutations";
import { buildOfficeTriageQueue } from "@/features/captacao/triage-rules";
import type {
  CaptacaoFilters,
  CaptacaoViewMode,
  LeadCaptacao,
  LeadFormValues,
} from "@/features/captacao/types";
import { buildCaptacaoMetrics, filterCaptacaoLeads } from "@/features/captacao/utils";
import { DemoBanner } from "@/features/shared/components/demo-banner";
import { MetricStrip } from "@/features/shared/components/metric-strip";
import { PageHeader } from "@/features/shared/components/page-header";
import { DEFAULT_DEMO_OFFICE_ID, getDemoOfficeById } from "@/features/shared/office-demo";
import type { DemoOfficeId, ScreenViewState } from "@/features/shared/types";

export function CaptacaoPage(): ReactElement {
  const [officeId, setOfficeId] = useState<DemoOfficeId>(DEFAULT_DEMO_OFFICE_ID);
  const [viewState, setViewState] = useState<ScreenViewState>("normal");
  const [viewMode, setViewMode] = useState<CaptacaoViewMode>("board");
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
  const triageQueue = buildOfficeTriageQueue(officeLeads, officeId);

  function handleSaveLead(values: LeadFormValues, targetId: string | null): void {
    if (targetId === null) {
      setLeads((current) => [createLeadInMemory(officeId, values), ...current]);
    } else {
      setLeads((current) => updateLeadInMemory(current, targetId, values));
    }
    setViewState("normal");
    setEditingLeadId(null);
  }

  return (
    <div className="min-w-0 space-y-2">
      <PageHeader
        title="Captação"
        subtitle={`Funil demonstrativo de triagem inicial — ${office.name}`}
        actions={
          <CaptacaoHeaderActions
            canExport={filteredLeads.length > 0}
            onExportCsv={() => {
              exportCaptacaoLeadsCsv(filteredLeads, office.name);
              toast.success(`CSV fictício exportado (${filteredLeads.length} captações).`);
            }}
            onNewLead={() => {
              setEditingLeadId(null);
              setIsDialogOpen(true);
            }}
          />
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
      <CaptacaoContent
        viewMode={viewMode}
        viewState={viewState}
        leads={filteredLeads}
        triageQueue={triageQueue}
        onViewModeChange={setViewMode}
        onSelectLead={(lead) => {
          setSelectedLeadId(lead.id);
        }}
        onOpenTriageLead={(leadId) => {
          setSelectedLeadId(leadId);
        }}
        onAdvanceStage={(leadId) => {
          setLeads((current) => advanceLeadInMemory(current, leadId));
        }}
        onEmptyAction={() => {
          setFilters(DEFAULT_CAPTACAO_FILTERS);
          setViewState("normal");
        }}
        onRetry={() => {
          setViewState("normal");
        }}
      />
      <CaptacaoOverlays
        officeId={officeId}
        officeLeads={officeLeads}
        selectedLead={selectedLead}
        editingLead={editingLead}
        isDialogOpen={isDialogOpen}
        defaultResponsible={defaultResponsible}
        defaultArea={office.primaryArea}
        setLeads={setLeads}
        onSelectLeadId={setSelectedLeadId}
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
