'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Wrench, AlertTriangle } from 'lucide-react';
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

  const downtimeChartData = downtime.labels.map((label, index) => ({
    label,
    minutes: downtime.data[index],
  }));

  return (
    <>
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <Wrench className="h-4 w-4" /> Downtime Analysis
          </CardTitle>
           <CardDescription>
             Total: <strong className="text-md text-foreground">{formatNumber(downtime.total)}</strong> min
          </CardDescription>
        </CardHeader>
        <CardContent className="p-0">
          <DowntimeChart data={downtimeChartData} />
           <ScrollArea className="h-[150px] mt-4">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="h-8">Keterangan</TableHead>
                  <TableHead className="h-8 text-right">Menit</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {downtime.labels.map((label, index) => (
                  <TableRow key={index}>
                    <TableCell className="py-1 font-medium">{label}</TableCell>
                    <TableCell className="py-1 text-right font-mono">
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
