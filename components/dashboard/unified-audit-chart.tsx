
"use client"

import * as React from "react"
import { Bar, BarChart, CartesianGrid, XAxis, Tooltip, Legend } from "recharts"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"

interface AuditData {
    category: string;
    value: number;
}

interface UnifiedAuditChartProps {
    firstCount: AuditData[];
    secondCount: AuditData[];
    thirdCount: AuditData[];
}

export function UnifiedAuditChart({ firstCount, secondCount, thirdCount }: UnifiedAuditChartProps) {

    const processData = (data: AuditData[]) => {
        const correct = data.find(d => d.category === 'Correto')?.value || 0;
        const divergent = data.find(d => d.category === 'Divergente')?.value || 0;
        return { correct, divergent };
    };

    const d1 = processData(firstCount);
    const d2 = processData(secondCount);
    const d3 = processData(thirdCount);

    const chartData = [
        { name: "1ª Cont.", correta: d1.correct, divergente: d1.divergent },
        { name: "2ª Cont.", correta: d2.correct, divergente: d2.divergent },
        { name: "3ª Cont.", correta: d3.correct, divergente: d3.divergent },
    ];

    const chartConfig = {
        correta: {
            label: "Correto",
            color: "#10b981", // emerald-500
        },
        divergente: {
            label: "Divergente",
            color: "#ef4444", // red-500
        },
    }

    return (
        <Card className="h-full">
            <CardHeader>
                <CardTitle>Auditoria</CardTitle>
                <CardDescription>Visão Geral das Contagens</CardDescription>
            </CardHeader>
            <CardContent>
                <ChartContainer config={chartConfig}>
                    <BarChart accessibilityLayer data={chartData}>
                        <CartesianGrid vertical={false} />
                        <XAxis
                            dataKey="name"
                            tickLine={false}
                            tickMargin={10}
                            axisLine={false}
                        />
                        <ChartTooltip content={<ChartTooltipContent indicator="dashed" />} />
                        <Legend verticalAlign="top" height={36} />
                        <Bar dataKey="correta" stackId="a" fill="var(--color-correta)" radius={[0, 0, 4, 4]} />
                        <Bar dataKey="divergente" stackId="a" fill="var(--color-divergente)" radius={[4, 4, 0, 0]} />
                    </BarChart>
                </ChartContainer>
            </CardContent>
        </Card>
    )
}
