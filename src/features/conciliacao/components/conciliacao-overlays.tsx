import type { Dispatch, ReactElement, SetStateAction } from "react";
import { toast } from "sonner";
import { appendProposalInMemory } from "@/features/conciliacao/agreement-mutations";
import { AgreementDetailSheet } from "@/features/conciliacao/components/agreement-detail-sheet";
import { AgreementFormDialog } from "@/features/conciliacao/components/agreement-form-dialog";
import { ProposalDialog } from "@/features/conciliacao/components/proposal-dialog";
import type { AgreementFormValues, AgreementRecord } from "@/features/conciliacao/types";
import { INITIAL_PROCESSES, filterProcessesByOffice } from "@/features/processos/fixtures";
import type { AreaJuridica, DemoOfficeId } from "@/features/shared/types";

export interface ConciliacaoOverlaysProps {
  readonly officeId: DemoOfficeId;
  readonly selectedAgreement: AgreementRecord | undefined;
  readonly proposalTarget: AgreementRecord | undefined;
  readonly editingAgreement: AgreementRecord | undefined;
  readonly isFormOpen: boolean;
  readonly defaultResponsible: string;
  readonly defaultArea: AreaJuridica;
  readonly setAgreements: Dispatch<SetStateAction<ReadonlyArray<AgreementRecord>>>;
  readonly onCloseDetail: () => void;
  readonly onOpenProposal: (agreement: AgreementRecord) => void;
  readonly onCloseProposal: () => void;
  readonly onEditAgreement: (agreement: AgreementRecord) => void;
  readonly onApplySimulation: (
    agreementId: string,
    installmentsCount: number,
    attorneyFeesPercent: number,
  ) => void;
  readonly onFormOpenChange: (open: boolean) => void;
  readonly onSaveAgreement: (values: AgreementFormValues, editingId: string | null) => void;
}

export function ConciliacaoOverlays({
  officeId,
  selectedAgreement,
  proposalTarget,
  editingAgreement,
  isFormOpen,
  defaultResponsible,
  defaultArea,
  setAgreements,
  onCloseDetail,
  onOpenProposal,
  onCloseProposal,
  onEditAgreement,
  onApplySimulation,
  onFormOpenChange,
  onSaveAgreement,
}: ConciliacaoOverlaysProps): ReactElement {
  const officeProcesses = filterProcessesByOffice(INITIAL_PROCESSES, officeId);

  return (
    <>
      <AgreementDetailSheet
        agreement={selectedAgreement}
        open={selectedAgreement !== undefined}
        onOpenChange={(open) => {
          if (!open) {
            onCloseDetail();
          }
        }}
        onOpenProposal={onOpenProposal}
        onEditAgreement={onEditAgreement}
        onApplySimulation={onApplySimulation}
      />
      <ProposalDialog
        agreement={proposalTarget}
        open={proposalTarget !== undefined}
        onOpenChange={(open) => {
          if (!open) {
            onCloseProposal();
          }
        }}
        onSubmitProposal={(agreementId, input) => {
          setAgreements((current) => appendProposalInMemory(current, agreementId, input));
          toast.success("Contraproposta registrada em memória (simulação fictícia).");
        }}
      />
      <AgreementFormDialog
        open={isFormOpen}
        editingAgreement={editingAgreement}
        officeProcesses={officeProcesses}
        defaultResponsible={defaultResponsible}
        defaultArea={defaultArea}
        onOpenChange={onFormOpenChange}
        onSaveAgreement={onSaveAgreement}
      />
    </>
  );
}
