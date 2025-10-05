"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Slider } from "@/components/ui/slider";
import { useRouter } from "next/navigation";
import { useQuiz } from "@/contexts/QuizContext";
import { useState, useEffect, useRef } from "react";
import PensionBarChart from "@/components/PensionBarChart";
import ResultCard from "@/components/ResultCard";
import { calculateAll, formatCurrency, estimateBruttoFromNetto } from "@/lib/calculationEngine";
import { Loader2 } from "lucide-react";
import type { QuizState } from "@shared/schema";
import IntelligentLoader from '@/components/IntelligentLoader';

export default function Step4Results() {
  const router = useRouter();
  const { state } = useQuiz();
  const [loading, setLoading] = useState(true);
  const [simulatedAge, setSimulatedAge] = useState(
    state.wiekZakonczeniaPracy || 65
  );
  const [salaryIncrease, setSalaryIncrease] = useState(0);

  // Normalize salary to brutto if user provided netto
  const baseBrutto = (state.salaryMode === 'netto')
    ? estimateBruttoFromNetto(state.enteredNetto || 0)
    : (state.podstawaSkladek || 0);

  const normalizedState: QuizState = {
    ...state,
    podstawaSkladek: baseBrutto,
  };

  const results = calculateAll(normalizedState);

  console.warn(results);

  const simulatedState: QuizState = {
    ...normalizedState,
    wiekZakonczeniaPracy: simulatedAge,
    podstawaSkladek: baseBrutto * (1 + salaryIncrease / 100),
  };
  const simulatedResults = calculateAll(simulatedState);

  // Generate or reuse a sessionId for later updates (e.g., adding postal code)
  const [sessionId, setSessionId] = useState<string | null>(null);
  useEffect(() => {
    try {
      const key = 'quizSessionId';
      let id = typeof window !== 'undefined' ? window.localStorage.getItem(key) : null;
      if (!id) {
        // Prefer crypto.randomUUID when available
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const anyCrypto: any = (typeof window !== 'undefined' ? (window as any).crypto : undefined);
        id = anyCrypto?.randomUUID ? anyCrypto.randomUUID() : Math.random().toString(36).slice(2);
        if (typeof window !== 'undefined') {
          window.localStorage.setItem(key, id!);
        }
      }
      setSessionId(id);
    } catch (e) {
      console.error('Failed to initialize sessionId', e);
    }
  }, []);

  // Send simulation payload to backend once after calculations are ready
  const hasPostedRef = useRef(false);
  useEffect(() => {
    if (loading || hasPostedRef.current || !sessionId) return;
    hasPostedRef.current = true;

    const payload = {
      sessionId,
      // expectedPension maps to oczekiwanaEmerytura
      expectedPension: state.oczekiwanaEmerytura || 0,
      // age maps to wiek
      age: state.wiek || 0,
      // gender maps to plec ('K' | 'M')
      gender: state.plec,
      // salary should be in brutto; we treat podstawaSkladek as brutto and include simulated increase
      salary: simulatedState.podstawaSkladek || 0,
      // includeSickLeave maps to czyUwzgledniacL4
      includeSickLeave: Boolean(state.czyUwzgledniacL4),
      // actualPension maps to simulatedResults.emeryturaZUS
      actualPension: simulatedResults.emeryturaZUS,
      // realPension maps to simulatedResults.emeryturaZUSNominalna
      realPension: simulatedResults.emeryturaZUSNominalna,
    };

    // Fire-and-forget; errors are logged but don't block UI
    const API_BASE = process.env.BACKEND_URL || "https://quiz.prowident.site/api/";
    fetch(`${API_BASE}/api/simulation`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    }).catch((err) => {
      console.error(`Failed to POST ${API_BASE}/api/simulation`, err);
    });
  }, [loading, sessionId, simulatedResults, simulatedState.podstawaSkladek, state.oczekiwanaEmerytura, state.wiek, state.plec, state.czyUwzgledniacL4]);

  if (loading) {
      return <IntelligentLoader onComplete={() => setLoading(false)} />;
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto max-w-6xl px-6 py-12 space-y-12">
        <section className="space-y-6">
          <h2 className="text-3xl font-bold text-foreground text-center">
            Luka Emerytalna
          </h2>
          <div className="flex justify-center">
            <PensionBarChart 
              expected={state.oczekiwanaEmerytura || 0} 
              projected={results.emeryturaZUS + results.emeryturaZPPK}
              className="max-w-2xl"
            />
          </div>
        </section>

        <section className="space-y-6">
          <h2 className="text-3xl font-bold text-foreground text-center">
            Twoja Prognoza Emerytalna
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            <ResultCard
              title="Emerytura z ZUS"
              amount={simulatedResults.emeryturaZUS}
              subtitle="Twoja emerytura w dzisiejszych pieniądzach"
              nominalAmount={simulatedResults.emeryturaZUSNominalna}
            />
            {state.czyOszczedzaWPPK && (
              <ResultCard
                title="Łączna emerytura (ZUS + PPK)"
                amount={
                  simulatedResults.emeryturaZUS + simulatedResults.emeryturaZPPK
                }
                subtitle="Twoja łączna emerytura w dzisiejszych pieniądzach"
                nominalAmount={
                  simulatedResults.emeryturaZUSNominalna +
                  simulatedResults.emeryturaZPPKNominalna
                }
                variant="primary"
              />
            )}
          </div>
        </section>

        <section>
          <Card>
            <CardHeader>
              <CardTitle>
                Zobacz, jak Twoje decyzje wpływają na prognozę:
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-8">
              <div className="space-y-4">
                <label className="text-sm font-medium">
                  Wiek przejścia na emeryturę:{" "}
                  <span className="text-primary font-bold">
                    {simulatedAge} lat
                  </span>
                </label>
                <Slider
                  value={[simulatedAge]}
                  onValueChange={(values) => setSimulatedAge(values[0])}
                  min={state.wiek || 30}
                  max={100}
                  step={1}
                  data-testid="slider-retirement-age"
                />
              </div>

              <div className="space-y-4">
                <label className="text-sm font-medium">
                  Wzrost przyszłych zarobków:{" "}
                  <span className="text-primary font-bold">
                    +{salaryIncrease}%
                  </span>
                </label>
                <Slider
                  value={[salaryIncrease]}
                  onValueChange={(values) => setSalaryIncrease(values[0])}
                  min={0}
                  max={100}
                  step={10}
                  data-testid="slider-salary-increase"
                />
                <div className="flex gap-2 flex-wrap">
                  {[0, 20, 50].map((val) => (
                    <Button
                      key={val}
                      size="sm"
                      variant="outline"
                      onClick={() => setSalaryIncrease(val)}
                      data-testid={`button-salary-${val}`}
                    >
                      +{val}%
                    </Button>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        <section className="bg-accent/30 rounded-lg p-6 space-y-4">
          <h3 className="text-2xl font-bold text-foreground">
            Twoja prognoza jest niższa niż oczekiwania? Nie martw się! Oto, co
            możesz zrobić:
          </h3>
          <ul className="space-y-3 text-foreground">
            <li className="flex gap-3">
              <span className="text-primary font-bold">1.</span>
              <span>
                <strong>Pracuj dłużej:</strong> Każdy dodatkowy rok pracy może
                zwiększyć Twoje świadczenie o ok. 8-10%!
              </span>
            </li>
            <li className="flex gap-3">
              <span className="text-primary font-bold">2.</span>
              <span>
                <strong>Oszczędzaj dodatkowo:</strong> Emerytura z ZUS to
                fundament. Pomyśl o dobrowolnych programach jak PPK, IKE czy
                IKZE.
              </span>
            </li>
          </ul>
        </section>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button
            size="lg"
            onClick={() => router.push("/krok-5-1")}
            className="px-8"
            data-testid="button-private-pension"
          >
            Chcę zobaczyć, jak mogę zbudować dodatkową, prywatną emeryturę →
          </Button>
          <Button
            size="lg"
            variant="outline"
            onClick={() => router.push("/krok-6")}
            className="px-8"
            data-testid="button-finish"
          >
            Przejdź do podsumowania →
          </Button>
        </div>
      </div>
    </div>
  );
}
