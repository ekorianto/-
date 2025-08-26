
'use client';

import { useState, useEffect } from 'react';
import { HardHat, TrendingUp, PackageCheck, ListTodo, Wrench, Clock, Activity, Droplets, Box } from 'lucide-react';
import { getDashboardData } from '@/lib/data';
import type { DashboardData, WorkOrder } from '@/lib/types';
import { MetricCard } from '@/components/dashboard/metric-card';
import { DowntimeAnalysis } from '@/components/dashboard/downtime-analysis';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { WorkOrderTable } from '@/components/dashboard/work-order-table';
import { ProgressChart } from '@/components/dashboard/progress-chart';
import { Skeleton } from '@/components/ui/skeleton';
import { ThemeToggle } from '@/components/dashboard/theme-toggle';

function formatNumber(num: number) {
  if (typeof num !== 'number' || isNaN(num)) return '0';
  return new Intl.NumberFormat('en-US').format(num);
}

const LineCard = ({ title, data, icon, color, showActualQty = false }: { title: string, data: WorkOrder[], icon: React.ReactNode, color: string, showActualQty?: boolean }) => {
    
    // Aggregate data for the progress chart, only if it's an "In Progress" card
    const chartData = showActualQty && data.length > 0 ? data.reduce((acc, order) => {
        acc.qty += order.qty;
        acc.qtyAktual += order.qtyAktual;
        return acc;
    }, { qty: 0, qtyAktual: 0 }) : null;

    return (
        <Card className="flex flex-col h-full bg-secondary/30 backdrop-blur-sm border-secondary shadow-lg transition-all hover:shadow-xl hover:-translate-y-1">
            <CardHeader>
                <CardTitle className="flex items-center gap-3 text-lg font-bold" style={{ color }}>
                    {icon} {title}
                </CardTitle>
            </CardHeader>
            <CardContent className="flex-grow flex flex-col gap-4">
                <WorkOrderTable data={data} showActualQty={showActualQty} />
                {chartData && chartData.qty > 0 && (
                    <div className="mt-auto pt-2 border-t border-border/20">
                         <ProgressChart 
                            qtySpk={chartData.qty} 
                            qtyAktual={chartData.qtyAktual} 
                            color={color} 
                         />
                    </div>
                )}
            </CardContent>
        </Card>
    );
};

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
      <div className="flex-1 p-6 grid grid-cols-1 md:grid-cols-12 gap-6 animate-pulse">
          <div className="md:col-span-7 flex flex-col gap-6">
              <Skeleton className="h-10 w-1/3" />
              <div className="grid grid-cols-1 gap-6">
                <Skeleton className="h-48 rounded-lg" />
                <Skeleton className="h-48 rounded-lg" />
                <Skeleton className="h-48 rounded-lg" />
              </div>
          </div>
           <div className="md:col-span-5 flex flex-col gap-6">
              <Skeleton className="h-10 w-1/3" />
              <div className="grid grid-cols-1 gap-6">
                <Skeleton className="h-64 rounded-lg" />
                <Skeleton className="h-64 rounded-lg" />
                <Skeleton className="h-64 rounded-lg" />
              </div>
          </div>
      </div>
    );
  }

  return (
    <main className="flex-1 p-6 grid grid-cols-1 md:grid-cols-12 gap-6 overflow-hidden">
      {/* Kolom Kiri: In Progress (lebih lebar) */}
      <div className="md:col-span-7 flex flex-col gap-4">
          <h2 className="text-2xl font-bold flex items-center gap-3 text-foreground/90">
              <Activity className="h-7 w-7 text-primary" /> Work Orders In Progress
          </h2>
          <div className="flex flex-col gap-6">
            <LineCard title="Lasting" data={data.inProgress.lasting} icon={<TrendingUp className="h-6 w-6" />} color="hsl(var(--chart-1))" showActualQty={true} />
            <LineCard title="PU Pouring" data={data.inProgress.puPouring} icon={<Droplets className="h-6 w-6" />} color="hsl(var(--chart-2))" showActualQty={true}/>
            <LineCard title="Packing" data={data.inProgress.packing} icon={<Box className="h-6 w-6" />} color="hsl(var(--chart-3))" showActualQty={true}/>
          </div>
      </div>

      {/* Kolom Kanan: Queue (lebih sempit) */}
      <div className="md:col-span-5 flex flex-col gap-4">
          <h2 className="text-2xl font-bold flex items-center gap-3 text-foreground/90">
              <ListTodo className="h-7 w-7 text-primary" /> Production Queue
          </h2>
          <div className="flex flex-col gap-6">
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
    <div className="flex h-full flex-col gap-6 bg-card p-6 border-r border-border/20 shadow-2xl">
      <div className="flex items-center gap-4 border-b border-border/20 pb-4">
        <HardHat className="h-12 w-12 text-primary" />
        <h1 className="text-xl font-bold tracking-tight text-primary">
          GOLDEN SHENZHEN SAFETY INDONESIA
        </h1>
      </div>
      <div className="flex flex-1 flex-col gap-6 overflow-auto">
        <h2 className="text-lg font-semibold text-muted-foreground tracking-wider">REALTIME OUTPUT</h2>
        {!data ? (
          <div className="flex flex-col gap-4 animate-pulse">
            <Skeleton className="h-32 w-full rounded-lg" />
            <Skeleton className="h-32 w-full rounded-lg" />
            <Skeleton className="h-32 w-full rounded-lg" />
          </div>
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
          {!data ? <Skeleton className="h-64 w-full rounded-lg" /> : <DowntimeAnalysis downtime={data.downtime} />}
        </div>
      </div>
    </div>
  );
};

export default function Home() {
  return (
    <div className="grid h-screen w-full grid-cols-[420px_1fr] overflow-hidden bg-background">
      <aside className="border-r bg-card">
        <SidebarContent />
      </aside>
      <div className="flex flex-col h-full overflow-hidden bg-background">
        <header className="flex h-20 items-center gap-4 border-b border-border/20 bg-card/50 backdrop-blur-sm px-6 sticky top-0 z-10">
           <div className="flex items-center gap-3">
              <h1 className="text-2xl font-bold tracking-tight">
                Production Dashboard
              </h1>
              <p className="hidden text-base text-muted-foreground md:block">
                Real-time Production Line Performance Analysis
              </p>
           </div>
           <div className="ml-auto">
              <ThemeToggle />
            </div>
        </header>
        <DashboardContent />
      </div>
    </div>
  );
}
