import type { ReactElement, ReactNode } from "react";

export interface PageHeaderProps {
  readonly title: string;
  readonly sectionLabel?: string | undefined;
  readonly subtitle?: string | undefined;
  readonly actions?: ReactNode | undefined;
}

export function PageHeader({
  title,
  sectionLabel = "Meu escritório",
  subtitle,
  actions,
}: PageHeaderProps): ReactElement {
  return (
    <div className="page-heading page-header-responsive min-w-0">
      <div className="w-full min-w-0 lg:w-auto lg:flex-1">
        <div className="breadcrumb">
          {sectionLabel} <span>/</span> {title}
        </div>
        <h1>{title}</h1>
        {subtitle !== undefined && subtitle.length > 0 && (
          <p className="page-subtitle">{subtitle}</p>
        )}
      </div>
      {actions !== undefined && (
        <div className="flex w-full min-w-0 flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center lg:w-auto lg:shrink-0 [&>button]:w-full sm:[&>button]:w-auto [&>div]:flex [&>div]:w-full [&>div]:flex-col [&>div]:gap-2 sm:[&>div]:w-auto sm:[&>div]:flex-row sm:[&>div]:flex-wrap [&>div>button]:w-full sm:[&>div>button]:w-auto">
          {actions}
        </div>
      )}
    </div>
  );
}
