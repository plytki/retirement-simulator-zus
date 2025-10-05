"use client";

interface ProgressBarProps {
  currentStep: number;
  totalSteps: number;
}

export default function ProgressBar({ currentStep, totalSteps }: ProgressBarProps) {
  const progress = (currentStep / totalSteps) * 100;

  return (
    <div className="w-full bg-background border-b border-border">
      <div className="container mx-auto max-w-4xl px-6 py-4">
        <div className="space-y-2">
          <div className="h-2 bg-muted rounded-full overflow-hidden">
            <div
              className="h-full bg-primary transition-all duration-300 ease-out"
              style={{ width: `${progress}%` }}
              data-testid="progress-bar-fill"
            />
          </div>
          <p className="text-sm text-muted-foreground text-center" data-testid="progress-text">
            Krok {currentStep} z {totalSteps}
          </p>
        </div>
      </div>
    </div>
  );
}
