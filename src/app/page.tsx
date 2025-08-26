
'use client';

import { useState, useEffect } from 'react';
import { HardHat, TrendingUp, PackageCheck, ListTodo, Wrench, Clock, Activity, Droplets, Box } from 'lucide-react';
import { getDashboardData } from '@/lib/data';
import type { DashboardData, WorkOrder } from '@/lib/types';
import { MetricCard } from '@/components/dashboard/metric-card';
import { DowntimeAnalysis } from '@/components/dashboard/downtime-analysis';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { WorkOrderTable } from '@/components/dashboard/work-order-table';
import { Skeleton } from '@/components/ui/skeleton';

function formatNumber(num: number) {
  if (typeof num !== 'number' || isNaN(num)) return '0';
  return new Intl.NumberFormat('en-US').format(num);
}

const LineCard = ({ title, data, icon, color, showActualQty = false }: { title: string, data: WorkOrder[], icon: React.ReactNode, color: string, showActualQty?: boolean }) => (
    <Card className="flex flex-col h-full border-t-4" style={{ borderTopColor: color }}>
        <CardHeader>
            <CardTitle className="flex items-center gap-3 text-lg font-bold" style={{ color }}>
                {icon} {title}
            </CardTitle>
        </CardHeader>
        <CardContent className="flex-grow">
            <WorkOrderTable data={data} showActualQty={showActualQty} />
        </CardContent>
    </Card>
);

const DashboardContent = () => {
  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
        try {
            setLoading(true);
            const dashboardData = await getDashboardData();
            setData(dashboardData);
        } catch (error) {
            console.error("Failed to fetch data", error);
        } finally {
            setLoading(false);
        }
    };
    
    fetchData();
    const intervalId = setInterval(fetchData, 60000);
    return () => clearInterval(intervalId);
  }, []);

  if (loading || !data) {
    return (
      <div className="flex-1 p-6 grid grid-cols-2 grid-rows-1 gap-6">
          <Card className="flex flex-col">
            <CardHeader><CardTitle><Skeleton className="h-8 w-52" /></CardTitle></CardHeader>
            <CardContent className="flex-1 grid grid-cols-1 gap-4"><Skeleton className="h-full w-full" /><Skeleton className="h-full w-full" /><Skeleton className="h-full w-full" /></CardContent>
          </Card>
          <Card className="flex flex-col">
            <CardHeader><CardTitle><Skeleton className="h-8 w-52" /></CardTitle></CardHeader>
            <CardContent className="flex-1 grid grid-cols-1 gap-4"><Skeleton className="h-full w-full" /><Skeleton className="h-full w-full" /><Skeleton className="h-full w-full" /></CardContent>
          </Card>
      </div>
    );
  }

  return (
    <main className="flex-1 p-6 grid grid-cols-2 grid-rows-1 gap-6 overflow-hidden">
      {/* Kolom Kiri: In Progress */}
      <div className="flex flex-col gap-6">
          <h2 className="text-2xl font-bold flex items-center gap-3">
              <Activity className="h-7 w-7" /> Work Orders In Progress
          </h2>
          <div className="flex-1 grid grid-cols-1 grid-rows-3 gap-6">
            <LineCard title="Lasting" data={data.inProgress.lasting} icon={<TrendingUp className="h-6 w-6" />} color="hsl(var(--chart-1))" showActualQty={true} />
            <LineCard title="PU Pouring" data={data.inProgress.puPouring} icon={<Droplets className="h-6 w-6" />} color="hsl(var(--chart-2))" showActualQty={true}/>
            <LineCard title="Packing" data={data.inProgress.packing} icon={<Box className="h-6 w-6" />} color="hsl(var(--chart-3))" showActualQty={true}/>
          </div>
      </div>

      {/* Kolom Kanan: Queue */}
      <div className="flex flex-col gap-6">
          <h2 className="text-2xl font-bold flex items-center gap-3">
              <ListTodo className="h-7 w-7" /> Production Queue
          </h2>
          <div className="flex-1 grid grid-cols-1 grid-rows-3 gap-6">
            <LineCard title="Lasting" data={data.queue.lasting} icon={<Clock className="h-6 w-6" />} color="hsl(var(--chart-1))" />
            <LineCard title="PU Pouring" data={data.queue.puPouring} icon={<Clock className="h-6 w-6" />} color="hsl(var(--chart-2))" />
            <LineCard title="Packing" data={data.queue.packing} icon={<Clock className="h-6 w-6" />} color="hsl(var(--chart-3))" />
          </div>
      </div>
    </main>
  );
};


const SidebarContent = () => {
  const [data, setData] = useState<DashboardData | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      const dashboardData = await getDashboardData();
      setData(dashboardData);
    };
    fetchData();
    const intervalId = setInterval(fetchData, 60000);
    return () => clearInterval(intervalId);
  }, []);

  return (
    <div className="flex h-full flex-col gap-4 bg-card p-4">
      <div className="flex items-center gap-3 border-b pb-4">
        <HardHat className="h-10 w-10 text-primary" />
        <h1 className="text-xl font-bold tracking-tight text-primary">
          GOLDEN SHENZHEN SAFETY INDONESIA
        </h1>
      </div>
      <div className="flex flex-1 flex-col gap-4 overflow-auto">
        <h2 className="text-lg font-bold text-muted-foreground">REALTIME OUTPUT</h2>
        {!data ? (
          <>
            <Skeleton className="h-28 w-full" />
            <Skeleton className="h-28 w-full" />
            <Skeleton className="h-28 w-full" />
          </>
        ) : (
          <>
            <MetricCard
              title="Lasting"
              value={formatNumber(data.kpi.lasting)}
              icon={<PackageCheck className="h-8 w-8 text-[hsl(var(--chart-1))]" />}
              description="Total Output Aktual"
            />
            <MetricCard
              title="PU Pouring"
              value={formatNumber(data.kpi.puPouring)}
              icon={<Droplets className="h-8 w-8 text-[hsl(var(--chart-2))]" />}
              description="Total Output Aktual"
            />
            <MetricCard
              title="Packing"
              value={formatNumber(data.kpi.packing)}
              icon={<Box className="h-8 w-8 text-[hsl(var(--chart-3))]" />}
              description="Total Output Aktual"
            />
          </>
        )}
        <div className="mt-auto">
          {!data ? <Skeleton className="h-64 w-full" /> : <DowntimeAnalysis downtime={data.downtime} />}
        </div>
      </div>
    </div>
  );
};

export default function Home() {
  return (
    <div className="grid h-screen w-full grid-cols-[380px_1fr] overflow-hidden">
      <div className="border-r bg-card">
        <SidebarContent />
      </div>
      <div className="flex flex-col h-full overflow-hidden bg-background">
        <header className="flex h-20 items-center gap-4 border-b bg-card px-6">
           <div className="flex items-center gap-3">
              <h1 className="text-2xl font-bold tracking-tight">
                Production Dashboard
              </h1>
              <p className="hidden text-base text-muted-foreground md:block">
                Real-time Production Line Performance Analysis
              </p>
           </div>
        </header>
        <DashboardContent />
      </div>
    </div>
  );
}
