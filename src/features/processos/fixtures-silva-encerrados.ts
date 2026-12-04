import type { LegalProcess } from "@/features/processos/types";

export const SILVA_CLOSED_PROCESSES: ReadonlyArray<LegalProcess> = [
  {
    id: "proc-1001234",
    officeId: "silva-associados",
    cnjNumber: "1001234-78.2026.8.26.0100",
    clientId: "cli-elisabete-rodrigues",
    clientName: "Elisabete Rodrigues",
    area: "Direito bancário",
    subject: "Indenizatória por negativação indevida",
    court: "3ª Vara Cível · Foro Central SP (fictício)",
    phase: "Execução",
    status: "Sentenciado",
    responsible: "Dra. Camila Duarte",
    updatedAt: "28/11/2026",
    deadlines: [],
    syntheticDocumentTitle: "Peça sintética · Resumo de Sentença",
    syntheticDocumentPreview:
      "Sentença demonstrativa · Processo 1001234-78.2026.8.26.0100 · Autora: Elisabete Rodrigues.\nDispositivo fictício julgando procedente o pedido declaratório de inexigibilidade do débito.\n[Prévia textual sintética sem valor jurídico.]",
  },
];
