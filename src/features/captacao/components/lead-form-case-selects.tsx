import type { ReactElement } from "react";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { LeadFormSectionProps } from "@/features/captacao/components/lead-form-contact-section";
import {
  CAPTACAO_AREAS,
  CAPTACAO_CANAIS,
  CAPTACAO_URGENCIAS,
} from "@/features/captacao/constants";
import type { CaptacaoCanal, CaptacaoUrgencia } from "@/features/captacao/types";
import type { AreaJuridica } from "@/features/shared/types";

function resolveArea(value: string): AreaJuridica {
  return CAPTACAO_AREAS.find((item) => item === value) ?? "Direito bancário";
}

function resolveChannel(value: string): CaptacaoCanal {
  return CAPTACAO_CANAIS.find((item) => item === value) ?? "Indicação";
}

function resolveUrgency(value: string): CaptacaoUrgencia {
  return CAPTACAO_URGENCIAS.find((item) => item === value) ?? "Média";
}

export function LeadFormCaseSelects({ draft, onChange }: LeadFormSectionProps): ReactElement {
  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
      <div className="min-w-0 space-y-1.5">
        <Label>Área</Label>
        <Select
          value={draft.area}
          onValueChange={(value) => {
            onChange({ area: resolveArea(value) });
          }}
        >
          <SelectTrigger aria-label="Área da nova captação" className="w-full min-w-0 text-xs">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {CAPTACAO_AREAS.map((item) => (
              <SelectItem key={item} value={item} className="text-xs">
                {item}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="min-w-0 space-y-1.5">
        <Label>Canal</Label>
        <Select
          value={draft.channel}
          onValueChange={(value) => {
            onChange({ channel: resolveChannel(value) });
          }}
        >
          <SelectTrigger aria-label="Canal da nova captação" className="w-full min-w-0 text-xs">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {CAPTACAO_CANAIS.map((item) => (
              <SelectItem key={item} value={item} className="text-xs">
                {item}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="min-w-0 space-y-1.5">
        <Label>Urgência</Label>
        <Select
          value={draft.urgency}
          onValueChange={(value) => {
            onChange({ urgency: resolveUrgency(value) });
          }}
        >
          <SelectTrigger aria-label="Urgência da captação" className="w-full min-w-0 text-xs">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {CAPTACAO_URGENCIAS.map((item) => (
              <SelectItem key={item} value={item} className="text-xs">
                {item}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
    </div>
  );
}
