import { Factory, TrendingUp, PackageCheck, ListTodo, Wrench, BrainCircuit, PanelLeft } from 'lucide-react';
import { getDashboardData } from '@/lib/data';
import type { DashboardData } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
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

  const SidebarContent = () => (
    <div className="flex h-full flex-col gap-4 bg-muted/40 p-4 lg:gap-6 lg:p-6">
      <div className="flex items-center gap-2">
        <Factory className="h-6 w-6 text-primary" />
        <h1 className="text-lg font-semibold tracking-tight md:text-xl">
          GSSI PULSE
        </h1>
      </div>
      <div className="flex flex-1 flex-col gap-4 overflow-auto">
        <MetricCard
          title="In Progress: Lasting"
          value={formatNumber(data.kpi.lasting)}
          icon={<TrendingUp className="h-5 w-5 text-muted-foreground" />}
          description="Total Qty SPK di line Lasting"
        />
        <MetricCard
          title="In Progress: PU Pouring"
          value={formatNumber(data.kpi.puPouring)}
          icon={<TrendingUp className="h-5 w-5 text-muted-foreground" />}
          description="Total Qty SPK di line PU Pouring"
        />
        <MetricCard
          title="In Progress: Packing"
          value={formatNumber(data.kpi.packing)}
          icon={<TrendingUp className="h-5 w-5 text-muted-foreground" />}
          description="Total Qty SPK di line Packing"
        />
        <div className="mt-auto">
          <DowntimeAnalysis downtime={data.downtime} />
        </div>
      </div>
    </div>
  );

  return (
    <div className="grid min-h-screen w-full lg:grid-cols-[280px_1fr]">
      <div className="hidden border-r bg-muted/40 lg:block">
        <SidebarContent />
      </div>
      <div className="flex flex-col">
        <header className="sticky top-0 z-10 flex h-16 items-center gap-4 border-b bg-background/80 px-4 backdrop-blur-sm lg:px-6">
          <Sheet>
            <SheetTrigger asChild>
              <Button
                variant="outline"
                size="icon"
                className="shrink-0 lg:hidden"
              >
                <PanelLeft className="h-5 w-5" />
                <span className="sr-only">Toggle navigation menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="flex flex-col p-0">
               <SidebarContent />
            </SheetContent>
          </Sheet>
           <div className="flex items-center gap-2">
              <h1 className="text-lg font-semibold tracking-tight">
                Production Dashboard
              </h1>
              <p className="hidden text-sm text-muted-foreground md:block">
                📊 Analisis Performa Line Produksi
              </p>
           </div>
        </header>
        <main className="flex flex-1 flex-col gap-4 p-4 lg:gap-6 lg:p-6">
            <Card className="flex-1">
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
            <Card className="flex-1">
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
        </main>
      </div>
    </div>
  );
}
