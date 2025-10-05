import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Shield, BarChart3, Lock } from "lucide-react"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#00416E] via-[#3F84D2] to-[#00993F]">
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto text-center text-white mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Symulator Emerytalny ZUS</h1>
          <p className="text-xl text-white/90">Narzędzie edukacyjne do planowania przyszłej emerytury</p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BarChart3 className="h-5 w-5 text-[#00416E]" />
                Symulator
              </CardTitle>
              <CardDescription>Oblicz swoją przyszłą emeryturę</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-4">
                Skorzystaj z symulatora, aby oszacować wysokość swojej przyszłej emerytury na podstawie aktualnych
                danych i prognoz.
              </p>
              <Button asChild className="w-full bg-[#00993F] hover:bg-[#00993F]/90">
                <Link href="http://quiz.prowident.site/">Rozpocznij symulację</Link>
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="h-5 w-5 text-[#00416E]" />
                Panel Administratora
              </CardTitle>
              <CardDescription>Zarządzaj danymi i raportami</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-4">
                Dostęp do panelu administratora z analizą użycia symulatora, statystykami i możliwością eksportu
                raportów.
              </p>
              <Button asChild variant="outline" className="w-full bg-transparent">
                <Link href="/admin/login">
                  <Lock className="h-4 w-4 mr-2" />
                  Zaloguj się
                </Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
