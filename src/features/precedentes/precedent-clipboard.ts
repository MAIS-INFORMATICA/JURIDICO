import { toast } from "sonner";
import { STJ_ATTRIBUTION } from "@/features/precedentes/snapshot-data";
import type { PrecedentItem } from "@/features/precedentes/types";

export function formatPrecedentDate(isoDate: string): string {
  const parts = isoDate.split("-");
  if (parts.length !== 3) {
    return isoDate;
  }
  const [year, month, day] = parts;
  return `${day}/${month}/${year}`;
}

export function buildPrecedentReference(item: PrecedentItem): string {
  return [
    `STJ · ${item.species} · Tema ${item.themeNumber}`,
    `Situação: ${item.situation}`,
    `Assunto: ${item.subject}`,
    `Tese/Questão: ${item.thesis}`,
    `Fonte: ${STJ_ATTRIBUTION} (${formatPrecedentDate(item.sourceDate)})`,
    `Link oficial: ${item.officialUrl}`,
  ].join("\n");
}

async function writeClipboardText(clipboard: Clipboard, item: PrecedentItem): Promise<void> {
  const reference = buildPrecedentReference(item);
  try {
    await clipboard.writeText(reference);
    toast.success(`Referência do Tema ${item.themeNumber} copiada.`);
  } catch {
    toast.info(`Copie manualmente a referência do Tema ${item.themeNumber}.`);
  }
}

export function copyPrecedentReference(item: PrecedentItem): void {
  const clipboard: Clipboard | undefined = navigator.clipboard;
  if (clipboard === undefined) {
    toast.success(`Referência do Tema ${item.themeNumber} preparada em memória.`);
    return;
  }
  void writeClipboardText(clipboard, item);
}
