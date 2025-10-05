"use client";

import {
  Bar,
  BarChart,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
  Cell,
} from "recharts";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import { formatCurrency } from "@/lib/calculationEngine";

interface PensionBarChartProps {
  expected: number;
  projected: number;
  showProjected?: boolean;
  showAverage?: boolean;
  className?: string;
}

export default function PensionBarChart({
  expected,
  projected,
  showProjected = true,
  showAverage = false,
  className = "",
}: PensionBarChartProps) {
  const AVERAGE_PENSION = 3500;

  const data = showAverage
    ? [
        {
          name: "Średnia krajowa",
          value: AVERAGE_PENSION,
          fill: "hsl(var(--chart-4))",
        },
        {
          name: "Twoje marzenie",
          value: expected,
          fill: "hsl(var(--chart-3))",
        },
      ]
    : [
        {
          name: "Twoje marzenie",
          value: expected,
          fill: "hsl(var(--chart-3))",
        },
        ...(showProjected
          ? [
              {
                name: "Twoja prognoza",
                value: projected,
                fill: "hsl(var(--chart-1))",
              },
            ]
          : []),
      ];

  const chartConfig = {
    value: {
      label: "Kwota",
    },
  };

  return (
    <ChartContainer
      config={chartConfig}
      className={`w-full h-[300px] ${className}`}
    >
      <ResponsiveContainer width="100%" height="100%">
        <BarChart
          data={data}
          margin={{ top: 20, right: 20, bottom: 20, left: 60 }}
        >
          <CartesianGrid
            strokeDasharray="3 3"
            stroke="hsl(var(--border))"
            vertical={false}
          />
          <XAxis
            dataKey="name"
            tick={{ fill: "hsl(var(--foreground))" }}
            tickLine={false}
            axisLine={false}
          />
          <YAxis
            tick={{ fill: "hsl(var(--muted-foreground))" }}
            tickLine={false}
            axisLine={false}
            tickFormatter={(value) => `${formatCurrency(value)}`}
          />
          <ChartTooltip
            content={
              <ChartTooltipContent
                formatter={(value) => formatCurrency(Number(value))}
              />
            }
          />
          <Bar dataKey="value" radius={[8, 8, 0, 0]} barSize={100}>
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.fill} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </ChartContainer>
  );
}
