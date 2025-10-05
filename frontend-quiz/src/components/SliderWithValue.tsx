"use client";

import { Slider } from '@/components/ui/slider';
import { formatCurrency } from '@/lib/calculationEngine';

interface SliderWithValueProps {
  value: number;
  onChange: (value: number) => void;
  min: number;
  max: number;
  step?: number;
  formatValue?: (value: number) => string;
  testId?: string;
}

export default function SliderWithValue({
  value,
  onChange,
  min,
  max,
  step = 100,
  formatValue = formatCurrency,
  testId = 'slider',
}: SliderWithValueProps) {
  return (
    <div className="space-y-6">
      <div className="text-center">
        <p className="text-5xl font-bold text-primary" data-testid={`${testId}-value`}>
          {formatValue(value)}
        </p>
      </div>
      <div className="px-2">
        <Slider
          value={[value]}
          onValueChange={(values) => onChange(values[0])}
          min={min}
          max={max}
          step={step}
          className="w-full"
          data-testid={testId}
        />
        <div className="flex justify-between mt-2 text-sm text-muted-foreground">
          <span>{formatValue(min)}</span>
          <span>{formatValue(max)}</span>
        </div>
      </div>
    </div>
  );
}
