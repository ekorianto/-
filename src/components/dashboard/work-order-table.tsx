import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import type { WorkOrder } from '@/lib/types';

interface WorkOrderTableProps {
  title: string;
  data: WorkOrder[];
}

function formatNumber(num: number) {
  return new Intl.NumberFormat('en-US').format(num);
}

export function WorkOrderTable({ title, data }: WorkOrderTableProps) {
  return (
    <div className="border-t p-4 first:border-t-0">
      <h3 className="mb-2 font-semibold text-primary">{title}</h3>
      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-[100px]">SPK</TableHead>
              <TableHead>Deskripsi</TableHead>
              <TableHead className="text-right">Qty</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {data.length > 0 ? (
              data.map((item, index) => (
                <TableRow key={`${title}-row-${index}`}>
                  <TableCell className="font-medium">{item.spk}</TableCell>
                  <TableCell className="max-w-[150px] truncate text-muted-foreground">
                    {item.deskripsi}
                  </TableCell>
                  <TableCell className="text-right">
                    {formatNumber(item.qty)}
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell
                  colSpan={3}
                  className="h-24 text-center text-muted-foreground"
                >
                  No data available
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
