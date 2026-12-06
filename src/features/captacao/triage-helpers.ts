import type { CaptacaoEtapa, CaptacaoUrgencia } from "@/features/captacao/types";
import type { AreaJuridica, DemoOfficeId } from "@/features/shared/types";

export const TRIAGE_CONFIRMATION_PREFIX =
  "Sugestão automática por regra — requer confirmação humana";

export interface ResponsibleRuleMatch {
  readonly responsible: string;
  readonly reason: string;
}

export function suggestResponsibleByRule(
  officeId: DemoOfficeId,
  area: AreaJuridica,
  normalizedSubject: string,
): ResponsibleRuleMatch {
  if (officeId === "silva-associados") {
    if (area === "Direito previdenciário") {
      return {
        responsible: "Dra. Camila Duarte",
        reason: "atendimento previdenciário no escritório Silva & Associados",
      };
    }
    if (
      normalizedSubject.includes("tarifa") ||
      normalizedSubject.includes("juridica") ||
      normalizedSubject.includes("cartao")
    ) {
      return {
        responsible: "Dr. Rafael Monteiro",
        reason: "carteira de tarifas empresariais e cartão RMC no escritório Silva & Associados",
      };
    }
    return {
      responsible: "Dra. Camila Duarte",
      reason: "triagem inicial de contencioso bancário no escritório Silva & Associados",
    };
  }

  if (area === "Direito bancário") {
    return {
      responsible: "Dra. Beatriz Nogueira",
      reason: "demandas bancárias correlatas no Núcleo Previdenciário Tocantins",
    };
  }
  if (normalizedSubject.includes("rural") || normalizedSubject.includes("aposentadoria")) {
    return {
      responsible: "Dra. Beatriz Nogueira",
      reason: "aposentadorias rurais e especiais no Núcleo Previdenciário Tocantins",
    };
  }
  return {
    responsible: "Dr. Lucas Andrade",
    reason: "benefícios por incapacidade e pensões no Núcleo Previdenciário Tocantins",
  };
}

export function suggestNextActionByStage(stage: CaptacaoEtapa, area: AreaJuridica): string {
  if (stage === "Novo contato") {
    return area === "Direito previdenciário"
      ? "Conferir documentos do INSS e agendar entrevista de triagem"
      : "Solicitar contrato e extratos bancários para análise preliminar";
  }
  if (stage === "Triagem") {
    return "Concluir checklist documental e emitir parecer de viabilidade";
  }
  if (stage === "Proposta") {
    return "Revisar proposta de honorários e confirmar aceite com o interessado";
  }
  return "Acompanhar integração no cadastro de clientes e abertura do processo";
}

export function urgencyWeight(urgency: CaptacaoUrgencia): number {
  if (urgency === "Alta") {
    return 3;
  }
  if (urgency === "Média") {
    return 2;
  }
  return 1;
}
