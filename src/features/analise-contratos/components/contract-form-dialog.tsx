import type { ReactElement, SyntheticEvent } from "react";
<<<<<<< HEAD
import { useEffect, useState } from "react";
=======
import { useState } from "react";
>>>>>>> feat/estrutura-e-telas-front
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { ContractFormFields } from "@/features/analise-contratos/components/contract-form-fields";
<<<<<<< HEAD
import { buildContractFormValues } from "@/features/analise-contratos/contract-form-defaults";
import type { RawContractFormValues } from "@/features/analise-contratos/contract-form-defaults";
import { validateContractForm } from "@/features/analise-contratos/contract-validation";
import type {
  ContractAnalysis,
=======
import { validateContractForm } from "@/features/analise-contratos/metrics";
import type {
  ContractModality,
  ContractRisk,
>>>>>>> feat/estrutura-e-telas-front
  NewContractSimulationInput,
} from "@/features/analise-contratos/types";

export interface ContractFormDialogProps {
  readonly open: boolean;
<<<<<<< HEAD
  readonly editingAnalysis: ContractAnalysis | null;
=======
>>>>>>> feat/estrutura-e-telas-front
  readonly onOpenChange: (open: boolean) => void;
  readonly onSubmit: (input: NewContractSimulationInput) => void;
}

export function ContractFormDialog({
  open,
<<<<<<< HEAD
  editingAnalysis,
  onOpenChange,
  onSubmit,
}: ContractFormDialogProps): ReactElement {
  const [values, setValues] = useState<RawContractFormValues>(() =>
    buildContractFormValues(editingAnalysis),
  );
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    if (open) {
      setValues(buildContractFormValues(editingAnalysis));
      setErrorMessage("");
    }
  }, [open, editingAnalysis]);

  function handleFieldChange<K extends keyof RawContractFormValues>(
    field: K,
    value: RawContractFormValues[K],
  ): void {
    setValues((prev) => ({ ...prev, [field]: value }));
  }

  function handleSubmit(event: SyntheticEvent<HTMLFormElement>): void {
    event.preventDefault();
    const result = validateContractForm(values);
=======
  onOpenChange,
  onSubmit,
}: ContractFormDialogProps): ReactElement {
  const [clientName, setClientName] = useState("");
  const [bankName, setBankName] = useState("");
  const [contractCode, setContractCode] = useState("");
  const [modality, setModality] = useState<ContractModality>("Consignado");
  const [risk, setRisk] = useState<ContractRisk>("Alto");
  const [appliedRate, setAppliedRate] = useState("2.90");
  const [referenceRate, setReferenceRate] = useState("1.72");
  const [financedAmount, setFinancedAmount] = useState("35000");
  const [revisionPotential, setRevisionPotential] = useState("8500");
  const [clauseTitle, setClauseTitle] = useState("Seguro prestamista embutido");
  const [note, setNote] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  function handleSubmit(event: SyntheticEvent<HTMLFormElement>): void {
    event.preventDefault();
    const result = validateContractForm({
      clientName,
      bankName,
      contractCode,
      modality,
      risk,
      appliedRate,
      referenceRate,
      financedAmount,
      revisionPotential,
      clauseTitle,
      note,
    });
>>>>>>> feat/estrutura-e-telas-front
    if ("error" in result) {
      setErrorMessage(result.error);
      return;
    }
    onSubmit(result.input);
<<<<<<< HEAD
    onOpenChange(false);
  }

  const isEditing = editingAnalysis !== null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle>
            {isEditing ? "Editar simulação contratual" : "Nova simulação contratual fictícia"}
          </DialogTitle>
=======
    setClientName("");
    setBankName("");
    setContractCode("");
    setNote("");
    setErrorMessage("");
    onOpenChange(false);
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Nova simulação contratual fictícia</DialogTitle>
>>>>>>> feat/estrutura-e-telas-front
          <DialogDescription>
            Registro apenas em memória local, sem IA externa, sem API Bacen e sem persistência em
            servidor.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-3">
<<<<<<< HEAD
          <ContractFormFields values={values} onFieldChange={handleFieldChange} />
=======
          <ContractFormFields
            clientName={clientName}
            onClientNameChange={setClientName}
            contractCode={contractCode}
            onContractCodeChange={setContractCode}
            bankName={bankName}
            onBankNameChange={setBankName}
            modality={modality}
            onModalityChange={setModality}
            risk={risk}
            onRiskChange={setRisk}
            appliedRate={appliedRate}
            onAppliedRateChange={setAppliedRate}
            referenceRate={referenceRate}
            onReferenceRateChange={setReferenceRate}
            financedAmount={financedAmount}
            onFinancedAmountChange={setFinancedAmount}
            revisionPotential={revisionPotential}
            onRevisionPotentialChange={setRevisionPotential}
            clauseTitle={clauseTitle}
            onClauseTitleChange={setClauseTitle}
            note={note}
            onNoteChange={setNote}
          />
>>>>>>> feat/estrutura-e-telas-front
          {errorMessage.length > 0 && (
            <p className="text-xs font-medium text-destructive">{errorMessage}</p>
          )}
          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => {
                onOpenChange(false);
              }}
            >
              Cancelar
            </Button>
<<<<<<< HEAD
            <Button type="submit">{isEditing ? "Salvar alterações" : "Salvar simulação"}</Button>
=======
            <Button type="submit">Salvar simulação</Button>
>>>>>>> feat/estrutura-e-telas-front
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
