import type { ReactElement } from "react";
import { Badge } from "@/components/ui/badge";
import type { PrecedentSituation, PrecedentSpecies } from "@/features/precedentes/types";

const SITUATION_CLASS_MAP: Record<PrecedentSituation, string> = {
  "Trânsito em julgado": "border-transparent bg-success/15 text-success",
  "Mérito julgado": "border-transparent bg-primary/15 text-primary",
  Afetado: "border-transparent bg-gold/20 text-foreground",
  Sobrestado: "border-transparent bg-muted text-muted-foreground",
  Cancelado: "border-transparent bg-danger/15 text-danger",
};

const SPECIES_CLASS_MAP: Record<PrecedentSpecies, string> = {
  "Recurso Repetitivo": "border-border bg-secondary text-secondary-foreground",
  IAC: "border-border bg-muted text-foreground",
  Súmula: "border-border bg-background text-foreground",
  Controvérsia: "border-border bg-muted text-muted-foreground",
};

export function PrecedentSituationBadge({
  situation,
}: {
  readonly situation: PrecedentSituation;
}): ReactElement {
  return (
    <Badge variant="outline" className={`whitespace-nowrap text-[11px] ${SITUATION_CLASS_MAP[situation]}`}>
      {situation}
    </Badge>
  );
}

export function PrecedentSpeciesBadge({
  species,
}: {
  readonly species: PrecedentSpecies;
}): ReactElement {
  return (
    <Badge variant="outline" className={`whitespace-nowrap text-[11px] ${SPECIES_CLASS_MAP[species]}`}>
      {species}
    </Badge>
  );
}
