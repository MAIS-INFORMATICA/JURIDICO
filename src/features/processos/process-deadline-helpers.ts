import type {
  ConsolidatedDeadline,
  DeadlineAgendaFilter,
  LegalProcess,
  LinkedDeadline,
} from "@/features/processos/types";

export interface DeadlineAgendaSummary {
  readonly total: number;
  readonly fatal: number;
  readonly pending: number;
  readonly completed: number;
}

export interface ToggleDeadlineResult {
  readonly nextProcesses: Array<LegalProcess>;
  readonly toggledCompleted: boolean | undefined;
}

export function isDeadlineCompleted(deadline: LinkedDeadline): boolean {
  return deadline.completed === true;
}

function parseDeadlineSortKey(dateLabel: string, time: string): string {
  const parts = dateLabel.split("/");
  const day = parts[0] ?? "00";
  const month = parts[1] ?? "00";
  const year = parts[2] ?? "0000";
  const normalizedTime = time.trim().length > 0 ? time.trim() : "00:00";
  return `${year.padStart(4, "0")}-${month.padStart(2, "0")}-${day.padStart(2, "0")}T${normalizedTime}`;
}

export function consolidateOfficeDeadlines(
  processes: ReadonlyArray<LegalProcess>,
): Array<ConsolidatedDeadline> {
  const collected: Array<ConsolidatedDeadline> = [];
  for (const process of processes) {
    for (const deadline of process.deadlines) {
      collected.push({
        processId: process.id,
        cnjNumber: process.cnjNumber,
        clientName: process.clientName,
        subject: process.subject,
        responsible: process.responsible,
        deadline,
      });
    }
  }
  return collected.toSorted((left, right) => {
    const leftKey = parseDeadlineSortKey(left.deadline.dateLabel, left.deadline.time);
    const rightKey = parseDeadlineSortKey(right.deadline.dateLabel, right.deadline.time);
    return leftKey.localeCompare(rightKey);
  });
}

export function matchesDeadlineAgendaFilter(
  item: ConsolidatedDeadline,
  filter: DeadlineAgendaFilter,
): boolean {
  if (filter === "fatal") {
    return item.deadline.fatal;
  }
  if (filter === "pending") {
    return !isDeadlineCompleted(item.deadline);
  }
  if (filter === "completed") {
    return isDeadlineCompleted(item.deadline);
  }
  return true;
}

export function summarizeDeadlines(
  items: ReadonlyArray<ConsolidatedDeadline>,
): DeadlineAgendaSummary {
  let fatal = 0;
  let pending = 0;
  let completed = 0;
  for (const item of items) {
    if (item.deadline.fatal) {
      fatal += 1;
    }
    if (isDeadlineCompleted(item.deadline)) {
      completed += 1;
    } else {
      pending += 1;
    }
  }
  return { total: items.length, fatal, pending, completed };
}

export function toggleDeadlineInProcesses(
  processes: ReadonlyArray<LegalProcess>,
  processId: string,
  deadlineId: string,
): ToggleDeadlineResult {
  let toggledCompleted: boolean | undefined;
  const nextProcesses = processes.map((process) => {
    if (process.id !== processId) {
      return process;
    }
    const nextDeadlines = process.deadlines.map((deadline) => {
      if (deadline.id !== deadlineId) {
        return deadline;
      }
      const nextCompleted = !isDeadlineCompleted(deadline);
      toggledCompleted = nextCompleted;
      return { ...deadline, completed: nextCompleted };
    });
    return { ...process, deadlines: nextDeadlines };
  });
  return { nextProcesses, toggledCompleted };
}
