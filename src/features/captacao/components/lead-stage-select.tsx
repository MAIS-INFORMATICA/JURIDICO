import type { ReactElement } from "react";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { CAPTACAO_ETAPAS } from "@/features/captacao/constants";
import type { CaptacaoEtapa } from "@/features/captacao/types";

export interface LeadStageSelectProps {
  readonly leadId: string;
  readonly stage: CaptacaoEtapa;
  readonly onSelectStage: (leadId: string, stage: CaptacaoEtapa) => void;
}

function resolveStage(value: string): CaptacaoEtapa {
  return CAPTACAO_ETAPAS.find((item) => item === value) ?? "Novo contato";
}

export function LeadStageSelect({
  leadId,
  stage,
  onSelectStage,
}: LeadStageSelectProps): ReactElement {
  return (
    <div className="min-w-0 space-y-1.5 rounded-lg border border-border p-3 text-xs">
      <Label>Etapa do funil</Label>
      <Select
        value={stage}
        onValueChange={(value) => {
          onSelectStage(leadId, resolveStage(value));
        }}
      >
        <SelectTrigger aria-label="Alterar etapa da captação" className="h-8 w-full min-w-0 text-xs">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {CAPTACAO_ETAPAS.map((item) => (
            <SelectItem key={item} value={item} className="text-xs">
              {item}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}
