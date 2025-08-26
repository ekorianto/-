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
    if (typeof num !== 'number') return '0';
    return new Intl.NumberFormat('en-US').format(num);
}

export function WorkOrderTable({ data }: WorkOrderTableProps) {
  return (
      <ScrollArea className="h-[250px] rounded-md border">
        <Table>
          <TableHeader className="sticky top-0 bg-muted/80 backdrop-blur-sm">
            <TableRow>
              <TableHead className="w-[120px]">SPK</TableHead>
              <TableHead className="w-[100px]">Article</TableHead>
              <TableHead>Deskripsi</TableHead>
              <TableHead className="text-right">Qty</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {data.length > 0 ? (
              data.map((item, index) => (
                <TableRow key={`${item.spk}-${index}`}>
                  <TableCell className="font-medium">{item.spk}</TableCell>
                   <TableCell className="font-medium">{item.article}</TableCell>
                  <TableCell className="max-w-[150px] truncate text-muted-foreground" title={item.deskripsi}>
                    {item.deskripsi}
                  </TableCell>
                  <TableCell className="text-right font-mono">
                    {formatNumber(item.qty)}
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell
                  colSpan={4}
                  className="h-24 text-center text-muted-foreground"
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
