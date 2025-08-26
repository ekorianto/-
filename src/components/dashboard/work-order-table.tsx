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
  showActualQty?: boolean;
}

function formatNumber(num: number) {
    if (typeof num !== 'number' || isNaN(num)) return '0';
    return new Intl.NumberFormat('en-US').format(num);
}

export function WorkOrderTable({ data, showActualQty = false }: WorkOrderTableProps) {
  const tableHeightClass = "h-[150px]";

  return (
      <ScrollArea className={tableHeightClass}>
        <Table>
          <TableHeader className="sticky top-0 bg-secondary/50 backdrop-blur-sm z-10">
            <TableRow>
              <TableHead className="w-[150px] font-bold text-base">SPK</TableHead>
              <TableHead className="w-[150px] font-bold text-base">Article</TableHead>
              <TableHead className="font-bold text-base">Deskripsi</TableHead>
              <TableHead className="text-right font-bold text-base">Qty SPK</TableHead>
              {showActualQty && <TableHead className="text-right font-bold text-base">Qty Aktual</TableHead>}
            </TableRow>
          </TableHeader>
          <TableBody>
            {data.length > 0 ? (
              data.map((item, index) => (
                <TableRow key={`${item.spk}-${index}`} className="text-base">
                  <TableCell className="font-medium py-2">{item.spk}</TableCell>
                   <TableCell className="font-medium py-2">{item.article}</TableCell>
                  <TableCell className="max-w-[250px] truncate text-muted-foreground text-sm py-2" title={item.deskripsi}>
                    {item.deskripsi}
                  </TableCell>
                  <TableCell className="text-right font-mono font-semibold py-2">
                    {formatNumber(item.qty)}
                  </TableCell>
                  {showActualQty && (
                    <TableCell className="text-right font-mono font-semibold py-2 text-green-400">
                        {formatNumber(item.qtyAktual)}
                    </TableCell>
                  )}
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell
                  colSpan={showActualQty ? 5 : 4}
                  className="h-24 text-center text-muted-foreground text-base"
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
