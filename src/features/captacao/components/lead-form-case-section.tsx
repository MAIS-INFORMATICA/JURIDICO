import type { ReactElement } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { LeadFormCaseSelects } from "@/features/captacao/components/lead-form-case-selects";
import type { LeadFormSectionProps } from "@/features/captacao/components/lead-form-contact-section";

export function LeadFormCaseSection({ draft, onChange }: LeadFormSectionProps): ReactElement {
  return (
    <fieldset className="min-w-0 space-y-3 rounded-lg border border-border p-3 sm:p-3.5">
      <legend className="px-1 text-[11px] font-semibold tracking-wide text-muted-foreground uppercase">
        2. Caso, origem e atendimento
      </legend>

      <div className="min-w-0 space-y-1.5">
        <Label htmlFor="lead-subject">Assunto</Label>
        <Input
          id="lead-subject"
          className="w-full min-w-0"
          placeholder="Ex.: Revisão de contrato de financiamento"
          value={draft.subject}
          onChange={(event) => {
            onChange({ subject: event.target.value });
          }}
        />
      </div>

      <LeadFormCaseSelects draft={draft} onChange={onChange} />

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        <div className="min-w-0 space-y-1.5">
          <Label htmlFor="lead-referred">Indicado por / Origem</Label>
          <Input
            id="lead-referred"
            className="w-full min-w-0"
            placeholder="Ex.: Parceria sindical"
            value={draft.referredBy}
            onChange={(event) => {
              onChange({ referredBy: event.target.value });
            }}
          />
        </div>
        <div className="min-w-0 space-y-1.5">
          <Label htmlFor="lead-responsible">Responsável</Label>
          <Input
            id="lead-responsible"
            className="w-full min-w-0"
            placeholder="Ex.: Dra. Camila Duarte"
            value={draft.responsible}
            onChange={(event) => {
              onChange({ responsible: event.target.value });
            }}
          />
        </div>
        <div className="min-w-0 space-y-1.5">
          <Label htmlFor="lead-followup">Próximo retorno</Label>
          <Input
            id="lead-followup"
            className="w-full min-w-0"
            placeholder="Ex.: 12/12/2026 · 14:00"
            value={draft.nextFollowUpLabel}
            onChange={(event) => {
              onChange({ nextFollowUpLabel: event.target.value });
            }}
          />
        </div>
      </div>

      <div className="min-w-0 space-y-1.5">
        <Label htmlFor="lead-summary">Resumo inicial</Label>
        <Textarea
          id="lead-summary"
          rows={2}
          className="w-full min-w-0"
          placeholder="Síntese demonstrativa do atendimento..."
          value={draft.summary}
          onChange={(event) => {
            onChange({ summary: event.target.value });
          }}
        />
      </div>
    </fieldset>
  );
}
