"use client";

import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import { useQuiz } from "@/contexts/QuizContext";
import ThreePillarVisualization from "@/components/ThreePillarVisualization";
import { calculateAll, calculatePrivatePension } from "@/lib/calculationEngine";

export default function Step5FinalResults() {
  const router = useRouter();
  const { state } = useQuiz();

  const results = calculateAll(state);

  const yearsUntilRetirement =
    (state.wiekZakonczeniaPracy || 65) - (state.wiek || 30);
  const privateResults = calculatePrivatePension(
    state.prywatnaKwotaMiesieczna,
    state.prywatnaStopaZwrotu,
    yearsUntilRetirement
  );

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto max-w-4xl px-6 py-12 space-y-12">
        <div className="text-center space-y-4">
          <h1 className="text-3xl md:text-4xl font-bold text-foreground">
            Oto Twój pełny, trójfilarowy obraz przyszłości!
          </h1>
        </div>

        <ThreePillarVisualization
          zus={results.emeryturaZUS}
          ppk={results.emeryturaZPPK}
          investment={privateResults.emeryturaMiesieczna}
        />

        <div className="flex justify-center pt-6">
          <Button
            size="lg"
            onClick={() => router.push("/krok-6")}
            className="px-8"
            data-testid="button-summary"
          >
            Przejdź do podsumowania i pobierz raport →
          </Button>
        </div>
      </div>
    </div>
  );
}
