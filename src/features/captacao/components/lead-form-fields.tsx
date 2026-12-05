import type { ReactElement } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { LeadFormSelects } from "@/features/captacao/components/lead-form-selects";
import type { CaptacaoCanal } from "@/features/captacao/types";
import type { AreaJuridica } from "@/features/shared/types";

export interface LeadFormFieldsProps {
  readonly name: string;
  readonly phone: string;
  readonly subject: string;
  readonly summary: string;
  readonly area: AreaJuridica;
  readonly channel: CaptacaoCanal;
  readonly estimatedText: string;
  readonly onNameChange: (value: string) => void;
  readonly onPhoneChange: (value: string) => void;
  readonly onSubjectChange: (value: string) => void;
  readonly onSummaryChange: (value: string) => void;
  readonly onAreaChange: (value: AreaJuridica) => void;
  readonly onChannelChange: (value: CaptacaoCanal) => void;
  readonly onEstimatedTextChange: (value: string) => void;
}

export function LeadFormFields({
  name,
  phone,
  subject,
  summary,
  area,
  channel,
  estimatedText,
  onNameChange,
  onPhoneChange,
  onSubjectChange,
  onSummaryChange,
  onAreaChange,
  onChannelChange,
  onEstimatedTextChange,
}: LeadFormFieldsProps): ReactElement {
  return (
    <>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div className="min-w-0 space-y-1.5">
          <Label htmlFor="lead-name">Nome fictício</Label>
          <Input
            id="lead-name"
            className="w-full min-w-0"
            placeholder="Ex.: Mariana Lopes Silva"
            value={name}
            onChange={(event) => {
              onNameChange(event.target.value);
            }}
          />
        </div>
        <div className="min-w-0 space-y-1.5">
          <Label htmlFor="lead-phone">Telefone fictício</Label>
          <Input
            id="lead-phone"
            className="w-full min-w-0"
            placeholder="(11) 99000-0000"
            value={phone}
            onChange={(event) => {
              onPhoneChange(event.target.value);
            }}
          />
        </div>
      </div>

      <div className="min-w-0 space-y-1.5">
        <Label htmlFor="lead-subject">Assunto</Label>
        <Input
          id="lead-subject"
          className="w-full min-w-0"
          placeholder="Ex.: Revisão de contrato de financiamento"
          value={subject}
          onChange={(event) => {
            onSubjectChange(event.target.value);
          }}
        />
      </div>

      <LeadFormSelects
        area={area}
        channel={channel}
        estimatedText={estimatedText}
        onAreaChange={onAreaChange}
        onChannelChange={onChannelChange}
        onEstimatedTextChange={onEstimatedTextChange}
      />

      <div className="min-w-0 space-y-1.5">
        <Label htmlFor="lead-summary">Resumo inicial</Label>
        <Textarea
          id="lead-summary"
          rows={3}
          className="w-full min-w-0"
          placeholder="Síntese demonstrativa do atendimento..."
          value={summary}
          onChange={(event) => {
            onSummaryChange(event.target.value);
          }}
        />
      </div>
    </>
  );
}
