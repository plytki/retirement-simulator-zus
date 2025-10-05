"use client";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useRouter } from "next/navigation";
import { useQuiz } from "@/contexts/QuizContext";
import { useEffect, useState } from "react";
import { Baby, Lightbulb } from "lucide-react";

export default function Step3Parenthood() {
  const router = useRouter();
  const { state, updateState } = useQuiz();
  const [selectedCount, setSelectedCount] = useState<number>(
    state.liczbaDzieci ?? 0
  );

  const handleNext = () => {
    updateState({ liczbaDzieci: selectedCount });
    router.push("/krok-3-2");
  };

  const options = [
    { value: 0, label: "Nie" },
    { value: 1, label: "1 dziecko" },
    { value: 2, label: "2 dzieci" },
    { value: 3, label: "3 lub więcej" },
  ];

  const getTooltipText = () => {
    if (selectedCount === 0) {
      return null;
    }

    const childText =
      selectedCount === 1
        ? "jednego dziecka"
        : selectedCount === 2
        ? "dwójki dzieci"
        : "trójki lub więcej dzieci";

    return `OK, uwzględnimy w symulacji uśredniony scenariusz dla ${childText}. Pamiętaj, że w trakcie urlopów związanych z rodzicielstwem Twoje składki w większości finansowane są z budżetu państwa, co chroni Twoją przyszłą emeryturę, ale krótsze lub dłuższe przerwy mogą wpłynąć na finalny wynik.`;
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto max-w-2xl px-6 py-12">
        <div className="space-y-8">
          <h1 className="text-3xl md:text-4xl font-bold text-foreground text-center">
            Czy planujesz lub masz dzieci?
          </h1>

          <p className="text-lg text-muted-foreground text-center">
            To ważny czynnik, który możemy uwzględnić w symulacji.
          </p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {options.map((option) => (
              <Button
                key={option.value}
                size="lg"
                variant={selectedCount === option.value ? "default" : "outline"}
                onClick={() => setSelectedCount(option.value)}
                className="h-24 text-lg flex flex-col gap-2"
                data-testid={`button-children-${option.value}`}
              >
                {option.value > 0 && <Baby className="h-6 w-6" />}
                <span>{option.label}</span>
              </Button>
            ))}
          </div>

          {selectedCount > 0 && (
            <Card className="p-6 bg-muted/50 border-l-4 border-l-primary">
              <div className="flex gap-3">
                <Lightbulb className="h-6 w-6 text-primary flex-shrink-0" />
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {getTooltipText()}
                </p>
              </div>
            </Card>
          )}

          <div className="flex justify-center pt-4">
            <Button size="lg" onClick={handleNext} data-testid="button-next">
              Dalej →
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
