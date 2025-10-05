"use client";

import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { useRouter } from "next/navigation";
import { useQuiz } from "@/contexts/QuizContext";
import { useState, useEffect } from "react";
import ProgressBar from "@/components/ProgressBar";
import Tooltip from "@/components/Tooltip";

export default function Step2WorkPeriod() {
  const router = useRouter();
  const { state, updateState } = useQuiz();
  const [startAge, setStartAge] = useState(state.wiekRozpoczeciaPracy || 22);
  const [endAge, setEndAge] = useState(
    state.wiekZakonczeniaPracy || (state.plec === "K" ? 60 : 65)
  );

  const currentAge = state.wiek || 30;
  const retirementAge = state.plec === "K" ? 60 : 65;

  useEffect(() => {
    if (!state.wiekZakonczeniaPracy) {
      setEndAge(retirementAge);
    }
  }, [retirementAge, state.wiekZakonczeniaPracy]);

  const handleNext = () => {
    updateState({
      wiekRozpoczeciaPracy: startAge,
      wiekZakonczeniaPracy: endAge,
    });

    const birthYear = new Date().getFullYear() - currentAge;
    const couldWorkBefore1999 =
      birthYear <= 1981 && startAge + birthYear <= 1999;

    if (couldWorkBefore1999) {
      router.push("/krok-2-6");
    } else {
      updateState({ pracowalPrzed1999: false });
      router.push("/krok-3-1");
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <ProgressBar currentStep={7} totalSteps={10} />

      <div className="container mx-auto max-w-4xl px-6 py-12">
        <div className="space-y-12">
          <div className="space-y-8">
            <h2 className="text-2xl md:text-3xl font-bold text-foreground text-center">
              W jakim wieku zacząłeś/zaczęłaś swoją pierwszą oskładkowaną pracę?
            </h2>

            <div className="space-y-6">
              <div className="text-center">
                <p
                  className="text-4xl font-bold text-primary"
                  data-testid="start-age-value"
                >
                  {startAge} lat
                </p>
              </div>
              <div className="px-2">
                <Slider
                  value={[startAge]}
                  onValueChange={(values) => setStartAge(values[0])}
                  min={16}
                  max={currentAge}
                  step={1}
                  className="w-full"
                  data-testid="slider-start-age"
                />
                <div className="flex justify-between mt-2 text-sm text-muted-foreground">
                  <span>16 lat</span>
                  <span>{currentAge} lat</span>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-8">
            <h2 className="text-2xl md:text-3xl font-bold text-foreground text-center">
              A w jakim wieku planujesz przejść na emeryturę?
            </h2>

            <div className="space-y-6">
              <div className="text-center">
                <p
                  className="text-4xl font-bold text-primary"
                  data-testid="end-age-value"
                >
                  {endAge} lat
                </p>
              </div>
              <div className="px-2">
                <Slider
                  value={[endAge]}
                  onValueChange={(values) => setEndAge(values[0])}
                  min={currentAge}
                  max={100}
                  step={1}
                  className="w-full"
                  data-testid="slider-end-age"
                />
                <div className="flex justify-between mt-2 text-sm text-muted-foreground">
                  <span>{currentAge} lat</span>
                  <span>100 lat</span>
                </div>
              </div>
            </div>
          </div>

          <Tooltip>
            Czym jest staż pracy? To suma wszystkich lat, w których opłacano za
            Ciebie składki. Jest kluczowy dla uzyskania prawa do gwarantowanej
            emerytury minimalnej.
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
