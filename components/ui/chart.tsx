
import { type ThemeProviderProps } from "next-themes"

// Placeholder for chart config types and utilities if needed broadly
// For now, simple export to allow imports to work
export type ChartConfig = {
    [k in string]: {
        label?: React.ReactNode
        icon?: React.ComponentType
    } & (
        | { color?: string; theme?: never }
        | { color?: never; theme: Record<keyof ThemeProviderProps, string> }
    )
}

import * as RechartsPrimitive from "recharts"
import { cn } from "@/lib/utils"
import React from "react"

const FormatContext = React.createContext<ChartConfig | null>(null)

export const ChartContainer = React.forwardRef<
    HTMLDivElement,
    React.ComponentProps<"div"> & {
        config: ChartConfig
        children: React.ComponentProps<typeof RechartsPrimitive.ResponsiveContainer>["children"]
    }
>(({ id, className, children, config, ...props }, ref) => {
    return (
        <FormatContext.Provider value={config}>
            <div
                ref={ref}
                className={cn(
                    "flex aspect-video justify-center text-xs [&_.recharts-cartesian-axis-tick_text]:fill-muted-foreground [&_.recharts-cartesian-grid_line[stroke='#ccc']]:stroke-border/50 [&_.recharts-curve.recharts-tooltip-cursor]:stroke-border [&_.recharts-dot[stroke='#fff']]:stroke-transparent [&_.recharts-layer]:outline-none [&_.recharts-polar-grid_[stroke='#ccc']]:stroke-border [&_.recharts-radial-bar-background-sector]:fill-muted [&_.recharts-rectangle.recharts-tooltip-cursor]:fill-muted [&_.recharts-reference-line_[stroke='#ccc']]:stroke-border [&_.recharts-sector[stroke='#fff']]:stroke-transparent [&_.recharts-sector]:outline-none [&_.recharts-surface]:outline-none",
                    className
                )}
                {...props}
            >
                <RechartsPrimitive.ResponsiveContainer>
                    {children}
                </RechartsPrimitive.ResponsiveContainer>
            </div>
        </FormatContext.Provider>
    )
})
ChartContainer.displayName = "ChartContainer"



export const ChartTooltip = RechartsPrimitive.Tooltip

interface ChartTooltipContentProps extends React.HTMLAttributes<HTMLDivElement> {
    active?: boolean
    payload?: any[]
    hideLabel?: boolean
    hideIndicator?: boolean
    indicator?: "line" | "dot" | "dashed"
    nameKey?: string
    labelKey?: string
    label?: string
    formatter?: any
    color?: string
    labelFormatter?: any
}

export const ChartTooltipContent = React.forwardRef<
    HTMLDivElement,
    ChartTooltipContentProps
>(({ active, payload, className, hideLabel = false, hideIndicator = false, indicator = "dot", label, labelFormatter, formatter, color, nameKey, labelKey }, ref) => {

    if (!active || !payload) {
        return null
    }

    return (
        <div
            ref={ref}
            className={cn(
                "grid min-w-[8rem] items-start gap-1.5 rounded-lg border border-border/50 bg-background px-2.5 py-1.5 text-xs shadow-xl",
                className
            )}
        >
            {!hideLabel && (
                <div className="mb-1.5 font-medium">{label}</div>
            )}
            <div className="grid gap-1.5">
                {payload.map((item, index) => {
                    const key = `${nameKey || item.name || item.dataKey || "value"}`
                    // Simplified tooltip content for brevity and since I don't have the full CSS vars set up perfectly without full shadcn install
                    return (
                        <div key={index} className="flex w-full flex-wrap items-stretch gap-2 [&>svg]:h-2.5 [&>svg]:w-2.5 [&>svg]:text-muted-foreground text-foreground">
                            <div className="flex flex-1 justify-between leading-none items-center">
                                <div className="grid gap-1.5">
                                    <span className="text-muted-foreground">{item.name}:</span>
                                </div>
                                <span className="font-mono font-medium tabular-nums text-foreground">
                                    {item.value}
                                </span>
                            </div>
                        </div>
                    )
                })}
            </div>
        </div>
    )
})
ChartTooltipContent.displayName = "ChartTooltipContent"

