
'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { WorkOrderTable } from './work-order-table';
import type { WorkOrder } from '@/lib/types';
import { Activity, ListTodo } from 'lucide-react';

interface ProductionLineCardProps {
    title: string;
    inProgressData: WorkOrder[];
    queueData: WorkOrder[];
    icon: React.ReactNode;
    color: string;
}

export function ProductionLineCard({ title, inProgressData, queueData, icon, color }: ProductionLineCardProps) {
    return (
        <Card className="bg-secondary/30 backdrop-blur-sm border-secondary shadow-lg transition-all hover:shadow-xl hover:-translate-y-1 overflow-hidden">
            <CardHeader className="bg-card/50">
                <CardTitle className="flex items-center gap-4 text-3xl font-bold" style={{ color }}>
                    {icon} {title}
                </CardTitle>
            </CardHeader>
            <CardContent className="p-6 grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="flex flex-col gap-4">
                    <h3 className="text-xl font-semibold flex items-center gap-3 text-foreground/90">
                        <Activity className="h-6 w-6 text-primary" />
                        Work Orders In Progress
                    </h3>
                    <WorkOrderTable data={inProgressData} showActualQty={true} />
                </div>
                <div className="flex flex-col gap-4">
                    <h3 className="text-xl font-semibold flex items-center gap-3 text-foreground/90">
                        <ListTodo className="h-6 w-6 text-primary" />
                        Production Queue
                    </h3>
                    <WorkOrderTable data={queueData} />
                </div>
            </CardContent>
        </Card>
    );
};
