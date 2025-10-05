"use client";

import { Button } from "@/components/ui/button";
import { useQuiz } from "@/contexts/QuizContext";
import { useEffect, useState } from "react";
import ProgressBar from "@/components/ProgressBar";
import Tooltip from "@/components/Tooltip";
import { useRouter } from "next/navigation";

export default function Step2Gender() {
  const router = useRouter();
  const { state, updateState } = useQuiz();
  const [gender, setGender] = useState<"K" | "M" | null>(state.plec);

  const handleNext = () => {
    if (gender) {
      // Dla mężczyzn resetujemy liczbę dzieci
      // Dla kobiet zachowujemy poprzednią wartość (nie nadpisujemy)
      updateState(
        gender === "M" ? { plec: gender, liczbaDzieci: 0 } : { plec: gender }
      );
      router.push("/krok-2-2");
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <ProgressBar currentStep={3} totalSteps={10} />

      <div className="container mx-auto max-w-2xl px-6 py-12">
        <div className="space-y-8">
          <h1 className="text-3xl md:text-4xl font-bold text-foreground text-center">
            Zaznacz swoją płeć
          </h1>

          <div className="flex gap-4 justify-center">
            <Button
              size="lg"
              variant={gender === "K" ? "default" : "outline"}
              onClick={() => setGender("K")}
              className="w-40 h-20 text-lg"
              data-testid="button-gender-k"
            >
              Kobieta
            </Button>
            <Button
              size="lg"
              variant={gender === "M" ? "default" : "outline"}
              onClick={() => setGender("M")}
              className="w-40 h-20 text-lg"
              data-testid="button-gender-m"
            >
              Mężczyzna
            </Button>
          </div>

          <Tooltip>
            Dlaczego o to pytamy? Wiek emerytalny w Polsce jest różny dla kobiet
            (60 lat) i mężczyzn (65 lat). To kluczowe dla obliczenia, jak długo
            będziesz gromadzić składki.
          </Tooltip>

          <div className="flex justify-center pt-4">
            <Button
              size="lg"
              onClick={handleNext}
              disabled={!gender}
              className="px-8"
              data-testid="button-next"
            >
              Dalej →
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
