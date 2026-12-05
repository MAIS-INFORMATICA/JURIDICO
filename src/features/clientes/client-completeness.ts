import type { ClientProfile } from "@/features/clientes/types";

export interface ClientCompleteness {
  readonly filledFields: number;
  readonly totalFields: number;
  readonly checkedDocs: number;
  readonly totalDocs: number;
  readonly percentage: number;
}

const ESSENTIAL_CLIENT_FIELDS: ReadonlyArray<
  keyof Pick<
    ClientProfile,
    | "name"
    | "maskedDocument"
    | "rgOrIe"
    | "birthOrFoundationDate"
    | "professionOrSegment"
    | "email"
    | "phone"
    | "city"
    | "address"
    | "responsible"
  >
> = [
  "name",
  "maskedDocument",
  "rgOrIe",
  "birthOrFoundationDate",
  "professionOrSegment",
  "email",
  "phone",
  "city",
  "address",
  "responsible",
];

export function calculateClientCompleteness(client: ClientProfile): ClientCompleteness {
  const filledFields = ESSENTIAL_CLIENT_FIELDS.filter(
    (field) => client[field].trim().length > 0,
  ).length;
  const totalFields = ESSENTIAL_CLIENT_FIELDS.length;
  const checkedDocs = client.documentsChecklist.filter((doc) => doc.checked).length;
  const totalDocs = client.documentsChecklist.length;
  const totalItems = totalFields + totalDocs;
  const completedItems = filledFields + checkedDocs;
  const percentage = totalItems === 0 ? 0 : Math.round((completedItems / totalItems) * 100);

  return {
    filledFields,
    totalFields,
    checkedDocs,
    totalDocs,
    percentage,
  };
}
