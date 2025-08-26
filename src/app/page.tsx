import { Factory, Footprints, Droplets, Box, RefreshCw, ListOrdered } from 'lucide-react';
import { getDashboardData } from '@/lib/data';
import type { DashboardData } from '@/lib/types';
import { ThemeToggle } from '@/components/dashboard/theme-toggle';
import { MetricCard } from '@/components/dashboard/metric-card';
import { WorkOrderTable } from '@/components/dashboard/work-order-table';
import { DowntimeAnalysis } from '@/components/dashboard/downtime-analysis';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

function formatNumber(num: number) {
  return new Intl.NumberFormat('en-US').format(num);
}

export default async function Home() {
  const data: DashboardData = getDashboardData();

  return (
    <div className="flex min-h-screen w-full flex-col bg-muted/40">
      <header className="sticky top-0 z-30 flex h-16 items-center gap-4 border-b bg-background/95 px-4 backdrop-blur-sm md:px-6">
        <div className="flex items-center gap-2">
          <Factory className="h-6 w-6 text-primary" />
          <h1 className="text-lg font-semibold tracking-tight md:text-xl">
            GOLDEN SHENZHEN SAFETY INDONESIA
          </h1>
        </div>
        <p className="hidden text-sm text-muted-foreground md:block">
          📊 Production Line Performance Analysis
        </p>
        <div className="ml-auto">
          <ThemeToggle />
        </div>
      </header>

      <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
        <div className="grid gap-4 md:grid-cols-3">
          <MetricCard
            title="Line Lasting"
            value={formatNumber(data.kpi.lasting)}
            icon={<Footprints className="h-5 w-5 text-muted-foreground" />}
          />
          <MetricCard
            title="Line PU Pouring"
            value={formatNumber(data.kpi.puPouring)}
            icon={<Droplets className="h-5 w-5 text-muted-foreground" />}
          />
          <MetricCard
            title="Line Packing"
            value={formatNumber(data.kpi.packing)}
            icon={<Box className="h-5 w-5 text-muted-foreground" />}
          />
        </div>

        <div className="grid gap-4 md:gap-8 lg:grid-cols-3">
          <div className="flex flex-col gap-4">
            <Card className="flex h-full flex-col">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <RefreshCw className="h-5 w-5" /> In Progress
                </CardTitle>
                <CardDescription>
                  Work orders currently in production.
                </CardDescription>
              </CardHeader>
              <CardContent className="flex-grow p-0">
                <WorkOrderTable title="Lasting" data={data.inProgress.lasting} />
                <WorkOrderTable title="PU Pouring" data={data.inProgress.puPouring} />
                <WorkOrderTable title="Packing" data={data.inProgress.packing} />
              </CardContent>
            </Card>
          </div>

          <div className="flex flex-col gap-4">
            <Card className="flex h-full flex-col">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <ListOrdered className="h-5 w-5" /> Production Queue
                </CardTitle>
                <CardDescription>Upcoming work orders.</CardDescription>
              </CardHeader>
              <CardContent className="flex-grow p-0">
                <WorkOrderTable title="Lasting" data={data.queue.lasting} />
                <WorkOrderTable title="PU Pouring" data={data.queue.puPouring} />
                <WorkOrderTable title="Packing" data={data.queue.packing} />
              </CardContent>
            </Card>
          </div>

          <div className="flex flex-col gap-4 md:gap-8">
            <DowntimeAnalysis downtime={data.downtime} />
          </div>
        </div>
      </main>
    </div>
  );
}
