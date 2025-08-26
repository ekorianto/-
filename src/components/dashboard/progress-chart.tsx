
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

  return (
    <div className="relative flex items-center justify-center w-full h-full">
      <ChartContainer
        config={chartConfig}
        className="mx-auto aspect-square w-full h-full"
      >
        <RechartsPieChart>
          <Pie
            data={chartData}
            dataKey="value"
            nameKey="name"
            innerRadius={"70%"}
            outerRadius={"100%"}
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
    </div>
  )
}
