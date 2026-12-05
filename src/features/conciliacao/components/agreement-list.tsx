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
<<<<<<< HEAD
import { RecoveryIndicator } from "@/features/conciliacao/components/recovery-indicator";
=======
>>>>>>> feat/estrutura-e-telas-front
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
    <section aria-label="Lista de conciliações e acordos">
      <div className="dashboard-card hidden overflow-hidden md:block">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Cliente / Parte contrária</TableHead>
              <TableHead>Processo CNJ</TableHead>
              <TableHead>Área</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Oferta atual</TableHead>
<<<<<<< HEAD
              <TableHead className="w-36">Recuperação</TableHead>
=======
>>>>>>> feat/estrutura-e-telas-front
              <TableHead className="text-right">Ações</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {agreements.map((item) => (
              <TableRow key={item.id}>
                <TableCell>
                  <div className="font-medium text-foreground">{item.clientName}</div>
                  <div className="text-xs text-muted-foreground">{item.opposingParty}</div>
                </TableCell>
                <TableCell className="font-mono text-xs">{item.processNumber}</TableCell>
                <TableCell className="text-xs">{item.area}</TableCell>
                <TableCell>
                  <Badge variant={STATUS_BADGE_VARIANT[item.status]}>{item.status}</Badge>
                </TableCell>
                <TableCell className="text-right font-semibold">
                  {formatConciliacaoCurrency(item.currentOfferAmount)}
                </TableCell>
<<<<<<< HEAD
                <TableCell>
                  <RecoveryIndicator
                    claimedAmount={item.claimedAmount}
                    currentOfferAmount={item.currentOfferAmount}
                  />
                </TableCell>
=======
>>>>>>> feat/estrutura-e-telas-front
                <TableCell className="text-right">
                  <div className="inline-flex items-center gap-1.5">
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

      <AgreementMobileCards
        agreements={agreements}
        badgeMap={STATUS_BADGE_VARIANT}
        onSelectAgreement={onSelectAgreement}
        onOpenProposal={onOpenProposal}
      />
    </section>
  );
}
