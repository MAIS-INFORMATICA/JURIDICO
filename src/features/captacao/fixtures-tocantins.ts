import type { LeadCaptacao } from "@/features/captacao/types";

export const TOCANTINS_CAPTACAO_LEADS: ReadonlyArray<LeadCaptacao> = [
  {
    id: "lead-nt-1",
    officeId: "nucleo-tocantins",
    name: "Valdete Ferreira dos Santos",
    phone: "(63) 99000-5566",
<<<<<<< HEAD
    email: "valdete.santos@exemplo.test",
    whatsapp: "(63) 99000-5566 · Manhã",
    maskedDocument: "***.321.480-**",
    city: "Palmas/TO",
=======
>>>>>>> feat/estrutura-e-telas-front
    subject: "Benefício por incapacidade temporária",
    summary:
      "Atendimento fictício após indeferimento administrativo, com necessidade de junta médica e laudo complementar.",
    area: "Direito previdenciário",
    channel: "Atendimento presencial",
    stage: "Novo contato",
<<<<<<< HEAD
    urgency: "Alta",
    referredBy: "Atendimento balcão Palmas",
    estimatedValue: 21_200,
    createdAtLabel: "Hoje, 10:15",
    nextFollowUpLabel: "Hoje · 17:00",
    responsible: "Dr. Lucas Andrade",
    feeModel: "Êxito (%)",
    feeProposalNote: "30% sobre atrasados judiciais e 2 salários após concessão.",
=======
    estimatedValue: 21_200,
    createdAtLabel: "Hoje, 10:15",
    responsible: "Dr. Lucas Andrade",
>>>>>>> feat/estrutura-e-telas-front
    checklist: [
      { id: "chk-1", label: "Coletar carta de indeferimento fictícia", done: true },
      { id: "chk-2", label: "Organizar atestados recentes", done: false },
      { id: "chk-3", label: "Agendar entrevista de triagem", done: false },
    ],
<<<<<<< HEAD
    notesHistory: [
      {
        id: "note-nt-1",
        dateLabel: "Hoje, 10:25",
        author: "Dr. Lucas Andrade",
        text: "Indeferimento ocorreu há 12 dias; prioridade alta para prazo de recurso.",
      },
    ],
=======
>>>>>>> feat/estrutura-e-telas-front
  },
  {
    id: "lead-nt-2",
    officeId: "nucleo-tocantins",
    name: "Sebastião Ribeiro Costa",
    phone: "(63) 99000-6677",
<<<<<<< HEAD
    email: "sebastiao.costa@exemplo.test",
    whatsapp: "(63) 99000-6677 · Tarde",
    maskedDocument: "***.654.210-**",
    city: "Porto Nacional/TO",
=======
>>>>>>> feat/estrutura-e-telas-front
    subject: "Aposentadoria rural por idade",
    summary:
      "Simulação de segurado especial com documentação de bloco de produtor e declarações sindicais antigas.",
    area: "Direito previdenciário",
    channel: "Indicação",
    stage: "Triagem",
<<<<<<< HEAD
    urgency: "Média",
    referredBy: "Sindicato Rural de Porto Nacional",
    estimatedValue: 36_800,
    createdAtLabel: "Ontem, 14:10",
    nextFollowUpLabel: "11/12/2026 · 09:30",
    responsible: "Dra. Beatriz Nogueira",
    feeModel: "Êxito (%)",
    feeProposalNote: "30% sobre parcelas vencidas após implantação do benefício.",
=======
    estimatedValue: 36_800,
    createdAtLabel: "Ontem, 14:10",
    responsible: "Dra. Beatriz Nogueira",
>>>>>>> feat/estrutura-e-telas-front
    checklist: [
      { id: "chk-1", label: "Conferir autodeclaração rural fictícia", done: true },
      { id: "chk-2", label: "Listar testemunhas do núcleo familiar", done: true },
      { id: "chk-3", label: "Preparar requerimento administrativo", done: false },
    ],
<<<<<<< HEAD
    notesHistory: [
      {
        id: "note-nt-2",
        dateLabel: "Ontem, 15:00",
        author: "Dra. Beatriz Nogueira",
        text: "Notas fiscais de produtor conferidas desde 2014.",
      },
=======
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
>>>>>>> feat/estrutura-e-telas-front
    ],
  },
];
