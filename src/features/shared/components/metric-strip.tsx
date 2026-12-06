import type { ReactElement } from "react";

export type MetricTone = "default" | "gold" | "success" | "danger";

export interface MetricStripItem {
  readonly id: string;
  readonly label: string;
  readonly value: string;
  readonly hint?: string | undefined;
  readonly tone?: MetricTone | undefined;
}

const TONE_VALUE_CLASS: Record<MetricTone, string> = {
  default: "text-foreground",
  gold: "text-gold",
  success: "text-success",
  danger: "text-danger",
};

export interface MetricStripProps {
  readonly items: ReadonlyArray<MetricStripItem>;
}

export function MetricStrip({ items }: MetricStripProps): ReactElement {
  return (
    <section
      aria-label="Indicadores principais"
      className="mb-5 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4"
    >
      {items.map((item) => {
        const tone = item.tone ?? "default";
        const valueClass = TONE_VALUE_CLASS[tone];
        return (
          <article key={item.id} className="dashboard-card min-w-0 px-4 py-3.5">
            <p className="break-words text-[11px] font-medium text-muted-foreground">
              {item.label}
            </p>
            <p
              className={`mt-1.5 text-xl font-semibold tracking-tight tabular-nums break-words sm:text-2xl ${valueClass}`}
            >
              {item.value}
            </p>
            {item.hint !== undefined && item.hint.length > 0 && (
              <p className="mt-1 break-words text-[11px] text-muted-foreground">{item.hint}</p>
            )}
          </article>
        );
      })}
    </section>
  );
}
