import { createContext, useContext, useMemo, useState } from "react";
import type { ReactElement, ReactNode } from "react";
import { DEFAULT_DEMO_OFFICE_ID, getDemoOfficeById } from "@/features/shared/office-demo";
import type { DemoOffice, DemoOfficeId, DemoRole } from "@/features/shared/types";

export interface DemoOfficeContextValue {
  readonly officeId: DemoOfficeId;
  readonly office: DemoOffice;
  readonly role: DemoRole;
  readonly setOfficeId: (officeId: DemoOfficeId) => void;
  readonly setRole: (role: DemoRole) => void;
}

export interface DemoOfficeProviderProps {
  readonly children: ReactNode;
  readonly initialOfficeId?: DemoOfficeId | undefined;
  readonly initialRole?: DemoRole | undefined;
}

const DEFAULT_DEMO_ROLE: DemoRole = "Administrador";

function noopOfficeChange(_officeId: DemoOfficeId): void {}

function noopRoleChange(_role: DemoRole): void {}

const FALLBACK_DEMO_OFFICE_CONTEXT: DemoOfficeContextValue = {
  officeId: DEFAULT_DEMO_OFFICE_ID,
  office: getDemoOfficeById(DEFAULT_DEMO_OFFICE_ID),
  role: DEFAULT_DEMO_ROLE,
  setOfficeId: noopOfficeChange,
  setRole: noopRoleChange,
};

const DemoOfficeContext = createContext<DemoOfficeContextValue | null>(null);

export function DemoOfficeProvider({
  children,
  initialOfficeId = DEFAULT_DEMO_OFFICE_ID,
  initialRole = DEFAULT_DEMO_ROLE,
}: DemoOfficeProviderProps): ReactElement {
  const [officeId, setOfficeId] = useState<DemoOfficeId>(initialOfficeId);
  const [role, setRole] = useState<DemoRole>(initialRole);

  const value = useMemo<DemoOfficeContextValue>(
    () => ({
      officeId,
      office: getDemoOfficeById(officeId),
      role,
      setOfficeId,
      setRole,
    }),
    [officeId, role],
  );

  return <DemoOfficeContext.Provider value={value}>{children}</DemoOfficeContext.Provider>;
}

export function useDemoOffice(): DemoOfficeContextValue {
  const context = useContext(DemoOfficeContext);
  if (context === null) {
    return FALLBACK_DEMO_OFFICE_CONTEXT;
  }
  return context;
}
