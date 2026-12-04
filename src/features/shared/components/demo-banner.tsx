import { Building2, FlaskConical } from "lucide-react";
import type { ReactElement } from "react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { DEMO_OFFICES } from "@/features/shared/office-demo";
import type { DemoOfficeId, ScreenViewState } from "@/features/shared/types";

interface ViewStateOption {
  readonly value: ScreenViewState;
  readonly label: string;
}

const VIEW_STATE_OPTIONS: ReadonlyArray<ViewStateOption> = [
  { value: "normal", label: "Normal" },
  { value: "loading", label: "Carregando" },
  { value: "empty", label: "Vazio" },
  { value: "error", label: "Erro" },
];

export interface DemoBannerProps {
  readonly officeId: DemoOfficeId;
  readonly onOfficeChange: (officeId: DemoOfficeId) => void;
  readonly viewState?: ScreenViewState | undefined;
  readonly onViewStateChange?: ((state: ScreenViewState) => void) | undefined;
}

function findDemoOfficeId(value: string): DemoOfficeId | undefined {
  return DEMO_OFFICES.find((office) => office.id === value)?.id;
}

function findViewState(value: string): ScreenViewState | undefined {
  return VIEW_STATE_OPTIONS.find((item) => item.value === value)?.value;
}

export function DemoBanner({
  officeId,
  onOfficeChange,
  viewState,
  onViewStateChange,
}: DemoBannerProps): ReactElement {
  return (
    <section
      aria-label="Aviso de ambiente demonstrativo"
      className="dashboard-card mb-5 flex flex-col gap-3 px-4 py-3 md:flex-row md:items-center md:justify-between"
    >
      <div className="flex items-start gap-2.5 text-xs text-muted-foreground md:items-center">
        <span className="heading-icon gold-icon h-7 w-7 shrink-0">
          <FlaskConical size={14} />
        </span>
        <div>
          <p className="font-medium text-foreground">
            Ambiente demonstrativo · Dados 100% fictícios sem persistência em servidor
          </p>
          <p className="text-[11px] text-muted-foreground">
            Simulação visual apenas em memória para validação das telas do portal.
          </p>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <div className="flex items-center gap-1.5">
          <Building2 size={14} className="text-muted-foreground" />
          <Select
            value={officeId}
            onValueChange={(value) => {
              const matched = findDemoOfficeId(value);
              if (matched !== undefined) {
                onOfficeChange(matched);
              }
            }}
          >
            <SelectTrigger
              aria-label="Selecionar escritório fictício"
              className="h-8 w-[240px] bg-background text-xs"
            >
              <SelectValue placeholder="Selecione o escritório" />
            </SelectTrigger>
            <SelectContent>
              {DEMO_OFFICES.map((office) => (
                <SelectItem key={office.id} value={office.id} className="text-xs">
                  {office.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {viewState !== undefined && onViewStateChange !== undefined && (
          <Select
            value={viewState}
            onValueChange={(value) => {
              const matched = findViewState(value);
              if (matched !== undefined) {
                onViewStateChange(matched);
              }
            }}
          >
            <SelectTrigger
              aria-label="Simular estado de visualização QA"
              className="h-8 w-[140px] bg-background text-xs"
            >
              <SelectValue placeholder="Estado QA" />
            </SelectTrigger>
            <SelectContent>
              {VIEW_STATE_OPTIONS.map((option) => (
                <SelectItem key={option.value} value={option.value} className="text-xs">
                  QA: {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        )}
      </div>
    </section>
  );
}
