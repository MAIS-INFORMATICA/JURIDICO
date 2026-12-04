import type { ReactElement } from "react";
export function PageTitle({ title }: Readonly<{ title: string }>): ReactElement {
  return (
    <div className="page-heading">
      <div>
        <div className="breadcrumb">
          Meu escritório <span>/</span> {title}
        </div>
        <h1>{title}</h1>
      </div>
    </div>
  );
}
