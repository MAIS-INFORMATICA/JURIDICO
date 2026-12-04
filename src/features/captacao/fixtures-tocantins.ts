import type { LeadCaptacao } from "@/features/captacao/types";

export const TOCANTINS_CAPTACAO_LEADS: ReadonlyArray<LeadCaptacao> = [
  {
    id: "lead-nt-1",
    officeId: "nucleo-tocantins",
    name: "Valdete Ferreira dos Santos",
    phone: "(63) 99000-5566",
    subject: "Benefício por incapacidade temporária",
    summary:
      "Atendimento fictício após indeferimento administrativo, com necessidade de junta médica e laudo complementar.",
    area: "Direito previdenciário",
    channel: "Atendimento presencial",
    stage: "Novo contato",
    estimatedValue: 21_200,
    createdAtLabel: "Hoje, 10:15",
    responsible: "Dr. Lucas Andrade",
    checklist: [
      { id: "chk-1", label: "Coletar carta de indeferimento fictícia", done: true },
      { id: "chk-2", label: "Organizar atestados recentes", done: false },
      { id: "chk-3", label: "Agendar entrevista de triagem", done: false },
    ],
  },
  {
    id: "lead-nt-2",
    officeId: "nucleo-tocantins",
    name: "Sebastião Ribeiro Costa",
    phone: "(63) 99000-6677",
    subject: "Aposentadoria rural por idade",
    summary:
      "Simulação de segurado especial com documentação de bloco de produtor e declarações sindicais antigas.",
    area: "Direito previdenciário",
    channel: "Indicação",
    stage: "Triagem",
    estimatedValue: 36_800,
    createdAtLabel: "Ontem, 14:10",
    responsible: "Dra. Beatriz Nogueira",
    checklist: [
      { id: "chk-1", label: "Conferir autodeclaração rural fictícia", done: true },
      { id: "chk-2", label: "Listar testemunhas do núcleo familiar", done: true },
      { id: "chk-3", label: "Preparar requerimento administrativo", done: false },
    ],
  },
  {
    id: "lead-nt-3",
    officeId: "nucleo-tocantins",
    name: "Cláudia Regina Tavares",
    phone: "(63) 99000-7788",
    subject: "Pensão por morte e dependência",
    summary:
      "Lead fictício buscando comprovação de união estável e análise de retroativos administrativos.",
    area: "Direito previdenciário",
    channel: "Site institucional",
    stage: "Proposta",
    estimatedValue: 29_500,
    createdAtLabel: "Há 3 dias",
    responsible: "Dr. Lucas Andrade",
    checklist: [
      { id: "chk-1", label: "Reunir comprovantes de residência", done: true },
      { id: "chk-2", label: "Conferir certidões em simulação", done: true },
      { id: "chk-3", label: "Apresentar proposta de atuação", done: true },
    ],
  },
  {
    id: "lead-nt-4",
    officeId: "nucleo-tocantins",
    name: "Marcos Paulo Azevedo",
    phone: "(63) 99000-8899",
    subject: "Contestação de débito bancário não reconhecido",
    summary:
      "Lead demonstrativo envolvendo débito automático após contratação de benefício previdenciário.",
    area: "Direito bancário",
    channel: "Parceria",
    stage: "Convertido",
    estimatedValue: 12_700,
    createdAtLabel: "Há 5 dias",
    responsible: "Dra. Beatriz Nogueira",
    checklist: [
      { id: "chk-1", label: "Extrato de benefício analisado", done: true },
      { id: "chk-2", label: "Protocolo de contestação registrado", done: true },
      { id: "chk-3", label: "Cliente integrado ao cadastro fictício", done: true },
    ],
  },
];
