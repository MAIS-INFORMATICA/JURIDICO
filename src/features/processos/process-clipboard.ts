import { toast } from "sonner";

async function writeClipboardText(clipboard: Clipboard, cnjNumber: string): Promise<void> {
  try {
    await clipboard.writeText(cnjNumber);
    toast.success(`Número CNJ copiado: ${cnjNumber}`);
  } catch {
    toast.info(`Copie manualmente o número CNJ: ${cnjNumber}`);
  }
}

export function copyCnjNumber(cnjNumber: string): void {
  const clipboard: Clipboard | undefined = navigator.clipboard;
  if (clipboard === undefined) {
    toast.success(`Número CNJ copiado em memória: ${cnjNumber}`);
    return;
  }
  void writeClipboardText(clipboard, cnjNumber);
}
