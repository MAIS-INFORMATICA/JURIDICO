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
    <div className="page-heading">
      <div>
        <div className="breadcrumb">
          {sectionLabel} <span>/</span> {title}
        </div>
        <h1>{title}</h1>
        {subtitle !== undefined && subtitle.length > 0 && (
          <p className="page-subtitle">{subtitle}</p>
        )}
      </div>
      {actions !== undefined && <div className="flex flex-wrap items-center gap-2">{actions}</div>}
    </div>
  );
}
