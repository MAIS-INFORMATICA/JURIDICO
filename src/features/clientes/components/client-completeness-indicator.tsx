import type { ReactElement } from "react";
import { Progress } from "@/components/ui/progress";
import { calculateClientCompleteness } from "@/features/clientes/client-completeness";
import type { ClientProfile } from "@/features/clientes/types";

export interface ClientCompletenessIndicatorProps {
  readonly client: ClientProfile;
  readonly variant: "compact" | "detailed";
}

function getCompletenessToneClass(percentage: number): string {
  if (percentage >= 90) {
    return "text-success";
  }
  if (percentage >= 70) {
    return "text-gold";
  }
  return "text-danger";
}

export function ClientCompletenessIndicator({
  client,
  variant,
}: ClientCompletenessIndicatorProps): ReactElement {
  const completeness = calculateClientCompleteness(client);
  const toneClass = getCompletenessToneClass(completeness.percentage);

  if (variant === "compact") {
    return (
      <div className="flex w-full min-w-0 flex-col gap-1 lg:min-w-[96px]">
        <div className="flex items-center justify-between gap-2 text-[11px]">
          <span className="text-muted-foreground">Cadastro</span>
          <span className={`font-semibold tabular-nums ${toneClass}`}>
            {completeness.percentage}%
          </span>
        </div>
        <div
          role="progressbar"
          aria-label={`Completude cadastral de ${client.name}: ${completeness.percentage}%`}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={completeness.percentage}
          className="h-1.5 w-full overflow-hidden rounded-full bg-primary/20"
        >
          <div
            className="h-full bg-primary transition-all"
            style={{ width: `${completeness.percentage}%` }}
          />
        </div>
      </div>
    );
  }

  return (
    <section
      aria-label="Completude cadastral e documental"
      className="min-w-0 space-y-2 rounded-lg border border-border bg-muted/25 p-3.5"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
        <span className="min-w-0 break-words font-semibold text-foreground">
          Completude cadastral e documental
        </span>
        <span className={`shrink-0 font-bold tabular-nums ${toneClass}`}>
          {completeness.percentage}%
        </span>
      </div>
      <Progress
        value={completeness.percentage}
        aria-label={`Completude cadastral e documental: ${completeness.percentage}%`}
        className="h-2"
      />
      <p className="break-words text-[11px] text-muted-foreground">
        {completeness.filledFields}/{completeness.totalFields} campos essenciais preenchidos ·{" "}
        {completeness.checkedDocs}/{completeness.totalDocs} documentos conferidos
      </p>
    </section>
  );
}
