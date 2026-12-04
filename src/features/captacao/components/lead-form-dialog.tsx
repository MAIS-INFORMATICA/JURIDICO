import { useState } from "react";
import type { ReactElement, SyntheticEvent } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { LeadFormFields } from "@/features/captacao/components/lead-form-fields";
import type { CaptacaoCanal, NewLeadInput } from "@/features/captacao/types";
import type { AreaJuridica } from "@/features/shared/types";

export interface LeadFormDialogProps {
  readonly open: boolean;
  readonly onOpenChange: (open: boolean) => void;
  readonly onCreateLead: (input: NewLeadInput) => void;
}

export function LeadFormDialog({
  open,
  onOpenChange,
  onCreateLead,
}: LeadFormDialogProps): ReactElement {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [subject, setSubject] = useState("");
  const [summary, setSummary] = useState("");
  const [area, setArea] = useState<AreaJuridica>("Direito bancário");
  const [channel, setChannel] = useState<CaptacaoCanal>("Indicação");
  const [estimatedText, setEstimatedText] = useState("15000");
  const [errorMessage, setErrorMessage] = useState("");

  function handleSubmit(event: SyntheticEvent<HTMLFormElement>): void {
    event.preventDefault();
    if (name.trim().length === 0 || subject.trim().length === 0) {
      setErrorMessage("Informe ao menos o nome fictício e o assunto do caso.");
      return;
    }
    const parsedAmount = Number(estimatedText.replace(",", "."));
    const safeAmount = Number.isFinite(parsedAmount) && parsedAmount > 0 ? parsedAmount : 0;

    onCreateLead({
      name: name.trim(),
      phone: phone.trim().length > 0 ? phone.trim() : "(11) 99000-0000",
      subject: subject.trim(),
      summary:
        summary.trim().length > 0
          ? summary.trim()
          : "Registro demonstrativo criado em memória para simulação de triagem.",
      area,
      channel,
      estimatedValue: safeAmount,
    });
    setName("");
    setPhone("");
    setSubject("");
    setSummary("");
    setEstimatedText("15000");
    setErrorMessage("");
    onOpenChange(false);
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Nova captação fictícia</DialogTitle>
          <DialogDescription>
            Simulação em memória local: os dados informados não possuem persistência em servidor.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-3.5 text-xs">
          <LeadFormFields
            name={name}
            phone={phone}
            subject={subject}
            summary={summary}
            area={area}
            channel={channel}
            estimatedText={estimatedText}
            onNameChange={setName}
            onPhoneChange={setPhone}
            onSubjectChange={setSubject}
            onSummaryChange={setSummary}
            onAreaChange={setArea}
            onChannelChange={setChannel}
            onEstimatedTextChange={setEstimatedText}
          />

          {errorMessage.length > 0 && (
            <p role="alert" className="text-xs font-medium text-destructive">
              {errorMessage}
            </p>
          )}

          <DialogFooter className="pt-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => {
                onOpenChange(false);
              }}
            >
              Cancelar
            </Button>
            <Button type="submit">Adicionar em memória</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
