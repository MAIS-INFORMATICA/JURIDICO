<<<<<<< HEAD
import { SILVA_CAPTACAO_PRIMARY } from "@/features/captacao/fixtures-silva";
import { SILVA_CAPTACAO_EXTRA } from "@/features/captacao/fixtures-silva-extra";
import { TOCANTINS_CAPTACAO_LEADS } from "@/features/captacao/fixtures-tocantins";
import { TOCANTINS_CAPTACAO_EXTRA } from "@/features/captacao/fixtures-tocantins-extra";
import type { LeadCaptacao } from "@/features/captacao/types";

export const INITIAL_CAPTACAO_LEADS: ReadonlyArray<LeadCaptacao> = [
  ...SILVA_CAPTACAO_PRIMARY,
  ...SILVA_CAPTACAO_EXTRA,
  ...TOCANTINS_CAPTACAO_LEADS,
  ...TOCANTINS_CAPTACAO_EXTRA,
=======
import { TOCANTINS_CAPTACAO_LEADS } from "@/features/captacao/fixtures-tocantins";
import type { LeadCaptacao } from "@/features/captacao/types";

const SILVA_CAPTACAO_LEADS: ReadonlyArray<LeadCaptacao> = [
  {
    id: "lead-sa-1",
    officeId: "silva-associados",
    name: "Renata Almeida Moura",
    phone: "(11) 99000-1122",
    subject: "Revisão de empréstimo consignado",
    summary:
      "Lead fictício relatando descontos em folha acima da margem prevista e cobrança de seguro não solicitado.",
    area: "Direito bancário",
    channel: "Indicação",
    stage: "Novo contato",
    estimatedValue: 18_400,
    createdAtLabel: "Hoje, 09:20",
    responsible: "Dra. Camila Duarte",
    checklist: [
      { id: "chk-1", label: "Confirmar documento pessoal fictício", done: true },
      { id: "chk-2", label: "Solicitar contrato e extratos bancários", done: false },
      { id: "chk-3", label: "Validar viabilidade de tutela inicial", done: false },
    ],
  },
  {
    id: "lead-sa-2",
    officeId: "silva-associados",
    name: "Eduardo Teixeira Nogueira",
    phone: "(11) 99000-2233",
    subject: "Tarifas indevidas em conta jurídica",
    summary:
      "Simulação de microempresário com pacote de tarifas duplicadas e cobrança de cesta empresarial sem adesão.",
    area: "Direito bancário",
    channel: "Site institucional",
    stage: "Triagem",
    estimatedValue: 24_000,
    createdAtLabel: "Ontem, 16:45",
    responsible: "Dr. Rafael Monteiro",
    checklist: [
      { id: "chk-1", label: "Confirmar documento pessoal fictício", done: true },
      { id: "chk-2", label: "Solicitar contrato e extratos bancários", done: true },
      { id: "chk-3", label: "Validar viabilidade de tutela inicial", done: false },
    ],
  },
  {
    id: "lead-sa-3",
    officeId: "silva-associados",
    name: "Sônia Beatriz Carvalho",
    phone: "(11) 99000-3344",
    subject: "Aposentadoria por tempo especial",
    summary:
      "Contato fictício com histórico de exposição a ruído industrial e dúvida sobre conversão de período especial.",
    area: "Direito previdenciário",
    channel: "Parceria",
    stage: "Proposta",
    estimatedValue: 42_500,
    createdAtLabel: "Há 2 dias",
    responsible: "Dra. Camila Duarte",
    checklist: [
      { id: "chk-1", label: "Conferir CNIS demonstrativo", done: true },
      { id: "chk-2", label: "Revisar PPP e laudos técnicos", done: true },
      { id: "chk-3", label: "Enviar minuta de honorários", done: true },
    ],
  },
  {
    id: "lead-sa-4",
    officeId: "silva-associados",
    name: "Gustavo Henrique Barros",
    phone: "(11) 99000-4455",
    subject: "Cartão de crédito com reserva de margem",
    summary:
      "Lead demonstrativo sobre contratação de RMC sem ciência expressa e renovação automática de fatura mínima.",
    area: "Direito bancário",
    channel: "Atendimento presencial",
    stage: "Convertido",
    estimatedValue: 15_900,
    createdAtLabel: "Há 4 dias",
    responsible: "Dr. Rafael Monteiro",
    checklist: [
      { id: "chk-1", label: "Confirmar documento pessoal fictício", done: true },
      { id: "chk-2", label: "Solicitar contrato e extratos bancários", done: true },
      { id: "chk-3", label: "Procuração assinada em simulação", done: true },
    ],
  },
];

export const INITIAL_CAPTACAO_LEADS: ReadonlyArray<LeadCaptacao> = [
  ...SILVA_CAPTACAO_LEADS,
  ...TOCANTINS_CAPTACAO_LEADS,
>>>>>>> feat/estrutura-e-telas-front
];
