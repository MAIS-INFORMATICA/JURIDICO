import { addDays, startOfWeek } from "date-fns";

export interface Deadline {
  readonly id: number;
  readonly client: string;
  readonly process: string;
  readonly type: string;
  readonly time: string;
  readonly day: number;
  readonly area: string;
}

export const deadlines: ReadonlyArray<Deadline> = [
  {
    id: 1,
    client: "Maria Aparecida Silva",
    process: "1002345-67.2026.8.26.0100",
    type: "Contestação",
    time: "10:00",
    day: 4,
    area: "Direito bancário",
  },
  {
    id: 2,
    client: "João Carlos de Oliveira",
    process: "5001234-89.2026.4.03.6100",
    type: "Réplica",
    time: "14:30",
    day: 4,
    area: "Direito previdenciário",
  },
  {
    id: 3,
    client: "Ana Paula Santos",
    process: "1005678-12.2026.8.26.0100",
    type: "Audiência",
    time: "16:00",
    day: 4,
    area: "Direito bancário",
  },
  {
    id: 4,
    client: "José Roberto Lima",
    process: "5003456-21.2026.4.03.6100",
    type: "Petição inicial",
    time: "09:00",
    day: 0,
    area: "Direito previdenciário",
  },
  {
    id: 5,
    client: "Fernanda Costa",
    process: "1007890-34.2026.8.26.0100",
    type: "Audiência",
    time: "14:00",
    day: 0,
    area: "Direito bancário",
  },
  {
    id: 6,
    client: "Carlos Eduardo Souza",
    process: "5004567-32.2026.4.03.6100",
    type: "Recurso",
    time: "11:00",
    day: 1,
    area: "Direito previdenciário",
  },
  {
    id: 7,
    client: "Lucia Helena Pereira",
    process: "1008901-45.2026.8.26.0100",
    type: "Contestação",
    time: "15:00",
    day: 2,
    area: "Direito bancário",
  },
  {
    id: 8,
    client: "Pedro Henrique Alves",
    process: "5005678-43.2026.4.03.6100",
    type: "Perícia",
    time: "10:30",
    day: 2,
    area: "Direito previdenciário",
  },
  {
    id: 9,
    client: "Marcia Regina Ferreira",
    process: "1009012-56.2026.8.26.0100",
    type: "Réplica",
    time: "16:30",
    day: 3,
    area: "Direito bancário",
  },
];

export const captures = [
  { day: "Seg", total: 3 },
  { day: "Ter", total: 5 },
  { day: "Qua", total: 4 },
  { day: "Qui", total: 7 },
  { day: "Sex", total: 5 },
];
export const closedProcesses = [
  { client: "Roberto Mendes", process: "5006789-54.2026.4.03.6100", status: "Finalizado" },
  { client: "Elisabete Rodrigues", process: "1001234-78.2026.8.26.0100", status: "Sentenciado" },
];
export const processSummary = [
  { name: "Sentenciados", value: 12, color: "var(--primary)" },
  { name: "Finalizados", value: 8, color: "var(--gold)" },
];
export const payments = [
  { day: 4, client: "Maria Aparecida Silva", process: "1002345-67.2026.8.26.0100", amount: 3500 },
  { day: 3, client: "João Carlos de Oliveira", process: "5001234-89.2026.4.03.6100", amount: 4800 },
  { day: 2, client: "Ana Paula Santos", process: "1005678-12.2026.8.26.0100", amount: 2750 },
];
export const monthlyReceived = 28_450;
export const money = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });

export function weekDays(date: Date, offset: number): Array<Date> {
  const monday = addDays(startOfWeek(date, { weekStartsOn: 1 }), offset * 7);
  return Array.from({ length: 5 }, (_, index) => addDays(monday, index));
}

export function todayDeadlines(date: Date): ReadonlyArray<Deadline> {
  const day = date.getDay() - 1;
  return deadlines.filter((deadline) => deadline.day === day);
}
