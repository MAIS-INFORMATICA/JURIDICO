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
import { LeadFormCaseSection } from "@/features/captacao/components/lead-form-case-section";
import { LeadFormContactSection } from "@/features/captacao/components/lead-form-contact-section";
import { LeadFormFeeSection } from "@/features/captacao/components/lead-form-fee-section";
import {
  buildLeadFormDraft,
  parseLeadFormDraft,
} from "@/features/captacao/components/lead-form-types";
import type { LeadFormDraft } from "@/features/captacao/components/lead-form-types";
import type { LeadCaptacao, LeadFormValues } from "@/features/captacao/types";
import type { AreaJuridica } from "@/features/shared/types";

export interface LeadFormDialogProps {
  readonly open: boolean;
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

      <DialogFooter className="gap-2 pt-2">
        <Button type="button" variant="outline" className="w-full sm:w-auto" onClick={onClose}>
          Cancelar
        </Button>
        <Button type="submit" className="w-full sm:w-auto">
          {editingLead === undefined ? "Adicionar em memória" : "Salvar alterações"}
        </Button>
      </DialogFooter>
    </form>
  );
}

export function LeadFormDialog({
  open,
  editingLead,
  defaultResponsible,
  defaultArea,
  onOpenChange,
  onSaveLead,
}: LeadFormDialogProps): ReactElement {
  const formKey = `${open ? "open" : "closed"}-${editingLead === undefined ? "new" : editingLead.id}`;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90dvh] w-[calc(100vw-1rem)] overflow-y-auto p-4 sm:w-full sm:max-w-2xl sm:p-6">
        <DialogHeader className="pr-6 text-left">
          <DialogTitle>
            {editingLead === undefined ? "Nova captação fictícia" : "Editar captação fictícia"}
          </DialogTitle>
          <DialogDescription>
            Simulação em memória local: os dados informados não possuem persistência em servidor.
          </DialogDescription>
        </DialogHeader>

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
      </DialogContent>
    </Dialog>
  );
}
