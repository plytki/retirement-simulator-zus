"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Shield, Lock, Mail } from "lucide-react"

export default function AdminLoginPage() {
  const router = useRouter()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [twoFactorCode, setTwoFactorCode] = useState("")
  const [showTwoFactor, setShowTwoFactor] = useState(false)
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setLoading(true)

    try {
      const response = await fetch("/api/admin/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email,
          password,
          twoFactorCode: showTwoFactor ? twoFactorCode : undefined,
        }),
      })

      const text = await response.text()
      const data = text ? JSON.parse(text) : {}

      if (response.ok) {
        if (data.twoFactorRequired && !showTwoFactor) {
          setShowTwoFactor(true)
        } else {
          router.push("/admin/dashboard")
        }
      } else {
        setError(data.message || "Błąd logowania")
      }
    } catch (err) {
      setError("Wystąpił błąd podczas logowania")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#00416E] via-[#3F84D2] to-[#00993F] p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="space-y-1 text-center">
          <div className="flex justify-center mb-4">
            <div className="p-3 bg-[#00416E] rounded-full">
              <Shield className="h-8 w-8 text-white" />
            </div>
          </div>
          <CardTitle className="text-2xl font-bold">Panel Administratora</CardTitle>
          <CardDescription>Symulator Emerytalny ZUS - Logowanie</CardDescription>
        </CardHeader>
        <CardContent>
          {/* Demo credentials notice */}
          <div className="mb-4">
            <Alert>
              <AlertDescription>
                <p className="font-medium">Logowanie do konta DEMO:</p>
                <ul className="mt-1 text-sm list-disc pl-5 space-y-0.5">
                  <li>
                    Email: <span className="font-mono">admin@zus.pl</span>
                  </li>
                  <li>
                    Hasło: <span className="font-mono">admin123</span>
                  </li>
                  <li>
                    Kod 2FA: <span className="font-mono">123456</span> (wpisz, gdy pojawi się pole 2FA)
                  </li>
                </ul>
              </AlertDescription>
            </Alert>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            {!showTwoFactor ? (
              <>
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="email"
                      type="email"
                      placeholder="admin@zus.pl"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="pl-10"
                      required
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="password">Hasło</Label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="password"
                      type="password"
                      placeholder="••••••••"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="pl-10"
                      required
                    />
                  </div>
                </div>
              </>
            ) : (
              <div className="space-y-2">
                <Label htmlFor="twoFactor">Kod 2FA</Label>
                <Input
                  id="twoFactor"
                  type="text"
                  placeholder="123456"
                  value={twoFactorCode}
                  onChange={(e) => setTwoFactorCode(e.target.value)}
                  maxLength={6}
                  required
                />
                <p className="text-sm text-muted-foreground">Wprowadź 6-cyfrowy kod z aplikacji uwierzytelniającej</p>
              </div>
            )}

            {error && (
              <Alert variant="destructive">
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}

            <Button type="submit" className="w-full bg-[#00416E] hover:bg-[#00416E]/90" disabled={loading}>
              {loading ? "Logowanie..." : showTwoFactor ? "Weryfikuj 2FA" : "Zaloguj się"}
            </Button>

            {showTwoFactor && (
              <Button
                type="button"
                variant="outline"
                className="w-full bg-transparent"
                onClick={() => setShowTwoFactor(false)}
              >
                Wróć
              </Button>
            )}
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
