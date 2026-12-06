import { Link } from "@tanstack/react-router";
import { ArrowUpRight, TrendingUp, UserRoundPlus } from "lucide-react";
import type { ReactElement } from "react";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Button } from "@/components/ui/button";
import { captures } from "@/data/dashboard";

export function CaptacoesSemana(): ReactElement {
  const total = captures.reduce((sum, item) => sum + item.total, 0);
  return (
    <section className="dashboard-card metric-card">
      <div className="card-heading">
        <div className="heading-title">
          <span className="heading-icon">
            <UserRoundPlus size={18} />
          </span>
          <h2>Captações da semana</h2>
        </div>
      </div>
      <div className="metric-content">
        <div className="metric-value">
          {total}
          <span>novos clientes</span>
        </div>
        <div className="growth-badge">
          <TrendingUp size={13} />
          +3 <span>vs. semana passada</span>
        </div>
        <div
          className="capture-chart"
          role="img"
          aria-label="Captações: segunda 3, terça 5, quarta 4, quinta 7, sexta 5"
        >
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={captures} margin={{ top: 18, right: 14, left: -22, bottom: 2 }}>
              <defs>
                <linearGradient id="capture-fill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="var(--primary)" stopOpacity={0.12} />
                  <stop offset="100%" stopColor="var(--primary)" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid stroke="var(--border)" vertical={false} strokeDasharray="3 4" />
              <XAxis
                dataKey="day"
                interval={0}
                padding={{ left: 6, right: 6 }}
                axisLine={false}
                tickLine={false}
                tick={{ fill: "var(--muted-foreground)", fontSize: 11 }}
                dy={8}
              />
              <YAxis
                ticks={[0, 2, 4, 6, 8]}
                axisLine={false}
                tickLine={false}
                tick={{ fill: "var(--muted-foreground)", fontSize: 10 }}
              />
              <Tooltip
                contentStyle={{
                  background: "var(--card)",
                  borderColor: "var(--border)",
                  borderRadius: 6,
                }}
              />
              <Area
                type="monotone"
                dataKey="total"
                name="Novos clientes"
                stroke="var(--primary)"
                strokeWidth={2.5}
                fill="url(#capture-fill)"
                dot={{ fill: "var(--card)", stroke: "var(--primary)", strokeWidth: 2, r: 3 }}
                isAnimationActive={false}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
      <div className="metric-footer">
        <Button asChild variant="link" size="sm">
          <Link to="/captacao">
            Ver captações
            <ArrowUpRight />
          </Link>
        </Button>
        <span>Esta semana</span>
      </div>
    </section>
  );
}
