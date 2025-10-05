"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useRouter } from "next/navigation";
import { useQuiz } from "@/contexts/QuizContext";
import { useState, useEffect } from "react";
import ProgressBar from "@/components/ProgressBar";
import { Card, CardContent } from "@/components/ui/card";
import SliderWithValue from "@/components/SliderWithValue";
import Tooltip from "@/components/Tooltip";
import {
  estimateBruttoFromNetto,
  estimateNettoFromBrutto,
  estimateBruttoBruttoFromBrutto,
  formatCurrency,
} from "@/lib/calculationEngine";

export default function Step2Salary() {
  const router = useRouter();

  const { state, updateState } = useQuiz();

  // Czy użytkownik jest pracownikiem/zleceniobiorcą (ma dostęp do toggle brutto/netto)?
  const isEmployeeOrContractor =
    state.formaZatrudnienia === "UoP" || state.formaZatrudnienia === "Zlecenie";

  // Tryb wynagrodzenia - używamy bezpośrednio z Context zamiast lokalnego stanu
  const salaryMode = state.salaryMode || "brutto";

  // Wartość wyświetlana na suwaku (w zależności od trybu)
  const [displayedAmount, setDisplayedAmount] = useState(() => {
    if (
      isEmployeeOrContractor &&
      salaryMode === "netto" &&
      state.enteredNetto != null
    ) {
      return state.enteredNetto;
    }
    return state.podstawaSkladek ?? 5000;
  });

  const [customAmount, setCustomAmount] = useState("");

  useEffect(() => {
    if (isEmployeeOrContractor) {
      if (salaryMode === "netto" && state.enteredNetto != null) {
        setDisplayedAmount(state.enteredNetto);
      } else if (salaryMode === "brutto" && state.podstawaSkladek != null) {
        setDisplayedAmount(state.podstawaSkladek);
      }
    }
    // Dependency: synchronizuj tylko gdy state się zmieni, nie gdy lokalny displayedAmount się zmieni
  }, [
    salaryMode,
    isEmployeeOrContractor,
    state.enteredNetto,
    state.podstawaSkladek,
  ]);

  const handleNext = () => {
    // Oblicz właściwe wartości w zależności od trybu
    let podstawaSkladek: number;
    let enteredNetto: number | null;

    if (isEmployeeOrContractor && salaryMode === "netto") {
      // Użytkownik podał netto - konwertujemy na brutto i zachowujemy netto
      podstawaSkladek = estimateBruttoFromNetto(displayedAmount);
      enteredNetto = displayedAmount; // ZACHOWAJ netto dla konsystencji przy powrocie
    } else {
      // Użytkownik podał brutto lub jest B2B
      podstawaSkladek = displayedAmount;
      enteredNetto = null; // Nie ma netto gdy użytkownik wybiera tryb brutto
    }

    updateState({
      podstawaSkladek,
      salaryMode: isEmployeeOrContractor ? salaryMode : "brutto",
      enteredNetto,
    });
    router.push("/krok-2-5");
  };

  const handleCustomAmountSubmit = () => {
    const amount = parseFloat(customAmount);
    if (!isNaN(amount) && amount >= 0) {
      setDisplayedAmount(amount);
      setCustomAmount("");
    }
  };

  const toggleSalaryMode = () => {
    const newMode = salaryMode === "brutto" ? "netto" : "brutto";

    // Konwertuj aktualną wartość do nowego trybu
    let newDisplayedAmount: number;
    if (newMode === "netto") {
      // Przechodzimy z brutto na netto
      newDisplayedAmount = estimateNettoFromBrutto(displayedAmount);
    } else {
      // Przechodzimy z netto na brutto
      newDisplayedAmount = estimateBruttoFromNetto(displayedAmount);
    }

    setDisplayedAmount(newDisplayedAmount);

    // Zapisz nowy tryb do Context natychmiast
    updateState({
      salaryMode: newMode,
      ...(newMode === "netto"
        ? { enteredNetto: newDisplayedAmount }
        : { enteredNetto: null }),
    });
  };

  const getQuestion = () => {
    if (isEmployeeOrContractor) {
      if (salaryMode === "brutto") {
        return "Jakie jest Twoje obecne miesięczne wynagrodzenie brutto?";
      } else {
        return 'Podaj swoje miesięczne wynagrodzenie "na rękę" (netto).';
      }
    }
    if (state.formaZatrudnienia === "B2B") {
      return "Jaką miesięczną podstawę wymiaru składek na ubezpieczenia społeczne deklarujesz?";
    }
    return "Jakie jest Twoje obecne miesięczne wynagrodzenie brutto (lub przychód/dochód w przypadku działalności)?";
  };

  const getTooltipText = () => {
    if (state.formaZatrudnienia === "B2B") {
      return "💡 Jako przedsiębiorca masz bezpośredni wpływ na wysokość swojej emerytury! Zadeklarowana przez Ciebie podstawa to kwota, od której liczone są Twoje składki.";
    }
    return "Pamiętaj, że wysokość Twoich składek zależy od zadeklarowanej podstawy. Wyższe składki dziś to wyższa emerytura jutro.";
  };

  // Oblicz wszystkie trzy wartości dla edukacyjnego podsumowania
  const calculateSalarySummary = () => {
    let brutto: number;
    let netto: number;

    if (salaryMode === "brutto") {
      brutto = displayedAmount;
      netto = estimateNettoFromBrutto(brutto);
    } else {
      netto = displayedAmount;
      brutto = estimateBruttoFromNetto(netto);
    }

    const bruttoBrutto = estimateBruttoBruttoFromBrutto(brutto);

    return { netto, brutto, bruttoBrutto };
  };

  const salarySummary = displayedAmount > 0 ? calculateSalarySummary() : null;

  const getQuickOptions = () => {
    if (state.formaZatrudnienia === "B2B") {
      return [
        { label: "Ulga na start (0 zł)", value: 0 },
        { label: "Mały ZUS (~1700 zł)", value: 1700 },
        { label: "Standardowy ZUS (~4700 zł)", value: 4700 },
      ];
    }
    return null;
  };

  const quickOptions = getQuickOptions();

  return (
    <div className="min-h-screen bg-background">
      <ProgressBar currentStep={6} totalSteps={10} />

      <div className="container mx-auto max-w-4xl px-6 py-12">
        <div className="space-y-8">
          <h1 className="text-3xl md:text-4xl font-bold text-foreground text-center">
            {getQuestion()}
          </h1>

          <SliderWithValue
            value={displayedAmount}
            onChange={setDisplayedAmount}
            min={0}
            max={salaryMode === "netto" ? 14000 : 20000}
            step={100}
            testId="slider-salary"
          />
          {/* Toggle link - tylko dla UoP/Zlecenie */}
          {isEmployeeOrContractor && (
            <div className="text-center">
              <button
                onClick={toggleSalaryMode}
                className="text-sm text-primary hover:underline cursor-pointer"
                data-testid="link-toggle-salary-mode"
              >
                {salaryMode === "brutto"
                  ? 'Nie znasz kwoty brutto? Kliknij tutaj, aby podać kwotę "na rękę" (netto).'
                  : "Chcę jednak podać kwotę brutto."}
              </button>

              {salaryMode === "netto" && (
                <p
                  className="text-sm text-muted-foreground mt-2"
                  data-testid="text-netto-info"
                >
                  Na podstawie podanej kwoty netto, oszacujemy Twoje
                  wynagrodzenie brutto. Pamiętaj, że to przybliżenie.
                </p>
              )}
            </div>
          )}
          {quickOptions && (
            <div className="flex gap-3 justify-center flex-wrap">
              {quickOptions.map((option) => (
                <Button
                  key={option.value}
                  variant="outline"
                  onClick={() => setDisplayedAmount(option.value)}
                  data-testid={`button-quick-${option.value}`}
                >
                  {option.label}
                </Button>
              ))}
            </div>
          )}

          <div className="flex gap-3 items-center justify-center">
            <Input
              type="number"
              placeholder="Wpisz własną kwotę"
              value={customAmount}
              onChange={(e) => setCustomAmount(e.target.value)}
              className="max-w-xs"
              data-testid="input-custom-salary"
            />
            <Button
              onClick={handleCustomAmountSubmit}
              variant="outline"
              data-testid="button-set-custom-salary"
            >
              Ustaw
            </Button>
          </div>

          {/* Edukacyjne podsumowanie - tylko dla UoP/Zlecenie gdy kwota > 0 */}
          {isEmployeeOrContractor && salarySummary && (
            <Card className="bg-card border-2 border-primary/20" data-testid="card-salary-summary">
              <CardContent className="pt-6">
                <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                  <span className="text-2xl">💡</span>
                  Zobacz, jak działa Twoja pensja!
                </h3>
                
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between items-center">
                    <span className="text-muted-foreground">Twoje wynagrodzenie "na rękę" (netto):</span>
                    <span className="font-semibold text-foreground" data-testid="text-netto-amount">
                      ~ {formatCurrency(salarySummary.netto)}
                    </span>
                  </div>
                  
                  <div className="flex justify-between items-center">
                    <span className="text-muted-foreground">Twoje wynagrodzenie brutto:</span>
                    <span className="font-semibold text-foreground" data-testid="text-brutto-amount">
                      ~ {formatCurrency(salarySummary.brutto)}
                    </span>
                  </div>
                  
                  <div className="flex justify-between items-center">
                    <span className="text-muted-foreground">
                      {state.formaZatrudnienia === 'UoP' 
                        ? 'Całkowity koszt pracodawcy (tzw. brutto-brutto):' 
                        : 'Pełny koszt zatrudnienia (tzw. brutto-brutto):'}
                    </span>
                    <span className="font-semibold text-foreground" data-testid="text-brutto-brutto-amount">
                      ~ {formatCurrency(salarySummary.bruttoBrutto)}
                    </span>
                  </div>
                  
                  <div className="mt-4 pt-4 border-t border-border">
                    <p className="text-muted-foreground leading-relaxed">
                      <span className="font-medium text-foreground">To właśnie od kwoty brutto, czyli {formatCurrency(salarySummary.brutto)}</span>, naliczane są Twoje składki emerytalne. Im jest ona wyższa, tym szybciej rośnie Twoja przyszła emerytura.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {!isEmployeeOrContractor && <Tooltip>{getTooltipText()}</Tooltip>}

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
