"use client";

import { Card, CardContent } from '@/components/ui/card';
import { formatCurrency } from '@/lib/calculationEngine';

interface ThreePillarVisualizationProps {
  zus: number;
  ppk: number;
  investment: number;
}

export default function ThreePillarVisualization({ zus, ppk, investment }: ThreePillarVisualizationProps) {
  const total = zus + ppk + investment;

  const pillars = [
    { name: 'ZUS', amount: zus, color: 'bg-chart-1', textColor: 'text-chart-1' },
    { name: 'PPK', amount: ppk, color: 'bg-chart-2', textColor: 'text-chart-2' },
    { name: 'Inwestycje', amount: investment, color: 'bg-chart-3', textColor: 'text-chart-3' },
  ].filter(p => p.amount > 0);

  return (
    <Card>
      <CardContent className="pt-6">
        <div className="space-y-6">
          <div className="text-center space-y-2">
            <p className="text-sm text-muted-foreground font-semibold">RAZEM</p>
            <p className="text-5xl font-bold text-primary" data-testid="total-pension">
              {formatCurrency(total)}
            </p>
            <p className="text-sm text-muted-foreground">
              Twoja łączna miesięczna emerytura w dzisiejszych pieniądzach
            </p>
          </div>

          <div className="space-y-3">
            {pillars.map((pillar) => (
              <div key={pillar.name} className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-sm font-medium">{pillar.name}</span>
                  <span className={`text-sm font-semibold ${pillar.textColor}`}>
                    {formatCurrency(pillar.amount)}
                  </span>
                </div>
                <div className="h-3 bg-muted rounded-full overflow-hidden">
                  <div
                    className={`h-full ${pillar.color} transition-all duration-500`}
                    style={{ width: `${(pillar.amount / total) * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
