"use client";

import { Button } from "@/components/ui/button";
import { useQuiz } from "@/contexts/QuizContext";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import ProgressBar from "@/components/ProgressBar";
import Tooltip from "@/components/Tooltip";

const WOJEWODZTWA = [
  "Dolnośląskie",
  "Kujawsko-pomorskie",
  "Lubelskie",
  "Lubuskie",
  "Łódzkie",
  "Małopolskie",
  "Mazowieckie",
  "Opolskie",
  "Podkarpackie",
  "Podlaskie",
  "Pomorskie",
  "Śląskie",
  "Świętokrzyskie",
  "Warmińsko-mazurskie",
  "Wielkopolskie",
  "Zachodniopomorskie",
];

export default function Step1Province() {
  const router = useRouter();
  const { state, updateState } = useQuiz();
  const [selectedProvince, setSelectedProvince] = useState<string | null>(
    state.wojewodztwo
  );

  const handleNext = () => {
    if (selectedProvince) {
      updateState({ wojewodztwo: selectedProvince });
      router.push("/krok-2-1");
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <ProgressBar currentStep={2} totalSteps={10} />

      <div className="container mx-auto max-w-4xl px-6 py-12">
        <div className="space-y-8">
          <h1 className="text-3xl md:text-4xl font-bold text-foreground text-center">
            W którym województwie mieszkasz?
          </h1>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 max-w-2xl mx-auto">
            {WOJEWODZTWA.map((woj) => (
              <Button
                key={woj}
                variant={selectedProvince === woj ? "default" : "outline"}
                onClick={() => setSelectedProvince(woj)}
                className="h-auto py-4 text-base"
                data-testid={`button-province-${woj}`}
              >
                {woj}
              </Button>
            ))}
          </div>

          <Tooltip>
            💡 Wybór województwa pozwoli nam lepiej dopasować symulację do
            Twojego lokalnego kontekstu i pokazać Ci ciekawe porównania.
          </Tooltip>

          <div className="flex justify-center pt-4">
            <Button
              size="lg"
              onClick={handleNext}
              disabled={!selectedProvince}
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
