import { useState } from "react";
import type { ReactElement, SyntheticEvent } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { ProposalFormFields } from "@/features/conciliacao/components/proposal-form-fields";
import type {
  AgreementRecord,
  ConciliacaoStatus,
  NewProposalInput,
  ProposalAuthor,
} from "@/features/conciliacao/types";

export interface ProposalDialogProps {
  readonly agreement: AgreementRecord | undefined;
  readonly open: boolean;
  readonly onOpenChange: (open: boolean) => void;
  readonly onSubmitProposal: (agreementId: string, input: NewProposalInput) => void;
}

export function ProposalDialog({
  agreement,
  open,
  onOpenChange,
  onSubmitProposal,
}: ProposalDialogProps): ReactElement {
  const [author, setAuthor] = useState<ProposalAuthor>("Escritório");
  const [amountText, setAmountText] = useState("22000");
  const [installmentCondition, setInstallmentCondition] = useState("Parcela única em 15 dias");
  const [resultingStatus, setResultingStatus] = useState<ConciliacaoStatus>("Proposta enviada");
  const [notes, setNotes] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  function handleSubmit(event: SyntheticEvent<HTMLFormElement>): void {
    event.preventDefault();
    if (agreement === undefined) {
      return;
    }
    const parsed = Number(amountText.replaceAll(",", "."));
    if (!Number.isFinite(parsed) || parsed <= 0) {
      setErrorMessage("Informe um valor numérico positivo para a proposta.");
      return;
    }
    const cleanCondition = installmentCondition.trim();
    onSubmitProposal(agreement.id, {
      author,
      amount: parsed,
      installmentCondition:
        cleanCondition.length > 0 ? cleanCondition : "Parcela única (simulação)",
      resultingStatus,
      notes:
        notes.trim().length > 0
          ? notes.trim()
          : "Rodada registrada em memória para simulação de acordo.",
    });
    setNotes("");
    setErrorMessage("");
    onOpenChange(false);
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90dvh] w-[calc(100vw-1rem)] overflow-y-auto p-4 sm:w-full sm:max-w-md sm:p-6">
        <DialogHeader className="pr-6 text-left">
          <DialogTitle>Nova contraproposta</DialogTitle>
          <DialogDescription className="break-words">
            {agreement === undefined
              ? "Simulação e contraproposta operam como rascunho em memória e não gravam nem enviam ao banco/parte contrária."
              : `${agreement.clientName} (${agreement.processNumber}) · Simulação e contraproposta operam como rascunho em memória e não gravam nem enviam ao banco/parte contrária.`}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-3.5 text-xs">
          <ProposalFormFields
            author={author}
            amountText={amountText}
            installmentCondition={installmentCondition}
            resultingStatus={resultingStatus}
            notes={notes}
            onAuthorChange={setAuthor}
            onAmountTextChange={setAmountText}
            onInstallmentConditionChange={setInstallmentCondition}
            onResultingStatusChange={setResultingStatus}
            onNotesChange={setNotes}
          />

          {errorMessage.length > 0 && (
            <p role="alert" className="text-xs font-medium text-destructive">
              {errorMessage}
            </p>
          )}

          <DialogFooter className="gap-2 pt-2">
            <Button
              type="button"
              variant="outline"
              className="w-full sm:w-auto"
              onClick={() => {
                onOpenChange(false);
              }}
            >
              Cancelar
            </Button>
            <Button type="submit" className="w-full sm:w-auto">
              Registrar rodada
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
