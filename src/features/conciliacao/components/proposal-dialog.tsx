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
<<<<<<< HEAD
  const [installmentCondition, setInstallmentCondition] = useState("Parcela única em 15 dias");
=======
>>>>>>> feat/estrutura-e-telas-front
  const [resultingStatus, setResultingStatus] = useState<ConciliacaoStatus>("Proposta enviada");
  const [notes, setNotes] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  function handleSubmit(event: SyntheticEvent<HTMLFormElement>): void {
    event.preventDefault();
    if (agreement === undefined) {
      return;
    }
<<<<<<< HEAD
    const parsed = Number(amountText.replaceAll(",", "."));
=======
    const parsed = Number(amountText.replace(",", "."));
>>>>>>> feat/estrutura-e-telas-front
    if (!Number.isFinite(parsed) || parsed <= 0) {
      setErrorMessage("Informe um valor numérico positivo para a proposta.");
      return;
    }
<<<<<<< HEAD
    const cleanCondition = installmentCondition.trim();
    onSubmitProposal(agreement.id, {
      author,
      amount: parsed,
      installmentCondition:
        cleanCondition.length > 0 ? cleanCondition : "Parcela única (simulação)",
=======
    onSubmitProposal(agreement.id, {
      author,
      amount: parsed,
>>>>>>> feat/estrutura-e-telas-front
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
<<<<<<< HEAD
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-md">
=======
      <DialogContent className="sm:max-w-md">
>>>>>>> feat/estrutura-e-telas-front
        <DialogHeader>
          <DialogTitle>Nova contraproposta</DialogTitle>
          <DialogDescription>
            {agreement === undefined
              ? "Simulação em memória sem persistência em servidor."
              : `${agreement.clientName} (${agreement.processNumber}) · Simulação em memória sem persistência.`}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-3.5 text-xs">
          <ProposalFormFields
            author={author}
            amountText={amountText}
<<<<<<< HEAD
            installmentCondition={installmentCondition}
=======
>>>>>>> feat/estrutura-e-telas-front
            resultingStatus={resultingStatus}
            notes={notes}
            onAuthorChange={setAuthor}
            onAmountTextChange={setAmountText}
<<<<<<< HEAD
            onInstallmentConditionChange={setInstallmentCondition}
=======
>>>>>>> feat/estrutura-e-telas-front
            onResultingStatusChange={setResultingStatus}
            onNotesChange={setNotes}
          />

          {errorMessage.length > 0 && (
            <p role="alert" className="text-xs font-medium text-destructive">
              {errorMessage}
            </p>
          )}

          <DialogFooter className="pt-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => {
                onOpenChange(false);
              }}
            >
              Cancelar
            </Button>
            <Button type="submit">Registrar rodada</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
