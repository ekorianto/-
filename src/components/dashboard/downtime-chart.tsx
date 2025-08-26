
"use client"

import * as React from "react"
import { Pie, PieChart as RechartsPieChart, ResponsiveContainer, Cell } from "recharts"
import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart"

interface DowntimeChartProps {
  data: {
    label: string
    minutes: number
  }[]
}

const COLORS = [
  'hsl(var(--chart-1))',
  'hsl(var(--chart-2))',
  'hsl(var(--chart-3))',
  'hsl(var(--chart-4))',
  'hsl(var(--chart-5))'
];

export function DowntimeChart({ data }: DowntimeChartProps) {
  const chartData = data.map((item) => ({
    name: item.label,
    value: item.minutes,
  }));

  const chartConfig = data.reduce((acc, item, index) => {
    acc[item.label] = {
      label: item.label,
      color: COLORS[index % COLORS.length],
    };
    return acc;
  }, {} as ChartConfig);


  return (
    <ChartContainer config={chartConfig} className="mx-auto aspect-square max-h-[180px]">
      <ResponsiveContainer width="100%" height={180}>
        <RechartsPieChart>
          <ChartTooltip
            cursor={false}
            content={<ChartTooltipContent hideLabel formatter={(value) => `${value} minutes`} />}
          />
          <Pie
            data={chartData}
            dataKey="value"
            nameKey="name"
            innerRadius={50}
            outerRadius={80}
            strokeWidth={2}
            labelLine={false}
            label={({
              cy,
              midAngle,
              innerRadius,
              outerRadius,
              percent,
            }) => {
               if (percent < 0.05) return null;
              const RADIAN = Math.PI / 180
              const radius = innerRadius + (outerRadius - innerRadius) * 0.5
              const x = cy + radius * Math.cos(-midAngle * RADIAN)
              const y = cy + radius * Math.sin(-midAngle * RADIAN)

              return (
                <text
                  x={x}
                  y={y}
                  fill="hsl(var(--card-foreground))"
                  className="text-xs font-bold"
                  textAnchor="middle"
                  dominantBaseline="central"
                >
                  {`${(percent * 100).toFixed(0)}%`}
                </text>
              )
            }}
          >
            {chartData.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
        </RechartsPieChart>
      </ResponsiveContainer>
    </ChartContainer>
  )
}
