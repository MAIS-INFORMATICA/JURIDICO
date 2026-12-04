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
      <div className="dashboard-card hidden overflow-hidden md:block">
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
                  <TableCell>
                    <p className="font-medium text-foreground">{item.insuredName}</p>
                    <p className="text-xs text-muted-foreground">
                      {item.protocolCode} · {item.maskedCpf}
                    </p>
                  </TableCell>
                  <TableCell className="text-xs font-medium text-foreground">
                    {item.species}
                  </TableCell>
                  <TableCell className="text-xs">
                    <span className="font-semibold text-foreground">
                      {formatContributionTime(item.contributionYears, item.contributionMonths)}
                    </span>
                    <span className="block text-muted-foreground">
                      {item.carenciaMonths} meses carência
                    </span>
                  </TableCell>
                  <TableCell className="text-xs font-semibold text-foreground">
                    {formatPrevBrl(item.estimatedRmiBrl)}
                  </TableCell>
                  <TableCell className="text-xs text-muted-foreground">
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

      <div className="grid gap-3 md:hidden">
        {items.map((item) => {
          const progress = getChecklistProgress(item.checklist);
          return (
            <article key={item.id} className="dashboard-card space-y-3 p-4">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h3 className="text-sm font-semibold text-foreground">{item.insuredName}</h3>
                  <p className="text-xs text-muted-foreground">{item.species}</p>
                </div>
                <Badge variant="outline" className={PREV_STATUS_BADGE_CLASSES[item.status]}>
                  {item.status}
                </Badge>
              </div>
              <div className="grid grid-cols-2 gap-2 rounded-md bg-muted/50 p-2.5 text-xs">
                <div>
                  <span className="block text-[11px] text-muted-foreground">Tempo / RMI</span>
                  <strong>
                    {formatContributionTime(item.contributionYears, item.contributionMonths)} ·{" "}
                    {formatPrevBrl(item.estimatedRmiBrl)}
                  </strong>
                </div>
                <div>
                  <span className="block text-[11px] text-muted-foreground">Checklist</span>
                  <strong>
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
