import { describe, expect, it } from "vitest";
import { assertOfficeScope, authorizeCollectionAction, authorizeResourceAccess } from "@/features/acesso/policy";
import { createInMemoryScopedRepository } from "@/features/acesso/scoped-repository";
import type { ScopedRepositoryAdapter } from "@/features/acesso/scoped-repository";
import type { ActionKind, ScopedRecord, SessionContext } from "@/features/acesso/types";
import type { DemoOfficeId, DemoRole } from "@/features/shared/types";

const SEED: ReadonlyArray<ScopedRecord> = [
  { id: "silva-1", officeId: "silva-associados", label: "Contrato Silva Alpha" },
  { id: "tocantins-1", officeId: "nucleo-tocantins", label: "Contrato Tocantins Beta" },
];

const repo = (): ScopedRepositoryAdapter<ScopedRecord> => createInMemoryScopedRepository(SEED);

function sess(
  officeId: DemoOfficeId,
  role: DemoRole,
  opts?: { readonly revoked?: boolean; readonly isGlobalAdmin?: boolean },
): SessionContext {
  return {
    userId: `usr-${officeId}-${role.toLowerCase()}`,
    officeId,
    role,
    revoked: opts?.revoked ?? false,
    isGlobalAdmin: opts?.isGlobalAdmin ?? false,
  };
}

const silvaAdv = sess("silva-associados", "Advogado");
const tocAdv = sess("nucleo-tocantins", "Advogado");
const silvaEst = sess("silva-associados", "Estagiário");
const silvaAdm = sess("silva-associados", "Administrador");
const tocAdm = sess("nucleo-tocantins", "Administrador");
const revokedAdm = sess("silva-associados", "Administrador", { revoked: true });
const globalAdmin = sess("silva-associados", "Administrador", { isGlobalAdmin: true });

