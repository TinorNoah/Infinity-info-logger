import { useStats, useActivity } from "@/hooks/useInfinityData";
import { StatsCard } from "./StatsCard";
import { ActivityChart } from "./ActivityChart";
import { LayoutDashboard, Users, Folder, FileText } from "lucide-react";


export function DashboardView() {
    const { data: stats } = useStats();
    const { data: activity } = useActivity();

    // For "Recent Items", we might need a specific endpoint or just fetch from a default folder?
    // Since we don't have a "global recent items" endpoint yet, let's skip the table for now 
    // or just show a placeholder. 
    // Actually, let's implement a simple "Recent Items" fetch if possible, 
    // but for now, let's focus on the stats and chart.



    return (
        <div className="p-8 space-y-8 h-full overflow-y-auto">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-3xl font-bold tracking-tight">Dashboard</h2>
                    <p className="text-muted-foreground">Overview of your Infinity workspace.</p>
                </div>
                {/* <Button onClick={handleSync} disabled={isSyncing} variant="outline">
           <Database className="mr-2 h-4 w-4" />
           Sync Data
        </Button> */}
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                <StatsCard
                    title="Workspaces"
                    value={stats?.workspaces || 0}
                    icon={Users}
                    description="Total workspaces"
                />
                <StatsCard
                    title="Boards"
                    value={stats?.boards || 0}
                    icon={LayoutDashboard}
                    description="Total boards"
                />
                <StatsCard
                    title="Folders"
                    value={stats?.folders || 0}
                    icon={Folder}
                    description="Total folders"
                />
                <StatsCard
                    title="Items"
                    value={stats?.items || 0}
                    icon={FileText}
                    description="Total items stored"
                />
            </div>

            <div className="grid gap-4 md:grid-cols-1 lg:grid-cols-7">
                <ActivityChart data={activity || []} />

                {/* Placeholder for Recent Activity or another widget */}
                <div className="col-span-3 bg-card/40 backdrop-blur-sm border border-white/10 rounded-xl p-6">
                    <h3 className="font-semibold mb-4">Quick Actions</h3>
                    <div className="space-y-2">
                        <p className="text-sm text-muted-foreground">Select a workspace from the sidebar to view details or sync data.</p>
                    </div>
                </div>
            </div>
        </div>
    );
}
