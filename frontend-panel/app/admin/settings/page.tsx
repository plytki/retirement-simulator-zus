"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Shield, Key, Lock, ArrowLeft } from "lucide-react"
import Link from "next/link"

export default function AdminSettingsPage() {
  const router = useRouter()
  const [loading, setLoading] = useState(true)
  const [twoFactorEnabled, setTwoFactorEnabled] = useState(false)
  const [currentPassword, setCurrentPassword] = useState("")
  const [newPassword, setNewPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")
  const [message, setMessage] = useState("")
  const [error, setError] = useState("")

  useEffect(() => {
    fetch("/api/admin/auth/me")
      .then((res) => {
        if (!res.ok) {
          router.push("/admin/login")
        }
        return res.json()
      })
      .then((data) => {
        setTwoFactorEnabled(data.twoFactorEnabled || false)
        setLoading(false)
      })
      .catch(() => {
        router.push("/admin/login")
      })
  }, [router])

  const handlePasswordChange = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setMessage("")

    if (newPassword !== confirmPassword) {
      setError("Nowe hasła nie są identyczne")
      return
    }

    if (newPassword.length < 8) {
      setError("Hasło musi mieć co najmniej 8 znaków")
      return
    }

    // In production, this would call an API to change password
    // When password changes, the auth token should be regenerated (Discord-style)
    setMessage("Hasło zostało zmienione. Token autoryzacji został odnowiony.")
    setCurrentPassword("")
    setNewPassword("")
    setConfirmPassword("")
  }

  const handleToggle2FA = async () => {
    // In production, this would enable/disable 2FA via API
    setTwoFactorEnabled(!twoFactorEnabled)
    setMessage(
      !twoFactorEnabled
        ? "Uwierzytelnianie dwuskładnikowe zostało włączone"
        : "Uwierzytelnianie dwuskładnikowe zostało wyłączone",
    )
  }

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center">Ładowanie...</div>
  }

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b bg-card">
        <div className="container mx-auto px-4 py-4">
          <Link href="/admin/dashboard">
            <Button variant="ghost" size="sm">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Powrót do panelu
            </Button>
          </Link>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 max-w-2xl">
        <div className="flex items-center gap-3 mb-8">
          <div className="p-2 bg-[#00416E] rounded-lg">
            <Shield className="h-6 w-6 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-bold">Ustawienia bezpieczeństwa</h1>
            <p className="text-sm text-muted-foreground">Zarządzaj hasłem i uwierzytelnianiem</p>
          </div>
        </div>

        {message && (
          <Alert className="mb-6">
            <AlertDescription>{message}</AlertDescription>
          </Alert>
        )}

        {error && (
          <Alert variant="destructive" className="mb-6">
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}

        <div className="space-y-6">
          {/* 2FA Settings */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Key className="h-5 w-5" />
                Uwierzytelnianie dwuskładnikowe (2FA)
              </CardTitle>
              <CardDescription>Dodaj dodatkową warstwę bezpieczeństwa do swojego konta</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label>Status 2FA</Label>
                  <p className="text-sm text-muted-foreground">{twoFactorEnabled ? "Włączone" : "Wyłączone"}</p>
                </div>
                <Switch checked={twoFactorEnabled} onCheckedChange={handleToggle2FA} />
              </div>

              {twoFactorEnabled && (
                <div className="mt-4 p-4 bg-muted rounded-lg">
                  <p className="text-sm">
                    Kod QR do konfiguracji aplikacji uwierzytelniającej (Google Authenticator, Authy, itp.) pojawi się
                    tutaj w wersji produkcyjnej.
                  </p>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Password Change */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Lock className="h-5 w-5" />
                Zmiana hasła
              </CardTitle>
              <CardDescription>Zmiana hasła spowoduje wygenerowanie nowego tokenu autoryzacji</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handlePasswordChange} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="currentPassword">Obecne hasło</Label>
                  <Input
                    id="currentPassword"
                    type="password"
                    value={currentPassword}
                    onChange={(e) => setCurrentPassword(e.target.value)}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="newPassword">Nowe hasło</Label>
                  <Input
                    id="newPassword"
                    type="password"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="confirmPassword">Potwierdź nowe hasło</Label>
                  <Input
                    id="confirmPassword"
                    type="password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    required
                  />
                </div>

                <Button type="submit" className="w-full bg-[#00416E] hover:bg-[#00416E]/90">
                  Zmień hasło
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Token Info */}
          <Card>
            <CardHeader>
              <CardTitle>Informacje o tokenie</CardTitle>
              <CardDescription>Token autoryzacji w stylu Discord</CardDescription>
            </CardHeader>
            <CardContent className="space-y-2">
              <p className="text-sm text-muted-foreground">
                Twój token autoryzacji pozostaje aktywny do momentu zmiany hasła lub włączenia/wyłączenia 2FA. Token
                jest przechowywany bezpiecznie w ciasteczkach HTTP-only.
              </p>
              <div className="p-3 bg-muted rounded-lg font-mono text-xs break-all">
                demo-token-{Math.random().toString(36).substring(2, 15)}
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  )
}
