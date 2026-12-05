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
    <div className="page-heading min-w-0 flex-wrap">
      <div className="w-full min-w-0 md:w-auto md:min-w-[220px] md:flex-1">
        <div className="breadcrumb break-words">
          {sectionLabel} <span>/</span> {title}
        </div>
        <h1 className="break-words">{title}</h1>
        {subtitle !== undefined && subtitle.length > 0 && (
          <p className="page-subtitle break-words">{subtitle}</p>
        )}
      </div>
      {actions !== undefined && (
        <div className="flex w-full min-w-0 flex-wrap items-center gap-2 md:w-auto md:shrink-0 [&>button]:w-full sm:[&>button]:w-auto [&>div]:w-full [&>div]:flex-wrap sm:[&>div]:w-auto [&>div>button]:flex-1 sm:[&>div>button]:flex-none [&_button]:max-w-full">
          {actions}
        </div>
      )}
    </div>
  );
}
