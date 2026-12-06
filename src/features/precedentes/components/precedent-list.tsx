import { ExternalLink, Eye } from "lucide-react";
import type { ReactElement } from "react";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { formatPrecedentDate } from "@/features/precedentes/precedent-clipboard";
import {
  PrecedentSituationBadge,
  PrecedentSpeciesBadge,
} from "@/features/precedentes/components/precedent-badges";
import { PrecedentCards } from "@/features/precedentes/components/precedent-cards";
import type { PrecedentItem } from "@/features/precedentes/types";
import { TablePagination } from "@/features/shared/components/table-pagination";

export interface PrecedentListProps {
  readonly items: ReadonlyArray<PrecedentItem>;
  readonly currentPage: number;
  readonly totalPages: number;
  readonly totalItems: number;
  readonly onPageChange: (page: number) => void;
  readonly onSelectItem: (item: PrecedentItem) => void;
}

export function PrecedentList({
  items,
  currentPage,
  totalPages,
  totalItems,
  onPageChange,
  onSelectItem,
}: PrecedentListProps): ReactElement {
  return (
    <div className="min-w-0 space-y-4">
      <div className="dashboard-card hidden overflow-x-auto xl:block">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="pl-4 text-xs 2xl:pl-5">Tema / Espécie</TableHead>
              <TableHead className="text-xs">Assunto</TableHead>
              <TableHead className="text-xs">Tese / Questão submetida</TableHead>
              <TableHead className="text-xs">Situação</TableHead>
              <TableHead className="text-xs">Data da fonte</TableHead>
              <TableHead className="pr-4 text-right text-xs 2xl:pr-5">Ações</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {items.map((item) => (
              <TableRow
                key={item.id}
                className="cursor-pointer"
                onClick={() => {
                  onSelectItem(item);
                }}
              >
                <TableCell className="min-w-[165px] pl-4 align-top 2xl:pl-5">
                  <div className="font-mono text-xs font-semibold text-foreground">
                    Tema {item.themeNumber}
                  </div>
                  <div className="mt-1">
                    <PrecedentSpeciesBadge species={item.species} />
                  </div>
                </TableCell>
                <TableCell className="min-w-[180px] max-w-[230px] align-top">
                  <p className="break-words text-xs font-medium text-foreground">{item.subject}</p>
                </TableCell>
                <TableCell className="min-w-[260px] max-w-[440px] align-top">
                  <p className="line-clamp-2 break-words text-xs leading-relaxed text-muted-foreground">
                    {item.thesis}
                  </p>
                </TableCell>
                <TableCell className="min-w-[150px] align-top">
                  <PrecedentSituationBadge situation={item.situation} />
                </TableCell>
                <TableCell className="min-w-[105px] whitespace-nowrap align-top text-xs tabular-nums text-muted-foreground">
                  {formatPrecedentDate(item.sourceDate)}
                </TableCell>
                <TableCell
                  className="min-w-[130px] pr-4 text-right align-top 2xl:pr-5"
                  onClick={(event) => {
                    event.stopPropagation();
                  }}
                >
                  <div className="flex justify-end gap-1.5">
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      aria-label={`Abrir ficha do Tema ${item.themeNumber}`}
                      onClick={() => {
                        onSelectItem(item);
                      }}
                    >
                      <Eye size={13} aria-hidden="true" />
                      Ficha
                    </Button>
                    <Button asChild variant="ghost" size="sm">
                      <a
                        href={item.officialUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Link oficial STJ do Tema ${item.themeNumber}`}
                      >
                        <ExternalLink size={13} aria-hidden="true" />
                      </a>
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      <PrecedentCards items={items} onSelectItem={onSelectItem} />

      <TablePagination
        currentPage={currentPage}
        totalPages={totalPages}
        totalItems={totalItems}
        itemLabel="precedentes"
        onPageChange={onPageChange}
      />
    </div>
  );
}
