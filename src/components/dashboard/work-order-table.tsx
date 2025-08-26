import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { ScrollArea } from '@/components/ui/scroll-area';
import type { WorkOrder } from '@/lib/types';

interface WorkOrderTableProps {
  data: WorkOrder[];
}

function formatNumber(num: number) {
    if (typeof num !== 'number' || isNaN(num)) return '0';
    return new Intl.NumberFormat('en-US').format(num);
}

export function WorkOrderTable({ data }: WorkOrderTableProps) {
  return (
      <ScrollArea className="h-full">
        <Table>
          <TableHeader className="sticky top-0 bg-card z-10">
            <TableRow>
              <TableHead className="w-[100px] font-bold text-[14px]">SPK</TableHead>
              <TableHead className="w-[100px] font-bold text-[14px]">Article</TableHead>
              <TableHead className="font-bold text-[14px]">Deskripsi</TableHead>
              <TableHead className="text-right font-bold text-[14px]">Qty</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {data.length > 0 ? (
              data.map((item, index) => (
                <TableRow key={`${item.spk}-${index}`} className="text-[12px]">
                  <TableCell className="font-medium py-1">{item.spk}</TableCell>
                   <TableCell className="font-medium py-1">{item.article}</TableCell>
                  <TableCell className="max-w-[150px] truncate text-muted-foreground py-1" title={item.deskripsi}>
                    {item.deskripsi}
                  </TableCell>
                  <TableCell className="text-right font-mono font-semibold py-1">
                    {formatNumber(item.qty)}
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell
                  colSpan={4}
                  className="h-24 text-center text-muted-foreground text-[12px]"
                >
                  Tidak ada data untuk ditampilkan.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </ScrollArea>
  );
}
