import type { ReactElement } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export interface PrevVersionedExactFieldsProps {
  readonly exactContributionDaysText: string;
  readonly onExactContributionDaysChange: (value: string) => void;
  readonly exactAgeExtraDaysText: string;
  readonly onExactAgeExtraDaysChange: (value: string) => void;
}

export function PrevVersionedExactFields({
  exactContributionDaysText,
  onExactContributionDaysChange,
  exactAgeExtraDaysText,
  onExactAgeExtraDaysChange,
}: PrevVersionedExactFieldsProps): ReactElement {
  return (
    <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
      <div className="min-w-0 space-y-1">
        <Label htmlFor="prev-exact-contrib-days" className="text-[11px] text-muted-foreground">
          Dias de contribuição (CNIS)
        </Label>
        <Input
          id="prev-exact-contrib-days"
          aria-label="Dias exatos de contribuição"
          type="number"
          min="0"
          step="1"
          value={exactContributionDaysText}
          className="w-full min-w-0 tabular-nums"
          onChange={(event) => {
            onExactContributionDaysChange(event.target.value);
          }}
        />
      </div>
      <div className="min-w-0 space-y-1">
        <Label htmlFor="prev-exact-age-days" className="text-[11px] text-muted-foreground">
          Dias adicionais de idade (0–364)
        </Label>
        <Input
          id="prev-exact-age-days"
          aria-label="Dias adicionais de idade"
          type="number"
          min="0"
          max="364"
          step="1"
          value={exactAgeExtraDaysText}
          className="w-full min-w-0 tabular-nums"
          onChange={(event) => {
            onExactAgeExtraDaysChange(event.target.value);
          }}
        />
      </div>
    </div>
  );
}
