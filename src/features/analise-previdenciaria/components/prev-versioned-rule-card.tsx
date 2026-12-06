import { AlertTriangle, Scale, ShieldAlert, UserCheck } from "lucide-react";
import { useState } from "react";
import type { ReactElement } from "react";
import { PrevVersionedControls } from "@/features/analise-previdenciaria/components/prev-versioned-controls";
import { PrevVersionedExactFields } from "@/features/analise-previdenciaria/components/prev-versioned-exact-fields";
import { PrevVersionedMetrics } from "@/features/analise-previdenciaria/components/prev-versioned-metrics";
import { estimateContributionTotalDays } from "@/features/analise-previdenciaria/prev-points-calc";
import type {
  PrevPrecisionMode,
  PrevVersionedEligibilityStatus,
  PrevVersionedRuleId,
} from "@/features/analise-previdenciaria/prev-rules-table";
import { evaluateVersionedPointsRule } from "@/features/analise-previdenciaria/prev-rules-versioned";
import type { PrevAnalysis } from "@/features/analise-previdenciaria/types";

export interface PrevVersionedRuleCardProps {
  readonly analysis: PrevAnalysis;
}

const STATUS_STYLE_MAP: Record<PrevVersionedEligibilityStatus, string> = {
  requirements_met_pending_review:
    "border-emerald-500/40 bg-emerald-500/10 text-emerald-800 dark:text-emerald-300",
  requirements_not_met:
    "border-amber-500/40 bg-amber-500/10 text-amber-800 dark:text-amber-300",
  blocked_incomplete_data: "border-destructive/40 bg-destructive/10 text-destructive",
  blocked_out_of_scope: "border-destructive/40 bg-destructive/10 text-destructive",
};

function parseOptionalNumericInput(rawValue: string): number | undefined {
  if (rawValue.trim().length === 0) {
    return undefined;
  }
  const parsed = Number(rawValue);
  return Number.isFinite(parsed) ? parsed : undefined;
}

function renderStatusIcon(status: PrevVersionedEligibilityStatus): ReactElement {
  if (status === "blocked_out_of_scope" || status === "blocked_incomplete_data") {
    return <ShieldAlert size={14} className="mt-0.5 shrink-0" />;
  }
  if (status === "requirements_met_pending_review") {
    return <UserCheck size={14} className="mt-0.5 shrink-0" />;
  }
  return <AlertTriangle size={14} className="mt-0.5 shrink-0" />;
}

export function PrevVersionedRuleCard({ analysis }: PrevVersionedRuleCardProps): ReactElement {
  const [ruleId, setRuleId] = useState<PrevVersionedRuleId>("rgps_pontos_geral");
  const [referenceDate, setReferenceDate] = useState("2026-12-31");
  const [precisionMode, setPrecisionMode] = useState<PrevPrecisionMode>("resumido");
  const [exactContributionDaysText, setExactContributionDaysText] = useState<string>(() =>
    String(estimateContributionTotalDays(analysis)),
  );
  const [exactAgeExtraDaysText, setExactAgeExtraDaysText] = useState("0");

  const evaluation = evaluateVersionedPointsRule(analysis, ruleId, referenceDate, precisionMode, {
    contributionTotalDays: parseOptionalNumericInput(exactContributionDaysText),
    ageExtraDays: parseOptionalNumericInput(exactAgeExtraDaysText) ?? 0,
  });

  return (
    <section
      aria-label="Avaliação versionada de pontos RGPS (EC 103/2019)"
      className="space-y-3.5 rounded-lg border bg-card p-3.5 text-xs"
    >
      <div className="flex min-w-0 items-center gap-2 font-semibold text-foreground">
        <Scale size={14} className="shrink-0 text-gold" />
        <span className="min-w-0 break-words">
          Simulação versionada RGPS · EC 103/2019 (INSS)
        </span>
      </div>

      <PrevVersionedControls
        ruleId={ruleId}
        onRuleChange={setRuleId}
        referenceDate={referenceDate}
        onReferenceDateChange={setReferenceDate}
        precisionMode={precisionMode}
        onPrecisionModeChange={setPrecisionMode}
      />

      {precisionMode === "dias_exatos" && (
        <PrevVersionedExactFields
          exactContributionDaysText={exactContributionDaysText}
          onExactContributionDaysChange={setExactContributionDaysText}
          exactAgeExtraDaysText={exactAgeExtraDaysText}
          onExactAgeExtraDaysChange={setExactAgeExtraDaysText}
        />
      )}

      <div
        data-testid="prev-versioned-status"
        className={`space-y-1.5 rounded-md border p-2.5 ${STATUS_STYLE_MAP[evaluation.eligibilityStatus]}`}
      >
        <div className="flex items-start gap-2 font-semibold">
          {renderStatusIcon(evaluation.eligibilityStatus)}
          <span className="min-w-0 break-words">{evaluation.statusLabel}</span>
        </div>
        {evaluation.blockingReasons.length > 0 && (
          <ul className="list-disc space-y-0.5 pl-4 text-[11px]">
            {evaluation.blockingReasons.map((reason) => (
              <li key={reason} className="break-words">
                {reason}
              </li>
            ))}
          </ul>
        )}
      </div>

      <PrevVersionedMetrics evaluation={evaluation} />

      <div
        data-testid="prev-versioned-notice"
        className="space-y-1 rounded-md border border-border/70 bg-muted/40 p-2.5 text-[11px] text-muted-foreground"
      >
        <p className="break-words font-medium text-foreground">{evaluation.precisionNotice}</p>
        <p className="break-words">{evaluation.humanReviewNotice}</p>
        <p className="break-words">Fonte oficial: {evaluation.officialSource}</p>
      </div>
    </section>
  );
}