describe("P2 Matriz de Isolamento Multi-Tenant e Acesso", () => {
  it("01: silva-associados lê próprio ID e é negado em nucleo-tocantins", () => {
    const r = repo();
    expect(r.getById(silvaAdv, "silva-1").ok).toBe(true);
    expect(r.getById(silvaAdv, "tocantins-1").decision.reason).toBe("cross_office_forbidden");
  });
  it("02: nucleo-tocantins lê próprio ID e é negado em silva-associados", () => {
    const r = repo();
    expect(r.getById(tocAdv, "tocantins-1").ok).toBe(true);
    expect(r.getById(tocAdv, "silva-1").decision.reason).toBe("cross_office_forbidden");
  });
  it("03: busca retorna somente registros de silva-associados", () => {
    expect(repo().search(silvaEst, "Contrato").data?.map((item) => item.id)).toEqual(["silva-1"]);
  });
  it("04: busca retorna somente registros de nucleo-tocantins", () => {
    expect(repo().search(sess("nucleo-tocantins", "Estagiário"), "Contrato").data?.map((item) => item.id)).toEqual(["tocantins-1"]);
  });
  it("05: atualização no próprio escritório ignora untrustedOfficeId", () => {
    const res = repo().update(silvaAdv, "silva-1", { label: "Revisado", untrustedOfficeId: "nucleo-tocantins" });
    expect(res.ok).toBe(true);
    expect(res.data?.officeId).toBe("silva-associados");
  });
  it("06: atualização cruzada é negada bidirecionalmente sem alterar dados", () => {
    const r = repo();
    expect(r.update(silvaAdv, "tocantins-1", { label: "X" }).decision.reason).toBe("cross_office_forbidden");
    expect(r.update(tocAdv, "silva-1", { label: "Y" }).decision.reason).toBe("cross_office_forbidden");
    expect(r.getById(tocAdv, "tocantins-1").data?.label).toBe("Contrato Tocantins Beta");
  });
  it("07: criação ignora officeId forjado e untrustedOfficeId, gravando session.officeId", () => {
    const r = repo();
    const res = r.create(silvaAdv, { record: { id: "silva-2", officeId: "nucleo-tocantins", label: "Novo" }, untrustedOfficeId: "nucleo-tocantins" });
    expect(res.ok).toBe(true);
    expect(res.data?.officeId).toBe("silva-associados");
    expect(r.getById(tocAdm, "silva-2").ok).toBe(false);
  });
  it("08: criação com ID existente em outro escritório é bloqueada", () => {
    const res = repo().create(silvaAdv, { record: { id: "tocantins-1", officeId: "silva-associados", label: "Colisão" } });
    expect(res.decision.reason).toBe("cross_office_forbidden");
  });
  it("09: exportação retorna apenas registros do escritório do Administrador", () => {
    const r = repo();
    expect(r.exportRows(silvaAdm).data?.map((item) => item.officeId)).toEqual(["silva-associados"]);
    expect(r.exportRows(tocAdm).data?.map((item) => item.officeId)).toEqual(["nucleo-tocantins"]);
  });
  it("10: leitura e upload de arquivos são isolados entre escritórios", () => {
    const r = repo();
    expect(r.readFile(silvaAdv, "silva-1").data?.storageKey).toBe("silva-associados/silva-1/documento.pdf");
    expect(r.readFile(silvaAdv, "tocantins-1").decision.reason).toBe("cross_office_forbidden");
    expect(r.readFile(tocAdv, "silva-1").decision.reason).toBe("cross_office_forbidden");
    expect(authorizeResourceAccess(silvaAdv, "file:upload", "nucleo-tocantins").reason).toBe("cross_office_forbidden");
  });
  it("11: sessão nula é negada em repositório, policy e assertOfficeScope", () => {
    const r = repo();
    expect(r.getById(null, "silva-1").decision.reason).toBe("session_missing");
    expect(r.search(null, "Silva").decision.reason).toBe("session_missing");
    expect(r.exportRows(null).decision.reason).toBe("session_missing");
    expect(() => assertOfficeScope(null, "silva-associados")).toThrow(/session_missing/u);
  });
  it("12: sessão revogada é negada em leitura, busca, exportação, arquivo e assertOfficeScope", () => {
    const r = repo();
    expect(r.getById(revokedAdm, "silva-1").decision.reason).toBe("session_revoked");
    expect(r.search(revokedAdm, "").decision.reason).toBe("session_revoked");
    expect(r.exportRows(revokedAdm).decision.reason).toBe("session_revoked");
    expect(r.readFile(revokedAdm, "silva-1").decision.reason).toBe("session_revoked");
    expect(() => assertOfficeScope(revokedAdm, "silva-associados")).toThrow(/session_revoked/u);
  });
  it("13: Admin Global é bloqueado por padrão para conteúdo, arquivos e exportação", () => {
    const r = repo();
    expect(r.getById(globalAdmin, "silva-1").decision.reason).toBe("global_admin_blocked");
    expect(r.exportRows(globalAdmin).decision.reason).toBe("global_admin_blocked");
    expect(r.readFile(globalAdmin, "silva-1").decision.reason).toBe("global_admin_blocked");
    expect(authorizeResourceAccess(globalAdmin, "file:upload", "silva-associados").reason).toBe("global_admin_blocked");
    expect(() => assertOfficeScope(globalAdmin, "silva-associados")).toThrow(/global_admin_blocked/u);
  });
  it("14: Estagiário pode read e search, mas não export nem file:upload", () => {
    const r = repo();
    expect(r.getById(silvaEst, "silva-1").ok).toBe(true);
    expect(r.search(silvaEst, "Silva").ok).toBe(true);
    expect(r.exportRows(silvaEst).decision.reason).toBe("role_not_permitted");
    expect(authorizeResourceAccess(silvaEst, "file:upload", "silva-associados").reason).toBe("role_not_permitted");
  });
  it("15: Advogado pode read/search/create/update/file:read/file:upload, mas não export", () => {
    const r = repo();
    expect(authorizeResourceAccess(silvaAdv, "file:upload", "silva-associados").allowed).toBe(true);
    expect(r.readFile(silvaAdv, "silva-1").ok).toBe(true);
    expect(r.exportRows(silvaAdv).decision.reason).toBe("role_not_permitted");
  });
  it("16: Administrador executa todas as ações no próprio escritório e falha fora dele", () => {
    const actions: ReadonlyArray<ActionKind> = ["read", "search", "create", "update", "export", "file:read", "file:upload"];
    for (const action of actions) {
      expect(authorizeCollectionAction(silvaAdm, action).allowed).toBe(true);
      expect(authorizeResourceAccess(silvaAdm, action, "silva-associados").allowed).toBe(true);
    }
    expect(assertOfficeScope(silvaAdm, "silva-associados").officeId).toBe("silva-associados");
    expect(() => assertOfficeScope(silvaAdm, "nucleo-tocantins")).toThrow(/cross_office_forbidden/u);
  });
  it("17: trilha de auditoria registra decisões permitidas e negadas", () => {
    const r = repo();
    r.getById(silvaAdv, "silva-1");
    r.getById(silvaAdv, "tocantins-1");
    r.exportRows(silvaAdv);
    const trail = r.getAuditTrail();
    expect(trail).toHaveLength(3);
    expect(trail[0]?.allowed).toBe(true);
    expect(trail[1]?.reason).toBe("cross_office_forbidden");
    expect(trail[2]?.reason).toBe("role_not_permitted");
  });
});
