"use client";

import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import { useQuiz } from "@/contexts/QuizContext";
import { useState, useEffect } from "react";
import ProgressBar from "@/components/ProgressBar";
import SliderWithValue from "@/components/SliderWithValue";
import QuickChoiceButtons from "@/components/QuickChoiceButtons";
import Tooltip from "@/components/Tooltip";
import PensionBarChart from "@/components/PensionBarChart";

export default function Step1Dream() {
  const router = useRouter();
  const { state, updateState } = useQuiz();
  const [amount, setAmount] = useState(state.oczekiwanaEmerytura || 4500);

  const handleAmountChange = (newAmount: number) => {
    setAmount(newAmount);
    updateState({ oczekiwanaEmerytura: newAmount });
  };

  const quickChoices = [
    { label: "Skromne życie (2500 zł)", value: 2500 },
    { label: "Wygodna codzienność (4500 zł)", value: 4500 },
    { label: "Podróże i pasje (7000 zł)", value: 7000 },
  ];

  return (
    <div className="min-h-screen bg-background">
      <ProgressBar currentStep={1} totalSteps={10} />

      <div className="container mx-auto max-w-4xl px-6 py-12">
        <div className="space-y-8">
          <div className="text-center space-y-4">
            <h1 className="text-3xl md:text-4xl font-bold text-foreground">
              Na początek powiedz nam: jaka miesięczna emerytura zapewniłaby Ci
              wymarzoną przyszłość?
            </h1>
          </div>

          <SliderWithValue
            value={amount}
            onChange={handleAmountChange}
            min={1500}
            max={15000}
            step={100}
            testId="slider-dream"
          />

          <QuickChoiceButtons
            choices={quickChoices}
            onSelect={handleAmountChange}
          />

          <div className="flex justify-center">
            <PensionBarChart 
              expected={amount} 
              projected={amount} 
              showProjected={false} 
              showAverage={true} 
              className="max-w-2xl"
            />
          </div>

          {amount < 1780 && (
            <Tooltip>
              💡 Pamiętaj, aby otrzymać gwarancję emerytury minimalnej (od 1
              marca 2024 r. to 1780,96 zł brutto), musisz udowodnić staż pracy:
              20 lat dla kobiet i 25 lat dla mężczyzn.
            </Tooltip>
          )}

          <div className="flex justify-center pt-4">
            <Button
              size="lg"
              onClick={() => {
                updateState({ oczekiwanaEmerytura: amount });
                router.push("/krok-1-5");
              }}
              className="px-8"
              data-testid="button-next"
            >
              Ok, to mój cel. Sprawdźmy, jak go osiągnąć!
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
