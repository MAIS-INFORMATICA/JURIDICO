import { SILVA_CLIENTS_BANKING } from "@/features/clientes/fixtures-silva";
<<<<<<< HEAD
import { SILVA_CLIENTS_BANKING_EXTRA } from "@/features/clientes/fixtures-silva-bancario-b";
import { SILVA_CLIENTS_PREV } from "@/features/clientes/fixtures-silva-prev";
import { SILVA_CLIENTS_PREV_EXTRA } from "@/features/clientes/fixtures-silva-prev-b";
import { TOCANTINS_CLIENTS } from "@/features/clientes/fixtures-tocantins";
import { TOCANTINS_CLIENTS_EXTRA } from "@/features/clientes/fixtures-tocantins-b";
=======
import { SILVA_CLIENTS_PREV } from "@/features/clientes/fixtures-silva-prev";
import { TOCANTINS_CLIENTS } from "@/features/clientes/fixtures-tocantins";
>>>>>>> feat/estrutura-e-telas-front
import type { ClientProfile } from "@/features/clientes/types";
import type { DemoOfficeId } from "@/features/shared/types";

export const INITIAL_CLIENTS: ReadonlyArray<ClientProfile> = [
  ...SILVA_CLIENTS_BANKING,
<<<<<<< HEAD
  ...SILVA_CLIENTS_BANKING_EXTRA,
  ...SILVA_CLIENTS_PREV,
  ...SILVA_CLIENTS_PREV_EXTRA,
  ...TOCANTINS_CLIENTS,
  ...TOCANTINS_CLIENTS_EXTRA,
=======
  ...SILVA_CLIENTS_PREV,
  ...TOCANTINS_CLIENTS,
>>>>>>> feat/estrutura-e-telas-front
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
