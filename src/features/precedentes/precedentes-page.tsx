import { ExternalLink } from "lucide-react";
import { useMemo, useState } from "react";
import type { ReactElement } from "react";
import { Button } from "@/components/ui/button";
import {
  EMPTY_PRECEDENT_FILTERS,
  createPrecedentCatalogAdapter,
} from "@/features/precedentes/catalog-adapter";
import { PrecedentAttributionBanner } from "@/features/precedentes/components/precedent-attribution-banner";
import { PrecedentContent } from "@/features/precedentes/components/precedent-content";
import { PrecedentDetailSheet } from "@/features/precedentes/components/precedent-detail-sheet";
import { PrecedentFiltersBar } from "@/features/precedentes/components/precedent-filters";
import { buildPrecedentMetrics } from "@/features/precedentes/precedent-metrics";
import type { PrecedentFilters, PrecedentItem } from "@/features/precedentes/types";
import { DemoBanner } from "@/features/shared/components/demo-banner";
import { MetricStrip } from "@/features/shared/components/metric-strip";
import { PageHeader } from "@/features/shared/components/page-header";
import { DEFAULT_DEMO_OFFICE_ID } from "@/features/shared/office-demo";
import type { DemoOfficeId, ScreenViewState } from "@/features/shared/types";

const PAGE_SIZE = 6;

export function PrecedentesPage(): ReactElement {
  const [adapter] = useState(() => createPrecedentCatalogAdapter());
  const [officeId, setOfficeId] = useState<DemoOfficeId>(DEFAULT_DEMO_OFFICE_ID);
  const [viewState, setViewState] = useState<ScreenViewState>("normal");
  const [filters, setFilters] = useState<PrecedentFilters>(EMPTY_PRECEDENT_FILTERS);
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedTheme, setSelectedTheme] = useState<string | undefined>();

  const catalogState = adapter.getState();
  const { metadata, records } = catalogState;
  const filteredItems = useMemo(() => adapter.search(filters), [adapter, filters]);
  const totalPages = Math.max(1, Math.ceil(filteredItems.length / PAGE_SIZE));
  const safePage = Math.min(currentPage, totalPages);
  const pageStart = (safePage - 1) * PAGE_SIZE;
  const pagedItems = filteredItems.slice(pageStart, pageStart + PAGE_SIZE);
  const selectedPrecedent =
    selectedTheme === undefined ? undefined : adapter.findByThemeNumber(selectedTheme);
  const metrics = useMemo(() => buildPrecedentMetrics(records, metadata), [records, metadata]);

  function handleFiltersChange(nextFilters: PrecedentFilters): void {
    setFilters(nextFilters);
    setCurrentPage(1);
  }

  function handleResetFilters(): void {
    setFilters(EMPTY_PRECEDENT_FILTERS);
    setCurrentPage(1);
  }

  function handleSelectItem(item: PrecedentItem): void {
    setSelectedTheme(item.themeNumber);
  }

  return (
    <div className="pb-12">
      <PageHeader
        sectionLabel="Consulta pública"
        title="Precedentes Qualificados"
        subtitle={`${metadata.attribution} · Somente leitura, sem dados pessoais ou consulta processual`}
        actions={
          <Button asChild variant="outline" className="min-h-9 w-full min-w-0 sm:w-auto">
            <a href={metadata.portalUrl} target="_blank" rel="noopener noreferrer">
              <span>Portal oficial do STJ</span>
              <ExternalLink size={14} aria-hidden="true" className="shrink-0" />
            </a>
          </Button>
        }
      />

      <DemoBanner
        officeId={officeId}
        onOfficeChange={setOfficeId}
        viewState={viewState}
        onViewStateChange={setViewState}
      />

      <PrecedentAttributionBanner metadata={metadata} />

      <MetricStrip items={metrics} />

      <PrecedentFiltersBar
        filters={filters}
        onFiltersChange={handleFiltersChange}
        onReset={handleResetFilters}
      />

      <PrecedentContent
        viewState={viewState}
        items={pagedItems}
        currentPage={safePage}
        totalPages={totalPages}
        totalItems={filteredItems.length}
        onPageChange={setCurrentPage}
        onResetViewState={() => {
          setViewState("normal");
        }}
        onClearFilters={handleResetFilters}
        onSelectItem={handleSelectItem}
      />

      <PrecedentDetailSheet
        precedent={selectedPrecedent}
        onClose={() => {
          setSelectedTheme(undefined);
        }}
      />
    </div>
  );
}
