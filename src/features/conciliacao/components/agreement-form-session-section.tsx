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
import { Textarea } from "@/components/ui/textarea";
import type { AgreementFormSectionProps } from "@/features/conciliacao/components/agreement-form-party-section";
import { CONCILIACAO_MODALIDADES } from "@/features/conciliacao/constants";
import type { ConciliacaoModalidade } from "@/features/conciliacao/types";

function resolveModality(value: string): ConciliacaoModalidade {
  return CONCILIACAO_MODALIDADES.find((item) => item === value) ?? "Videoconferência";
}

export function AgreementFormSessionSection({
  draft,
  onChange,
}: AgreementFormSectionProps): ReactElement {
  return (
    <fieldset className="min-w-0 space-y-3 rounded-lg border border-border p-3 sm:p-3.5">
      <legend className="px-1 text-[11px] font-semibold tracking-wide text-muted-foreground uppercase">
        3. Sessão CEJUSC e condições
      </legend>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div className="min-w-0 space-y-1.5">
          <Label>Modalidade</Label>
          <Select
            value={draft.modality}
            onValueChange={(value) => {
              onChange({ modality: resolveModality(value) });
            }}
          >
            <SelectTrigger aria-label="Modalidade da conciliação" className="w-full min-w-0 text-xs">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {CONCILIACAO_MODALIDADES.map((item) => (
                <SelectItem key={item} value={item} className="text-xs">
                  {item}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="min-w-0 space-y-1.5">
          <Label htmlFor="agr-hearing">Data / agenda</Label>
          <Input
            id="agr-hearing"
            className="w-full min-w-0"
            placeholder="Ex.: 22/01/2027 · 14:00 (CEJUSC)"
            value={draft.nextHearingLabel}
            onChange={(event) => {
              onChange({ nextHearingLabel: event.target.value });
            }}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div className="min-w-0 space-y-1.5">
          <Label htmlFor="agr-mediator">Mediador / Câmara CEJUSC</Label>
          <Input
            id="agr-mediator"
            className="w-full min-w-0"
            placeholder="Ex.: CEJUSC Central SP"
            value={draft.mediatorOrChamber}
            onChange={(event) => {
              onChange({ mediatorOrChamber: event.target.value });
            }}
          />
        </div>
        <div className="min-w-0 space-y-1.5">
          <Label htmlFor="agr-room">Local / sala fictícia</Label>
          <Input
            id="agr-room"
            className="w-full min-w-0"
            placeholder="Ex.: Sala Virtual 03"
            value={draft.locationOrRoom}
            onChange={(event) => {
              onChange({ locationOrRoom: event.target.value });
            }}
          />
        </div>
      </div>

      <div className="min-w-0 space-y-1.5">
        <Label htmlFor="agr-summary">Resumo das condições</Label>
        <Textarea
          id="agr-summary"
          rows={2}
          className="w-full min-w-0"
          placeholder="Condições de quitação, baixa de restrição ou prazo de depósito..."
          value={draft.agreementSummary}
          onChange={(event) => {
            onChange({ agreementSummary: event.target.value });
          }}
        />
      </div>
    </fieldset>
  );
}
