import type { ReactElement } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { CAPTACAO_AREAS, CAPTACAO_CANAIS } from "@/features/captacao/constants";
import type { CaptacaoCanal } from "@/features/captacao/types";
import type { AreaJuridica } from "@/features/shared/types";

export interface LeadFormSelectsProps {
  readonly area: AreaJuridica;
  readonly channel: CaptacaoCanal;
  readonly estimatedText: string;
  readonly onAreaChange: (value: AreaJuridica) => void;
  readonly onChannelChange: (value: CaptacaoCanal) => void;
  readonly onEstimatedTextChange: (value: string) => void;
}

function resolveArea(value: string): AreaJuridica {
  return CAPTACAO_AREAS.find((item) => item === value) ?? "Direito bancário";
}

function resolveChannel(value: string): CaptacaoCanal {
  return CAPTACAO_CANAIS.find((item) => item === value) ?? "Indicação";
}

export function LeadFormSelects({
  area,
  channel,
  estimatedText,
  onAreaChange,
  onChannelChange,
  onEstimatedTextChange,
}: LeadFormSelectsProps): ReactElement {
  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
      <div className="min-w-0 space-y-1.5">
        <Label>Área</Label>
        <Select
          value={area}
          onValueChange={(value) => {
            onAreaChange(resolveArea(value));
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
          value={channel}
          onValueChange={(value) => {
            onChannelChange(resolveChannel(value));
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
        <Label htmlFor="lead-value">Potencial (R$)</Label>
        <Input
          id="lead-value"
          type="number"
          min="0"
          step="any"
          className="w-full min-w-0"
          value={estimatedText}
          onChange={(event) => {
            onEstimatedTextChange(event.target.value);
          }}
        />
      </div>
    </div>
  );
}
