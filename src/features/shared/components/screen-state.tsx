import { AlertTriangle, Inbox, RotateCcw } from "lucide-react";
import type { ReactElement, ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import type { ScreenViewState } from "@/features/shared/types";

export interface ScreenStateProps {
  readonly state: ScreenViewState;
  readonly loadingLabel?: string | undefined;
  readonly emptyIcon?: ReactNode | undefined;
  readonly emptyTitle?: string | undefined;
  readonly emptyDescription?: string | undefined;
  readonly emptyActionLabel?: string | undefined;
  readonly onEmptyAction?: (() => void) | undefined;
  readonly errorTitle?: string | undefined;
  readonly errorDescription?: string | undefined;
  readonly onRetry?: (() => void) | undefined;
}

export function ScreenState({
  state,
  loadingLabel = "Carregando dados demonstrativos...",
  emptyIcon,
  emptyTitle = "Nenhum registro encontrado",
  emptyDescription = "Ajuste os filtros ou alterne o escritório demonstrativo para visualizar novos dados fictícios.",
  emptyActionLabel,
  onEmptyAction,
  errorTitle = "Não foi possível carregar esta visualização",
  errorDescription = "Simulação de erro de carregamento para conferência de interface. Nenhuma chamada externa foi realizada.",
  onRetry,
}: ScreenStateProps): ReactElement | null {
  if (state === "normal") {
    return null;
  }

  if (state === "loading") {
    return (
      <div
        role="status"
        aria-label={loadingLabel}
        className="dashboard-card min-w-0 space-y-4 p-4 sm:p-6"
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Skeleton className="h-5 w-40 max-w-full sm:w-48" />
          <Skeleton className="h-8 w-24 shrink-0 sm:w-28" />
        </div>
        <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
          <Skeleton className="h-24 w-full" />
          <Skeleton className="h-24 w-full" />
          <Skeleton className="h-24 w-full" />
        </div>
        <Skeleton className="h-36 w-full" />
      </div>
    );
  }

  if (state === "empty") {
    const showAction =
      emptyActionLabel !== undefined && emptyActionLabel.length > 0 && onEmptyAction !== undefined;

    return (
      <div className="dashboard-card flex min-w-0 flex-col items-center justify-center px-4 py-10 text-center sm:px-6 sm:py-12">
        <span className="heading-icon mb-3 h-11 w-11 shrink-0">{emptyIcon ?? <Inbox size={20} />}</span>
        <h2 className="break-words text-sm font-semibold text-foreground">{emptyTitle}</h2>
        <p className="mt-1.5 max-w-md break-words text-xs text-muted-foreground">
          {emptyDescription}
        </p>
        {showAction && (
          <Button
            variant="outline"
            size="sm"
            className="mt-4 w-full max-w-full sm:w-auto"
            onClick={onEmptyAction}
          >
            {emptyActionLabel}
          </Button>
        )}
      </div>
    );
  }

  return (
    <div
      role="alert"
      className="dashboard-card flex min-w-0 flex-col items-center justify-center px-4 py-10 text-center sm:px-6 sm:py-12"
    >
      <span className="heading-icon danger-icon mb-3 h-11 w-11 shrink-0">
        <AlertTriangle size={20} />
      </span>
      <h2 className="break-words text-sm font-semibold text-foreground">{errorTitle}</h2>
      <p className="mt-1.5 max-w-md break-words text-xs text-muted-foreground">
        {errorDescription}
      </p>
      <Button
        variant="outline"
        size="sm"
        className="mt-4 w-full max-w-full sm:w-auto"
        onClick={() => {
          if (onRetry !== undefined) {
            onRetry();
          }
        }}
      >
        <RotateCcw size={14} />
        Tentar novamente
      </Button>
    </div>
  );
}
