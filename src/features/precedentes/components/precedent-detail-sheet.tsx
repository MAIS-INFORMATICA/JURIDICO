import { Copy, ExternalLink, Scale } from "lucide-react";
import type { ReactElement } from "react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import {
  PrecedentSituationBadge,
  PrecedentSpeciesBadge,
} from "@/features/precedentes/components/precedent-badges";
import {
  copyPrecedentReference,
  formatPrecedentDate,
} from "@/features/precedentes/precedent-clipboard";
import { STJ_ATTRIBUTION } from "@/features/precedentes/snapshot-data";
import type { PrecedentItem } from "@/features/precedentes/types";

export interface PrecedentDetailSheetProps {
  readonly precedent: PrecedentItem | undefined;
  readonly onClose: () => void;
}

export function PrecedentDetailSheet({
  precedent,
  onClose,
}: PrecedentDetailSheetProps): ReactElement {
  return (
    <Sheet
      open={precedent !== undefined}
      onOpenChange={(open) => {
        if (!open) {
          onClose();
        }
      }}
    >
      <SheetContent className="max-h-[100dvh] w-full overflow-y-auto p-4 sm:max-w-lg sm:p-6">
        {precedent !== undefined && (
          <div className="flex min-w-0 flex-col gap-5 pt-2">
            <SheetHeader className="min-w-0 pr-6 text-left">
              <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
                <span className="rounded bg-muted px-2 py-0.5 font-mono text-[11px] font-semibold text-foreground">
                  Tema {precedent.themeNumber}
                </span>
                <PrecedentSpeciesBadge species={precedent.species} />
                <PrecedentSituationBadge situation={precedent.situation} />
              </div>
              <SheetTitle className="break-words pt-1 text-lg sm:text-xl">
                {precedent.subject}
              </SheetTitle>
              <SheetDescription className="break-words">
                Data da fonte oficial: {formatPrecedentDate(precedent.sourceDate)}
              </SheetDescription>
            </SheetHeader>

            <section aria-label="Resumo da tese" className="min-w-0 space-y-2">
              <h3 className="flex items-center gap-1.5 text-xs font-semibold tracking-wide text-muted-foreground uppercase">
                <Scale size={13} aria-hidden="true" />
                Resumo da tese / questão submetida
              </h3>
              <p className="break-words rounded-lg border border-border bg-muted/30 p-3.5 text-xs leading-relaxed text-foreground">
                {precedent.thesis}
              </p>
            </section>

            <section aria-label="Metadados e atribuição STJ" className="min-w-0 space-y-2">
              <h3 className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">
                Situação e atribuição da fonte
              </h3>
              <dl className="grid grid-cols-1 gap-2 rounded-lg border border-border p-3.5 text-xs sm:grid-cols-2">
                <div className="min-w-0">
                  <dt className="text-[10px] uppercase text-muted-foreground">Situação</dt>
                  <dd className="mt-0.5 font-medium text-foreground">{precedent.situation}</dd>
                </div>
                <div className="min-w-0">
                  <dt className="text-[10px] uppercase text-muted-foreground">Espécie / Recurso</dt>
                  <dd className="mt-0.5 font-medium text-foreground">{precedent.species}</dd>
                </div>
                <div className="min-w-0">
                  <dt className="text-[10px] uppercase text-muted-foreground">Data da fonte</dt>
                  <dd className="mt-0.5 font-medium tabular-nums text-foreground">
                    {formatPrecedentDate(precedent.sourceDate)}
                  </dd>
                </div>
                <div className="min-w-0">
                  <dt className="text-[10px] uppercase text-muted-foreground">Licença</dt>
                  <dd className="mt-0.5 break-words font-medium text-foreground">Dados Abertos (CC-BY)</dd>
                </div>
                <div className="min-w-0 sm:col-span-2">
                  <dt className="text-[10px] uppercase text-muted-foreground">Atribuição</dt>
                  <dd className="mt-0.5 break-words text-foreground">{STJ_ATTRIBUTION}</dd>
                </div>
                <div className="min-w-0 sm:col-span-2">
                  <dt className="text-[10px] uppercase text-muted-foreground">Escopo de consulta</dt>
                  <dd className="mt-0.5 break-words text-muted-foreground">
                    Catálogo público somente leitura, sem identificadores pessoais nem consulta processual.
                  </dd>
                </div>
              </dl>
            </section>

            <div className="flex flex-col gap-2 border-t border-border pt-4 sm:flex-row">
              <Button
                type="button"
                className="w-full min-w-0 flex-1 sm:w-auto"
                onClick={() => {
                  copyPrecedentReference(precedent);
                }}
              >
                <Copy size={14} aria-hidden="true" className="shrink-0" />
                Copiar referência
              </Button>
              <Button asChild variant="outline" className="w-full min-w-0 sm:w-auto">
                <a href={precedent.officialUrl} target="_blank" rel="noopener noreferrer">
                  Abrir no STJ
                  <ExternalLink size={14} aria-hidden="true" className="shrink-0" />
                </a>
              </Button>
            </div>
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
}
