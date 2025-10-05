"use client";

import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import { useQuiz } from "@/contexts/QuizContext";
import { useEffect, useState } from "react";
import ProgressBar from "@/components/ProgressBar";
import Tooltip from "@/components/Tooltip";

export default function Step2Employment() {
  const router = useRouter();
  const { state, updateState } = useQuiz();
  const [employment, setEmployment] = useState<
    "UoP" | "Zlecenie" | "B2B" | "Inne" | null
  >(state.formaZatrudnienia);

  const handleNext = () => {
    if (employment) {
      updateState({ formaZatrudnienia: employment });
      router.push("/krok-2-4");
    }
  };

  const employmentTypes = [
    { value: "UoP" as const, label: "Umowa o pracę" },
    { value: "Zlecenie" as const, label: "Umowa zlecenie" },
    { value: "B2B" as const, label: "Własna działalność" },
    { value: "Inne" as const, label: "Inne / Nie pracuję" },
  ];

  return (
    <div className="min-h-screen bg-background">
      <ProgressBar currentStep={5} totalSteps={10} />

      <div className="container mx-auto max-w-2xl px-6 py-12">
        <div className="space-y-8">
          <h1 className="text-3xl md:text-4xl font-bold text-foreground text-center">
            Jaka jest Twoja główna forma zatrudnienia?
          </h1>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-xl mx-auto">
            {employmentTypes.map((type) => (
              <Button
                key={type.value}
                size="lg"
                variant={employment === type.value ? "default" : "outline"}
                onClick={() => setEmployment(type.value)}
                className="h-20 text-lg"
                data-testid={`button-employment-${type.value}`}
              >
                {type.label}
              </Button>
            ))}
          </div>

          <Tooltip>
            Dlaczego to ważne? Forma zatrudnienia decyduje o tym, kto i w jakiej
            wysokości opłaca Twoje składki emerytalne.
          </Tooltip>

          <div className="flex justify-center pt-4">
            <Button
              size="lg"
              onClick={handleNext}
              disabled={!employment}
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
