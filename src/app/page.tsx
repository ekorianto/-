'use client';

import { useState, useEffect } from 'react';
import { Factory, TrendingUp, PackageCheck, ListTodo, Wrench, PanelLeft, Clock, Activity, Box, FileText } from 'lucide-react';
import { getDashboardData } from '@/lib/data';
import type { DashboardData, WorkOrder } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { MetricCard } from '@/components/dashboard/metric-card';
import { DowntimeAnalysis } from '@/components/dashboard/downtime-analysis';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { WorkOrderTable } from '@/components/dashboard/work-order-table';
import { Skeleton } from '@/components/ui/skeleton';

function formatNumber(num: number) {
  if (typeof num !== 'number') return '0';
  return new Intl.NumberFormat('en-US').format(num);
}

const LineCard = ({ title, data, icon, color }: { title: string, data: WorkOrder[], icon: React.ReactNode, color: string }) => (
    <Card className="h-full">
        <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base font-semibold" style={{ color }}>
                {icon} {title}
            </CardTitle>
        </CardHeader>
        <CardContent>
            <WorkOrderTable data={data} />
        </CardContent>
    </Card>
);


const DashboardContent = () => {
  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = () => {
        try {
            const dashboardData = getDashboardData();
            setData(dashboardData);
        } catch (error) {
            console.error("Failed to fetch data", error);
        } finally {
            if (loading) setLoading(false);
        }
    };
    
    fetchData(); // Fetch data on initial load
    const intervalId = setInterval(fetchData, 60000); // Refresh every 60 seconds
    return () => clearInterval(intervalId); // Cleanup on component unmount
  }, [loading]); // dependency on loading to set it to false once

  if (loading || !data) {
    return (
      <div className="flex flex-1 flex-col gap-4 p-4 lg:gap-6 lg:p-6">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-2">
            <Card>
              <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                      <PackageCheck className="h-5 w-5" /> Work Orders In Progress
                  </CardTitle>
                  <CardDescription>
                      Daftar SPK yang sedang berjalan di setiap lini produksi.
                  </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                  <Skeleton className="h-48 w-full" />
                  <Skeleton className="h-48 w-full" />
                  <Skeleton className="h-48 w-full" />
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
              <CardContent className="space-y-4">
                  <Skeleton className="h-48 w-full" />
                  <Skeleton className="h-48 w-full" />
                  <Skeleton className="h-48 w-full" />
              </CardContent>
            </Card>
        </div>
      </div>
    );
  }

  return (
    <main className="flex flex-1 flex-col gap-4 p-4 lg:gap-6 lg:p-6">
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-2">
        {/* Kolom Kiri: In Progress */}
        <div className="space-y-6">
            <div>
                 <CardTitle className="flex items-center gap-2 text-lg mb-4">
                      <Activity className="h-6 w-6" /> Work Orders In Progress
                  </CardTitle>
                  <CardDescription>
                      Daftar SPK yang sedang berjalan di setiap lini produksi.
                  </CardDescription>
            </div>
          <LineCard title="Lasting" data={data.inProgress.lasting} icon={<TrendingUp className="h-5 w-5" />} color="hsl(var(--chart-1))" />
          <LineCard title="PU Pouring" data={data.inProgress.puPouring} icon={<TrendingUp className="h-5 w-5" />} color="hsl(var(--chart-2))" />
          <LineCard title="Packing" data={data.inProgress.packing} icon={<TrendingUp className="h-5 w-5" />} color="hsl(var(--chart-3))" />
        </div>

        {/* Kolom Kanan: Queue */}
        <div className="space-y-6">
            <div>
                 <CardTitle className="flex items-center gap-2 text-lg mb-4">
                      <ListTodo className="h-6 w-6" /> Production Queue
                  </CardTitle>
                  <CardDescription>
                      Daftar SPK yang akan masuk dalam antrian produksi.
                  </CardDescription>
            </div>
          <LineCard title="Lasting" data={data.queue.lasting} icon={<Clock className="h-5 w-5" />} color="hsl(var(--chart-1))" />
          <LineCard title="PU Pouring" data={data.queue.puPouring} icon={<Clock className="h-5 w-5" />} color="hsl(var(--chart-2))" />
          <LineCard title="Packing" data={data.queue.packing} icon={<Clock className="h-5 w-5" />} color="hsl(var(--chart-3))" />
        </div>
      </div>
    </main>
  );
};


const SidebarContent = () => {
  const [data, setData] = useState<DashboardData | null>(null);

  useEffect(() => {
    const fetchData = () => {
      const dashboardData = getDashboardData();
      setData(dashboardData);
    };
    fetchData();
    const intervalId = setInterval(fetchData, 60000);
    return () => clearInterval(intervalId);
  }, []);

  if (!data) {
     return (
       <div className="flex h-full flex-col gap-4 bg-muted/40 p-4 lg:gap-6 lg:p-6">
          <div className="flex items-center gap-2 border-b pb-4">
            <Factory className="h-7 w-7 text-primary" />
            <h1 className="text-sm font-bold tracking-tight md:text-base">
              GOLDEN SHENZHEN SAFETY INDONESIA
            </h1>
          </div>
          <div className="flex flex-1 flex-col gap-4 overflow-auto">
             <Skeleton className="h-24 w-full" />
             <Skeleton className="h-24 w-full" />
             <Skeleton className="h-24 w-full" />
            <div className="mt-auto">
              <Skeleton className="h-64 w-full" />
            </div>
          </div>
        </div>
     );
  }

  return (
    <div className="flex h-full flex-col gap-4 bg-card p-4 lg:gap-6 lg:p-6">
      <div className="flex items-center gap-2 border-b pb-4">
        <Factory className="h-7 w-7 text-primary" />
        <h1 className="text-sm font-bold tracking-tight md:text-base">
          GOLDEN SHENZHEN SAFETY INDONESIA
        </h1>
      </div>
      <div className="flex flex-1 flex-col gap-4 overflow-auto">
        <h2 className="text-md font-semibold text-muted-foreground">KPI In Progress</h2>
        <MetricCard
          title="Lasting"
          value={formatNumber(data.kpi.lasting)}
          icon={<PackageCheck className="h-5 w-5 text-[hsl(var(--chart-1))]" />}
          description="Total Qty SPK"
        />
        <MetricCard
          title="PU Pouring"
          value={formatNumber(data.kpi.puPouring)}
          icon={<PackageCheck className="h-5 w-5 text-[hsl(var(--chart-2))]" />}
          description="Total Qty SPK"
        />
        <MetricCard
          title="Packing"
          value={formatNumber(data.kpi.packing)}
          icon={<PackageCheck className="h-5 w-5 text-[hsl(var(--chart-3))]" />}
          description="Total Qty SPK"
        />
        <div className="mt-auto">
          <DowntimeAnalysis downtime={data.downtime} />
        </div>
      </div>
    </div>
  );
};


export default function Home() {
  return (
    <div className="grid min-h-screen w-full lg:grid-cols-[320px_1fr]">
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
                📊 Real-time Production Line Performance Analysis
              </p>
           </div>
        </header>
        <DashboardContent />
      </div>
    </div>
  );
}
