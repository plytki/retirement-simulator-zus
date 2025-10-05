"use client";

import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import { useQuiz } from "@/contexts/QuizContext";
import { useEffect, useState } from "react";
import Tooltip from "@/components/Tooltip";

export default function Step3PPK() {
  const router = useRouter();
  const { state, updateState } = useQuiz();
  const [ppk, setPpk] = useState<boolean | null>(
    state.czyOszczedzaWPPK ? true : null
  );
  const [showTooltip, setShowTooltip] = useState(false);

  const handleNext = () => {
    updateState({ czyOszczedzaWPPK: ppk === true });
    router.push("/krok-4");
  };

  const handleChoice = (choice: "yes" | "no" | "unknown") => {
    if (choice === "yes") {
      setPpk(true);
      setShowTooltip(true);
    } else if (choice === "no") {
      setPpk(false);
      setShowTooltip(false);
    } else {
      setPpk(null);
      setShowTooltip(true);
    }
  };

  const getTooltipText = () => {
    if (ppk === true) {
      return "Świetnie! To jedna z najlepszych decyzji, jakie możesz podjąć dla swojej przyszłości finansowej.";
    }
    return 'PPK to program, w którym Twój pracodawca i państwo dopłacają do Twoich prywatnych oszczędności emerytalnych. To prawie "darmowe" pieniądze! Sprawdź u swojego pracodawcy, czy jesteś zapisany/a.';
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto max-w-2xl px-6 py-12">
        <div className="space-y-8">
          <h1 className="text-3xl md:text-4xl font-bold text-foreground text-center">
            Czy oszczędzasz dodatkowo w Pracowniczych Planach Kapitałowych
            (PPK)?
          </h1>

          <div className="flex flex-wrap gap-4 justify-center">
            <Button
              size="lg"
              variant={ppk === true ? "default" : "outline"}
              onClick={() => handleChoice("yes")}
              className="w-32 h-20 text-lg"
              data-testid="button-ppk-yes"
            >
              Tak
            </Button>
            <Button
              size="lg"
              variant={ppk === false ? "default" : "outline"}
              onClick={() => handleChoice("no")}
              className="w-32 h-20 text-lg"
              data-testid="button-ppk-no"
            >
              Nie
            </Button>
            <Button
              size="lg"
              variant={ppk === null && showTooltip ? "default" : "outline"}
              onClick={() => handleChoice("unknown")}
              className="w-40 h-20 text-lg"
              data-testid="button-ppk-unknown"
            >
              Nie wiem
            </Button>
          </div>

          {showTooltip && <Tooltip>{getTooltipText()}</Tooltip>}

          <div className="flex justify-center pt-4">
            <Button
              size="lg"
              onClick={handleNext}
              disabled={ppk === null && !showTooltip}
              className="px-8"
              data-testid="button-calculate"
            >
              Oblicz moją prognozę →
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
