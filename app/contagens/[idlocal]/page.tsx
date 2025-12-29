"use client"

import * as React from "react"
import { useParams, useRouter } from "next/navigation"
import { fetchInventoryItemsByLocal, InventoryCount } from "@/lib/api"
import { ArrowLeft } from "lucide-react"

export default function LocationDetailsPage() {
    const params = useParams()
    const router = useRouter()
    const idlocal = params?.idlocal as string

    const [data, setData] = React.useState<InventoryCount[]>([])
    const [loading, setLoading] = React.useState(true)

    // Columns definition
    const columns: { key: keyof InventoryCount | 'total'; label: string }[] = [
        { key: 'idseq', label: 'Sequência' },
        { key: 'sku', label: 'SKU' },
        { key: 'barra', label: 'Barra' },
        { key: 'qtd', label: 'Qtd' },
        { key: 'fator', label: 'Fator' },
        { key: 'total', label: 'Total' }, // Computed
        { key: 'liberado', label: 'Liberado' },
        { key: 'ignorada', label: 'Ignorada' },
    ]

    React.useEffect(() => {
        if (idlocal) {
            const loadData = async () => {
                try {
                    const result = await fetchInventoryItemsByLocal(idlocal)
                    console.log(result)
                    setData(result)
                } catch (error) {
                    console.error("Failed to fetch data", error)
                } finally {
                    setLoading(false)
                }
            }
            loadData()
        }
    }, [idlocal])

    const totalQuantity = React.useMemo(() => {
        return data.reduce((acc, item) => {
            if (item.ignorada === 'S') return acc
            return acc + (item.qtd * item.fator)
        }, 0)
    }, [data])

    return (
        <div className="flex flex-col gap-4 p-8 min-h-screen bg-muted/10">
            <div className="flex items-center gap-4">
                <button
                    onClick={() => router.back()}
                    className="p-2 hover:bg-muted rounded-full transition-colors"
                >
                    <ArrowLeft className="w-6 h-6" />
                </button>
                <div className="flex flex-col">
                    <h1 className="text-3xl font-bold tracking-tight">Detalhes do Local: {decodeURIComponent(idlocal)}</h1>
                    <div className="text-sm text-muted-foreground">
                        Total de itens: {data.length}
                    </div>
                </div>
            </div>

            {/* Legend / Summary */}
            <div className="bg-card p-4 rounded-lg border shadow-sm flex items-center gap-2">
                <span className="text-sm font-medium text-muted-foreground">Quantidade Total (exceto ignoradas):</span>
                <span className="text-2xl font-bold">{totalQuantity}</span>
            </div>

            {/* Table Container */}
            <div className="rounded-md border bg-card shadow-sm overflow-x-auto">
                <table className="w-full text-sm text-left">
                    <thead className="bg-muted/50 text-muted-foreground">
                        <tr>
                            {columns.map((col) => (
                                <th key={col.key} className="p-3 font-medium whitespace-nowrap border-b">
                                    {col.label}
                                </th>
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                        {loading ? (
                            <tr>
                                <td colSpan={columns.length} className="p-4 text-center">Carregando...</td>
                            </tr>
                        ) : data.length === 0 ? (
                            <tr>
                                <td colSpan={columns.length} className="p-4 text-center">Nenhum registro encontrado para este local.</td>
                            </tr>
                        ) : (
                            data.map((row) => (
                                <tr key={row.index} className="border-b hover:bg-muted/50 transition-colors">
                                    {columns.map((col) => {
                                        let cellValue: any = row[col.key as keyof InventoryCount]

                                        if (col.key === 'total') {
                                            cellValue = row.qtd * row.fator
                                        } else if (col.key === 'liberado' || col.key === 'ignorada') {
                                            // Handle 'S'/'N' strings from backend
                                            cellValue = cellValue === 'S' ? 'Sim' : 'Não'
                                        }

                                        return (
                                            <td key={col.key} className="p-3 whitespace-nowrap">
                                                {cellValue}
                                            </td>
                                        )
                                    })}
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    )
}
