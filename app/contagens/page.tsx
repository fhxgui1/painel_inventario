
"use client"

import * as React from "react"
import { useRouter } from "next/navigation"
import { fetchInventoryCounts, InventoryCount } from "@/lib/api"
import { cn } from "@/lib/utils"

export default function ContagensPage() {
    const router = useRouter()
    const [data, setData] = React.useState<InventoryCount[]>([])
    const [filteredData, setFilteredData] = React.useState<InventoryCount[]>([])
    const [loading, setLoading] = React.useState(true)
    const [globalFilter, setGlobalFilter] = React.useState("")
    const [columnFilters, setColumnFilters] = React.useState<Record<string, string>>({})
    const [lastRefreshed, setLastRefreshed] = React.useState<Date>(new Date())

    // Columns definition based on user request
    const columns: { key: keyof InventoryCount | 'total'; label: string }[] = [
        { key: 'idseq', label: 'index' },
        { key: 'idlocal', label: 'ID Local' },
        { key: 'sku', label: 'SKU' },
        { key: 'barra', label: 'Barra' },
        { key: 'qtd', label: 'Qtd' },
        { key: 'fator', label: 'Fator' },
        { key: 'total', label: 'Total' }, // Computed
        { key: 'liberado', label: 'Liberado' },
        { key: 'ignorada', label: 'Ignorada' },
    ]

    const [currentPage, setCurrentPage] = React.useState(1)
    const ITEMS_PER_PAGE = 1000

    const loadData = async () => {
        try {
            const result = await fetchInventoryCounts()
            setData(result)
            setLastRefreshed(new Date())
        } catch (error) {
            console.error("Failed to fetch data", error)
        } finally {
            setLoading(false)
        }
    }

    // Initial load and interval
    // Initial load and interval
    React.useEffect(() => {
        loadData()
    }, [])

    // Filtering logic
    React.useEffect(() => {
        let result = data

        // Global Filter
        if (globalFilter) {
            const lowerGlobal = globalFilter.toLowerCase()
            result = result.filter(item => {
                const total = item.qtd * item.fator
                // Create a searchable object including computed fields
                const searchable = { ...item, total }
                return Object.values(searchable).some(val =>
                    String(val).toLowerCase().includes(lowerGlobal)
                )
            })
        }

        // Column Filters
        Object.keys(columnFilters).forEach(key => {
            const filterValue = columnFilters[key].toLowerCase()
            if (filterValue) {
                result = result.filter(item => {
                    let val: any = item[key as keyof InventoryCount]
                    if (key === 'total') {
                        val = item.qtd * item.fator
                    }
                    return String(val).toLowerCase().includes(filterValue)
                })
            }
        })

        setFilteredData(result)
        setCurrentPage(1) // Reset to first page on filter change
    }, [data, globalFilter, columnFilters])

    const handleColumnFilterChange = (column: string, value: string) => {
        setColumnFilters(prev => ({
            ...prev,
            [column]: value
        }))
    }

    const handleRowClick = (idlocal: string) => {
        router.push(`/contagens/${idlocal}`)
    }

    const totalPages = Math.ceil(filteredData.length / ITEMS_PER_PAGE)
    const displayedData = filteredData.slice(
        (currentPage - 1) * ITEMS_PER_PAGE,
        currentPage * ITEMS_PER_PAGE
    )

    const handlePrevPage = () => {
        setCurrentPage(prev => Math.max(prev - 1, 1))
    }

    const handleNextPage = () => {
        setCurrentPage(prev => Math.min(prev + 1, totalPages))
    }

    return (
        <div className="flex flex-col gap-4 p-8 min-h-screen bg-muted/10">
            <div className="flex justify-between items-center">
                <h1 className="text-3xl font-bold tracking-tight">Lista de Contagens</h1>
                <div className="text-sm text-muted-foreground">
                    Atualizado em: {lastRefreshed.toLocaleTimeString()}
                </div>
            </div>

            {/* Main Search */}
            <div className="flex gap-2 items-center bg-card p-4 rounded-lg border shadow-sm">
                <span className="font-semibold">Pesquisa Geral:</span>
                <input
                    type="text"
                    placeholder="Pesquisar em todas as colunas..."
                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 max-w-sm"
                    value={globalFilter}
                    onChange={(e) => setGlobalFilter(e.target.value)}
                />
            </div>

            {/* Table Container */}
            <div className="rounded-md border bg-card shadow-sm overflow-x-auto">
                <table className="w-full text-sm text-left">
                    <thead className="bg-muted/50 text-muted-foreground">
                        <tr>
                            {columns.map((col) => (
                                <th key={col.key} className="p-3 font-medium whitespace-nowrap border-b">
                                    <div className="flex flex-col gap-2">
                                        <span className="capitalize">{col.label}</span>
                                        <input
                                            type="text"
                                            placeholder={`Filtrar ${col.label}`}
                                            className="h-7 w-full min-w-[80px] rounded border border-input bg-background px-2 text-xs focus:outline-none focus:ring-1 focus:ring-ring"
                                            value={columnFilters[col.key] || ''}
                                            onChange={(e) => handleColumnFilterChange(col.key, e.target.value)}
                                        />
                                    </div>
                                </th>
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                        {loading ? (
                            <tr>
                                <td colSpan={columns.length} className="p-4 text-center">Carregando...</td>
                            </tr>
                        ) : filteredData.length === 0 ? (
                            <tr>
                                <td colSpan={columns.length} className="p-4 text-center">Nenhum registro encontrado.</td>
                            </tr>
                        ) : (
                            displayedData.map((row) => (
                                <tr
                                    key={row.idseq}
                                    className="border-b hover:bg-muted/50 transition-colors cursor-pointer"
                                    onClick={() => handleRowClick(row.idlocal)}
                                >
                                    {columns.map((col) => {
                                        let cellValue: any = row[col.key as keyof InventoryCount]

                                        if (col.key === 'total') {
                                            cellValue = row.qtd * row.fator
                                        } else if (col.key === 'liberado' || col.key === 'ignorada') {
                                            cellValue = cellValue ? 'Sim' : 'Não'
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

            <div className="flex justify-between items-center text-sm text-muted-foreground">
                <div>
                    Total de registros: {filteredData.length} | Página {currentPage} de {totalPages || 1}
                </div>
                <div className="flex gap-2">
                    <button
                        onClick={handlePrevPage}
                        disabled={currentPage === 1}
                        className="px-3 py-1 rounded border bg-background disabled:opacity-50 disabled:cursor-not-allowed hover:bg-muted"
                    >
                        Anterior
                    </button>
                    <button
                        onClick={handleNextPage}
                        disabled={currentPage === totalPages || totalPages === 0}
                        className="px-3 py-1 rounded border bg-background disabled:opacity-50 disabled:cursor-not-allowed hover:bg-muted"
                    >
                        Próximo
                    </button>
                </div>
            </div>
        </div>
    )
}
