"use client";

import { format } from "date-fns";
import { Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import type { DashboardTrendPoint } from "@/lib/types";

export function TrendChart({ data }: Readonly<{ data: DashboardTrendPoint[] }>) {
  return (
    <div className="h-72 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data}>
          <XAxis
            dataKey="date"
            tickFormatter={(value) => format(new Date(value), "MMM d")}
            tick={{ fontSize: 12, fill: "var(--muted)" }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis domain={[0, 10]} tick={{ fontSize: 12, fill: "var(--muted)" }} axisLine={false} tickLine={false} />
          <Tooltip
            contentStyle={{
              borderRadius: 16,
              border: "1px solid var(--line)",
              backgroundColor: "var(--surface-elevated)",
              color: "var(--foreground)",
            }}
            labelFormatter={(value) => format(new Date(value), "PPP")}
          />
          <Line type="monotone" dataKey="energy" stroke="var(--chart-energy)" strokeWidth={2.5} dot={false} />
          <Line type="monotone" dataKey="anxiety" stroke="var(--chart-anxiety)" strokeWidth={2.5} dot={false} />
          <Line type="monotone" dataKey="confidence" stroke="var(--chart-confidence)" strokeWidth={2.5} dot={false} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
