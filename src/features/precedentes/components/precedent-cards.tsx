import { ExternalLink, Eye } from "lucide-react";
import type { ReactElement } from "react";
import { Button } from "@/components/ui/button";
import { formatPrecedentDate } from "@/features/precedentes/precedent-clipboard";
import {
  PrecedentSituationBadge,
  PrecedentSpeciesBadge,
} from "@/features/precedentes/components/precedent-badges";
import type { PrecedentItem } from "@/features/precedentes/types";

export interface PrecedentCardsProps {
  readonly items: ReadonlyArray<PrecedentItem>;
  readonly onSelectItem: (item: PrecedentItem) => void;
}

export function PrecedentCards({ items, onSelectItem }: PrecedentCardsProps): ReactElement {
  return (
    <div className="grid grid-cols-1 gap-3 md:grid-cols-2 xl:hidden">
      {items.map((item) => (
        <article key={item.id} className="dashboard-card flex min-w-0 flex-col gap-3 p-4">
          <div className="flex min-w-0 flex-col gap-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono text-xs font-semibold text-foreground">
                Tema {item.themeNumber}
              </span>
              <span className="text-[11px] tabular-nums text-muted-foreground">
                {formatPrecedentDate(item.sourceDate)}
              </span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              <PrecedentSpeciesBadge species={item.species} />
              <PrecedentSituationBadge situation={item.situation} />
            </div>
            <h2 className="break-words text-sm font-semibold text-foreground">{item.subject}</h2>
          </div>

          <p className="line-clamp-3 break-words text-xs leading-relaxed text-muted-foreground">
            {item.thesis}
          </p>

          <div className="mt-auto flex flex-wrap items-center justify-between gap-2 border-t border-border pt-2.5">
            <a
              href={item.officialUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-w-0 items-center gap-1 text-[11px] font-medium text-primary hover:underline"
            >
              <span>Portal STJ</span>
              <ExternalLink size={12} aria-hidden="true" />
            </a>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => {
                onSelectItem(item);
              }}
            >
              <Eye size={13} aria-hidden="true" />
              Ver ficha
            </Button>
          </div>
        </article>
      ))}
    </div>
  );
}
