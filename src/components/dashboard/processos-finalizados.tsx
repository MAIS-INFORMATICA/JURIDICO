import { Link } from "@tanstack/react-router";
import { ArrowUpRight, CircleCheck } from "lucide-react";
import type { ReactElement } from "react";
import { Cell, Pie, PieChart, ResponsiveContainer } from "recharts";
import { Button } from "@/components/ui/button";
import { closedProcesses, processSummary } from "@/data/dashboard";

export function ProcessosFinalizados(): ReactElement {
  return (
    <section className="dashboard-card metric-card">
      <div className="card-heading">
        <div className="heading-title">
          <span className="heading-icon success-icon">
            <CircleCheck size={18} />
          </span>
          <h2>Sentenciados e finalizados</h2>
        </div>
      </div>
      <div className="metric-content">
        <div className="process-overview">
          <div
            className="donut-chart"
            role="img"
            aria-label="20 processos: 12 sentenciados e 8 finalizados"
          >
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={processSummary}
                  dataKey="value"
                  innerRadius={43}
                  outerRadius={55}
                  startAngle={90}
                  endAngle={-270}
                  paddingAngle={4}
                  stroke="none"
                  isAnimationActive={false}
                >
                  {processSummary.map((item) => (
                    <Cell key={item.name} fill={item.color} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
            <div className="donut-center">
              <strong>20</strong>
              <span>processos</span>
            </div>
          </div>
          <div className="donut-legend">
            {processSummary.map((item) => (
              <div key={item.name}>
                <span>
                  <i
                    className={`legend-dot ${item.name === "Sentenciados" ? "bg-primary" : "bg-gold"}`}
                  />
                  {item.name}
                </span>
                <strong>{item.value}</strong>
              </div>
            ))}
          </div>
        </div>
        <h3 className="mini-label">ÚLTIMOS ENCERRADOS</h3>
        <div className="closed-list">
          {closedProcesses.map((item) => (
            <Link to="/processos" key={item.process}>
              <span className="closed-icon">
                <CircleCheck size={15} />
              </span>
              <div>
                <strong>{item.client}</strong>
                <small>{item.process}</small>
              </div>
              <span
                className={`closed-status ${item.status === "Finalizado" ? "text-success" : "text-muted-foreground"}`}
              >
                {item.status}
              </span>
            </Link>
          ))}
        </div>
      </div>
      <div className="metric-footer">
        <Button asChild variant="link" size="sm">
          <Link to="/processos">
            Ver processos
            <ArrowUpRight />
          </Link>
        </Button>
        <span>Este mês</span>
      </div>
    </section>
  );
}
