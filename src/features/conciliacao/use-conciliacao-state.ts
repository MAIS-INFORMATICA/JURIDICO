import { useState } from "react";
import type { Dispatch, SetStateAction } from "react";
import { toast } from "sonner";
import {
  applySimulationInMemory,
  createAgreementInMemory,
  updateAgreementInMemory,
} from "@/features/conciliacao/agreement-mutations";
import { DEFAULT_CONCILIACAO_FILTERS } from "@/features/conciliacao/constants";
import { downloadConciliacaoCsv } from "@/features/conciliacao/csv-export";
import { INITIAL_AGREEMENTS } from "@/features/conciliacao/fixtures";
import type {
  AgreementFormValues,
  AgreementRecord,
  ConciliacaoFilters,
} from "@/features/conciliacao/types";
import { buildConciliacaoMetrics, filterAgreements } from "@/features/conciliacao/utils";
import type { MetricStripItem } from "@/features/shared/components/metric-strip";
import { DEFAULT_DEMO_OFFICE_ID, getDemoOfficeById } from "@/features/shared/office-demo";
import type { DemoOffice, DemoOfficeId, ScreenViewState } from "@/features/shared/types";

export interface ConciliacaoPageState {
  readonly officeId: DemoOfficeId;
  readonly office: DemoOffice;
  readonly defaultResponsible: string;
  readonly viewState: ScreenViewState;
  readonly effectiveState: ScreenViewState;
  readonly filters: ConciliacaoFilters;
  readonly filteredAgreements: ReadonlyArray<AgreementRecord>;
  readonly selectedAgreement: AgreementRecord | undefined;
  readonly proposalTarget: AgreementRecord | undefined;
  readonly editingAgreement: AgreementRecord | undefined;
  readonly isFormOpen: boolean;
  readonly metrics: ReadonlyArray<MetricStripItem>;
  readonly setAgreements: Dispatch<SetStateAction<ReadonlyArray<AgreementRecord>>>;
  readonly setViewState: (state: ScreenViewState) => void;
  readonly setFilters: (filters: ConciliacaoFilters) => void;
  readonly setSelectedId: (id: string | null) => void;
  readonly setProposalTargetId: (id: string | null) => void;
  readonly handleOfficeChange: (nextOfficeId: DemoOfficeId) => void;
  readonly handleOpenCreate: () => void;
  readonly handleOpenEdit: (agreement: AgreementRecord) => void;
  readonly handleFormOpenChange: (open: boolean) => void;
  readonly handleSaveAgreement: (values: AgreementFormValues, targetId: string | null) => void;
  readonly handleApplySimulation: (
    agreementId: string,
    installmentsCount: number,
    attorneyFeesPercent: number,
  ) => void;
  readonly handleExportCsv: () => void;
}

export function useConciliacaoState(): ConciliacaoPageState {
  const [officeId, setOfficeId] = useState<DemoOfficeId>(DEFAULT_DEMO_OFFICE_ID);
  const [viewState, setViewState] = useState<ScreenViewState>("normal");
  const [agreements, setAgreements] = useState<ReadonlyArray<AgreementRecord>>(INITIAL_AGREEMENTS);
  const [filters, setFilters] = useState<ConciliacaoFilters>(DEFAULT_CONCILIACAO_FILTERS);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [proposalTargetId, setProposalTargetId] = useState<string | null>(null);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [isFormOpen, setIsFormOpen] = useState(false);

  const office = getDemoOfficeById(officeId);
  const defaultResponsible =
    office.primaryArea === "Direito bancário" ? "Dra. Camila Duarte" : "Dr. Lucas Andrade";
  const officeAgreements = agreements.filter((item) => item.officeId === officeId);
  const filteredAgreements = filterAgreements(agreements, officeId, filters);
  const selectedAgreement =
    selectedId === null ? undefined : officeAgreements.find((item) => item.id === selectedId);
  const proposalTarget =
    proposalTargetId === null
      ? undefined
      : officeAgreements.find((item) => item.id === proposalTargetId);
  const editingAgreement =
    editingId === null ? undefined : officeAgreements.find((item) => item.id === editingId);
  const metrics = buildConciliacaoMetrics(officeAgreements);
  const effectiveState: ScreenViewState =
    viewState === "normal" && filteredAgreements.length === 0 ? "empty" : viewState;

  function handleOfficeChange(nextOfficeId: DemoOfficeId): void {
    setOfficeId(nextOfficeId);
    setSelectedId(null);
    setProposalTargetId(null);
    setEditingId(null);
  }

  function handleSaveAgreement(values: AgreementFormValues, targetId: string | null): void {
    if (targetId === null) {
      const created = createAgreementInMemory(officeId, values);
      setAgreements((current) => [created, ...current]);
      toast.success("Negociação criada em memória (simulação fictícia).");
    } else {
      setAgreements((current) => updateAgreementInMemory(current, targetId, values));
      toast.success("Negociação atualizada em memória (simulação fictícia).");
    }
    setViewState("normal");
    setEditingId(null);
  }

  return {
    officeId,
    office,
    defaultResponsible,
    viewState,
    effectiveState,
    filters,
    filteredAgreements,
    selectedAgreement,
    proposalTarget,
    editingAgreement,
    isFormOpen,
    metrics,
    setAgreements,
    setViewState,
    setFilters,
    setSelectedId,
    setProposalTargetId,
    handleOfficeChange,
    handleOpenCreate: () => {
      setEditingId(null);
      setIsFormOpen(true);
    },
    handleOpenEdit: (item) => {
      setEditingId(item.id);
      setIsFormOpen(true);
    },
    handleFormOpenChange: (open) => {
      setIsFormOpen(open);
      if (!open) {
        setEditingId(null);
      }
    },
    handleSaveAgreement,
    handleApplySimulation: (agreementId, installmentsCount, attorneyFeesPercent) => {
      setAgreements((current) =>
        applySimulationInMemory(current, agreementId, installmentsCount, attorneyFeesPercent),
      );
      toast.success("Simulação aplicada à ficha em memória.");
    },
    handleExportCsv: () => {
      downloadConciliacaoCsv(filteredAgreements);
      toast.success(`${filteredAgreements.length} acordo(s) fictício(s) exportado(s) em CSV.`);
    },
  };
}
