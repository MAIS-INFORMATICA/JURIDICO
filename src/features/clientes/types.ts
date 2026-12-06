import type { AreaJuridica, DemoOfficeId } from "@/features/shared/types";

export type ClientStatus = "Ativo" | "Em triagem" | "Inativo";

export type ClientPersonType = "Pessoa Física" | "Pessoa Jurídica";

export type ClientMaritalStatus =
  | "Solteiro(a)"
  | "Casado(a)"
  | "Divorciado(a)"
  | "Viúvo(a)"
  | "União estável"
  | "Não aplicável";

export type PowerOfAttorneyStatus = "Assinada" | "Pendente" | "Em revisão";

export interface ClientDocumentCheck {
  readonly id: string;
  readonly label: string;
  readonly checked: boolean;
}

export interface ClientProfile {
  readonly id: string;
  readonly officeId: DemoOfficeId;
  readonly name: string;
  readonly personType: ClientPersonType;
  readonly maskedDocument: string;
  readonly rgOrIe: string;
  readonly birthOrFoundationDate: string;
  readonly maritalStatus: ClientMaritalStatus;
  readonly professionOrSegment: string;
  readonly email: string;
  readonly phone: string;
  readonly whatsapp: string;
  readonly city: string;
  readonly address: string;
  readonly cep?: string;
  readonly originChannel: string;
  readonly area: AreaJuridica;
  readonly status: ClientStatus;
  readonly powerOfAttorneyStatus: PowerOfAttorneyStatus;
  readonly responsible: string;
  readonly linkedProcesses: ReadonlyArray<string>;
  readonly documentsChecklist: ReadonlyArray<ClientDocumentCheck>;
  readonly notes: string;
}

export interface ClientFilters {
  readonly search: string;
  readonly area: "all" | AreaJuridica;
  readonly status: "all" | ClientStatus;
  readonly powerOfAttorneyStatus: "all" | PowerOfAttorneyStatus;
}

export interface ClientFormValues {
  readonly name: string;
  readonly personType: ClientPersonType;
  readonly maskedDocument: string;
  readonly rgOrIe: string;
  readonly birthOrFoundationDate: string;
  readonly maritalStatus: ClientMaritalStatus;
  readonly professionOrSegment: string;
  readonly email: string;
  readonly phone: string;
  readonly whatsapp: string;
  readonly city: string;
  readonly address: string;
  readonly cep?: string;
  readonly originChannel: string;
  readonly area: AreaJuridica;
  readonly status: ClientStatus;
  readonly powerOfAttorneyStatus: PowerOfAttorneyStatus;
  readonly responsible: string;
  readonly notes: string;
}
