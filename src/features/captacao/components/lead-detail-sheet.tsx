import { Link } from "@tanstack/react-router";
import { ArrowRight, UsersRound } from "lucide-react";
import type { ReactElement } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import type { LeadCaptacao } from "@/features/captacao/types";
import { formatCaptacaoCurrency, getNextCaptacaoStage } from "@/features/captacao/utils";

export interface LeadDetailSheetProps {
  readonly lead: LeadCaptacao | undefined;
  readonly open: boolean;
  readonly onOpenChange: (open: boolean) => void;
  readonly onAdvanceStage: (leadId: string) => void;
  readonly onToggleChecklist: (leadId: string, itemId: string) => void;
}

export function LeadDetailSheet({
  lead,
  open,
  onOpenChange,
  onAdvanceStage,
  onToggleChecklist,
}: LeadDetailSheetProps): ReactElement {
  const nextStage = lead === undefined ? null : getNextCaptacaoStage(lead.stage);

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="overflow-y-auto sm:max-w-lg">
        {lead !== undefined && (
          <>
            <SheetHeader>
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="secondary">{lead.stage}</Badge>
                <Badge variant="outline">{lead.channel}</Badge>
              </div>
              <SheetTitle className="mt-1">{lead.name}</SheetTitle>
              <SheetDescription>{lead.subject}</SheetDescription>
            </SheetHeader>

            <div className="mt-6 space-y-5 text-sm">
              <div className="grid grid-cols-2 gap-3 rounded-lg border border-border p-3.5 text-xs">
                <div>
                  <span className="text-muted-foreground">Área jurídica</span>
                  <p className="mt-0.5 font-medium text-foreground">{lead.area}</p>
                </div>
                <div>
                  <span className="text-muted-foreground">Potencial estimado</span>
                  <p className="mt-0.5 font-semibold text-foreground">
                    {formatCaptacaoCurrency(lead.estimatedValue)}
                  </p>
                </div>
                <div>
                  <span className="text-muted-foreground">Telefone fictício</span>
                  <p className="mt-0.5 font-medium text-foreground">{lead.phone}</p>
                </div>
                <div>
                  <span className="text-muted-foreground">Responsável</span>
                  <p className="mt-0.5 font-medium text-foreground">{lead.responsible}</p>
                </div>
              </div>

              <div>
                <h3 className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">
                  Resumo do caso fictício
                </h3>
                <p className="mt-1.5 rounded-lg border border-border bg-muted/30 p-3 text-xs leading-relaxed text-foreground">
                  {lead.summary}
                </p>
              </div>

              <div>
                <h3 className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">
                  Checklist de triagem
                </h3>
                <ul className="mt-2 space-y-2">
                  {lead.checklist.map((entry) => (
                    <li
                      key={entry.id}
                      className="flex items-center gap-2.5 rounded-md border border-border px-3 py-2 text-xs"
                    >
                      <Checkbox
                        id={`lead-check-${entry.id}`}
                        checked={entry.done}
                        onCheckedChange={() => {
                          onToggleChecklist(lead.id, entry.id);
                        }}
                      />
                      <label
                        htmlFor={`lead-check-${entry.id}`}
                        className={
                          entry.done
                            ? "cursor-pointer text-muted-foreground line-through"
                            : "cursor-pointer text-foreground"
                        }
                      >
                        {entry.label}
                      </label>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap items-center gap-2 border-t border-border pt-4">
                {nextStage !== null && (
                  <Button
                    type="button"
                    size="sm"
                    onClick={() => {
                      onAdvanceStage(lead.id);
                    }}
                  >
                    Avançar para {nextStage}
                    <ArrowRight size={14} />
                  </Button>
                )}

                <Button asChild variant="outline" size="sm">
                  <Link to="/clientes">
                    <UsersRound size={14} />
                    Abrir clientes
                  </Link>
                </Button>
              </div>
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
}
