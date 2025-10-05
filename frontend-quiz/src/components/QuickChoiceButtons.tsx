"use client";

import { Button } from '@/components/ui/button';

interface QuickChoice {
  label: string;
  value: number;
}

interface QuickChoiceButtonsProps {
  choices: QuickChoice[];
  onSelect: (value: number) => void;
}

export default function QuickChoiceButtons({ choices, onSelect }: QuickChoiceButtonsProps) {
  return (
    <div className="flex flex-wrap gap-3 justify-center">
      {choices.map((choice) => (
        <Button
          key={choice.value}
          variant="outline"
          size="sm"
          onClick={() => onSelect(choice.value)}
          className="hover-elevate active-elevate-2"
          data-testid={`quick-choice-${choice.value}`}
        >
          {choice.label}
        </Button>
      ))}
    </div>
  );
}
