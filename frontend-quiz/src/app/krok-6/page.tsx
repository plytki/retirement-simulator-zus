"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useQuiz } from "@/contexts/QuizContext";
import { useEffect, useState } from "react";
import ProgressBar from "@/components/ProgressBar";
import { Download, CheckCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import PensionReport from "@/components/PensionReport";

export default function Step6Final() {
  const { state } = useQuiz();
  const [postalCode, setPostalCode] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const { toast } = useToast();
  const [sessionId, setSessionId] = useState<string | null>(null);

  useEffect(() => {
    try {
      const id = typeof window !== 'undefined' ? window.localStorage.getItem('quizSessionId') : null;
      setSessionId(id);
    } catch (e) {
      console.error('Failed to read sessionId from localStorage', e);
    }
  }, []);

  const handleDownloadReport = () => {
    window.print();
  };

  const handleSubmitPostalCode = async () => {
    if (!postalCode || !postalCode.match(/^\d{2}-\d{3}$/)) {
      toast({
        title: "Nieprawidłowy format",
        description: "Podaj kod pocztowy w formacie XX-XXX",
        variant: "destructive",
      });
      return;
    }

    if (!sessionId) {
      toast({
        title: "Brak sesji",
        description: "Nie znaleziono identyfikatora sesji. Wróć do wyników i spróbuj ponownie.",
        variant: "destructive",
      });
      return;
    }

    try {
      const API_BASE = process.env.BACKEND_URL || "https://quiz.prowident.site/api/";
      const res = await fetch(`${API_BASE}/api/simulation`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ sessionId, postalCode }),
      });

      if (!res.ok) {
        if (res.status === 404) {
          toast({
            title: "Nie znaleziono",
            description: "Nie znaleziono Twojej symulacji do aktualizacji.",
            variant: "destructive",
          });
        } else {
          const text = await res.text();
          throw new Error(text || 'Błąd aktualizacji kodu pocztowego');
        }
        return;
      }

      setSubmitted(true);
      toast({
        title: "Dziękujemy!",
        description: "Twój kod pocztowy został zapisany.",
      });
    } catch (err) {
      console.error('Failed to update postal code', err);
      toast({
        title: "Błąd",
        description: "Nie udało się zapisać kodu pocztowego. Spróbuj ponownie później.",
        variant: "destructive",
      });
    }
  };

  return (
    <>
      <PensionReport />

      <div className="min-h-screen bg-background print:hidden">
        <div className="container mx-auto max-w-3xl px-6 py-12">
          <div className="space-y-12 text-center">
            <div className="space-y-4">
              <div className="flex justify-center">
                <CheckCircle className="w-16 h-16 text-primary" />
              </div>
              <h1 className="text-4xl md:text-5xl font-bold text-foreground">
                Dziękujemy za Twoje zaangażowanie!
              </h1>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Twoja podróż do lepszej emerytury właśnie się zaczęła. Wiedza to
                pierwszy krok do podejmowania świadomych decyzji. Pobierz swój
                spersonalizowany raport, aby mieć te informacje zawsze pod ręką.
              </p>
            </div>

            <div className="flex justify-center">
              <Button
                size="lg"
                onClick={handleDownloadReport}
                className="px-8 gap-2"
                data-testid="button-download-report"
              >
                <Download className="w-5 h-5" />
                Pobierz mój Raport Emerytalny (PDF)
              </Button>
            </div>

            <div className="border-t border-border pt-8">
              <div className="max-w-md mx-auto space-y-4">
                <Label className="text-lg font-semibold text-foreground">
                  Chcesz pomóc nam w tworzeniu anonimowych statystyk? Podaj swój
                  kod pocztowy.
                </Label>
                <div className="flex gap-3">
                  <Input
                    type="text"
                    placeholder="np. 00-001"
                    value={postalCode}
                    onChange={(e) => setPostalCode(e.target.value)}
                    disabled={submitted}
                    maxLength={6}
                    data-testid="input-postal-code"
                  />
                  <Button
                    onClick={handleSubmitPostalCode}
                    disabled={submitted}
                    data-testid="button-submit-postal"
                  >
                    {submitted ? "Zapisano" : "Zakończ"}
                  </Button>
                </div>
                {submitted && (
                  <p className="text-sm text-primary">
                    ✓ Dziękujemy za Twój wkład!
                  </p>
                )}
              </div>
            </div>

            <div className="text-sm text-muted-foreground pt-8 max-w-2xl mx-auto">
              <p className="italic">
                Symulacja jest prognozą edukacyjną opartą na publicznie
                dostępnych danych ZUS, GUS i NBP (stan na październik 2024).
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
