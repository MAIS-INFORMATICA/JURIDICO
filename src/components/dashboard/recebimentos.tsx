import { Link } from "@tanstack/react-router";
import { format } from "date-fns";
import { ArrowUpRight, Wallet } from "lucide-react";
import type { ReactElement } from "react";
import { Button } from "@/components/ui/button";
import { money, monthlyReceived, payments } from "@/data/dashboard";

export function Recebimentos({ date }: Readonly<{ date: Date }>): ReactElement {
  return (
    <section className="dashboard-card metric-card">
      <div className="card-heading">
        <div className="heading-title">
          <span className="heading-icon gold-icon">
            <Wallet size={18} />
          </span>
          <h2>Recebimentos</h2>
        </div>
        <span className="tiny-label">Este mês</span>
      </div>
      <div className="metric-content">
        <div className="revenue-value">{money.format(monthlyReceived)}</div>
        <p className="revenue-caption">Total recebido no mês</p>
        <h3 className="mini-label payments-label">ÚLTIMOS RECEBIMENTOS</h3>
        <div className="payment-list">
          {payments.map((item) => (
            <div key={item.process} className="payment-row">
              <span className="payment-date">
                {String(item.day).padStart(2, "0")}
                <small>{format(date, "MM")}</small>
              </span>
              <div className="payment-client">
                <strong>{item.client}</strong>
                <small>{item.process}</small>
              </div>
              <strong className="payment-amount">{money.format(item.amount)}</strong>
            </div>
          ))}
        </div>
      </div>
      <div className="metric-footer">
        <Button asChild variant="link" size="sm">
          <Link to="/conciliacao">
            Ver conciliação
            <ArrowUpRight />
          </Link>
        </Button>
        <span className="text-success">
          <span className="legend-dot bg-success" />
          Recebidos
        </span>
      </div>
    </section>
  );
}
