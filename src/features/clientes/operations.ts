import type { ClientFormValues } from "@/features/clientes/types";
import type { DemoOfficeId, DemoRole } from "@/features/shared/types";
import type { SessionContext } from "@/features/acesso/types";
import { authorizeCollectionAction } from "@/features/acesso/policy";
import { clientRepository } from "@/features/clientes/client-repository";

export interface ClientSession {
  readonly session: SessionContext;
  readonly clientId: string;
}

// Cria um cliente validando a sessão e atribuindo o escritório da sessão
export function createClientWithSession(
  session: SessionContext | null,
  values: ClientFormValues,
): { ok: true; clientId: string } | { ok: false; reason: string } {
  // 1. Valida a sessão e a ação "create" no nível de coleção
  const collectionDecision = authorizeCollectionAction(session, "create");
  if (!collectionDecision.allowed || session === null) {
    return { ok: false, reason: collectionDecision.reason ?? "session_missing" };
  }
  
  // 2. O session é garantidamente válido e o role tem permissão de create
  // (o authorizeCollectionAction acima já valida tudo)
  
  // 3. Cria o cliente
  const result = clientRepository.create(session, values);
  if (!result.ok) {
    return { ok: false, reason: result.reason };
  }
  
  return { ok: true, clientId: result.data.id };
}

// Busca um cliente pelo ID, verificando que a sessão pertence ao mesmo escritório
export function getClientByIdWithSession(
  session: SessionContext | null,
  clientId: string,
): { ok: true; clientId: string; officeId: DemoOfficeId } | { ok: false; reason: string } {
  // 1. Busca cliente via repositório (valida sessão e escritório)
  const result = clientRepository.getById(session, clientId);
  if (!result.ok) {
    return { ok: false, reason: result.reason };
  }
  
  return { ok: true, clientId: result.data.id, officeId: result.data.officeId };
}

// Verifica se um cliente existe e pertence ao escritório dado
export function assertClientInOffice(
  session: SessionContext | null,
  clientId: string,
): { ok: true; officeId: DemoOfficeId } | { ok: false; reason: string } {
  return getClientByIdWithSession(session, clientId);
}
