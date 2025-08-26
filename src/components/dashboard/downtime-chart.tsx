"use client"

import * as React from "react"
import { Pie, PieChart as RechartsPieChart, ResponsiveContainer } from "recharts"
import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartLegend,
  ChartLegendContent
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
    <ChartContainer config={chartConfig} className="mx-auto aspect-square max-h-[250px]">
      <ResponsiveContainer width="100%" height={250}>
        <RechartsPieChart>
          <ChartTooltip
            cursor={false}
            content={<ChartTooltipContent hideLabel formatter={(value) => `${value} minutes`} />}
          />
          <Pie
            data={chartData}
            dataKey="value"
            nameKey="name"
            innerRadius={60}
            strokeWidth={5}
            labelLine={false}
            label={({
              cy,
              midAngle,
              innerRadius,
              outerRadius,
              value,
              index
            }) => {
              const RADIAN = Math.PI / 180
              const radius = 15 + innerRadius + (outerRadius - innerRadius)
              const x = cy + radius * Math.cos(-midAngle * RADIAN)
              const y = cy + radius * Math.sin(-midAngle * RADIAN)

              return (
                <text
                  x={x}
                  y={y}
                  className="fill-muted-foreground text-xs"
                  textAnchor={x > cy ? 'start' : 'end'}
                  dominantBaseline="central"
                >
                  {chartData[index].name.length > 15 ? chartData[index].name.substring(0,12)+'...' : chartData[index].name} ({value})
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
