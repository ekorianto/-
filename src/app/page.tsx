'use client';

import { useState, useEffect } from 'react';
import { Factory, TrendingUp, PackageCheck, ListTodo, Wrench, Clock, Activity } from 'lucide-react';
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

const LineCard = ({ title, data, icon, color }: { title: string, data: WorkOrder[], icon: React.ReactNode, color: string }) => (
    <Card className="flex flex-col h-full border-l-4" style={{ borderLeftColor: color }}>
        <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg font-bold">
                {icon} {title}
            </CardTitle>
        </CardHeader>
        <CardContent className="flex-grow">
            <WorkOrderTable data={data} />
        </CardContent>
    </Card>
);

const DashboardContent = () => {
  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
        try {
            const dashboardData = await getDashboardData();
            setData(dashboardData);
        } catch (error) {
            console.error("Failed to fetch data", error);
        } finally {
            if (loading) setLoading(false);
        }
    };
    
    fetchData();
    const intervalId = setInterval(fetchData, 60000);
    return () => clearInterval(intervalId);
  }, [loading]);

  if (loading || !data) {
    return (
      <div className="flex-1 p-4 grid grid-cols-2 grid-rows-1 gap-4">
          <Card className="flex flex-col">
            <CardHeader><CardTitle><Skeleton className="h-6 w-48" /></CardTitle></CardHeader>
            <CardContent className="flex-1 grid grid-cols-1 gap-4"><Skeleton className="h-full w-full" /><Skeleton className="h-full w-full" /><Skeleton className="h-full w-full" /></CardContent>
          </Card>
          <Card className="flex flex-col">
            <CardHeader><CardTitle><Skeleton className="h-6 w-48" /></CardTitle></CardHeader>
            <CardContent className="flex-1 grid grid-cols-1 gap-4"><Skeleton className="h-full w-full" /><Skeleton className="h-full w-full" /><Skeleton className="h-full w-full" /></CardContent>
          </Card>
      </div>
    );
  }

  return (
    <main className="flex-1 p-6 grid grid-cols-2 grid-rows-1 gap-6 overflow-hidden">
      {/* Kolom Kiri: In Progress */}
      <div className="flex flex-col gap-6">
          <h2 className="text-[16px] font-bold flex items-center gap-2">
              <Activity className="h-6 w-6" /> Work Orders In Progress
          </h2>
          <div className="flex-1 grid grid-cols-1 grid-rows-3 gap-6">
            <LineCard title="Lasting" data={data.inProgress.lasting} icon={<TrendingUp className="h-5 w-5" />} color="hsl(var(--chart-1))" />
            <LineCard title="PU Pouring" data={data.inProgress.puPouring} icon={<TrendingUp className="h-5 w-5" />} color="hsl(var(--chart-2))" />
            <LineCard title="Packing" data={data.inProgress.packing} icon={<TrendingUp className="h-5 w-5" />} color="hsl(var(--chart-3))" />
          </div>
      </div>

      {/* Kolom Kanan: Queue */}
      <div className="flex flex-col gap-6">
          <h2 className="text-[16px] font-bold flex items-center gap-2">
              <ListTodo className="h-6 w-6" /> Production Queue
          </h2>
          <div className="flex-1 grid grid-cols-1 grid-rows-3 gap-6">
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
        <Factory className="h-8 w-8 text-primary" />
        <h1 className="text-xl font-bold tracking-tight">
          GOLDEN SHENZHEN SAFETY INDONESIA
        </h1>
      </div>
      <div className="flex flex-1 flex-col gap-4 overflow-auto">
        <h2 className="text-[16px] font-bold text-muted-foreground">KPI IN PROGRESS</h2>
        {!data ? (
          <>
            <Skeleton className="h-24 w-full" />
            <Skeleton className="h-24 w-full" />
            <Skeleton className="h-24 w-full" />
          </>
        ) : (
          <>
            <MetricCard
              title="Lasting"
              value={formatNumber(data.kpi.lasting)}
              icon={<PackageCheck className="h-6 w-6 text-[hsl(var(--chart-1))]" />}
              description="Total Qty SPK"
            />
            <MetricCard
              title="PU Pouring"
              value={formatNumber(data.kpi.puPouring)}
              icon={<PackageCheck className="h-6 w-6 text-[hsl(var(--chart-2))]" />}
              description="Total Qty SPK"
            />
            <MetricCard
              title="Packing"
              value={formatNumber(data.kpi.packing)}
              icon={<PackageCheck className="h-6 w-6 text-[hsl(var(--chart-3))]" />}
              description="Total Qty SPK"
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
      <div className="flex flex-col h-full overflow-hidden">
        <header className="flex h-16 items-center gap-4 border-b bg-background px-6">
           <div className="flex items-center gap-2">
              <h1 className="text-xl font-bold tracking-tight">
                Production Dashboard
              </h1>
              <p className="hidden text-sm text-muted-foreground md:block">
                Real-time Production Line Performance Analysis
              </p>
           </div>
        </header>
        <DashboardContent />
      </div>
    </div>
  );
}
