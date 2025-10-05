"use client";

import { Button } from '@/components/ui/button';
import { useRouter } from 'next/navigation';
import { TrendingUp, Shield, Target } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { useState } from 'react';

export default function StartPage() {
  const router = useRouter(); 

    const [privacyModalOpen, setPrivacyModalOpen] = useState(false);

  const features = [
    {
      icon: TrendingUp,
      iconBg: 'bg-primary/10',
      iconColor: 'text-primary',
      title: 'Symulacja przyszłości',
      description: 'Zobacz dokładnie, ile będziesz otrzymywać na emeryturze',
    },
    {
      icon: Shield,
      iconBg: 'bg-chart-3/10',
      iconColor: 'text-chart-3',
      title: 'Bezpieczne planowanie',
      description: 'Poznaj wszystkie opcje zabezpieczenia emerytury',
    },
    {
      icon: Target,
      iconBg: 'bg-primary/10',
      iconColor: 'text-primary',
      title: 'Praktyczne porady',
      description: 'Otrzymaj konkretne kroki do lepszej emerytury',
    },
  ];

  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-6 py-16">
      <div className="max-w-5xl w-full text-center space-y-16">
        <div className="space-y-8">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight">
            Sprawdź przyszłość swoich finansów w 3 minuty.
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Odkryj, jakiej emerytury możesz się spodziewać i co zrobić, by była wyższa. 
            To nie jest zwykły kalkulator – to Twoja osobista podróż po świecie finansów.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-10 md:gap-8 max-w-4xl mx-auto py-8">
          {features.map((feature, index) => (
            <div key={index} className="space-y-4" data-testid={`feature-${index}`}>
              <div className="flex justify-center">
                <div className={`w-16 h-16 md:w-20 md:h-20 ${feature.iconBg} rounded-full flex items-center justify-center`}>
                  <feature.icon className={`w-8 h-8 md:w-10 md:h-10 ${feature.iconColor}`} />
                </div>
              </div>
              <h3 className="text-lg md:text-xl font-semibold text-foreground">
                {feature.title}
              </h3>
              <p className="text-sm md:text-base text-muted-foreground">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        <div className="space-y-8 pt-4">
          <Button
            size="lg"
            className="text-lg px-10 py-6 h-auto"
            onClick={() => router.push('/krok-1')}
            data-testid="button-start"
          >
            Rozpocznij podróż →
          </Button>

          <div className="space-y-5">
            <div className="text-sm text-muted-foreground max-w-xl mx-auto">
              <span>Klikając "Rozpocznij podróż", akceptujesz naszą </span>
              <button
                onClick={() => setPrivacyModalOpen(true)}
                className="text-primary hover:underline font-medium"
                data-testid="link-privacy-policy"
              >
                Politykę Prywatności
              </button>
              <span>.</span>
            </div>

            <Dialog open={privacyModalOpen} onOpenChange={setPrivacyModalOpen}>
              <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto" data-testid="modal-privacy-policy" aria-describedby="privacy-content">
                <DialogHeader>
                  <DialogTitle className="text-2xl">Polityka Prywatności</DialogTitle>
                </DialogHeader>
                <div id="privacy-content" className="text-left space-y-4 pt-4">
                  <div className="space-y-3 text-base text-foreground">
                    <h3 className="font-semibold text-lg">Ochrona Twoich Danych</h3>
                    <p className="text-muted-foreground">
                      Twoja prywatność jest dla nas najważniejsza. Ten symulator emerytalny został zaprojektowany
                      z myślą o maksymalnej ochronie Twoich danych osobowych.
                    </p>

                    <h3 className="font-semibold text-lg mt-6">Obliczenia po stronie przeglądarki</h3>
                    <p className="text-muted-foreground">
                      Wszystkie obliczenia emerytalne odbywają się w Twojej przeglądarce (po stronie klienta).
                      Oznacza to, że Twoje odpowiedzi i dane finansowe nigdy nie są wysyłane na nasze serwery
                      podczas procesu kalkulacji.
                    </p>

                    <h3 className="font-semibold text-lg mt-6">Nie zbieramy danych osobowych</h3>
                    <p className="text-muted-foreground">
                      Aplikacja nie wymaga rejestracji ani podawania danych osobowych takich jak imię, nazwisko,
                      PESEL, czy adres e-mail. Dane wprowadzane do kalkulatora (wiek, płeć, wynagrodzenie) są
                      używane wyłącznie do obliczeń i nie są nigdzie przechowywane.
                    </p>

                    <h3 className="font-semibold text-lg mt-6">Opcjonalne dane</h3>
                    <p className="text-muted-foreground">
                      Jeśli zdecydujesz się podać kod pocztowy na końcu procesu, jest to całkowicie dobrowolne
                      i służy wyłącznie celom statystycznym (analiza geograficzna użytkowników). Kod pocztowy
                      nie pozwala na Twoją identyfikację.
                    </p>

                    <h3 className="font-semibold text-lg mt-6">Bezpieczeństwo</h3>
                    <p className="text-muted-foreground">
                      Używamy standardowych środków bezpieczeństwa, aby chronić naszą aplikację. Ponieważ nie
                      przechowujemy Twoich danych osobowych, nie ma ryzyka ich wycieku czy kradzieży.
                    </p>

                    <h3 className="font-semibold text-lg mt-6">Pytania</h3>
                    <p className="text-muted-foreground">
                      Jeśli masz pytania dotyczące prywatności lub sposobu działania aplikacji, skontaktuj się
                      z nami. Twoje zaufanie jest dla nas priorytetem.
                    </p>
                  </div>
                </div>
              </DialogContent>
            </Dialog>

            <p className="text-xs text-muted-foreground/80 max-w-3xl mx-auto leading-relaxed">
              <strong>DISCLAIMER:</strong> Ten symulator jest narzędziem edukacyjnym. Prognozy są oparte na
              publicznych danych i Twoich odpowiedziach, i nie stanowią gwarancji przyszłych świadczeń emerytalnych.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}