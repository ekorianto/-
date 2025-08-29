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
  const tableHeightClass = data.length > 5 ? "h-[300px]" : "h-auto";

  return (
      <ScrollArea className={tableHeightClass}>
        <Table>
          <TableHeader className="sticky top-0 bg-secondary/50 backdrop-blur-sm z-10">
            <TableRow>
              <TableHead className="w-[150px] font-bold text-2xl">SPK</TableHead>
              <TableHead className="w-[150px] font-bold text-2xl">Article</TableHead>
              <TableHead className="font-bold text-2xl">Deskripsi</TableHead>
              <TableHead className="text-right font-bold text-2xl">Qty SPK</TableHead>
              <TableHead className="text-right font-bold text-2xl">Qty Aktual</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {data.length > 0 ? (
              data.map((item, index) => (
                <TableRow key={`${item.spk}-${index}`} className="text-xl">
                  <TableCell className="font-medium py-2">{item.spk}</TableCell>
                   <TableCell className="font-medium py-2">{item.article}</TableCell>
                  <TableCell className="max-w-[250px] truncate text-muted-foreground py-2" title={item.deskripsi}>
                    {item.deskripsi}
                  </TableCell>
                  <TableCell className="text-right font-mono font-semibold py-2">
                    {formatNumber(item.qty)}
                  </TableCell>
                  <TableCell className="text-right font-mono font-semibold py-2 text-green-400">
                      {/* QtyAktual is often 0 for queue items, so show only if > 0 */}
                      {item.qtyAktual > 0 ? formatNumber(item.qtyAktual) : '-'}
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell
                  colSpan={5}
                  className="h-24 text-center text-muted-foreground text-lg"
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
