
'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { WorkOrderTable } from './work-order-table';
import type { WorkOrder } from '@/lib/types';
import { Activity } from 'lucide-react';

interface ProductionLineCardProps {
    title: string;
    workOrders: WorkOrder[];
    icon: React.ReactNode;
    color: string;
}

export function ProductionLineCard({ title, workOrders, icon, color }: ProductionLineCardProps) {
    return (
        <Card className="bg-secondary/30 backdrop-blur-sm border-secondary shadow-lg transition-all hover:shadow-xl hover:-translate-y-1 overflow-hidden">
            <CardHeader className="bg-card/50">
                <CardTitle className="flex items-center gap-4 text-3xl font-bold" style={{ color }}>
                    {icon} {title} Work Orders
                </CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col gap-4 p-6">
                <WorkOrderTable data={workOrders} />
            </CardContent>
        </Card>
    );
};
