"use client";

import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import { useQuiz } from "@/contexts/QuizContext";
import { useEffect, useState } from "react";
import Tooltip from "@/components/Tooltip";

export default function Step3SickLeave() {
  const router = useRouter();
  const { state, updateState } = useQuiz();
  const [includeSickLeave, setIncludeSickLeave] = useState(
    state.czyUwzgledniacL4
  );

  const handleNext = () => {
    updateState({ czyUwzgledniacL4: includeSickLeave });
    if (state.plec === "K") {
      router.push("/krok-3-1-5");
    } else {
      updateState({ liczbaDzieci: 0 });
      router.push("/krok-3-2");
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto max-w-2xl px-6 py-12">
        <div className="space-y-8">
          <h1 className="text-3xl md:text-4xl font-bold text-foreground text-center">
            Czy chcesz, aby symulacja była bardziej realistyczna i uwzględniła
            średnią krajową długość zwolnień lekarskich?
          </h1>

          <div className="flex gap-4 justify-center">
            <Button
              size="lg"
              variant={includeSickLeave ? "default" : "outline"}
              onClick={() => setIncludeSickLeave(true)}
              className="w-32 h-20 text-lg"
              data-testid="button-sick-leave-yes"
            >
              Tak
            </Button>
            <Button
              size="lg"
              variant={!includeSickLeave ? "default" : "outline"}
              onClick={() => setIncludeSickLeave(false)}
              className="w-32 h-20 text-lg"
              data-testid="button-sick-leave-no"
            >
              Nie
            </Button>
          </div>

          <Tooltip>
            Jak L4 realnie obniża składki? Podczas zwolnienia składki naliczane
            są od niższej podstawy – zasiłku chorobowego (standardowo 80%
            pensji).
          </Tooltip>

          <div className="flex justify-center pt-4">
            <Button
              size="lg"
              onClick={handleNext}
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
