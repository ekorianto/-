import { Factory, TrendingUp, PackageCheck, ListTodo, Wrench, BrainCircuit } from 'lucide-react';
import { getDashboardData } from '@/lib/data';
import type { DashboardData } from '@/lib/types';
import { ThemeToggle } from '@/components/dashboard/theme-toggle';
import { MetricCard } from '@/components/dashboard/metric-card';
import { DowntimeAnalysis } from '@/components/dashboard/downtime-analysis';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { WorkOrderTable } from '@/components/dashboard/work-order-table';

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
          📊 Analisis Performa Line Produksi
        </p>
        <div className="ml-auto">
          <ThemeToggle />
        </div>
      </header>

      <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-8">
            <MetricCard
                title="Total In Progress: Lasting"
                value={formatNumber(data.kpi.lasting)}
                icon={<TrendingUp className="h-5 w-5 text-muted-foreground" />}
                description="Total Qty SPK di line Lasting"
            />
            <MetricCard
                title="Total In Progress: PU Pouring"
                value={formatNumber(data.kpi.puPouring)}
                icon={<TrendingUp className="h-5 w-5 text-muted-foreground" />}
                description="Total Qty SPK di line PU Pouring"
            />
            <MetricCard
                title="Total In Progress: Packing"
                value={formatNumber(data.kpi.packing)}
                icon={<TrendingUp className="h-5 w-5 text-muted-foreground" />}
                description="Total Qty SPK di line Packing"
            />
        </div>

        <div className="grid grid-cols-1 gap-4 md:gap-8 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <div className="grid gap-4 md:gap-8">
               <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <PackageCheck className="h-5 w-5" /> Work Orders In Progress
                    </CardTitle>
                    <CardDescription>
                        Daftar SPK yang sedang berjalan di setiap lini produksi.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <Tabs defaultValue="lasting">
                        <TabsList className="grid w-full grid-cols-3">
                            <TabsTrigger value="lasting">Lasting</TabsTrigger>
                            <TabsTrigger value="pu-pouring">PU Pouring</TabsTrigger>
                            <TabsTrigger value="packing">Packing</TabsTrigger>
                        </TabsList>
                        <TabsContent value="lasting">
                            <WorkOrderTable data={data.inProgress.lasting} />
                        </TabsContent>
                        <TabsContent value="pu-pouring">
                            <WorkOrderTable data={data.inProgress.puPouring} />
                        </TabsContent>
                        <TabsContent value="packing">
                            <WorkOrderTable data={data.inProgress.packing} />
                        </TabsContent>
                    </Tabs>
                </CardContent>
               </Card>
               <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <ListTodo className="h-5 w-5" /> Production Queue
                    </CardTitle>
                    <CardDescription>
                        Daftar SPK yang akan masuk dalam antrian produksi.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <Tabs defaultValue="lasting">
                        <TabsList className="grid w-full grid-cols-3">
                            <TabsTrigger value="lasting">Lasting</TabsTrigger>
                            <TabsTrigger value="pu-pouring">PU Pouring</TabsTrigger>
                            <TabsTrigger value="packing">Packing</TabsTrigger>
                        </TabsList>
                        <TabsContent value="lasting">
                            <WorkOrderTable data={data.queue.lasting} />
                        </TabsContent>
                        <TabsContent value="pu-pouring">
                            <WorkOrderTable data={data.queue.puPouring} />
                        </TabsContent>
                        <TabsContent value="packing">
                             <WorkOrderTable data={data.queue.packing} />
                        </TabsContent>
                    </Tabs>
                </CardContent>
               </Card>
            </div>
          </div>
          <div className="flex flex-col gap-4 md:gap-8">
             <DowntimeAnalysis downtime={data.downtime} />
          </div>
        </div>
      </main>
    </div>
  );
}
