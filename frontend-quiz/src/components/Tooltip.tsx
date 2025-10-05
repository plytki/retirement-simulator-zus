"use client";

import { Lightbulb } from 'lucide-react';
import { ReactNode } from 'react';

interface TooltipProps {
  children: ReactNode;
}

export default function Tooltip({ children }: TooltipProps) {
  return (
    <div className="bg-accent/50 border-l-4 border-l-chart-3 rounded-md p-4 mt-6" data-testid="tooltip-education">
      <div className="flex gap-3">
        <Lightbulb className="w-5 h-5 text-chart-3 flex-shrink-0 mt-0.5" />
        <p className="text-sm text-foreground leading-relaxed">{children}</p>
      </div>
    </div>
  );
}
