"use client";

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { formatCurrency } from '@/lib/calculationEngine';
import { Separator } from '@/components/ui/separator';

interface ResultCardProps {
  title: string;
  amount: number;
  subtitle?: string;
  variant?: 'default' | 'primary';
  nominalAmount?: number;
}

export default function ResultCard({ title, amount, subtitle, variant = 'default', nominalAmount }: ResultCardProps) {
  return (
    <Card className={variant === 'primary' ? 'border-primary' : ''}>
      <CardHeader className="space-y-0 pb-2">
        <CardTitle className="text-lg font-semibold">{title}</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="space-y-1">
          <p className="text-4xl font-bold text-primary" data-testid="result-amount">
            {formatCurrency(amount)}
          </p>
          {subtitle && (
            <p className="text-sm font-semibold text-foreground">{subtitle}</p>
          )}
          <p className="text-xs text-muted-foreground">
            Obliczyliśmy, ile będą warte Twoje pieniądze, biorąc pod uwagę przyszły wzrost cen (inflację).
          </p>
        </div>
        
        {nominalAmount && nominalAmount > 0 && (
          <>
            <Separator className="my-3" />
            <div className="space-y-1">
              <p className="text-xs text-muted-foreground">
                Dla porównania: Kwota nominalna (przed uwzględnieniem inflacji) wyniesie ok.
              </p>
              <p className="text-xl font-bold text-foreground">
                {formatCurrency(nominalAmount)}
              </p>
            </div>
          </>
        )}
      </CardContent>
    </Card>
  );
}
