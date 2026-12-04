import type { AreaJuridica, DemoOfficeId } from "@/features/shared/types";

export type ClientStatus = "Ativo" | "Em triagem" | "Inativo";

export type ClientPersonType = "Pessoa Física" | "Pessoa Jurídica";

export interface ClientProfile {
  readonly id: string;
  readonly officeId: DemoOfficeId;
  readonly name: string;
  readonly personType: ClientPersonType;
  readonly maskedDocument: string;
  readonly email: string;
  readonly phone: string;
  readonly city: string;
  readonly area: AreaJuridica;
  readonly status: ClientStatus;
  readonly responsible: string;
  readonly linkedProcesses: ReadonlyArray<string>;
  readonly notes: string;
}

export interface ClientFilters {
  readonly search: string;
  readonly area: "all" | AreaJuridica;
  readonly status: "all" | ClientStatus;
}

export interface ClientFormValues {
  readonly name: string;
  readonly personType: ClientPersonType;
  readonly maskedDocument: string;
  readonly email: string;
  readonly phone: string;
  readonly city: string;
  readonly area: AreaJuridica;
  readonly status: ClientStatus;
  readonly responsible: string;
  readonly notes: string;
}
