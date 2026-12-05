import { Building2, ShieldCheck } from "lucide-react";
import type { ReactElement } from "react";
import { Badge } from "@/components/ui/badge";
import { useDemoOffice } from "@/features/shared/office-context";
import { getDemoOfficeById } from "@/features/shared/office-demo";
import type { DemoOfficeId, DemoRole } from "@/features/shared/types";
import { cn } from "@/lib/utils";

export interface DemoRoleBadgeProps {
  readonly officeId?: DemoOfficeId | undefined;
  readonly role?: DemoRole | undefined;
  readonly className?: string | undefined;
}

export function DemoRoleBadge({ officeId, role, className }: DemoRoleBadgeProps): ReactElement {
  const context = useDemoOffice();
  const activeOffice = officeId === undefined ? context.office : getDemoOfficeById(officeId);
  const activeRole = role ?? context.role;

  return (
    <div
      aria-label="Escritório e papel demonstrativo ativos"
      className={cn(
        "inline-flex max-w-full min-w-0 flex-wrap items-center gap-1.5 rounded-md border border-border bg-muted/40 px-2.5 py-1 text-xs text-foreground",
        className,
      )}
    >
      <Building2 size={13} className="shrink-0 text-muted-foreground" aria-hidden="true" />
      <span className="min-w-0 break-words font-medium">{activeOffice.name}</span>
      <span className="shrink-0 text-muted-foreground" aria-hidden="true">
        ·
      </span>
      <Badge variant="secondary" className="max-w-full shrink-0 gap-1 px-1.5 py-0 text-[11px] font-medium">
        <ShieldCheck size={11} className="shrink-0" aria-hidden="true" />
        <span className="truncate">{activeRole}</span>
      </Badge>
    </div>
  );
}
