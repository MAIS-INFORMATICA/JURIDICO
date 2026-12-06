import type { ReactElement } from "react";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  PREV_STATUSES,
  formatContributionTime,
  formatPrevBrl,
} from "@/features/analise-previdenciaria/types";
import type { PrevAnalysis, PrevAnalysisStatus } from "@/features/analise-previdenciaria/types";

export interface PrevDetailSummaryProps {
  readonly analysis: PrevAnalysis;
  readonly onStatusChange: (analysisId: string, status: PrevAnalysisStatus) => void;
}

function findPrevStatus(value: string): PrevAnalysisStatus | undefined {
  return PREV_STATUSES.find((item) => item === value);
}

export function PrevDetailSummary({
  analysis,
  onStatusChange,
}: PrevDetailSummaryProps): ReactElement {
  const displayNb =
    analysis.nbNumber !== undefined && analysis.nbNumber.length > 0
      ? analysis.nbNumber
      : "Não informado";

  return (
    <div className="space-y-3 rounded-lg border bg-muted/40 p-3.5 text-xs">
      <div className="min-w-0 space-y-1">
        <Label>Alterar status da análise</Label>
        <Select
          value={analysis.status}
          onValueChange={(value) => {
            const matched = findPrevStatus(value);
            if (matched !== undefined) {
              onStatusChange(analysis.id, matched);
            }
          }}
        >
          <SelectTrigger aria-label="Alterar status da análise" className="w-full min-w-0">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {PREV_STATUSES.map((statusOption) => (
              <SelectItem key={statusOption} value={statusOption}>
                {statusOption}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 sm:gap-3">
        <div className="min-w-0">
          <span className="text-muted-foreground">Nascimento / Idade</span>
          <p className="font-semibold text-foreground tabular-nums">
            {analysis.birthDate} ({analysis.ageYears} anos)
          </p>
        </div>
        <div className="min-w-0">
          <span className="text-muted-foreground">Sexo / NIT-PIS</span>
          <p className="break-words font-semibold text-foreground tabular-nums">
            {analysis.gender} · {analysis.nitPis}
          </p>
        </div>
        <div className="min-w-0">
          <span className="text-muted-foreground">Tempo fictício apurado</span>
          <p className="font-semibold text-foreground tabular-nums">
            {formatContributionTime(analysis.contributionYears, analysis.contributionMonths)}
          </p>
        </div>
        <div className="min-w-0">
          <span className="text-muted-foreground">Carência simulada</span>
          <p className="font-semibold text-foreground tabular-nums">
            {analysis.carenciaMonths} meses
          </p>
        </div>
        <div className="min-w-0">
          <span className="text-muted-foreground">RMI estimada fictícia</span>
          <p className="font-semibold text-gold tabular-nums">
            {formatPrevBrl(analysis.estimatedRmiBrl)}
          </p>
        </div>
        <div className="min-w-0">
          <span className="text-muted-foreground">DER / DIB estimada</span>
          <p className="font-semibold text-foreground tabular-nums">
            {analysis.simulatedDer} · {analysis.dibSimulated}
          </p>
        </div>
        <div className="min-w-0">
          <span className="text-muted-foreground">Tempo especial</span>
          <p className="break-words font-semibold text-foreground">
            {analysis.specialActivityTime}
          </p>
        </div>
        <div className="min-w-0">
          <span className="text-muted-foreground">NB fictício</span>
          <p className="break-words font-semibold text-foreground tabular-nums">{displayNb}</p>
        </div>
        <div className="min-w-0 sm:col-span-2">
          <span className="text-muted-foreground">Responsável</span>
          <p className="break-words font-semibold text-foreground">{analysis.responsible}</p>
        </div>
      </div>

      <p className="break-words text-muted-foreground">{analysis.note}</p>
    </div>
  );
}
