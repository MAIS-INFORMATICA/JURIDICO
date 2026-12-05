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
<<<<<<< HEAD
import { LeadFormCaseSection } from "@/features/captacao/components/lead-form-case-section";
import { LeadFormContactSection } from "@/features/captacao/components/lead-form-contact-section";
import { LeadFormFeeSection } from "@/features/captacao/components/lead-form-fee-section";
import {
  buildLeadFormDraft,
  parseLeadFormDraft,
} from "@/features/captacao/components/lead-form-types";
import type { LeadFormDraft } from "@/features/captacao/components/lead-form-types";
import type { LeadCaptacao, LeadFormValues } from "@/features/captacao/types";
=======
import { LeadFormFields } from "@/features/captacao/components/lead-form-fields";
import type { CaptacaoCanal, NewLeadInput } from "@/features/captacao/types";
>>>>>>> feat/estrutura-e-telas-front
import type { AreaJuridica } from "@/features/shared/types";

export interface LeadFormDialogProps {
  readonly open: boolean;
<<<<<<< HEAD
  readonly editingLead: LeadCaptacao | undefined;
  readonly defaultResponsible: string;
  readonly defaultArea: AreaJuridica;
  readonly onOpenChange: (open: boolean) => void;
  readonly onSaveLead: (values: LeadFormValues, editingLeadId: string | null) => void;
}

interface LeadFormBodyProps {
  readonly editingLead: LeadCaptacao | undefined;
  readonly defaultResponsible: string;
  readonly defaultArea: AreaJuridica;
  readonly onClose: () => void;
  readonly onSaveLead: (values: LeadFormValues, editingLeadId: string | null) => void;
}

function LeadFormBody({
  editingLead,
  defaultResponsible,
  defaultArea,
  onClose,
  onSaveLead,
}: LeadFormBodyProps): ReactElement {
  const [draft, setDraft] = useState<LeadFormDraft>(() =>
    buildLeadFormDraft(editingLead, defaultResponsible, defaultArea),
  );
  const [errorMessage, setErrorMessage] = useState("");

  function updateDraft(patch: Partial<LeadFormDraft>): void {
    setDraft((current) => ({ ...current, ...patch }));
  }

  function handleSubmit(event: SyntheticEvent<HTMLFormElement>): void {
    event.preventDefault();
    const result = parseLeadFormDraft(draft, defaultResponsible);
    if (!result.ok) {
      setErrorMessage(result.error);
      return;
    }
    onSaveLead(result.values, editingLead === undefined ? null : editingLead.id);
    onClose();
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3.5 text-xs">
      <LeadFormContactSection draft={draft} onChange={updateDraft} />
      <LeadFormCaseSection draft={draft} onChange={updateDraft} />
      <LeadFormFeeSection draft={draft} onChange={updateDraft} />

      {errorMessage.length > 0 && (
        <p role="alert" className="text-xs font-medium text-destructive">
          {errorMessage}
        </p>
      )}

      <DialogFooter className="pt-2">
        <Button type="button" variant="outline" onClick={onClose}>
          Cancelar
        </Button>
        <Button type="submit">
          {editingLead === undefined ? "Adicionar em memória" : "Salvar alterações"}
        </Button>
      </DialogFooter>
    </form>
  );
=======
  readonly onOpenChange: (open: boolean) => void;
  readonly onCreateLead: (input: NewLeadInput) => void;
>>>>>>> feat/estrutura-e-telas-front
}

export function LeadFormDialog({
  open,
<<<<<<< HEAD
  editingLead,
  defaultResponsible,
  defaultArea,
  onOpenChange,
  onSaveLead,
}: LeadFormDialogProps): ReactElement {
  const formKey = `${open ? "open" : "closed"}-${editingLead === undefined ? "new" : editingLead.id}`;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle>
            {editingLead === undefined ? "Nova captação fictícia" : "Editar captação fictícia"}
          </DialogTitle>
=======
  onOpenChange,
  onCreateLead,
}: LeadFormDialogProps): ReactElement {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [subject, setSubject] = useState("");
  const [summary, setSummary] = useState("");
  const [area, setArea] = useState<AreaJuridica>("Direito bancário");
  const [channel, setChannel] = useState<CaptacaoCanal>("Indicação");
  const [estimatedText, setEstimatedText] = useState("15000");
  const [errorMessage, setErrorMessage] = useState("");

  function handleSubmit(event: SyntheticEvent<HTMLFormElement>): void {
    event.preventDefault();
    if (name.trim().length === 0 || subject.trim().length === 0) {
      setErrorMessage("Informe ao menos o nome fictício e o assunto do caso.");
      return;
    }
    const parsedAmount = Number(estimatedText.replace(",", "."));
    const safeAmount = Number.isFinite(parsedAmount) && parsedAmount > 0 ? parsedAmount : 0;

    onCreateLead({
      name: name.trim(),
      phone: phone.trim().length > 0 ? phone.trim() : "(11) 99000-0000",
      subject: subject.trim(),
      summary:
        summary.trim().length > 0
          ? summary.trim()
          : "Registro demonstrativo criado em memória para simulação de triagem.",
      area,
      channel,
      estimatedValue: safeAmount,
    });
    setName("");
    setPhone("");
    setSubject("");
    setSummary("");
    setEstimatedText("15000");
    setErrorMessage("");
    onOpenChange(false);
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Nova captação fictícia</DialogTitle>
>>>>>>> feat/estrutura-e-telas-front
          <DialogDescription>
            Simulação em memória local: os dados informados não possuem persistência em servidor.
          </DialogDescription>
        </DialogHeader>

<<<<<<< HEAD
        <LeadFormBody
          key={formKey}
          editingLead={editingLead}
          defaultResponsible={defaultResponsible}
          defaultArea={defaultArea}
          onClose={() => {
            onOpenChange(false);
          }}
          onSaveLead={onSaveLead}
        />
=======
        <form onSubmit={handleSubmit} className="space-y-3.5 text-xs">
          <LeadFormFields
            name={name}
            phone={phone}
            subject={subject}
            summary={summary}
            area={area}
            channel={channel}
            estimatedText={estimatedText}
            onNameChange={setName}
            onPhoneChange={setPhone}
            onSubjectChange={setSubject}
            onSummaryChange={setSummary}
            onAreaChange={setArea}
            onChannelChange={setChannel}
            onEstimatedTextChange={setEstimatedText}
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
            <Button type="submit">Adicionar em memória</Button>
          </DialogFooter>
        </form>
>>>>>>> feat/estrutura-e-telas-front
      </DialogContent>
    </Dialog>
  );
}
