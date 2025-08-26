import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ProgressChart } from './progress-chart';

interface MetricCardProps {
  title: string;
  value: string;
  icon: React.ReactNode;
  progress?: {
    qtySpk: number;
    qtyAktual: number;
  } | null;
  progressColor?: string;
}

function formatNumber(num: number) {
    if (typeof num !== 'number' || isNaN(num)) return '0';
    return new Intl.NumberFormat('en-US').format(num);
}


export function MetricCard({ title, value, icon, progress, progressColor }: MetricCardProps) {
  const percentage = progress && progress.qtySpk > 0 
    ? Math.round((progress.qtyAktual / progress.qtySpk) * 100) 
    : 0;

  return (
    <Card className="bg-secondary/30 backdrop-blur-sm border-secondary shadow-lg transition-all hover:shadow-primary/20 hover:-translate-y-1">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-lg font-bold">{title}</CardTitle>
        {icon}
      </CardHeader>
      <CardContent className="flex items-center gap-4">
        {progress && progress.qtySpk > 0 ? (
           <>
            <div className="flex-1">
                 <div className="text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-blue-400">
                    {percentage}%
                </div>
                <p className="text-sm text-muted-foreground font-semibold">
                    {formatNumber(progress.qtyAktual)} / {formatNumber(progress.qtySpk)}
                </p>
                <p className="text-xs text-muted-foreground">Aktual vs Rencana</p>
            </div>
            <div className="w-24 h-24">
                <ProgressChart
                    qtySpk={progress.qtySpk}
                    qtyAktual={progress.qtyAktual}
                    color={progressColor || 'hsl(var(--primary))'}
                />
            </div>
           </>
        ) : (
            <div>
                <div className="text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-blue-400">
                {value}
                </div>
                <p className="text-sm text-muted-foreground">Total Output Aktual</p>
            </div>
        )}
      </CardContent>
    </Card>
  );
}
