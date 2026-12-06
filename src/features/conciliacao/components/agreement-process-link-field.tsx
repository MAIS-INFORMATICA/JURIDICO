import type { ReactElement } from "react";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { AgreementFormDraft } from "@/features/conciliacao/components/agreement-form-types";
import type { LegalProcess } from "@/features/processos/types";

const MANUAL_LINK_VALUE = "__manual__";

export interface AgreementProcessLinkFieldProps {
  readonly officeProcesses: ReadonlyArray<LegalProcess>;
  readonly draft: AgreementFormDraft;
  readonly onChange: (patch: Partial<AgreementFormDraft>) => void;
}

export function AgreementProcessLinkField({
  officeProcesses,
  draft,
  onChange,
}: AgreementProcessLinkFieldProps): ReactElement {
  const matchedById =
    draft.processId.length > 0
      ? officeProcesses.find((item) => item.id === draft.processId)
      : undefined;
  const matchedByNumber =
    matchedById === undefined && draft.processNumber.trim().length > 0
      ? officeProcesses.find((item) => item.cnjNumber === draft.processNumber.trim())
      : undefined;
  const selectedProcess = matchedById ?? matchedByNumber;
  const hasMissingExplicitId = draft.processId.length > 0 && matchedById === undefined;
  const selectValue = selectedProcess === undefined ? MANUAL_LINK_VALUE : selectedProcess.id;

  return (
    <div className="min-w-0 space-y-1.5">
      <Label>Vincular processo fictício do escritório ativo</Label>
      <Select
        value={selectValue}
        onValueChange={(value) => {
          if (value === MANUAL_LINK_VALUE) {
            onChange({ processId: "", clientId: "" });
            return;
          }
          const picked = officeProcesses.find((item) => item.id === value);
          if (picked !== undefined) {
            onChange({
              processId: picked.id,
              clientId: picked.clientId,
              processNumber: picked.cnjNumber,
              clientName: picked.clientName,
              opposingParty: picked.opposingParty,
              area: picked.area,
              responsible: picked.responsible,
            });
          }
        }}
      >
        <SelectTrigger aria-label="Processo fictício vinculado" className="w-full min-w-0 text-xs">
          <SelectValue placeholder="Selecionar processo do escritório (opcional)" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value={MANUAL_LINK_VALUE} className="text-xs">
            Preenchimento manual (sem vínculo)
          </SelectItem>
          {officeProcesses.map((process) => (
            <SelectItem key={process.id} value={process.id} className="text-xs">
              {`${process.cnjNumber} · ${process.clientName}`}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      {hasMissingExplicitId && (
        <p role="alert" className="text-[11px] font-medium text-amber-700 dark:text-amber-400">
          Vínculo não encontrado no escritório ativo — selecione manualmente.
        </p>
      )}
    </div>
  );
}
