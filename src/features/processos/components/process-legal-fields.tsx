import type { ReactElement } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import type { ProcessFormValues } from "@/features/processos/types";

export interface ProcessLegalFieldsProps {
  readonly values: ProcessFormValues;
  readonly onChange: (nextValues: ProcessFormValues) => void;
}

export function ProcessLegalFields({
  values,
  onChange,
}: ProcessLegalFieldsProps): ReactElement {
  return (
    <div className="space-y-3 border-t border-border pt-3">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div className="min-w-0 space-y-1.5">
          <Label htmlFor="process-opposing-party">Parte contrária</Label>
          <Input
            id="process-opposing-party"
            className="w-full min-w-0"
            value={values.opposingParty}
            placeholder="Ex.: Banco Horizonte S.A. / INSS"
            onChange={(event) => {
              onChange({ ...values, opposingParty: event.target.value });
            }}
          />
        </div>
        <div className="min-w-0 space-y-1.5">
          <Label htmlFor="process-procedural-class">Classe processual</Label>
          <Input
            id="process-procedural-class"
            className="w-full min-w-0"
            value={values.proceduralClass}
            placeholder="Ex.: Procedimento Comum Cível"
            onChange={(event) => {
              onChange({ ...values, proceduralClass: event.target.value });
            }}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div className="min-w-0 space-y-1.5">
          <Label htmlFor="process-case-value">Valor da causa (R$)</Label>
          <Input
            id="process-case-value"
            type="number"
            min="0"
            step="0.01"
            className="w-full min-w-0 tabular-nums"
            value={String(values.caseValueBrl)}
            onChange={(event) => {
              const parsed = Number(event.target.value);
              onChange({
                ...values,
                caseValueBrl: Number.isFinite(parsed) && parsed >= 0 ? parsed : 0,
              });
            }}
          />
        </div>
        <div className="min-w-0 space-y-1.5">
          <Label htmlFor="process-distribution-date">Data de distribuição</Label>
          <Input
            id="process-distribution-date"
            className="w-full min-w-0 tabular-nums"
            value={values.distributionDate}
            placeholder="DD/MM/AAAA"
            onChange={(event) => {
              onChange({ ...values, distributionDate: event.target.value });
            }}
          />
        </div>
      </div>

      <div className="min-w-0 space-y-1.5">
        <Label htmlFor="process-last-movement">Última movimentação resumida</Label>
        <Textarea
          id="process-last-movement"
          className="w-full min-w-0"
          rows={2}
          value={values.lastMovement}
          onChange={(event) => {
            onChange({ ...values, lastMovement: event.target.value });
          }}
        />
      </div>

      <label
        htmlFor="process-secret-justice"
        className="flex cursor-pointer items-center gap-2.5 rounded-md border border-border px-3 py-2 text-xs"
      >
        <input
          id="process-secret-justice"
          type="checkbox"
          checked={values.secretJustice}
          onChange={(event) => {
            onChange({ ...values, secretJustice: event.target.checked });
          }}
          className="h-4 w-4 shrink-0 cursor-pointer rounded border-input accent-primary"
        />
        <span className="font-medium text-foreground">Segredo de justiça</span>
      </label>
    </div>
  );
}
