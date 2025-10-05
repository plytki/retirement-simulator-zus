"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { TrendingUp, DollarSign, Activity, Download, LogOut, Shield, Calendar } from "lucide-react"
import {
  generateMockUsageData,
  calculateAnalyticsSummary,
  getVoivodeshipData,
  getCountyData,
  type SimulatorUsageData,
  type VoivodeshipData,
  type CountyData,
} from "@/lib/mock-data"
import { exportUsageDataToXLS, exportVoivodeshipDataToXLS, exportCountyDataToXLS } from "@/lib/export-xls"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from "recharts"

export default function AdminDashboard() {
  const router = useRouter()
  const [loading, setLoading] = useState(true)
  const [usageData, setUsageData] = useState<SimulatorUsageData[]>([])
  const [analytics, setAnalytics] = useState<any>(null)
  const [voivodeshipData, setVoivodeshipData] = useState<VoivodeshipData[]>([])
  const [countyData, setCountyData] = useState<CountyData[]>([])

  useEffect(() => {
    fetch("/api/admin/auth/me")
      .then((res) => {
        if (!res.ok) {
          router.push("/admin/login")
        }
        return res.json()
      })
      .then(() => {
        const data = generateMockUsageData(150)
        setUsageData(data)
        setAnalytics(calculateAnalyticsSummary(data))
        setVoivodeshipData(getVoivodeshipData(data))
        setCountyData(getCountyData(data))
        setLoading(false)
      })
      .catch(() => {
        router.push("/admin/login")
      })
  }, [router])

  const handleLogout = async () => {
    await fetch("/api/admin/auth/logout", { method: "POST" })
    router.push("/admin/login")
  }

  const handleExportUsageXLS = () => {
    exportUsageDataToXLS(usageData, `symulator-raport-${new Date().toISOString().split("T")[0]}.xlsx`)
  }

  const handleExportVoivodeshipXLS = () => {
    exportVoivodeshipDataToXLS(voivodeshipData, `symulator-wojewodztwa-${new Date().toISOString().split("T")[0]}.xlsx`)
  }

  const handleExportCountyXLS = () => {
    exportCountyDataToXLS(countyData, `symulator-powiaty-${new Date().toISOString().split("T")[0]}.xlsx`)
  }

  const handleExportAllXLS = async () => {
    try {
      const res = await fetch("/api/admin/export", { method: "GET" })
      if (!res.ok) {
        throw new Error("Nie udało się pobrać pliku eksportu")
      }
      const blob = await res.blob()
      const url = window.URL.createObjectURL(blob)
      const a = document.createElement("a")
      a.href = url
      a.download = `symulator-pelny-raport-${new Date().toISOString().split("T")[0]}.xlsx`
      document.body.appendChild(a)
      a.click()
      a.remove()
      window.URL.revokeObjectURL(url)
    } catch (e) {
      console.error(e)
      alert("Błąd podczas eksportu danych")
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <Activity className="h-8 w-8 animate-spin mx-auto mb-4" />
          <p>Ładowanie...</p>
        </div>
      </div>
    )
  }

  const regionalData = getVoivodeshipData(usageData)
  const dailyData = usageData.reduce(
    (acc, d) => {
      const date = d.createdAt.toISOString().split("T")[0]
      acc[date] = (acc[date] || 0) + 1
      return acc
    },
    {} as Record<string, number>,
  )

  const chartData = Object.entries(dailyData)
    .map(([date, count]) => ({ date, count }))
    .slice(-14)
    .reverse()

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-[#00416E] rounded-lg">
              <Shield className="h-6 w-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold">Panel Administratora</h1>
              <p className="text-sm text-muted-foreground">Symulator Emerytalny</p>
            </div>
          </div>
          <div className="flex gap-2 items-center">
            <Button
              variant="outline"
              onClick={handleExportAllXLS}
              title="Eksport wszystkich danych po stronie serwera (weryfikacja tokena, plik XLS)"
            >
              <Download className="h-4 w-4 mr-2" />
              Eksportuj wszystko (XLS)
            </Button>
            <Badge variant="secondary" title="Generowane przez backend po weryfikacji tokena">BACKEND</Badge>
            <Button variant="outline" onClick={handleLogout}>
              <LogOut className="h-4 w-4 mr-2" />
              Wyloguj
            </Button>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        {/* Demo info banner */}
        <div className="mb-6">
          <Alert>
            <AlertTitle>Demo / Mock</AlertTitle>
            <AlertDescription>
              <p>
                Ten panel to działające demo: część danych jest mockowana po stronie frontu, aby zaprezentować UX i
                przepływy.
              </p>
              <ul className="list-disc pl-5 mt-2 space-y-1">
                <li>
                  <strong>Eksportuj wszystko (XLS)</strong> – generowany po stronie <em>backendu</em> po weryfikacji
                  tokena (HTTP-only cookie).
                </li>
                <li>
                  Eksporty w zakładkach (<em>Użycie</em>, <em>Województwa</em>, <em>Powiaty</em>) – generowane z
                  <em> mockowanych danych</em> po stronie przeglądarki.
                </li>
              </ul>
            </AlertDescription>
          </Alert>
        </div>
        {/* Stats Cards */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Wszystkie symulacje</CardTitle>
              <Activity className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{analytics.totalSimulations}</div>
              <p className="text-xs text-muted-foreground">{analytics.uniqueUsers} unikalnych użytkowników</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Średnia emerytura</CardTitle>
              <DollarSign className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{analytics.averagePension.toFixed(0)} PLN</div>
              <p className="text-xs text-muted-foreground">
                Średnie wynagrodzenie: {analytics.averageSalary.toFixed(0)} PLN
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Dzisiaj</CardTitle>
              <Calendar className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{analytics.simulationsToday}</div>
              <p className="text-xs text-muted-foreground">Ten tydzień: {analytics.simulationsThisWeek}</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Ten miesiąc</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{analytics.simulationsThisMonth}</div>
              <p className="text-xs text-muted-foreground">
                +{((analytics.simulationsThisMonth / analytics.totalSimulations) * 100).toFixed(1)}% całości
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Tabs */}
        <Tabs defaultValue="overview" className="space-y-4">
          <TabsList>
            <TabsTrigger value="overview">Przegląd</TabsTrigger>
            <TabsTrigger value="usage">Użycie</TabsTrigger>
            <TabsTrigger value="voivodeships">Województwa</TabsTrigger>
            <TabsTrigger value="counties">Powiaty</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Aktywność w ostatnich 14 dniach</CardTitle>
                <CardDescription>Liczba symulacji dziennie</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="date" />
                    <YAxis />
                    <Tooltip />
                    <Line type="monotone" dataKey="count" stroke="#00416E" strokeWidth={2} />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="usage" className="space-y-4">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <div>
                  <CardTitle>Historia symulacji</CardTitle>
                  <CardDescription>Ostatnie {usageData.length} symulacji</CardDescription>
                </div>
                <div className="flex items-center gap-2">
                  <Button
                    onClick={handleExportUsageXLS}
                    variant="outline"
                    title="Eksport z mockowanych danych po stronie przeglądarki"
                  >
                    <Download className="h-4 w-4 mr-2" />
                    Eksportuj XLS
                  </Button>
                  <Badge variant="outline" title="Mockowane dane po stronie frontendu">DEMO</Badge>
                </div>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Data</TableHead>
                      <TableHead>Wiek</TableHead>
                      <TableHead>Płeć</TableHead>
                      <TableHead>Wynagrodzenie</TableHead>
                      <TableHead>Emerytura</TableHead>
                      <TableHead>Województwo</TableHead>
                      <TableHead>Powiat</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {usageData.slice(0, 20).map((item) => {
                      const [voivodeship, county] = item.postalCode ? item.postalCode.split("|") : ["", ""]
                      return (
                        <TableRow key={item.id}>
                          <TableCell className="text-sm">{item.createdAt.toLocaleDateString("pl-PL")}</TableCell>
                          <TableCell>{item.age}</TableCell>
                          <TableCell>
                            <Badge variant="outline">{item.gender}</Badge>
                          </TableCell>
                          <TableCell>{item.monthlySalary.toFixed(0)} PLN</TableCell>
                          <TableCell className="font-medium">{item.calculatedPension.toFixed(0)} PLN</TableCell>
                          <TableCell>{voivodeship || "-"}</TableCell>
                          <TableCell>{county || "-"}</TableCell>
                        </TableRow>
                      )
                    })}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="voivodeships" className="space-y-4">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <div>
                  <CardTitle>Statystyki według województw</CardTitle>
                  <CardDescription>Dane z {voivodeshipData.length} województw</CardDescription>
                </div>
                <div className="flex items-center gap-2">
                  <Button
                    onClick={handleExportVoivodeshipXLS}
                    variant="outline"
                    title="Eksport z mockowanych danych po stronie przeglądarki"
                  >
                    <Download className="h-4 w-4 mr-2" />
                    Eksportuj XLS
                  </Button>
                  <Badge variant="outline" title="Mockowane dane po stronie frontendu">DEMO</Badge>
                </div>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={voivodeshipData.slice(0, 10)}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="voivodeship" angle={-45} textAnchor="end" height={100} />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="count" fill="#00993F" name="Liczba symulacji" />
                  </BarChart>
                </ResponsiveContainer>

                <div className="mt-6">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Województwo</TableHead>
                        <TableHead>Liczba symulacji</TableHead>
                        <TableHead>Średnia emerytura</TableHead>
                        <TableHead>Średnie wynagrodzenie</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {voivodeshipData.map((item) => (
                        <TableRow key={item.voivodeship}>
                          <TableCell className="font-medium">{item.voivodeship}</TableCell>
                          <TableCell>{item.count}</TableCell>
                          <TableCell>{item.averagePension.toFixed(0)} PLN</TableCell>
                          <TableCell>{item.averageSalary.toFixed(0)} PLN</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="counties" className="space-y-4">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <div>
                  <CardTitle>Statystyki według powiatów</CardTitle>
                  <CardDescription>Dane z {countyData.length} powiatów</CardDescription>
                </div>
                <div className="flex items-center gap-2">
                  <Button
                    onClick={handleExportCountyXLS}
                    variant="outline"
                    title="Eksport z mockowanych danych po stronie przeglądarki"
                  >
                    <Download className="h-4 w-4 mr-2" />
                    Eksportuj XLS
                  </Button>
                  <Badge variant="outline" title="Mockowane dane po stronie frontendu">DEMO</Badge>
                </div>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={countyData.slice(0, 15)}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="county" angle={-45} textAnchor="end" height={100} />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="count" fill="#3F84D2" name="Liczba symulacji" />
                  </BarChart>
                </ResponsiveContainer>

                <div className="mt-6">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Powiat</TableHead>
                        <TableHead>Województwo</TableHead>
                        <TableHead>Liczba symulacji</TableHead>
                        <TableHead>Średnia emerytura</TableHead>
                        <TableHead>Średnie wynagrodzenie</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {countyData.map((item, idx) => (
                        <TableRow key={`${item.county}-${idx}`}>
                          <TableCell className="font-medium">{item.county}</TableCell>
                          <TableCell>{item.voivodeship}</TableCell>
                          <TableCell>{item.count}</TableCell>
                          <TableCell>{item.averagePension.toFixed(0)} PLN</TableCell>
                          <TableCell>{item.averageSalary.toFixed(0)} PLN</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  )
}
