import { Eye, MessageSquarePlus } from "lucide-react";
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
import { AgreementMobileCards } from "@/features/conciliacao/components/agreement-mobile-cards";
import { RecoveryIndicator } from "@/features/conciliacao/components/recovery-indicator";
import type { AgreementRecord, ConciliacaoStatus } from "@/features/conciliacao/types";
import { formatConciliacaoCurrency } from "@/features/conciliacao/utils";

export interface AgreementListProps {
  readonly agreements: ReadonlyArray<AgreementRecord>;
  readonly onSelectAgreement: (agreement: AgreementRecord) => void;
  readonly onOpenProposal: (agreement: AgreementRecord) => void;
}

const STATUS_BADGE_VARIANT: Record<
  ConciliacaoStatus,
  "default" | "secondary" | "outline" | "destructive"
> = {
  "Em negociação": "outline",
  "Proposta enviada": "default",
  "Acordo homologado": "secondary",
  "Sem acordo": "destructive",
};

export function AgreementList({
  agreements,
  onSelectAgreement,
  onOpenProposal,
}: AgreementListProps): ReactElement {
  return (
    <section aria-label="Lista de conciliações e acordos" className="min-w-0">
      <div className="dashboard-card hidden min-w-0 overflow-hidden lg:block">
        <div className="w-full overflow-x-auto">
          <Table className="min-w-[840px] xl:min-w-full">
            <TableHeader>
              <TableRow>
                <TableHead>Cliente / Parte contrária</TableHead>
                <TableHead>Processo CNJ</TableHead>
                <TableHead>Área</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Oferta atual</TableHead>
                <TableHead className="min-w-36">Recuperação</TableHead>
                <TableHead className="text-right">Ações</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {agreements.map((item) => (
                <TableRow key={item.id}>
                  <TableCell>
                    <div className="break-words font-medium text-foreground">{item.clientName}</div>
                    <div className="break-words text-xs text-muted-foreground">
                      {item.opposingParty}
                    </div>
                  </TableCell>
                  <TableCell className="font-mono text-xs whitespace-nowrap">
                    {item.processNumber}
                  </TableCell>
                  <TableCell className="text-xs">{item.area}</TableCell>
                  <TableCell className="whitespace-nowrap">
                    <Badge variant={STATUS_BADGE_VARIANT[item.status]}>{item.status}</Badge>
                  </TableCell>
                  <TableCell className="text-right font-semibold whitespace-nowrap tabular-nums">
                    {formatConciliacaoCurrency(item.currentOfferAmount)}
                  </TableCell>
                  <TableCell>
                    <RecoveryIndicator
                      claimedAmount={item.claimedAmount}
                      currentOfferAmount={item.currentOfferAmount}
                    />
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="inline-flex flex-wrap items-center justify-end gap-1.5">
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={() => {
                          onSelectAgreement(item);
                        }}
                      >
                        <Eye size={13} />
                        Detalhes
                      </Button>
                      <Button
                        type="button"
                        variant="secondary"
                        size="sm"
                        onClick={() => {
                          onOpenProposal(item);
                        }}
                      >
                        <MessageSquarePlus size={13} />
                        Contraproposta
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </div>

      <AgreementMobileCards
        agreements={agreements}
        badgeMap={STATUS_BADGE_VARIANT}
        onSelectAgreement={onSelectAgreement}
        onOpenProposal={onOpenProposal}
      />
    </section>
  );
}
