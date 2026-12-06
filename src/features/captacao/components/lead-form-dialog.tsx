import type { ReactElement } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { LeadFormBody } from "@/features/captacao/components/lead-form-body";
import type { LeadCaptacao, LeadFormValues } from "@/features/captacao/types";
import type { AreaJuridica, DemoOfficeId } from "@/features/shared/types";

export interface LeadFormDialogProps {
  readonly open: boolean;
  readonly officeId: DemoOfficeId;
  readonly officeLeads: ReadonlyArray<LeadCaptacao>;
  readonly editingLead: LeadCaptacao | undefined;
  readonly defaultResponsible: string;
  readonly defaultArea: AreaJuridica;
  readonly onOpenChange: (open: boolean) => void;
  readonly onSaveLead: (values: LeadFormValues, editingLeadId: string | null) => void;
}

export function LeadFormDialog({
  open,
  officeId,
  officeLeads,
  editingLead,
  defaultResponsible,
  defaultArea,
  onOpenChange,
  onSaveLead,
}: LeadFormDialogProps): ReactElement {
  const formKey = `${open ? "open" : "closed"}-${officeId}-${editingLead === undefined ? "new" : editingLead.id}`;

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
          officeId={officeId}
          officeLeads={officeLeads}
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
