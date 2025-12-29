
"use client"

import * as React from "react"
import { CartesianGrid, Line, LineChart, XAxis, YAxis } from "recharts"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"

interface CountingSpeedChartProps {
    data: { time: string; itemsPerMin: number }[]
}

export function CountingSpeedChart({ data }: CountingSpeedChartProps) {
    const chartConfig = {
        itemsPerMin: {
            label: "Itens/Min",
            color: "#8884d8",
        },
    }

    return (
        <Card className="h-full">
            <CardHeader>
                <CardTitle>Velocidade Média de Contagem</CardTitle>
                <CardDescription>Itens por minuto ao longo do tempo</CardDescription>
            </CardHeader>
            <CardContent className="min-h-[250px]">
                <ChartContainer config={chartConfig} className="w-full h-[300px]">
                    <LineChart
                        accessibilityLayer
                        data={data}
                        margin={{
                            left: 12,
                            right: 12,
                        }}
                    >
                        <CartesianGrid vertical={false} />
                        <XAxis
                            dataKey="time"
                            tickLine={false}
                            axisLine={false}
                            tickMargin={8}
                        />
                        <YAxis
                            tickLine={false}
                            axisLine={false}
                            tickMargin={8}
                        />
                        <ChartTooltip
                            cursor={false}
                            content={<ChartTooltipContent hideLabel />}
                        />
                        <Line
                            dataKey="itemsPerMin"
                            type="natural"
                            stroke="#8b5cf6"
                            strokeWidth={2}
                            dot={false}
                        />
                    </LineChart>
                </ChartContainer>
            </CardContent>
        </Card>
    )
}
