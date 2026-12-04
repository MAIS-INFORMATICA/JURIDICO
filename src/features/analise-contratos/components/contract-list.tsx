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
  RISK_BADGE_CLASSES,
  formatContractBrl,
  formatMonthlyRate,
} from "@/features/analise-contratos/types";
import type { ContractAnalysis } from "@/features/analise-contratos/types";

export interface ContractListProps {
  readonly items: ReadonlyArray<ContractAnalysis>;
  readonly onSelect: (analysis: ContractAnalysis) => void;
}

export function ContractList({ items, onSelect }: ContractListProps): ReactElement {
  return (
    <div className="space-y-3">
      <div className="dashboard-card hidden overflow-hidden md:block">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Cliente / Contrato</TableHead>
              <TableHead>Banco e modalidade</TableHead>
              <TableHead>Taxa aplicada vs. ref.</TableHead>
              <TableHead>Potencial revisional</TableHead>
              <TableHead>Risco</TableHead>
              <TableHead className="text-right">Ações</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {items.map((item) => (
              <TableRow key={item.id}>
                <TableCell>
                  <p className="font-medium text-foreground">{item.clientName}</p>
                  <p className="text-xs text-muted-foreground">{item.contractCode}</p>
                </TableCell>
                <TableCell>
                  <p className="text-xs font-medium text-foreground">{item.bankName}</p>
                  <p className="text-xs text-muted-foreground">{item.modality}</p>
                </TableCell>
                <TableCell className="text-xs">
                  <span className="font-semibold text-foreground">
                    {formatMonthlyRate(item.appliedMonthlyRate)}
                  </span>
                  <span className="block text-muted-foreground">
                    Ref.: {formatMonthlyRate(item.referenceMonthlyRate)}
                  </span>
                </TableCell>
                <TableCell className="text-xs font-semibold text-foreground">
                  {formatContractBrl(item.revisionPotentialBrl)}
                </TableCell>
                <TableCell>
                  <Badge variant="outline" className={RISK_BADGE_CLASSES[item.risk]}>
                    {item.risk}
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
            ))}
          </TableBody>
        </Table>
      </div>

      <div className="grid gap-3 md:hidden">
        {items.map((item) => (
          <article key={item.id} className="dashboard-card space-y-3 p-4">
            <div className="flex items-start justify-between gap-2">
              <div>
                <h3 className="text-sm font-semibold text-foreground">{item.clientName}</h3>
                <p className="text-xs text-muted-foreground">
                  {item.contractCode} · {item.modality}
                </p>
              </div>
              <Badge variant="outline" className={RISK_BADGE_CLASSES[item.risk]}>
                {item.risk}
              </Badge>
            </div>
            <p className="text-xs text-muted-foreground">{item.bankName}</p>
            <div className="grid grid-cols-2 gap-2 rounded-md bg-muted/50 p-2.5 text-xs">
              <div>
                <span className="block text-[11px] text-muted-foreground">Taxa / Ref.</span>
                <strong>
                  {formatMonthlyRate(item.appliedMonthlyRate)} /{" "}
                  {formatMonthlyRate(item.referenceMonthlyRate)}
                </strong>
              </div>
              <div>
                <span className="block text-[11px] text-muted-foreground">Potencial fictício</span>
                <strong>{formatContractBrl(item.revisionPotentialBrl)}</strong>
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
        ))}
      </div>
    </div>
  );
}
