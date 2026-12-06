import type { ReactElement } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { PREV_VERSIONED_RULES } from "@/features/analise-previdenciaria/prev-rules-table";
import type {
  PrevPrecisionMode,
  PrevVersionedRuleId,
} from "@/features/analise-previdenciaria/prev-rules-table";

export interface PrevVersionedControlsProps {
  readonly ruleId: PrevVersionedRuleId;
  readonly onRuleChange: (nextRule: PrevVersionedRuleId) => void;
  readonly referenceDate: string;
  readonly onReferenceDateChange: (nextDate: string) => void;
  readonly precisionMode: PrevPrecisionMode;
  readonly onPrecisionModeChange: (nextMode: PrevPrecisionMode) => void;
}

const DATE_PRESETS: ReadonlyArray<{ readonly label: string; readonly isoDate: string }> = [
  { label: "31/12/2026", isoDate: "2026-12-31" },
  { label: "01/01/2027", isoDate: "2027-01-01" },
];

function findRuleId(value: string): PrevVersionedRuleId | undefined {
  const matched = PREV_VERSIONED_RULES.find((rule) => rule.id === value);
  return matched?.id;
}

export function PrevVersionedControls({
  ruleId,
  onRuleChange,
  referenceDate,
  onReferenceDateChange,
  precisionMode,
  onPrecisionModeChange,
}: PrevVersionedControlsProps): ReactElement {
  return (
    <div className="space-y-3">
      <div className="min-w-0 space-y-1">
        <Label htmlFor="prev-versioned-rule-select" className="text-xs text-muted-foreground">
          Regra previdenciária
        </Label>
        <Select
          value={ruleId}
          onValueChange={(value) => {
            const matched = findRuleId(value);
            if (matched !== undefined) {
              onRuleChange(matched);
            }
          }}
        >
          <SelectTrigger
            id="prev-versioned-rule-select"
            aria-label="Selecionar regra previdenciária"
            className="w-full min-w-0"
          >
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {PREV_VERSIONED_RULES.map((rule) => (
              <SelectItem key={rule.id} value={rule.id}>
                {rule.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-1.5">
        <div className="flex flex-wrap items-center justify-between gap-1.5">
          <Label htmlFor="prev-versioned-date-input" className="text-xs text-muted-foreground">
            Data de referência (competência)
          </Label>
          <div className="flex flex-wrap items-center gap-1.5">
            {DATE_PRESETS.map((preset) => (
              <Button
                key={preset.isoDate}
                type="button"
                size="sm"
                variant={referenceDate === preset.isoDate ? "secondary" : "outline"}
                className="h-7 px-2 text-[11px]"
                onClick={() => {
                  onReferenceDateChange(preset.isoDate);
                }}
              >
                {preset.label}
              </Button>
            ))}
          </div>
        </div>
        <Input
          id="prev-versioned-date-input"
          aria-label="Data de referência da simulação"
          type="date"
          value={referenceDate}
          className="w-full min-w-0 tabular-nums"
          onChange={(event) => {
            onReferenceDateChange(event.target.value);
          }}
        />
      </div>

      <div className="space-y-1.5">
        <span className="block text-xs text-muted-foreground">Modo de apuração</span>
        <div className="flex flex-col gap-1.5 sm:flex-row">
          <Button
            type="button"
            size="sm"
            variant={precisionMode === "resumido" ? "secondary" : "outline"}
            aria-pressed={precisionMode === "resumido"}
            className="h-auto min-h-8 w-full whitespace-normal py-1.5 text-[11px] sm:flex-1"
            onClick={() => {
              onPrecisionModeChange("resumido");
            }}
          >
            Dados resumidos (estimativa)
          </Button>
          <Button
            type="button"
            size="sm"
            variant={precisionMode === "dias_exatos" ? "secondary" : "outline"}
            aria-pressed={precisionMode === "dias_exatos"}
            className="h-auto min-h-8 w-full whitespace-normal py-1.5 text-[11px] sm:flex-1"
            onClick={() => {
              onPrecisionModeChange("dias_exatos");
            }}
          >
            Dias exatos
          </Button>
        </div>
      </div>
    </div>
  );
}
