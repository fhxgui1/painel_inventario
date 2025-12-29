
import { fetchDashboardData } from "@/lib/api";
import { InventoryPieChart } from "@/components/dashboard/inventory-pie-chart";
import { ReleasedAddressesChart } from "@/components/dashboard/released-addresses-chart";
import { CountingSpeedChart } from "@/components/dashboard/counting-speed-chart";
import { TotalItemsChart } from "@/components/dashboard/total-items-chart";
import { DeviationGaugeChart } from "@/components/dashboard/deviation-gauge-chart";
import { UnifiedAuditChart } from "@/components/dashboard/unified-audit-chart";

export default async function DashboardPage() {
    const data = await fetchDashboardData();
    console.log(data)

    return (
        <div className="flex flex-col gap-4 p-8 bg-muted/10 min-h-screen">
            <h1 className="text-3xl font-bold tracking-tight">Dashboard de Inventário</h1>

            {/* Top Section: Overview */}
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">

                {/* Inventory Progress - Large Pie Chart (Span 3 chars) */}
                <div className="col-span-3">
                    <InventoryPieChart progress={data.inventoryProgress} />
                </div>

                {/* Released Addresses - Card with Pie Chart (Span 2) */}
                <div className="col-span-2">
                    <ReleasedAddressesChart released={data.releasedAddresses.released} blocked={data.releasedAddresses.blocked} />
                </div>

                {/* Deviation Gauge - Separate Card (Span 2) */}
                <div className="col-span-2">
                    <DeviationGaugeChart percentage={data.deviationPercentage} />
                </div>
            </div>

            {/* Bottom Section: Performance Trends & Audit (Unified Row) */}
            <div className="grid gap-4 md:grid-cols-3">
                <CountingSpeedChart data={data.countingSpeed} />
                <TotalItemsChart data={data.totalItemsCounted} />
                <UnifiedAuditChart
                    firstCount={data.audit.firstCount}
                    secondCount={data.audit.secondCount}
                    thirdCount={data.audit.thirdCount}
                />
            </div>

        </div>
    );
}
