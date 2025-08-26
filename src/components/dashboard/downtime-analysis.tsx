'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Skeleton } from '@/components/ui/skeleton';
import { BrainCircuit, Wrench, AlertTriangle } from 'lucide-react';
import { productionProblemReporter } from '@/ai/flows/production-problem-reporter';
import { DowntimeChart } from './downtime-chart';
import type { DashboardData } from '@/lib/types';
import { ScrollArea } from '@/components/ui/scroll-area';


interface DowntimeAnalysisProps {
  downtime: DashboardData['downtime'];
}

function formatNumber(num: number) {
  return new Intl.NumberFormat('en-US').format(num);
}

export function DowntimeAnalysis({ downtime }: DowntimeAnalysisProps) {
  const [report, setReport] = useState('');
  const [isLoading, setIsLoading] = useState(true);

  const downtimeChartData = downtime.labels.map((label, index) => ({
    label,
    minutes: downtime.data[index],
  }));

  useEffect(() => {
    const getReport = async () => {
      setIsLoading(true);
      try {
        const result = await productionProblemReporter({
          downtimeData: downtime.data,
          downtimeLabels: downtime.labels,
        });
        setReport(result.report);
      } catch (error) {
        console.error('Error generating report:', error);
        setReport('Gagal membuat laporan AI. Silakan coba lagi nanti.');
      } finally {
        setIsLoading(false);
      }
    };
    getReport();
  }, [downtime.data, downtime.labels]);

  return (
    <>
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BrainCircuit className="h-5 w-5 text-accent" /> Intelligent Report
          </CardTitle>
          <CardDescription>
            Analisis & Rekomendasi Performa oleh AI.
          </CardDescription>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="space-y-3">
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-[75%]" />
            </div>
          ) : (
            <p className="whitespace-pre-wrap text-sm text-muted-foreground">
              {report}
            </p>
          )}
        </CardContent>
      </Card>
    
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Wrench className="h-5 w-5" /> Downtime Analysis
          </CardTitle>
           <CardDescription>
             Total Downtime:{' '}
            <strong className="text-lg text-foreground">{formatNumber(downtime.total)}</strong> menit
          </CardDescription>
        </CardHeader>
        <CardContent>
          <DowntimeChart data={downtimeChartData} />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <AlertTriangle className="h-5 w-5" /> Rincian Downtime
          </CardTitle>
        </CardHeader>
        <CardContent className="p-0">
         <ScrollArea className="h-[250px]">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Keterangan</TableHead>
                <TableHead className="text-right">Menit</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {downtime.labels.map((label, index) => (
                <TableRow key={index}>
                  <TableCell className="font-medium">{label}</TableCell>
                  <TableCell className="text-right font-mono">
                    {formatNumber(downtime.data[index])}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
          </ScrollArea>
        </CardContent>
      </Card>
    </>
  );
}
