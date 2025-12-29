
"use client"

import * as React from "react"
import { Pie, PieChart, Cell } from "recharts"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"

const COLORS = ['#3b82f6', '#f43f5e']; // Blue-500 for released, Rose-500 for blocked

interface ReleasedAddressesChartProps {
    released: number
    blocked: number
}

export function ReleasedAddressesChart({ released, blocked }: ReleasedAddressesChartProps) {
    const data = [
        { name: "Liberado", value: released },
        { name: "Bloqueado", value: blocked },
    ]
    const total = released + blocked;
    const releasedPercent = ((released / total) * 100).toFixed(1);

    const chartConfig = {
        released: {
            label: "Liberado",
            color: "hsl(var(--chart-1))",
        },
        blocked: {
            label: "Bloqueado",
            color: "hsl(var(--chart-2))",
        },
    }

    return (
        <Card className="flex flex-col h-full">
            <CardHeader className="items-center pb-0">
                <CardTitle>Endereços</CardTitle>
                <CardDescription>Status de Liberação</CardDescription>
            </CardHeader>
            <CardContent className="flex-1 pb-0 min-h-[200px]">
                <ChartContainer
                    config={chartConfig}
                    className="mx-auto aspect-square max-h-[250px]"
                >
                    <PieChart>
                        <ChartTooltip
                            content={<ChartTooltipContent hideLabel />}
                        />
                        <Pie
                            data={data}
                            dataKey="value"
                            nameKey="name"
                            innerRadius={40}
                            radius={70}
                        >
                            {data.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                            ))}
                        </Pie>
                        <text x="50%" y="50%" textAnchor="middle" dominantBaseline="middle" className="fill-foreground font-bold text-xl">
                            {releasedPercent}%
                        </text>
                        <text x="50%" y="60%" textAnchor="middle" dominantBaseline="middle" className="fill-muted-foreground text-xs">
                            Liberado
                        </text>
                    </PieChart>
                </ChartContainer>
            </CardContent>
        </Card>
    )
}
