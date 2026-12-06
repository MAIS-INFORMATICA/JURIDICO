import { formatPrecedentDate } from "@/features/precedentes/precedent-clipboard";
import type { PrecedentItem, PrecedentSnapshotMetadata } from "@/features/precedentes/types";
import type { MetricStripItem } from "@/features/shared/components/metric-strip";

export function buildPrecedentMetrics(
  records: ReadonlyArray<PrecedentItem>,
  metadata: PrecedentSnapshotMetadata,
): ReadonlyArray<MetricStripItem> {
  const settledCount = records.filter(
    (item) => item.situation === "Trânsito em julgado" || item.situation === "Mérito julgado",
  ).length;
  const pendingCount = records.filter(
    (item) => item.situation === "Afetado" || item.situation === "Sobrestado",
  ).length;

  return [
    {
      id: "total",
      label: "Temas no snapshot STJ",
      value: String(records.length),
      hint: "Catálogo público somente leitura",
    },
    {
      id: "settled",
      label: "Teses firmadas / julgadas",
      value: String(settledCount),
      hint: "Trânsito em julgado ou mérito julgado",
      tone: "success",
    },
    {
      id: "pending",
      label: "Afetados / sobrestados",
      value: String(pendingCount),
      hint: "Em acompanhamento temático",
      tone: "gold",
    },
    {
      id: "updated",
      label: "Data da fonte oficial",
      value: formatPrecedentDate(metadata.sourceDate),
      hint: metadata.staleWarning ? "Snapshot requer atualização" : "Dados Abertos (CC-BY)",
      tone: metadata.staleWarning ? "danger" : "default",
    },
  ];
}
