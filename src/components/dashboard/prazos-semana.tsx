import { Link } from "@tanstack/react-router";
import { format, isSameDay } from "date-fns";
import { ptBR } from "date-fns/locale";
import { CalendarDays, ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";
import type { ReactElement } from "react";
import { Button } from "@/components/ui/button";
import { deadlines, weekDays } from "@/data/dashboard";
const labels = ["SEG", "TER", "QUA", "QUI", "SEX"];

export function PrazosSemana({ date }: Readonly<{ date: Date }>): ReactElement {
  const [offset, setOffset] = useState(0);
  const days = weekDays(date, offset);
  const firstDay = days.at(0) ?? date;
  const lastDay = days.at(-1) ?? date;
  return (
    <section className="dashboard-card calendar-card">
      <div className="card-heading">
        <div className="heading-title">
          <span className="heading-icon">
            <CalendarDays size={19} />
          </span>
          <h2>Prazos da semana</h2>
        </div>
        <div className="week-controls">
          <span>
            {format(firstDay, "dd")} – {format(lastDay, "dd 'de' MMMM", { locale: ptBR })}
          </span>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => {
              setOffset(offset - 1);
            }}
            aria-label="Semana anterior"
            title="Semana anterior"
          >
            <ChevronLeft />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => {
              setOffset(offset + 1);
            }}
            aria-label="Próxima semana"
            title="Próxima semana"
          >
            <ChevronRight />
          </Button>
        </div>
      </div>
      <div className="calendar-scroll">
        <div className="week-grid" key={offset}>
          {days.map((day, index) => {
            const today = isSameDay(day, date);
            const dayItems = offset === 0 ? deadlines.filter((item) => item.day === index) : [];
            return (
              <div key={day.toISOString()} className={`week-day ${today ? "is-today" : ""}`}>
                <div className="day-heading">
                  <div>
                    <span>{labels.at(index)}</span>
                    <strong>{format(day, "dd/MM")}</strong>
                  </div>
                  {today && <span className="today-label">Hoje</span>}
                </div>
                <div className="day-items">
                  {dayItems.length === 0 ? (
                    <span className="no-deadlines">Sem prazos</span>
                  ) : (
                    dayItems.map((item) => (
                      <Link
                        to="/processos"
                        key={item.id}
                        className={`calendar-event ${today ? "event-danger" : "event-neutral"}`}
                      >
                        <strong>{item.client}</strong>
                        <span>
                          {item.type} <span className="event-separator">·</span> {item.time}
                        </span>
                        <small>{item.process}</small>
                      </Link>
                    ))
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
      <div className="calendar-legend">
        <span>
          <i className="legend-dot bg-danger" />
          Prazo fatal hoje
        </span>
        <span>
          <i className="legend-dot bg-gold" />
          Prazos da semana
        </span>
        <span className="calendar-total">
          {offset === 0 ? deadlines.length : 0} prazos na semana
        </span>
      </div>
    </section>
  );
}
