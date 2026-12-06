import type { ClientProfile } from "@/features/clientes/types";
import type {
  LegalProcess,
  NewDeadlineInput,
  ProcessFormValues,
} from "@/features/processos/types";
import type { DemoOfficeId } from "@/features/shared/types";

const BRL_FORMATTER = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL",
});

export function formatCaseValueBrl(value: number): string {
  return BRL_FORMATTER.format(value);
}

export function buildInitialProcessFormValues(
  officeClients: ReadonlyArray<ClientProfile>,
  editingProcess: LegalProcess | undefined,
  preferredClientId?: string,
): ProcessFormValues {
  if (editingProcess !== undefined) {
    return {
      cnjNumber: editingProcess.cnjNumber,
      clientId: editingProcess.clientId,
      clientName: editingProcess.clientName,
      opposingParty: editingProcess.opposingParty,
      area: editingProcess.area,
      subject: editingProcess.subject,
      proceduralClass: editingProcess.proceduralClass,
      court: editingProcess.court,
      courtSystem: editingProcess.courtSystem,
      instance: editingProcess.instance,
      caseValueBrl: editingProcess.caseValueBrl,
      distributionDate: editingProcess.distributionDate,
      priority: editingProcess.priority,
      secretJustice: editingProcess.secretJustice,
      lastMovement: editingProcess.lastMovement,
      phase: editingProcess.phase,
      status: editingProcess.status,
      responsible: editingProcess.responsible,
    };
  }
  const selectedClient =
    preferredClientId === undefined
      ? officeClients[0]
      : officeClients.find((client) => client.id === preferredClientId);
  return {
    cnjNumber: "",
    clientId: selectedClient?.id ?? "",
    clientName: selectedClient?.name ?? "",
    opposingParty: "Banco Fictício S.A.",
    area: selectedClient?.area ?? "Direito bancário",
    subject: "",
    proceduralClass: "Procedimento Comum Cível",
    court: "1ª Vara Cível · Simulação",
    courtSystem: "e-SAJ",
    instance: "1º Grau",
    caseValueBrl: 25_000,
    distributionDate: "04/12/2026",
    priority: "Normal",
    secretJustice: false,
    lastMovement: "Petição inicial protocolada em ambiente demonstrativo.",
    phase: "Inicial",
    status: "Em andamento",
    responsible: selectedClient?.responsible ?? "Dra. Helena Vasconcelos",
  };
}

export function createProcessFromForm(
  values: ProcessFormValues,
  officeId: DemoOfficeId,
  indexSeed: number,
): LegalProcess {
  return {
    ...values,
    id: `proc-local-${indexSeed}`,
    officeId,
    updatedAt: "04/12/2026",
    deadlines: [],
    syntheticDocumentTitle: "Peça sintética · Registro Demonstrativo",
    syntheticDocumentPreview: `Registro fictício criado em memória para ${values.clientName} (${values.cnjNumber}). Sem persistência ou anexo externo.`,
  };
}

export function updateProcessInList(
  processes: ReadonlyArray<LegalProcess>,
  processId: string,
  values: ProcessFormValues,
): Array<LegalProcess> {
  return processes.map((item) =>
    item.id === processId ? { ...item, ...values, updatedAt: "04/12/2026" } : item,
  );
}

export function appendDeadlineToProcess(
  processes: ReadonlyArray<LegalProcess>,
  processId: string,
  input: NewDeadlineInput,
  seed: number,
): Array<LegalProcess> {
  return processes.map((process) => {
    if (process.id !== processId) {
      return process;
    }
    return {
      ...process,
      updatedAt: input.dateLabel,
      deadlines: [
        ...process.deadlines,
        {
          id: `dl-local-${seed}`,
          type: input.type,
          dateLabel: input.dateLabel,
          time: input.time,
          description: input.description,
          fatal: input.fatal,
        },
      ],
    };
  });
}
