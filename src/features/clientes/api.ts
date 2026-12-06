import { createClientWithSession, getClientByIdWithSession } from "@/features/clientes/operations";
import { clientRepository } from "@/features/clientes/client-repository";
import type { ClientFormValues, ClientProfile } from "@/features/clientes/types";
import type { SessionContext } from "@/features/acesso/types";

// Função de criação de cliente
export function createClient(
  session: SessionContext | null,
  values: ClientFormValues,
): { ok: true; clientId: string; client: ClientProfile } | { ok: false; reason: string } {
  if (!session) {
    return { ok: false, reason: "session_missing" };
  }
  if (session.revoked) {
    return { ok: false, reason: "session_revoked" };
  }
  if (session.isGlobalAdmin) {
    return { ok: false, reason: "global_admin_blocked" };
  }

  const result = createClientWithSession(session, values);
  if (!result.ok) {
    return { ok: false, reason: result.reason };
  }

  const clientResult = clientRepository.search(session, "");
  if (!clientResult.ok) {
    return { ok: false, reason: clientResult.reason };
  }

  return { ok: true, clientId: result.clientId, client: clientResult.data[0] };
}

// Função para buscar cliente pelo ID
export function getClient(
  session: SessionContext | null,
  clientId: string,
): { ok: true; client: ClientProfile; officeId: string } | { ok: false; reason: string } {
  if (!session) {
    return { ok: false, reason: "session_missing" };
  }
  const result = getClientByIdWithSession(session, clientId);
  if (!result.ok) {
    return { ok: false, reason: result.reason };
  }

  const clientResult = clientRepository.search(session, "");
  if (!clientResult.ok) {
    return { ok: false, reason: clientResult.reason };
  }

  return { ok: true, client: clientResult.data[0], officeId: session.officeId };
}

// Função para listar clientes
export function listClients(
  session: SessionContext | null,
):
  | { ok: true; clients: ReadonlyArray<ClientProfile>; officeId: string }
  | { ok: false; reason: string } {
  if (!session) {
    return { ok: false, reason: "session_missing" };
  }

  const result = clientRepository.search(session, "");
  if (!result.ok) {
    return { ok: false, reason: result.reason };
  }

  return { ok: true, clients: result.data, officeId: session.officeId };
}
