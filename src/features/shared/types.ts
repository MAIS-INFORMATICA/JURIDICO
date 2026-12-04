export type AreaJuridica = "Direito bancário" | "Direito previdenciário";

export type ScreenViewState = "normal" | "loading" | "empty" | "error";

export type DemoOfficeId = "silva-associados" | "nucleo-tocantins";

export type DemoRole = "Administrador" | "Advogado" | "Estagiário";

export interface DemoOffice {
  readonly id: DemoOfficeId;
  readonly name: string;
  readonly city: string;
  readonly oabSection: string;
  readonly primaryArea: AreaJuridica;
  readonly description: string;
}

export interface DemoRoleOption {
  readonly role: DemoRole;
  readonly summary: string;
}
