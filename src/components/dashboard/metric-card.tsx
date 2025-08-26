import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ProgressChart } from './progress-chart';

interface MetricCardProps {
  title: string;
  value: string;
  icon: React.ReactNode;
  description?: string;
  progress?: {
    qtySpk: number;
    qtyAktual: number;
  } | null;
  progressColor?: string;
}

export function MetricCard({ title, value, icon, description, progress, progressColor }: MetricCardProps) {
  return (
    <Card className="bg-secondary/30 backdrop-blur-sm border-secondary shadow-lg transition-all hover:shadow-primary/20 hover:-translate-y-1">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-lg font-bold">{title}</CardTitle>
        {icon}
      </CardHeader>
      <CardContent className="flex flex-col gap-2">
        <div>
            <div className="text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-blue-400">
            {value}
            </div>
            {description && <p className="text-sm text-muted-foreground">{description}</p>}
        </div>
        {progress && progress.qtySpk > 0 && (
            <div className="pt-2 border-t border-border/20">
                <ProgressChart
                    qtySpk={progress.qtySpk}
                    qtyAktual={progress.qtyAktual}
                    color={progressColor || 'hsl(var(--primary))'}
                />
            </div>
        )}
      </CardContent>
    </Card>
  );
}
