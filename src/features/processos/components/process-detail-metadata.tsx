import {
  Building2,
  CalendarDays,
  CircleDollarSign,
  FolderOpen,
  Landmark,
  Scale,
  Swords,
  UserCheck,
} from "lucide-react";
import type { ReactElement } from "react";
import { formatCaseValueBrl } from "@/features/processos/process-form-helpers";
import type { LegalProcess } from "@/features/processos/types";

export interface ProcessDetailMetadataProps {
  readonly process: LegalProcess;
}

export function ProcessDetailMetadata({ process }: ProcessDetailMetadataProps): ReactElement {
  return (
    <div className="space-y-3">
      <div className="grid grid-cols-1 gap-2.5 rounded-lg border border-border bg-muted/30 p-3.5 text-xs sm:grid-cols-2 sm:p-4">
        <div className="flex min-w-0 items-start gap-2 text-muted-foreground sm:col-span-2">
          <Building2 size={14} className="mt-0.5 shrink-0 text-primary" />
          <span className="min-w-0 break-words">{process.court}</span>
        </div>
        <div className="flex min-w-0 items-start gap-2 text-muted-foreground">
          <Landmark size={14} className="mt-0.5 shrink-0 text-primary" />
          <span className="min-w-0 break-words">
            {process.courtSystem} · {process.instance}
          </span>
        </div>
        <div className="flex min-w-0 items-start gap-2 text-muted-foreground">
          <CalendarDays size={14} className="mt-0.5 shrink-0 text-primary" />
          <span className="min-w-0 break-words tabular-nums">
            Distribuição: {process.distributionDate}
          </span>
        </div>
        <div className="flex min-w-0 items-start gap-2 text-muted-foreground sm:col-span-2">
          <Swords size={14} className="mt-0.5 shrink-0 text-primary" />
          <span className="min-w-0 break-words">Parte contrária: {process.opposingParty}</span>
        </div>
        <div className="flex min-w-0 items-start gap-2 text-muted-foreground sm:col-span-2">
          <FolderOpen size={14} className="mt-0.5 shrink-0 text-primary" />
          <span className="min-w-0 break-words">Classe: {process.proceduralClass}</span>
        </div>
        <div className="flex min-w-0 items-start gap-2 text-muted-foreground">
          <CircleDollarSign size={14} className="mt-0.5 shrink-0 text-primary" />
          <span className="min-w-0 break-words tabular-nums">
            Valor da causa: {formatCaseValueBrl(process.caseValueBrl)}
          </span>
        </div>
        <div className="flex min-w-0 items-start gap-2 text-muted-foreground">
          <Scale size={14} className="mt-0.5 shrink-0 text-primary" />
          <span className="min-w-0 break-words">Área: {process.area}</span>
        </div>
        <div className="flex min-w-0 items-start gap-2 text-muted-foreground sm:col-span-2">
          <UserCheck size={14} className="mt-0.5 shrink-0 text-primary" />
          <span className="min-w-0 break-words">Responsável: {process.responsible}</span>
        </div>
      </div>

      <div className="rounded-lg border border-border bg-card p-3 text-xs">
        <span className="block text-[10px] font-semibold tracking-wide text-muted-foreground uppercase">
          Última movimentação resumida
        </span>
        <p className="mt-1 break-words leading-relaxed text-foreground">{process.lastMovement}</p>
      </div>
    </div>
  );
}
