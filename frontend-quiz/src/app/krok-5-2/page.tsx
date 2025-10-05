"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useRouter } from "next/navigation";
import { useQuiz } from "@/contexts/QuizContext";
import { useEffect, useState } from "react";
import ProgressBar from "@/components/ProgressBar";
import SliderWithValue from "@/components/SliderWithValue";
import Tooltip from "@/components/Tooltip";
import { formatCurrency } from "@/lib/calculationEngine";

export default function Step5Simulation() {
  const router = useRouter();
  const { state, updateState } = useQuiz();
  const [monthlyAmount, setMonthlyAmount] = useState(
    state.prywatnaKwotaMiesieczna || 500
  );
  const [returnRate, setReturnRate] = useState(state.prywatnaStopaZwrotu || 7);
  const [customAmount, setCustomAmount] = useState("");
  const [customRate, setCustomRate] = useState("");

  const handleNext = () => {
    updateState({
      prywatnaKwotaMiesieczna: monthlyAmount,
      prywatnaStopaZwrotu: returnRate,
    });
    router.push("/krok-5-3");
  };

  const handleCustomAmountSubmit = () => {
    const amount = parseFloat(customAmount);
    if (!isNaN(amount) && amount >= 0) {
      setMonthlyAmount(amount);
      setCustomAmount("");
    }
  };

  const handleCustomRateSubmit = () => {
    const rate = parseFloat(customRate);
    if (!isNaN(rate) && rate >= 0 && rate <= 100) {
      setReturnRate(rate);
      setCustomRate("");
    }
  };

  const rateOptions = [
    { label: "3%", value: 3 },
    { label: "7%", value: 7 },
    { label: "10%", value: 10 },
  ];

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto max-w-4xl px-6 py-12 space-y-12">
        <div className="space-y-8">
          <h2 className="text-3xl font-bold text-foreground text-center">
            Jaką kwotę miesięcznie chcesz odkładać lub inwestować?
          </h2>

          <SliderWithValue
            value={monthlyAmount}
            onChange={setMonthlyAmount}
            min={100}
            max={5000}
            step={50}
            testId="slider-monthly-amount"
          />

          <div className="flex gap-3 items-center justify-center">
            <Input
              type="number"
              placeholder="Wpisz własną kwotę"
              value={customAmount}
              onChange={(e) => setCustomAmount(e.target.value)}
              className="max-w-xs"
              data-testid="input-custom-amount"
            />
            <Button
              onClick={handleCustomAmountSubmit}
              variant="outline"
              data-testid="button-set-custom-amount"
            >
              Ustaw
            </Button>
          </div>
        </div>

        <div className="space-y-6">
          <h2 className="text-3xl font-bold text-foreground text-center">
            Jakiej rocznej stopy zwrotu oczekujesz?
          </h2>

          <div className="space-y-6">
            <div className="text-center">
              <p
                className="text-5xl font-bold text-primary"
                data-testid="return-rate-value"
              >
                {returnRate}%
              </p>
            </div>

            <div className="flex gap-3 justify-center flex-wrap">
              {rateOptions.map((option) => (
                <Button
                  key={option.value}
                  variant={returnRate === option.value ? "default" : "outline"}
                  size="lg"
                  onClick={() => setReturnRate(option.value)}
                  className="w-24"
                  data-testid={`button-rate-${option.value}`}
                >
                  {option.label}
                </Button>
              ))}
            </div>

            <div className="flex gap-3 items-center justify-center">
              <Input
                type="number"
                placeholder="Wpisz własną stopę zwrotu (%)"
                value={customRate}
                onChange={(e) => setCustomRate(e.target.value)}
                className="max-w-xs"
                data-testid="input-custom-rate"
              />
              <Button
                onClick={handleCustomRateSubmit}
                variant="outline"
                data-testid="button-set-custom-rate"
              >
                Ustaw
              </Button>
            </div>
          </div>

          <Tooltip>
            Pamiętaj, że inwestowanie wiąże się z ryzykiem. Nasza symulacja to
            uproszczony model edukacyjny.
          </Tooltip>
        </div>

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
  );
}
