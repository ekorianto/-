"use client"

import * as React from "react"
import { Pie, PieChart as RechartsPieChart, ResponsiveContainer } from "recharts"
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

export function DowntimeChart({ data }: DowntimeChartProps) {
  const chartData = data.map((item, index) => ({
    name: item.label,
    value: item.minutes,
    fill: `var(--color-chart-${(index % 5) + 1})`,
  }))

  const chartConfig = data.reduce((acc, item, index) => {
    const key = `chart-${(index % 5) + 1}`;
    acc[item.label] = {
      label: item.label,
      color: `hsl(var(--${key}))`,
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
            innerRadius={40}
            outerRadius={60}
            strokeWidth={2}
            labelLine={false}
            label={({
              cy,
              midAngle,
              innerRadius,
              outerRadius,
              percent,
              index
            }) => {
               if (percent < 0.05) return null; // Hide small labels
              const RADIAN = Math.PI / 180
              const radius = innerRadius + (outerRadius - innerRadius) * 0.5
              const x = cy + radius * Math.cos(-midAngle * RADIAN)
              const y = cy + radius * Math.sin(-midAngle * RADIAN)

              return (
                <text
                  x={x}
                  y={y}
                  fill="white"
                  className="text-[10px] font-bold"
                  textAnchor="middle"
                  dominantBaseline="central"
                >
                  {`${(percent * 100).toFixed(0)}%`}
                </text>
              )
            }}
          >
          </Pie>
        </RechartsPieChart>
      </ResponsiveContainer>
    </ChartContainer>
  )
}
