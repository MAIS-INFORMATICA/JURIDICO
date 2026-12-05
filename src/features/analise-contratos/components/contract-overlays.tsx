import type { ReactElement } from "react";
import { ContractDetailSheet } from "@/features/analise-contratos/components/contract-detail-sheet";
import { ContractFormDialog } from "@/features/analise-contratos/components/contract-form-dialog";
import type {
  ContractAnalysis,
  NewContractClauseInput,
  NewContractSimulationInput,
} from "@/features/analise-contratos/types";

export interface ContractOverlaysProps {
  readonly selectedAnalysis: ContractAnalysis | null;
  readonly formOpen: boolean;
  readonly editingAnalysis: ContractAnalysis | null;
  readonly onCloseSheet: () => void;
  readonly onOpenEdit: (analysis: ContractAnalysis) => void;
  readonly onAddClause: (analysisId: string, clause: NewContractClauseInput) => void;
  readonly onFormOpenChange: (open: boolean) => void;
  readonly onSubmitForm: (input: NewContractSimulationInput) => void;
}

export function ContractOverlays({
  selectedAnalysis,
  formOpen,
  editingAnalysis,
  onCloseSheet,
  onOpenEdit,
  onAddClause,
  onFormOpenChange,
  onSubmitForm,
}: ContractOverlaysProps): ReactElement {
  return (
    <>
      <ContractDetailSheet
        analysis={selectedAnalysis}
        onOpenChange={(open) => {
          if (!open) {
            onCloseSheet();
          }
        }}
        onEdit={onOpenEdit}
        onAddClause={onAddClause}
      />
      <ContractFormDialog
        open={formOpen}
        editingAnalysis={editingAnalysis}
        onOpenChange={onFormOpenChange}
        onSubmit={onSubmitForm}
      />
    </>
  );
}
