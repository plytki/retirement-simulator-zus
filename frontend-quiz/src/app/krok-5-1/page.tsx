"use client";

import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import ProgressBar from "@/components/ProgressBar";
import { TrendingUp } from "lucide-react";
import { useEffect } from "react";

export default function Step5Congratulations() {
  const router = useRouter();

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto max-w-3xl px-6 py-16">
        <div className="text-center space-y-8">
          <div className="flex justify-center">
            <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center">
              <TrendingUp className="w-10 h-10 text-primary" />
            </div>
          </div>

          <div className="space-y-4">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground">
              Gratulacje!
            </h1>
            <h2 className="text-2xl md:text-3xl font-semibold text-primary">
              Myślenie o dodatkowym oszczędzaniu stawia Cię w czołówce.
            </h2>
          </div>

          <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Według badań, tylko co dwudziesty Polak aktywnie oszczędza z myślą o
            emeryturze. Jesteś na najlepszej drodze do zbudowania prawdziwego
            bezpieczeństwa finansowego.
          </p>

          <div className="pt-6">
            <Button
              size="lg"
              onClick={() => router.push("/krok-5-2")}
              className="px-8"
              data-testid="button-simulation"
            >
              Pokaż mi symulację →
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
