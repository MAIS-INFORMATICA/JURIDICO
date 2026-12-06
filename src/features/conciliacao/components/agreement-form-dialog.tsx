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
import { AgreementFormPartySection } from "@/features/conciliacao/components/agreement-form-party-section";
import { AgreementFormSessionSection } from "@/features/conciliacao/components/agreement-form-session-section";
import {
  buildAgreementFormDraft,
  parseAgreementFormDraft,
} from "@/features/conciliacao/components/agreement-form-types";
import type { AgreementFormDraft } from "@/features/conciliacao/components/agreement-form-types";
import { AgreementFormValuesSection } from "@/features/conciliacao/components/agreement-form-values-section";
import type { AgreementFormValues, AgreementRecord } from "@/features/conciliacao/types";
import type { LegalProcess } from "@/features/processos/types";
import type { AreaJuridica } from "@/features/shared/types";

export interface AgreementFormDialogProps {
  readonly open: boolean;
  readonly editingAgreement: AgreementRecord | undefined;
  readonly officeProcesses?: ReadonlyArray<LegalProcess> | undefined;
  readonly defaultResponsible: string;
  readonly defaultArea: AreaJuridica;
  readonly onOpenChange: (open: boolean) => void;
  readonly onSaveAgreement: (values: AgreementFormValues, editingId: string | null) => void;
}

interface AgreementFormBodyProps {
  readonly editingAgreement: AgreementRecord | undefined;
  readonly officeProcesses: ReadonlyArray<LegalProcess>;
  readonly defaultResponsible: string;
  readonly defaultArea: AreaJuridica;
  readonly onClose: () => void;
  readonly onSaveAgreement: (values: AgreementFormValues, editingId: string | null) => void;
}

function AgreementFormBody({
  editingAgreement,
  officeProcesses,
  defaultResponsible,
  defaultArea,
  onClose,
  onSaveAgreement,
}: AgreementFormBodyProps): ReactElement {
  const [draft, setDraft] = useState<AgreementFormDraft>(() =>
    buildAgreementFormDraft(editingAgreement, defaultResponsible, defaultArea),
  );
  const [errorMessage, setErrorMessage] = useState("");

  function updateDraft(patch: Partial<AgreementFormDraft>): void {
    setDraft((current) => ({ ...current, ...patch }));
  }

  function handleSubmit(event: SyntheticEvent<HTMLFormElement>): void {
    event.preventDefault();
    const result = parseAgreementFormDraft(draft, defaultResponsible);
    if (!result.ok) {
      setErrorMessage(result.error);
      return;
    }
    onSaveAgreement(
      result.values,
      editingAgreement === undefined ? null : editingAgreement.id,
    );
    onClose();
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3.5 text-xs">
      <AgreementFormPartySection
        draft={draft}
        officeProcesses={officeProcesses}
        onChange={updateDraft}
      />
      <AgreementFormValuesSection draft={draft} onChange={updateDraft} />
      <AgreementFormSessionSection draft={draft} onChange={updateDraft} />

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
          {editingAgreement === undefined ? "Cadastrar negociação" : "Salvar alterações"}
        </Button>
      </DialogFooter>
    </form>
  );
}

export function AgreementFormDialog({
  open,
  editingAgreement,
  officeProcesses = [],
  defaultResponsible,
  defaultArea,
  onOpenChange,
  onSaveAgreement,
}: AgreementFormDialogProps): ReactElement {
  const formKey = `${open ? "open" : "closed"}-${editingAgreement === undefined ? "new" : editingAgreement.id}`;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90dvh] w-[calc(100vw-1rem)] overflow-y-auto p-4 sm:w-full sm:max-w-2xl sm:p-6">
        <DialogHeader className="pr-6 text-left">
          <DialogTitle>
            {editingAgreement === undefined
              ? "Nova negociação / acordo"
              : "Editar negociação / acordo"}
          </DialogTitle>
          <DialogDescription>
            Simulação em memória local: os valores e termos não possuem persistência em servidor.
          </DialogDescription>
        </DialogHeader>

        <AgreementFormBody
          key={formKey}
          editingAgreement={editingAgreement}
          officeProcesses={officeProcesses}
          defaultResponsible={defaultResponsible}
          defaultArea={defaultArea}
          onClose={() => {
            onOpenChange(false);
          }}
          onSaveAgreement={onSaveAgreement}
        />
      </DialogContent>
    </Dialog>
  );
}
