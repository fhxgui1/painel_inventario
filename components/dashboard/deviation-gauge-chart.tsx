
"use client"

import * as React from "react"
import { PieChart, Pie, Cell } from "recharts"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"

interface DeviationGaugeChartProps {
    percentage: number
}

export function DeviationGaugeChart({ percentage }: DeviationGaugeChartProps) {
    // Gauge logic: 
    // We want a gauge from 180deg to 0deg (semicircle) or full circle?
    // User requested "gauge chart showing percent of deviation".
    // Let's do a semi-circle gauge.

    // Normalize percentage to visual (e.g. max 10% is full gauge?)
    // Or just 0-100? Deviation is usually low, so maybe 0-5% is the range?
    // Let's assume 0-10% range for visual impact, but display actual value.

    const maxVal = 10; // Visual max
    const normalizedValue = Math.min(percentage, maxVal);

    const data = [
        { name: "Deviation", value: normalizedValue },
        { name: "Remaining", value: maxVal - normalizedValue },
    ];

    const COLORS = ['#ef4444', '#e5e7eb']; // Red for deviation, Gray for background

    const chartConfig = {
        deviation: {
            label: "Desvio",
            color: "hsl(var(--chart-1))",
        },
    }

    return (
        <Card className="flex flex-col h-full">
            <CardHeader className="items-center pb-0">
                <CardTitle>Desvio</CardTitle>
                <CardDescription>Percentual de Desvio</CardDescription>
            </CardHeader>
            <CardContent className="flex-1 pb-0 min-h-[200px]">
                <ChartContainer
                    config={chartConfig}
                    className="mx-auto aspect-square max-h-[250px]"
                >
                    <PieChart>
                        <Pie
                            data={data}
                            cx="50%"
                            cy="70%" // Move down for semi-circle
                            startAngle={180}
                            endAngle={0}
                            innerRadius={60}
                            outerRadius={80}
                            dataKey="value"
                        >
                            <Cell key="deviation" fill={COLORS[0]} />
                            <Cell key="remaining" fill={COLORS[1]} />
                        </Pie>
                        <text x="50%" y="65%" textAnchor="middle" dominantBaseline="middle" className="fill-foreground text-3xl font-bold">
                            {percentage}%
                        </text>
                        <text x="50%" y="75%" textAnchor="middle" dominantBaseline="middle" className="fill-muted-foreground text-sm">
                            Desvio Total
                        </text>
                    </PieChart>
                </ChartContainer>
            </CardContent>
        </Card>
    )
}
