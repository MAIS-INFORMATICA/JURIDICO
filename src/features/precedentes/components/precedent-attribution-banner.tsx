import { AlertTriangle, BookMarked } from "lucide-react";
import type { ReactElement } from "react";
import { formatPrecedentDate } from "@/features/precedentes/precedent-clipboard";
import type { PrecedentSnapshotMetadata } from "@/features/precedentes/types";

export interface PrecedentAttributionBannerProps {
  readonly metadata: PrecedentSnapshotMetadata;
}

export function PrecedentAttributionBanner({
  metadata,
}: PrecedentAttributionBannerProps): ReactElement {
  return (
    <section
      aria-label="Atribuição e status do snapshot STJ"
      className="dashboard-card mb-5 flex min-w-0 flex-col gap-2 px-4 py-3 text-xs sm:flex-row sm:items-center sm:justify-between"
    >
      <div className="flex min-w-0 items-start gap-2.5 sm:items-center">
        <span className="heading-icon h-7 w-7 shrink-0">
          <BookMarked size={14} aria-hidden="true" />
        </span>
        <div className="min-w-0">
          <p className="break-words font-medium text-foreground">{metadata.attribution}</p>
          <p className="break-words text-[11px] text-muted-foreground">
            {metadata.license} · Snapshot atualizado em {formatPrecedentDate(metadata.sourceDate)}
          </p>
        </div>
      </div>

      {metadata.staleWarning && (
        <div
          role="status"
          className="flex min-w-0 items-center gap-1.5 rounded-md bg-gold/15 px-2.5 py-1.5 text-[11px] font-medium text-foreground"
        >
          <AlertTriangle size={13} aria-hidden="true" className="shrink-0 text-gold" />
          <span className="break-words">{metadata.staleReason ?? "Snapshot desatualizado."}</span>
        </div>
      )}
    </section>
  );
}
