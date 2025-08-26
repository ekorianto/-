
'use client';

import { useState, useEffect } from 'react';
import { HardHat, TrendingUp, PackageCheck, ListTodo, Wrench, Clock, Activity, Droplets, Box } from 'lucide-react';
import { getDashboardData } from '@/lib/data';
import type { DashboardData, WorkOrder } from '@/lib/types';
import { MetricCard } from '@/components/dashboard/metric-card';
import { DowntimeAnalysis } from '@/components/dashboard/downtime-analysis';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { ThemeToggle } from '@/components/dashboard/theme-toggle';
import { ProductionLineCard } from '@/components/dashboard/production-line-card';

function formatNumber(num: number) {
  if (typeof num !== 'number' || isNaN(num)) return '0';
  return new Intl.NumberFormat('en-US').format(num);
}

const LastingIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M10.2,3.1a1.5,1.5,0,0,1,1.6,0L21,8.35l-2.65,1.53L10.8,3.1Z"/>
        <path d="M21.5,10.65l-11,6.35L2.5,11.5v-3l11-6.35,8,4.6Z" strokeMiterlimit="10" strokeWidth="2"/>
        <path d="M13.5,17v4.5"/>
        <path d="M13.5,17l8-4.5"/>
        <path d="M4.5,9.5l9,5.2"/>
    </svg>
);

const PuPouringIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M10.2,3.1a1.5,1.5,0,0,1,1.6,0L21,8.35l-2.65,1.53L10.8,3.1Z"/>
        <path d="M21.5,10.65l-11,6.35L2.5,11.5v-3l11-6.35,8,4.6Z" strokeMiterlimit="10" strokeWidth="2"/>
        <path d="M13.5,17v4.5"/>
        <path d="M13.5,17l8-4.5"/>
        <path d="M4.5,9.5l9,5.2"/>
        <rect x="2" y="18" width="20" height="3" rx="1.5"/>
    </svg>
);

const PackingIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path>
        <polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline>
        <line x1="12" y1="22.08" x2="12" y2="12"></line>
        <path d="M17.5 13.2L14 11.2"></path>
        <path d="M17.5 18.8L14 20.8"></path>
    </svg>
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
      <div className="flex-1 p-8 space-y-8 animate-pulse">
        <Skeleton className="h-64 rounded-lg" />
        <Skeleton className="h-64 rounded-lg" />
        <Skeleton className="h-64 rounded-lg" />
      </div>
    );
  }

  return (
    <main className="flex-1 p-8">
      <div className="mx-auto max-w-7xl space-y-8">
        <ProductionLineCard 
          title="Lasting" 
          workOrders={data.inProgress.lasting.concat(data.queue.lasting)}
          icon={<LastingIcon />}
          color="hsl(var(--chart-1))"
        />
        <ProductionLineCard 
          title="PU Pouring" 
          workOrders={data.inProgress.puPouring.concat(data.queue.puPouring)}
          icon={<PuPouringIcon />}
          color="hsl(var(--chart-2))"
        />
        <ProductionLineCard 
          title="Packing" 
          workOrders={data.inProgress.packing.concat(data.queue.packing)}
          icon={<PackingIcon />}
          color="hsl(var(--chart-3))"
        />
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

  const calculateProgress = (workOrders: WorkOrder[]) => {
    if (!workOrders || workOrders.length === 0) {
      return null;
    }
    return workOrders.reduce((acc, order) => {
      acc.qtySpk += order.qty;
      acc.qtyAktual += order.qtyAktual;
      return acc;
    }, { qtySpk: 0, qtyAktual: 0 });
  };


  return (
    <div className="flex h-full flex-col gap-6 bg-card p-6 border-r border-border/20 shadow-2xl">
      <div className="flex items-center gap-4 border-b border-border/20 pb-4">
        <HardHat className="h-12 w-12 text-primary" />
        <div>
          <h1 className="text-xl font-bold tracking-tight text-primary">
            GOLDEN SHENZHEN SAFETY INDONESIA
          </h1>
          <p className="text-sm font-semibold text-muted-foreground">KAWANLAMA MANUFACTURING</p>
        </div>
      </div>
      <div className="flex flex-1 flex-col gap-6 overflow-auto">
        <h2 className="text-lg font-semibold text-muted-foreground tracking-wider">REALTIME OUTPUT</h2>
        {!data ? (
          <div className="flex flex-col gap-4 animate-pulse">
            <Skeleton className="h-40 w-full rounded-lg" />
            <Skeleton className="h-40 w-full rounded-lg" />
            <Skeleton className="h-40 w-full rounded-lg" />
          </div>
        ) : (
          <>
            <MetricCard
              title="Lasting"
              value={formatNumber(data.kpi.lasting)}
              icon={<LastingIcon />}
              progress={calculateProgress(data.inProgress.lasting)}
              progressColor="hsl(var(--chart-1))"
            />
            <MetricCard
              title="PU Pouring"
              value={formatNumber(data.kpi.puPouring)}
              icon={<PuPouringIcon />}
              progress={calculateProgress(data.inProgress.puPouring)}
              progressColor="hsl(var(--chart-2))"
            />
            <MetricCard
              title="Packing"
              value={formatNumber(data.kpi.packing)}
              icon={<PackingIcon />}
              progress={calculateProgress(data.inProgress.packing)}
              progressColor="hsl(var(--chart-3))"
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
