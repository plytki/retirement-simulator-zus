"use client";

import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import { useQuiz } from "@/contexts/QuizContext";
import { useEffect, useState } from "react";
import ProgressBar from "@/components/ProgressBar";
import Tooltip from "@/components/Tooltip";

export default function Step2WorkBefore1999() {
  const router = useRouter();
  const { state, updateState } = useQuiz();
  const [workedBefore1999, setWorkedBefore1999] = useState<boolean | null>(
    state.pracowalPrzed1999 ?? null
  );

  const handleNext = () => {
    if (workedBefore1999 !== null) {
      updateState({ pracowalPrzed1999: workedBefore1999 });
      router.push("/krok-3-1");
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto max-w-2xl px-6 py-12">
        <div className="space-y-8">
          <h1 className="text-3xl md:text-4xl font-bold text-foreground text-center">
            Czy pracowałeś/aś przed 1999 rokiem?
          </h1>

          <div className="flex gap-4 justify-center">
            <Button
              size="lg"
              variant={workedBefore1999 === true ? "default" : "outline"}
              onClick={() => setWorkedBefore1999(true)}
              className="w-32 h-20 text-lg"
              data-testid="button-worked-before-1999-yes"
            >
              Tak
            </Button>
            <Button
              size="lg"
              variant={workedBefore1999 === false ? "default" : "outline"}
              onClick={() => setWorkedBefore1999(false)}
              className="w-32 h-20 text-lg"
              data-testid="button-worked-before-1999-no"
            >
              Nie
            </Button>
          </div>

          <Tooltip>
            Dlaczego to ważne? Przed reformą emerytalną z 1999 roku system
            działał inaczej. Jeśli pracowałeś/aś przed tą datą, Twój kapitał
            początkowy został przeliczony według specjalnych zasad, co może
            wpłynąć na wysokość Twojej przyszłej emerytury.
          </Tooltip>

          <div className="flex justify-center pt-4">
            <Button
              size="lg"
              onClick={handleNext}
              disabled={workedBefore1999 === null}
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
