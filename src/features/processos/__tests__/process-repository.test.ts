import { describe, expect, it } from "vitest";
import { processRepository } from "@/features/processos/process-repository";
import { clientRepository } from "@/features/clientes/client-repository";
import type { SessionContext } from "@/features/acesso/types";

// Mock de sessão para testes
function mockSession(officeId: string, role: string = "Administrador", revoked = false): SessionContext {
  return {
    userId: `usr-${officeId}`,
    officeId: officeId as any,
    role: role as any,
    revoked,
    isGlobalAdmin: false,
  };
}

describe("Process Repository", () => {
  describe("create", () => {
    it("cria processo vinculado a cliente do mesmo escritório", () => {
      const session = mockSession("silva-associados", "Advogado");
      
      // Primeiro cria um cliente
      const clientResult = clientRepository.create(session, {
        name: "Processo Teste Cliente",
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
      
      if (clientResult.ok) {
        const processResult = processRepository.create(session, {
          cnjNumber: "1000001-12.2026.8.26.0100",
          clientId: clientResult.data.id,
          clientName: "Processo Teste Cliente",
          opposingParty: "Banco Teste S.A.",
          area: "Direito bancário",
          subject: "Teste de vínculo",
          proceduralClass: "Procedimento Comum Cível",
          court: "12ª Vara Cível · SP",
          courtSystem: "e-SAJ",
          instance: "1º Grau",
          caseValueBrl: 10000,
          distributionDate: "01/01/2026",
          priority: "Normal",
          secretJustice: false,
          lastMovement: "Distribuição",
          phase: "Inicial",
          status: "Em andamento",
          responsible: "Dra. Teste",
        }, clientResult.data.officeId);
        
        expect(processResult.ok).toBe(true);
      }
    });

    it("nega criação com cliente de outro escritório", () => {
      const silvaSession = mockSession("silva-associados", "Advogado");
      const tocantinsSession = mockSession("nucleo-tocantins", "Advogado");
      
      // Cria cliente no escritório Silva
      const clientResult = clientRepository.create(silvaSession, {
        name: "Cliente Cross-Processo",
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
      
      if (clientResult.ok) {
        // Tenta criar processo com sessão do Tocantins, mas cliente do Silva
        const processResult = processRepository.create(
          tocantinsSession,
          {
            cnjNumber: "1000002-12.2026.8.26.0100",
            clientId: clientResult.data.id,
            clientName: "Cliente Cross-Processo",
            opposingParty: "Banco Teste S.A.",
            area: "Direito bancário",
            subject: "Teste",
            proceduralClass: "Teste",
            court: "Teste",
            courtSystem: "e-SAJ",
            instance: "1º Grau",
            caseValueBrl: 10000,
            distributionDate: "01/01/2026",
            priority: "Normal",
            secretJustice: false,
            lastMovement: "Teste",
            phase: "Inicial",
            status: "Em andamento",
            responsible: "Dra. Teste",
          },
          clientResult.data.officeId
        );
        
        expect(processResult.ok).toBe(false);
        expect(processResult.reason).toBe("cross_office_forbidden");
      }
    });
  });

  describe("getById", () => {
    it("busca processo pelo ID com validação de escritório", () => {
      const session = mockSession("silva-associados", "Advogado");
      
      // Cria um processo no escritório Silva
      const clientResult = clientRepository.create(session, {
        name: "Cliente Processo Teste",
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
      
      if (clientResult.ok) {
        const processResult = processRepository.create(session, {
          cnjNumber: "1000001-12.2026.8.26.0100",
          clientId: clientResult.data.id,
          clientName: "Cliente Processo Teste",
          opposingParty: "Banco Teste S.A.",
          area: "Direito bancário",
          subject: "Teste de vínculo",
          proceduralClass: "Procedimento Comum Cível",
          court: "12ª Vara Cível · SP",
          courtSystem: "e-SAJ",
          instance: "1º Grau",
          caseValueBrl: 10000,
          distributionDate: "01/01/2026",
          priority: "Normal",
          secretJustice: false,
          lastMovement: "Distribuição",
          phase: "Inicial",
          status: "Em andamento",
          responsible: "Dra. Teste",
        }, clientResult.data.officeId);
        
        if (processResult.ok) {
          const result = processRepository.getById(session, processResult.data.id);
          
          if (result.ok) {
            expect(result.process.id).toBe(processResult.data.id);
            expect(result.clientId).toBe(clientResult.data.id);
            expect(result.officeId).toBe("silva-associados");
          }
        }
      }
    });

    it("nega acesso a processo de outro escritório", () => {
      const silvaSession = mockSession("silva-associados", "Advogado");
      const tocantinsSession = mockSession("nucleo-tocantins", "Advogado");
      
      // Cria cliente e processo no escritório Silva
      const clientResult = clientRepository.create(silvaSession, {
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
      
      if (clientResult.ok) {
        const processResult = processRepository.create(
          silvaSession,
          {
            cnjNumber: "1000002-12.2026.8.26.0100",
            clientId: clientResult.data.id,
            clientName: "Cliente Cross-Teste",
            opposingParty: "Banco Teste S.A.",
            area: "Direito bancário",
            subject: "Teste",
            proceduralClass: "Teste",
            court: "Teste",
            courtSystem: "e-SAJ",
            instance: "1º Grau",
            caseValueBrl: 10000,
            distributionDate: "01/01/2026",
            priority: "Normal",
            secretJustice: false,
            lastMovement: "Teste",
            phase: "Inicial",
            status: "Em andamento",
            responsible: "Dra. Teste",
          },
          clientResult.data.officeId
        );
        
        if (processResult.ok) {
          // Tenta buscar processo do Silva com sessão do Tocantins
          const result = processRepository.getById(tocantinsSession, processResult.data.id);
          
          expect(result.ok).toBe(false);
          expect(result.reason).toBe("cross_office_forbidden");
        }
      }
    });
  });

  describe("list", () => {
    it("lista processos do escritório da sessão", () => {
      const session = mockSession("silva-associados", "Advogado");
      const result = processRepository.list(session);
      
      expect(result.ok).toBe(true);
      if (result.ok) {
        // Todos os processos retornados devem pertencer ao escritório da sessão
        result.data.forEach(process => {
          expect(process.officeId).toBe("silva-associados");
        });
      }
    });

    it("retorna erro com sessão inválida", () => {
      const result = processRepository.list(null);
      expect(result.ok).toBe(false);
      expect(result.reason).toBe("session_missing");
    });
  });
});