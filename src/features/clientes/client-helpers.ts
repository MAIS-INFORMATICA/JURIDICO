<<<<<<< HEAD
import type {
  ClientDocumentCheck,
  ClientFilters,
  ClientFormValues,
  ClientProfile,
} from "@/features/clientes/types";
=======
import type { ClientFilters, ClientFormValues, ClientProfile } from "@/features/clientes/types";
>>>>>>> feat/estrutura-e-telas-front
import type { MetricStripItem } from "@/features/shared/components/metric-strip";
import type { DemoOfficeId } from "@/features/shared/types";

export const EMPTY_CLIENT_FILTERS: ClientFilters = {
  search: "",
  area: "all",
  status: "all",
<<<<<<< HEAD
  powerOfAttorneyStatus: "all",
};

const DEFAULT_CLIENT_DOCUMENT_TEMPLATES: ReadonlyArray<{ readonly id: string; readonly label: string }> = [
  { id: "doc-identidade", label: "RG/CPF ou Contrato Social" },
  { id: "doc-residencia", label: "Comprovante de residência" },
  { id: "doc-procuracao", label: "Procuração" },
  { id: "doc-honorarios", label: "Contrato de honorários" },
];

export function buildClientChecklist(
  checkedIds: ReadonlyArray<string>,
): Array<ClientDocumentCheck> {
  return DEFAULT_CLIENT_DOCUMENT_TEMPLATES.map((template) => ({
    id: template.id,
    label: template.label,
    checked: checkedIds.includes(template.id),
  }));
}

export function buildInitialClientFormValues(
  client: ClientProfile | undefined,
): ClientFormValues {
  if (client !== undefined) {
    return {
      name: client.name,
      personType: client.personType,
      maskedDocument: client.maskedDocument,
      rgOrIe: client.rgOrIe,
      birthOrFoundationDate: client.birthOrFoundationDate,
      maritalStatus: client.maritalStatus,
      professionOrSegment: client.professionOrSegment,
      email: client.email,
      phone: client.phone,
      whatsapp: client.whatsapp,
      city: client.city,
      address: client.address,
      originChannel: client.originChannel,
      area: client.area,
      status: client.status,
      powerOfAttorneyStatus: client.powerOfAttorneyStatus,
      responsible: client.responsible,
      notes: client.notes,
    };
  }
  return {
    name: "",
    personType: "Pessoa Física",
    maskedDocument: "***.000.000-**",
    rgOrIe: "00.000.000-X (fictício)",
    birthOrFoundationDate: "15/03/1985",
    maritalStatus: "Solteiro(a)",
    professionOrSegment: "Autônomo(a)",
    email: "contato.ficticio@exemplo.invalid",
    phone: "(11) 90000-0000",
    whatsapp: "(11) 90000-0000",
    city: "São Paulo · SP",
    address: "Rua Exemplo Fictício, 100 · Centro · CEP 01000-000",
    originChannel: "Indicação",
    area: "Direito bancário",
    status: "Em triagem",
    powerOfAttorneyStatus: "Pendente",
    responsible: "Dra. Helena Vasconcelos",
    notes: "Cadastro demonstrativo criado em memória local.",
  };
}

=======
};

>>>>>>> feat/estrutura-e-telas-front
export function createClientFromForm(
  values: ClientFormValues,
  officeId: DemoOfficeId,
  indexSeed: number,
): ClientProfile {
<<<<<<< HEAD
  const initialDocs =
    values.powerOfAttorneyStatus === "Assinada" ? ["doc-procuracao", "doc-honorarios"] : [];
=======
>>>>>>> feat/estrutura-e-telas-front
  return {
    ...values,
    id: `cli-local-${indexSeed}`,
    officeId,
    linkedProcesses: [],
<<<<<<< HEAD
    documentsChecklist: buildClientChecklist(initialDocs),
  };
}

export function toggleClientChecklistItem(
  clients: ReadonlyArray<ClientProfile>,
  clientId: string,
  docId: string,
): Array<ClientProfile> {
  return clients.map((client) => {
    if (client.id !== clientId) {
      return client;
    }
    return {
      ...client,
      documentsChecklist: client.documentsChecklist.map((doc) =>
        doc.id === docId ? { ...doc, checked: !doc.checked } : doc,
      ),
    };
  });
}

=======
  };
}

>>>>>>> feat/estrutura-e-telas-front
export function matchesClientFilters(client: ClientProfile, filters: ClientFilters): boolean {
  if (filters.area !== "all" && client.area !== filters.area) {
    return false;
  }
  if (filters.status !== "all" && client.status !== filters.status) {
    return false;
  }
<<<<<<< HEAD
  if (
    filters.powerOfAttorneyStatus !== "all" &&
    client.powerOfAttorneyStatus !== filters.powerOfAttorneyStatus
  ) {
    return false;
  }
=======
>>>>>>> feat/estrutura-e-telas-front
  const term = filters.search.trim().toLocaleLowerCase("pt-BR");
  if (term.length === 0) {
    return true;
  }
<<<<<<< HEAD
  const haystack = `${client.name} ${client.maskedDocument} ${client.city} ${client.responsible} ${client.email} ${client.professionOrSegment}`
=======
  const haystack = `${client.name} ${client.maskedDocument} ${client.city} ${client.responsible}`
>>>>>>> feat/estrutura-e-telas-front
    .toLocaleLowerCase("pt-BR");
  return haystack.includes(term);
}

export function buildClientMetrics(clients: ReadonlyArray<ClientProfile>): Array<MetricStripItem> {
  const activeCount = clients.filter((client) => client.status === "Ativo").length;
  const triageCount = clients.filter((client) => client.status === "Em triagem").length;
  const bankingCount = clients.filter((client) => client.area === "Direito bancário").length;
  const socialCount = clients.filter((client) => client.area === "Direito previdenciário").length;
  return [
    { id: "total", label: "Clientes na carteira", value: String(clients.length), hint: "Cadastro fictício" },
    { id: "active", label: "Ativos", value: String(activeCount), tone: "success" },
    { id: "triage", label: "Em triagem", value: String(triageCount), tone: "gold" },
    { id: "areas", label: "Bancário / Previdenciário", value: `${bankingCount} / ${socialCount}`, hint: "Por área" },
  ];
}
