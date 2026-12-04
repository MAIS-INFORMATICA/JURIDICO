import { SILVA_CLIENTS_BANKING } from "@/features/clientes/fixtures-silva";
import { SILVA_CLIENTS_PREV } from "@/features/clientes/fixtures-silva-prev";
import { TOCANTINS_CLIENTS } from "@/features/clientes/fixtures-tocantins";
import type { ClientProfile } from "@/features/clientes/types";
import type { DemoOfficeId } from "@/features/shared/types";

export const INITIAL_CLIENTS: ReadonlyArray<ClientProfile> = [
  ...SILVA_CLIENTS_BANKING,
  ...SILVA_CLIENTS_PREV,
  ...TOCANTINS_CLIENTS,
];

export function filterClientsByOffice(
  clients: ReadonlyArray<ClientProfile>,
  officeId: DemoOfficeId,
): Array<ClientProfile> {
  return clients.filter((client) => client.officeId === officeId);
}

export function findClientById(
  clients: ReadonlyArray<ClientProfile>,
  clientId: string,
): ClientProfile | undefined {
  return clients.find((client) => client.id === clientId);
}
