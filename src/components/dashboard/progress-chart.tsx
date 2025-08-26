
"use client"

import * as React from "react"
import { Pie, PieChart as RechartsPieChart, Cell } from "recharts"

import {
  ChartConfig,
  ChartContainer,
} from "@/components/ui/chart"

interface ProgressChartProps {
  qtySpk: number
  qtyAktual: number
  color: string
}

const chartConfig = {
  completed: {
    label: "Completed",
  },
  remaining: {
    label: "Remaining",
  },
} satisfies ChartConfig

export function ProgressChart({ qtySpk, qtyAktual, color }: ProgressChartProps) {
  const progress = qtySpk > 0 ? (qtyAktual / qtySpk) * 100 : 0;
  const remaining = 100 - progress;

  const chartData = [
    { name: "completed", value: progress, fill: color },
    { name: "remaining", value: remaining, fill: "hsl(var(--muted))" },
  ];

  const percentage = Math.round(progress);

  return (
    <div className="relative flex items-center justify-center">
      <ChartContainer
        config={chartConfig}
        className="mx-auto aspect-square max-h-[120px]"
      >
        <RechartsPieChart>
          <Pie
            data={chartData}
            dataKey="value"
            nameKey="name"
            innerRadius={40}
            outerRadius={55}
            strokeWidth={2}
            startAngle={90}
            endAngle={450}
          >
             {chartData.map((entry) => (
              <Cell key={entry.name} fill={entry.fill} />
            ))}
          </Pie>
        </RechartsPieChart>
      </ChartContainer>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
         <span className="text-3xl font-bold" style={{ color }}>
          {`${percentage}%`}
        </span>
        <span className="text-xs text-muted-foreground mt-1">
          {qtyAktual} / {qtySpk}
        </span>
      </div>
    </div>
  )
}
