import { Eye } from "lucide-react";
import type { ReactElement } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  PREV_STATUS_BADGE_CLASSES,
  formatContributionTime,
  formatPrevBrl,
  getChecklistProgress,
} from "@/features/analise-previdenciaria/types";
import type { PrevAnalysis } from "@/features/analise-previdenciaria/types";

export interface PrevListProps {
  readonly items: ReadonlyArray<PrevAnalysis>;
  readonly onSelect: (analysis: PrevAnalysis) => void;
}

export function PrevList({ items, onSelect }: PrevListProps): ReactElement {
  return (
    <div className="space-y-3">
      <div className="dashboard-card hidden overflow-hidden lg:block">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Segurado / Protocolo</TableHead>
                <TableHead>Espécie</TableHead>
                <TableHead>Tempo / Carência</TableHead>
                <TableHead>RMI estimada</TableHead>
                <TableHead>Checklist</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Ações</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {items.map((item) => {
                const progress = getChecklistProgress(item.checklist);
                return (
                  <TableRow key={item.id}>
                    <TableCell className="min-w-0">
                      <p className="font-medium text-foreground">{item.insuredName}</p>
                      <p className="tabular-nums text-xs text-muted-foreground">
                        {item.protocolCode} · {item.maskedCpf}
                      </p>
                    </TableCell>
                    <TableCell className="min-w-0 text-xs font-medium text-foreground">{item.species}</TableCell>
                    <TableCell className="min-w-0 text-xs tabular-nums whitespace-nowrap">
                      <span className="font-semibold text-foreground">
                        {formatContributionTime(item.contributionYears, item.contributionMonths)}
                      </span>
                      <span className="block text-muted-foreground">{item.carenciaMonths} meses carência</span>
                    </TableCell>
                    <TableCell className="min-w-0 text-xs font-semibold text-foreground tabular-nums whitespace-nowrap">
                      {formatPrevBrl(item.estimatedRmiBrl)}
                    </TableCell>
                    <TableCell className="min-w-0 text-xs text-muted-foreground tabular-nums whitespace-nowrap">
                      {progress.completed}/{progress.total} docs ({progress.percentage}%)
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline" className={PREV_STATUS_BADGE_CLASSES[item.status]}>
                        {item.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={() => {
                          onSelect(item);
                        }}
                      >
                        <Eye size={14} />
                        Ver ficha
                      </Button>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:hidden">
        {items.map((item) => {
          const progress = getChecklistProgress(item.checklist);
          return (
            <article key={item.id} className="dashboard-card min-w-0 space-y-3 p-3.5 sm:p-4">
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0 flex-1">
                  <h3 className="break-words text-sm font-semibold text-foreground">{item.insuredName}</h3>
                  <p className="break-words text-xs text-muted-foreground">{item.species}</p>
                </div>
                <Badge variant="outline" className={`shrink-0 ${PREV_STATUS_BADGE_CLASSES[item.status]}`}>
                  {item.status}
                </Badge>
              </div>
              <div className="grid grid-cols-1 gap-2 rounded-md bg-muted/50 p-2.5 text-xs min-[360px]:grid-cols-2">
                <div className="min-w-0">
                  <span className="block text-[11px] text-muted-foreground">Tempo / RMI</span>
                  <strong className="block break-words tabular-nums">
                    {formatContributionTime(item.contributionYears, item.contributionMonths)} ·{" "}
                    {formatPrevBrl(item.estimatedRmiBrl)}
                  </strong>
                </div>
                <div className="min-w-0">
                  <span className="block text-[11px] text-muted-foreground">Checklist</span>
                  <strong className="block break-words tabular-nums">
                    {progress.completed}/{progress.total} docs ({progress.percentage}%)
                  </strong>
                </div>
              </div>
              <Button
                type="button"
                variant="outline"
                size="sm"
                className="w-full"
                onClick={() => {
                  onSelect(item);
                }}
              >
                <Eye size={14} />
                Ver ficha
              </Button>
            </article>
          );
        })}
      </div>
    </div>
  );
}
