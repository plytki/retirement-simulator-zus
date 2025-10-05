"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useRouter } from "next/navigation";
import { useQuiz } from "@/contexts/QuizContext";
import { useEffect, useState } from "react";
import ProgressBar from "@/components/ProgressBar";
import Tooltip from "@/components/Tooltip";

export default function Step2Age() {
  const router = useRouter();
  const { state, updateState } = useQuiz();
  const [age, setAge] = useState<string>(state.wiek?.toString() || "");

  const handleNext = () => {
    const ageNum = parseInt(age);
    if (ageNum >= 18 && ageNum <= 67) {
      updateState({ wiek: ageNum });
      router.push("/krok-2-3");
    }
  };

  const isValid = age && parseInt(age) >= 18 && parseInt(age) <= 67;

  return (
    <div className="min-h-screen bg-background">
      <ProgressBar currentStep={4} totalSteps={10} />

      <div className="container mx-auto max-w-2xl px-6 py-12">
        <div className="space-y-8">
          <h1 className="text-3xl md:text-4xl font-bold text-foreground text-center">
            Ile masz lat?
          </h1>

          <div className="max-w-xs mx-auto">
            <Input
              type="number"
              min={18}
              max={67}
              value={age}
              onChange={(e) => setAge(e.target.value)}
              className="text-center text-2xl h-16"
              placeholder="Wpisz swój wiek"
              data-testid="input-age"
            />
          </div>

          <Tooltip>
            Jak wiek wpływa na obliczenia? Twój kapitał emerytalny zostanie
            podzielony przez tzw. "średnie dalsze trwanie życia". Im później
            przejdziesz na emeryturę, tym wyższe będzie świadczenie.
          </Tooltip>

          <div className="flex justify-center pt-4">
            <Button
              size="lg"
              onClick={handleNext}
              disabled={!isValid}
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
