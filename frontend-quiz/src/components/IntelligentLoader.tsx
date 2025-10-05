import { useEffect, useState, useRef } from 'react';
import { Check, Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils';

const LOADING_STEPS = [
  'Pobieranie Twoich danych...',
  'Szacowanie kapitału początkowego (na podst. danych ZUS)...',
  'Symulowanie historycznych składek z oficjalnymi wskaźnikami waloryzacji...',
  'Prognozowanie przyszłych składek w oparciu o prognozy FUS...',
  'Uwzględnianie wpływu absencji i rodzicielstwa...',
  'Obliczanie prognozy na podstawie najnowszych tablic GUS...',
  'Urealnianie kwoty o prognozowaną inflację...',
  'Finalizowanie Twojego spersonalizowanego raportu...',
];

const STEP_DURATION = 375;
const MINIMUM_DURATION = 3000;

interface IntelligentLoaderProps {
  onComplete?: () => void;
}

export default function IntelligentLoader({ onComplete }: IntelligentLoaderProps) {
  const [completedSteps, setCompletedSteps] = useState<number[]>([]);
  const [currentStep, setCurrentStep] = useState(0);
  const isMountedRef = useRef(true);
  const completionTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    isMountedRef.current = true;
    const startTime = Date.now();

    const interval = setInterval(() => {
      setCurrentStep((prev) => {
        if (prev < LOADING_STEPS.length - 1) {
          setCompletedSteps((steps) => [...steps, prev]);
          return prev + 1;
        }
        return prev;
      });
    }, STEP_DURATION);

    const timeout = setTimeout(() => {
      clearInterval(interval);
      setCompletedSteps((steps) => [...steps, LOADING_STEPS.length - 1]);
      
      const elapsed = Date.now() - startTime;
      const remaining = Math.max(0, MINIMUM_DURATION - elapsed);
      
      completionTimeoutRef.current = setTimeout(() => {
        if (isMountedRef.current) {
          onComplete?.();
        }
      }, remaining);
    }, STEP_DURATION * (LOADING_STEPS.length - 1));

    return () => {
      isMountedRef.current = false;
      clearInterval(interval);
      clearTimeout(timeout);
      if (completionTimeoutRef.current) {
        clearTimeout(completionTimeoutRef.current);
      }
    };
  }, [onComplete]);

  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-6">
      <div className="w-full max-w-2xl space-y-12" data-testid="intelligent-loader">
        <div className="text-center space-y-6">
          <div className="flex justify-center">
            <div className="relative">
              <Loader2 
                className="w-20 h-20 text-primary animate-spin" 
                strokeWidth={2}
                data-testid="loader-spinner"
              />
              <div className="absolute inset-0 bg-primary/10 rounded-full blur-xl animate-pulse" />
            </div>
          </div>
          
          <h1 className="text-3xl md:text-4xl font-bold text-foreground">
            Analizujemy Twoją przyszłość...
          </h1>
        </div>

        <div className="space-y-4">
          {LOADING_STEPS.map((step, index) => {
            const isCompleted = completedSteps.includes(index);
            const isCurrent = currentStep === index && !isCompleted;
            const isVisible = index <= currentStep;

            return (
              <div
                key={index}
                className={cn(
                  'flex items-start gap-4 transition-all duration-500',
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                )}
                data-testid={`loader-step-${index}`}
              >
                <div className="flex-shrink-0">
                  {isCompleted ? (
                    <div className="w-6 h-6 rounded-full bg-primary flex items-center justify-center">
                      <Check className="w-3.5 h-3.5 text-primary-foreground" strokeWidth={3} data-testid={`check-icon-${index}`} />
                    </div>
                  ) : isCurrent ? (
                    <div className="w-6 h-6 rounded-full border-2 border-primary border-t-transparent animate-spin" />
                  ) : (
                    <div className="w-6 h-6 rounded-full border-2 border-muted" />
                  )}
                </div>
                
                <p
                  className={cn(
                    'text-base transition-colors duration-300',
                    isCompleted
                      ? 'text-foreground font-medium'
                      : isCurrent
                      ? 'text-primary font-semibold'
                      : 'text-muted-foreground'
                  )}
                >
                  {step}
                </p>
              </div>
            );
          })}
        </div>

        <div className="text-center">
          <p className="text-sm text-muted-foreground">
            Używamy najnowszych danych z ZUS, GUS i FUS aby zapewnić najdokładniejszą prognozę
          </p>
        </div>
      </div>
    </div>
  );
}