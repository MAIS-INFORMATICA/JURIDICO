import { describe, expect, it } from "vitest";
import { clientRepository } from "@/features/clientes/client-repository";
import type { SessionContext } from "@/features/acesso/types";
import type { DemoOfficeId, DemoRole } from "@/features/shared/types";

// Mock de sessão para testes
function mockSession(
  officeId: DemoOfficeId,
  role: DemoRole = "Administrador",
  revoked = false,
): SessionContext {
  return {
    userId: `usr-${officeId}`,
    officeId,
    role,
    revoked,
    isGlobalAdmin: false,
  };
}

describe("Client Repository", () => {
  describe("create", () => {
    it("cria cliente no escritório da sessão", () => {
      const session = mockSession("silva-associados", "Advogado");
      const result = clientRepository.create(session, {
        name: "Teste Cliente",
        personType: "Pessoa Física",
        maskedDocument: "***.***.***-**",
        rgOrIe: "RG 12345",
        birthOrFoundationDate: "01/01/1980",
        maritalStatus: "Solteiro(a)",
        professionOrSegment: "Profissão",
        email: "teste@teste.com",
        phone: "(11) 99999-9999",
        whatsapp: "(11) 99999-9999",
        city: "São Paulo",
        address: "Rua Teste, 123",
        originChannel: "Indicação",
        area: "Direito bancário",
        status: "Ativo",
        powerOfAttorneyStatus: "Assinada",
        responsible: "Dra. Teste",
        notes: "Teste",
      });

      expect(result.ok).toBe(true);
      if (result.ok) {
        expect(result.data.officeId).toBe("silva-associados");
        expect(result.data.name).toBe("Teste Cliente");
      }
    });

    it("susa criação com sessão revogada", () => {
      const session = mockSession("silva-associados", "Administrador", true);
      const result = clientRepository.create(session, {
        name: "Teste",
        personType: "Pessoa Física",
        maskedDocument: "***.***.***-**",
        rgOrIe: "RG 12345",
        birthOrFoundationDate: "01/01/1980",
        maritalStatus: "Solteiro(a)",
        professionOrSegment: "Profissão",
        email: "teste@teste.com",
        phone: "(11) 99999-9999",
        whatsapp: "(11) 99999-9999",
        city: "São Paulo",
        address: "Rua Teste, 123",
        originChannel: "Indicação",
        area: "Direito bancário",
        status: "Ativo",
        powerOfAttorneyStatus: "Assinada",
        responsible: "Dra. Teste",
        notes: "",
      });

      expect(result.ok).toBe(false);
      expect(result.reason).toBe("session_revoked");
    });
  });

  describe("getById", () => {
    it("busca cliente pelo ID", () => {
      const session = mockSession("silva-associados", "Advogado");

      // Primeiro cria um cliente
      const createResult = clientRepository.create(session, {
        name: "Cliente Get-Teste",
        personType: "Pessoa Física",
        maskedDocument: "***.***.***-**",
        rgOrIe: "RG 12345",
        birthOrFoundationDate: "01/01/1980",
        maritalStatus: "Solteiro(a)",
        professionOrSegment: "Profissão",
        email: "teste@teste.com",
        phone: "(11) 99999-9999",
        whatsapp: "(11) 99999-9999",
        city: "São Paulo",
        address: "Rua Teste, 123",
        originChannel: "Indicação",
        area: "Direito bancário",
        status: "Ativo",
        powerOfAttorneyStatus: "Assinada",
        responsible: "Dra. Teste",
        notes: "",
      });

      if (createResult.ok) {
        const getResult = clientRepository.getById(session, createResult.data.id);
        expect(getResult.ok).toBe(true);
      }
    });

    it("nega acesso a cliente de outro escritório", () => {
      const silvaSession = mockSession("silva-associados", "Advogado");
      const tocantinsSession = mockSession("nucleo-tocantins", "Advogado");

      // Cria cliente no escritório Silva
      const createResult = clientRepository.create(silvaSession, {
        name: "Cliente Cross-Teste",
        personType: "Pessoa Física",
        maskedDocument: "***.***.***-**",
        rgOrIe: "RG 12345",
        birthOrFoundationDate: "01/01/1980",
        maritalStatus: "Solteiro(a)",
        professionOrSegment: "Profissão",
        email: "teste@teste.com",
        phone: "(11) 99999-9999",
        whatsapp: "(11) 99999-9999",
        city: "São Paulo",
        address: "Rua Teste, 123",
        originChannel: "Indicação",
        area: "Direito bancário",
        status: "Ativo",
        powerOfAttorneyStatus: "Assinada",
        responsible: "Dra. Teste",
        notes: "",
      });

      if (createResult.ok) {
        // Tenta buscar com sessão do Tocantins
        const getResult = clientRepository.getById(tocantinsSession, createResult.data.id);
        expect(getResult.ok).toBe(false);
        expect(getResult.reason).toBe("cross_office_forbidden");
      }
    });

    it("requer sessão válida", () => {
      const result = clientRepository.getById(null, "cli-1");
      expect(result.ok).toBe(false);
      expect(result.reason).toBe("session_missing");
    });
  });

  describe("list", () => {
    it("lista clientes do escritório da sessão", () => {
      const session = mockSession("silva-associados", "Advogado");
      const result = clientRepository.search(session, "");

      expect(result.ok).toBe(true);
      if (result.ok) {
        // Todos os clientes retornados devem pertencer ao escritório da sessão
        result.data.forEach((client) => {
          expect(client.officeId).toBe("silva-associados");
        });
      }
    });

    it("retorna erro com sessão inválida", () => {
      const result = clientRepository.search(null, "");
      expect(result.ok).toBe(false);
      expect(result.reason).toBe("session_missing");
    });
  });
});
