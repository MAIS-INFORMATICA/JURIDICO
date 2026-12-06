import { useState } from "react";
import type { ReactElement, SyntheticEvent } from "react";
import { Button } from "@/components/ui/button";
import { DialogFooter } from "@/components/ui/dialog";
import { LeadDuplicateAlert } from "@/features/captacao/components/lead-duplicate-alert";
import { LeadFormCaseSection } from "@/features/captacao/components/lead-form-case-section";
import { LeadFormContactSection } from "@/features/captacao/components/lead-form-contact-section";
import { LeadFormFeeSection } from "@/features/captacao/components/lead-form-fee-section";
import {
  buildLeadFormDraft,
  parseLeadFormDraft,
} from "@/features/captacao/components/lead-form-types";
import type { LeadFormDraft } from "@/features/captacao/components/lead-form-types";
import { findDuplicateCandidates } from "@/features/captacao/triage-rules";
import type { LeadCaptacao, LeadFormValues } from "@/features/captacao/types";
import type { AreaJuridica, DemoOfficeId } from "@/features/shared/types";

export interface LeadFormBodyProps {
  readonly officeId: DemoOfficeId;
  readonly officeLeads: ReadonlyArray<LeadCaptacao>;
  readonly editingLead: LeadCaptacao | undefined;
  readonly defaultResponsible: string;
  readonly defaultArea: AreaJuridica;
  readonly onClose: () => void;
  readonly onSaveLead: (values: LeadFormValues, editingLeadId: string | null) => void;
}

export function LeadFormBody({
  officeId,
  officeLeads,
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
  const duplicateCandidates = findDuplicateCandidates(
    {
      id: editingLead?.id,
      officeId,
      name: draft.name,
      phone: draft.phone,
      whatsapp: draft.whatsapp,
      email: draft.email,
      maskedDocument: draft.maskedDocument,
    },
    officeLeads,
  );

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
      <LeadDuplicateAlert candidates={duplicateCandidates} />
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
