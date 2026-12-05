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
import { PrevFormFields } from "@/features/analise-previdenciaria/components/prev-form-fields";
<<<<<<< HEAD
import {
  buildPrevFormValues,
  validatePrevForm,
} from "@/features/analise-previdenciaria/prev-validation";
import type { RawPrevFormValues } from "@/features/analise-previdenciaria/prev-validation";
import type { NewPrevAnalysisInput, PrevAnalysis } from "@/features/analise-previdenciaria/types";

export interface PrevFormDialogProps {
  readonly open: boolean;
  readonly editingAnalysis: PrevAnalysis | null;
=======
import type {
  BenefitSpecies,
  NewPrevAnalysisInput,
  PrevAnalysisStatus,
} from "@/features/analise-previdenciaria/types";

export interface PrevFormDialogProps {
  readonly open: boolean;
>>>>>>> feat/estrutura-e-telas-front
  readonly onOpenChange: (open: boolean) => void;
  readonly onSubmit: (input: NewPrevAnalysisInput) => void;
}

export function PrevFormDialog({
  open,
<<<<<<< HEAD
  editingAnalysis,
  onOpenChange,
  onSubmit,
}: PrevFormDialogProps): ReactElement {
  const [values, setValues] = useState<RawPrevFormValues>(() =>
    buildPrevFormValues(editingAnalysis),
  );
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    if (open) {
      setValues(buildPrevFormValues(editingAnalysis));
      setErrorMessage("");
    }
  }, [open, editingAnalysis]);

  function handleFieldChange<K extends keyof RawPrevFormValues>(
    field: K,
    value: RawPrevFormValues[K],
  ): void {
    setValues((prev) => ({ ...prev, [field]: value }));
  }

  function handleSubmit(event: SyntheticEvent<HTMLFormElement>): void {
    event.preventDefault();
    const result = validatePrevForm(values);
    if ("error" in result) {
      setErrorMessage(result.error);
      return;
    }
    onSubmit(result.input);
    onOpenChange(false);
  }

  const isEditing = editingAnalysis !== null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle>
            {isEditing ? "Editar análise previdenciária" : "Nova análise previdenciária fictícia"}
          </DialogTitle>
=======
  onOpenChange,
  onSubmit,
}: PrevFormDialogProps): ReactElement {
  const [insuredName, setInsuredName] = useState("");
  const [species, setSpecies] = useState<BenefitSpecies>("Aposentadoria por Idade");
  const [status, setStatus] = useState<PrevAnalysisStatus>("Pendência documental");
  const [years, setYears] = useState("18");
  const [months, setMonths] = useState("6");
  const [carencia, setCarencia] = useState("210");
  const [rmi, setRmi] = useState("2400");
  const [note, setNote] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  function handleSubmit(event: SyntheticEvent<HTMLFormElement>): void {
    event.preventDefault();
    const parsedYears = Number(years);
    const parsedMonths = Number(months);
    const parsedCarencia = Number(carencia);
    const parsedRmi = Number(rmi.replace(",", "."));

    if (insuredName.trim().length === 0) {
      setErrorMessage("Informe o nome fictício do segurado.");
      return;
    }

    if (
      Number.isNaN(parsedYears) ||
      Number.isNaN(parsedMonths) ||
      Number.isNaN(parsedCarencia) ||
      Number.isNaN(parsedRmi) ||
      parsedYears < 0 ||
      parsedMonths < 0 ||
      parsedMonths > 11 ||
      parsedRmi <= 0
    ) {
      setErrorMessage("Informe valores numéricos válidos para tempo, carência e RMI fictícia.");
      return;
    }

    onSubmit({
      insuredName,
      species,
      status,
      contributionYears: parsedYears,
      contributionMonths: parsedMonths,
      carenciaMonths: parsedCarencia,
      estimatedRmiBrl: parsedRmi,
      note:
        note.trim().length > 0
          ? note
          : "Análise registrada manualmente em memória local para validação visual.",
    });

    setInsuredName("");
    setNote("");
    setErrorMessage("");
    onOpenChange(false);
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Nova análise previdenciária fictícia</DialogTitle>
>>>>>>> feat/estrutura-e-telas-front
          <DialogDescription>
            Simulação em memória local, sem consulta a API do INSS/CNIS e sem persistência em
            servidor.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-3">
<<<<<<< HEAD
          <PrevFormFields values={values} onFieldChange={handleFieldChange} />
=======
          <PrevFormFields
            insuredName={insuredName}
            onInsuredNameChange={setInsuredName}
            species={species}
            onSpeciesChange={setSpecies}
            status={status}
            onStatusChange={setStatus}
            years={years}
            onYearsChange={setYears}
            months={months}
            onMonthsChange={setMonths}
            carencia={carencia}
            onCarenciaChange={setCarencia}
            rmi={rmi}
            onRmiChange={setRmi}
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
            <Button type="submit">{isEditing ? "Salvar alterações" : "Salvar análise"}</Button>
=======
            <Button type="submit">Salvar análise</Button>
>>>>>>> feat/estrutura-e-telas-front
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
