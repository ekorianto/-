
'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Wrench } from 'lucide-react';
import { DowntimeChart } from './downtime-chart';
import type { DashboardData } from '@/lib/types';
import { ScrollArea } from '@/components/ui/scroll-area';


interface DowntimeAnalysisProps {
  downtime: DashboardData['downtime'];
}

function formatNumber(num: number) {
  if (typeof num !== 'number' || isNaN(num)) return '0';
  return new Intl.NumberFormat('en-US').format(num);
}

export function DowntimeAnalysis({ downtime }: DowntimeAnalysisProps) {

  const downtimeChartData = downtime.labels.map((label, index) => ({
    label,
    minutes: downtime.data[index],
  }));

  return (
    <Card className="border-none shadow-none bg-transparent">
      <CardHeader className="p-2">
        <CardTitle className="flex items-center gap-3 text-lg font-bold">
          <Wrench className="h-6 w-6 text-primary" /> Downtime Analysis
        </CardTitle>
         <CardDescription className="text-base">
           Total: <strong className="text-2xl font-bold text-foreground">{formatNumber(downtime.total)}</strong> min
        </CardDescription>
      </CardHeader>
      <CardContent className="p-0">
        <DowntimeChart data={downtimeChartData} />
         <ScrollArea className="h-[150px] mt-4">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="h-8 font-bold text-base">Keterangan</TableHead>
                <TableHead className="h-8 text-right font-bold text-base">Menit</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {downtime.labels.map((label, index) => (
                <TableRow key={index}>
                  <TableCell className="py-1 font-medium text-sm">{label}</TableCell>
                  <TableCell className="py-1 text-right font-mono text-sm">
                    {formatNumber(downtime.data[index])}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </ScrollArea>
      </CardContent>
    </Card>
  );
}
