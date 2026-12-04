import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Clock3, CircleAlert, CheckCheck } from "lucide-react";
import type { ReactElement } from "react";
import { Button } from "@/components/ui/button";
import { todayDeadlines } from "@/data/dashboard";

export function PrazosHoje({ date }: Readonly<{ date: Date }>): ReactElement {
  const items = todayDeadlines(date);
  return (
    <section className="dashboard-card deadlines-card">
      <div className="card-heading">
        <div className="heading-title">
          <span className="heading-icon danger-icon">
            <CircleAlert size={19} />
          </span>
          <h2>Prazos fatais de hoje</h2>
          <span className="count-badge">{items.length} prazos</span>
        </div>
        <span className="card-caption">Sua prioridade do dia</span>
      </div>
      {items.length === 0 ? (
        <div className="empty-state">
          <CheckCheck className="text-success" />
          <p>Nenhum prazo fatal hoje</p>
        </div>
      ) : (
        <div className="deadline-table">
          <div className="table-labels">
            <span>HORÁRIO</span>
            <span>PROCESSO / CLIENTE</span>
            <span>TIPO DE PRAZO</span>
            <span />
          </div>
          {items.map((item) => (
            <div className="deadline-row" key={item.id}>
              <div className="deadline-time">
                <Clock3 size={15} />
                {item.time}
              </div>
              <div className="deadline-person">
                <strong>{item.client}</strong>
                <span>{item.process}</span>
              </div>
              <div className="deadline-kind">
                <span className="deadline-type">{item.type}</span>
                <small>{item.area}</small>
              </div>
              <Button asChild variant="outline" size="sm">
                <Link to="/processos">
                  Ver processo
                  <ArrowUpRight size={14} />
                </Link>
              </Button>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
