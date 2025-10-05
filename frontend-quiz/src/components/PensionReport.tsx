import { useQuiz } from "@/contexts/QuizContext";
import {
  calculateAll,
  calculatePrivatePension,
  formatCurrency,
} from "@/lib/calculationEngine";
import { Bar } from "react-chartjs-2";
import { AlertTriangle, CheckCircle } from "lucide-react";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

export default function PensionReport() {
  const { state } = useQuiz();
  const results = calculateAll(state);

  const yearsUntilRetirement =
    (state.wiekZakonczeniaPracy || 65) - (state.wiek || 30);
  const privateResults = calculatePrivatePension(
    state.prywatnaKwotaMiesieczna,
    state.prywatnaStopaZwrotu,
    yearsUntilRetirement
  );

  const totalMonthly =
    results.emeryturaZUS +
    results.emeryturaZPPK +
    privateResults.emeryturaMiesieczna;
  const currentDate = new Date().toLocaleDateString("pl-PL");

  const chartData = {
    labels: ["Twoje marzenie", "Twoja prognoza"],
    datasets: [
      {
        label: "Miesięczna emerytura (zł)",
        data: [state.oczekiwanaEmerytura || 0, totalMonthly],
        backgroundColor: ["#0066CC", "#00B8D4"],
        borderColor: ["#0052A3", "#0097B8"],
        borderWidth: 1,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
      title: {
        display: false,
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        ticks: {
          callback: function (value: any) {
            return value.toLocaleString("pl-PL") + " zł";
          },
        },
      },
    },
  };

  return (
    <>
      <style
        dangerouslySetInnerHTML={{
          __html: `
          @media print {
            @page { size: A4; margin: 20mm; }
            html, body { -webkit-print-color-adjust: exact; print-color-adjust: exact; background: #fff !important; }
            .pension-report { width: 100%; max-width: 210mm; margin: 0 auto; color: #000; background: #fff !important; padding-bottom: 0 !important; }
            /* Ensure table headers repeat on new pages */
            thead { display: table-header-group; }
            tfoot { display: table-footer-group; }
            /* Avoid breaking rows across pages */
            table, tr, td, th { page-break-inside: avoid; break-inside: avoid; }
            /* Keep key blocks together */
            .report-section { break-inside: avoid; page-break-inside: avoid; }
            .report-section h1, .report-section h2, .report-section h3 { page-break-after: avoid; break-after: avoid; }
            .report-section p, .report-section li { page-break-inside: avoid; break-inside: avoid; }
            .report-section ol, .report-section ul { page-break-inside: avoid; break-inside: avoid; }
            .report-section:last-of-type { margin-bottom: 0 !important; }
            /* Color/readability adjustments */
            .text-muted-foreground { color: #333 !important; }
            .bg-muted { background-color: #f2f2f2 !important; }
            /* Force page breaks where needed */
            .page-break { break-before: page; page-break-before: always; }
          }
        `,
        }}
      />
      <div className="pension-report hidden print:block bg-white text-black p-8">
        <header className="flex justify-between items-start mb-8 pb-4 border-b-2 border-primary">
          <div className="text-2xl font-bold text-primary">ZUS</div>
          <div className="text-right text-sm text-muted-foreground">
            Data wygenerowania: {currentDate}
          </div>
        </header>

        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-foreground mb-2">
            Twój Osobisty Raport Emerytalny
          </h1>
          <p className="text-lg text-muted-foreground">
            Podsumowanie Twojej symulacji z "Podróży do Lepszej Emerytury"
          </p>
        </div>

        <section className="mb-12 report-section">
          <h2 className="text-2xl font-bold text-foreground mb-4">
            Sekcja 1: Twoje Założenia do Symulacji
          </h2>
          <table className="w-full border-collapse border border-border">
            <thead>
              <tr className="bg-muted">
                <th className="border border-border p-3 text-left font-semibold">
                  Parametr
                </th>
                <th className="border border-border p-3 text-left font-semibold">
                  Wprowadzona Wartość
                </th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="border border-border p-3">Wiek</td>
                <td className="border border-border p-3">{state.wiek} lat</td>
              </tr>
              <tr>
                <td className="border border-border p-3">Płeć</td>
                <td className="border border-border p-3">
                  {state.plec === "K" ? "Kobieta" : "Mężczyzna"}
                </td>
              </tr>
              <tr>
                <td className="border border-border p-3">Województwo</td>
                <td className="border border-border p-3">
                  {state.wojewodztwo || "Nie podano"}
                </td>
              </tr>
              <tr>
                <td className="border border-border p-3">
                  Podstawa składek ZUS
                </td>
                <td className="border border-border p-3">
                  {formatCurrency(state.podstawaSkladek || 0)} miesięcznie
                </td>
              </tr>
              <tr>
                <td className="border border-border p-3">
                  Planowany okres pracy
                </td>
                <td className="border border-border p-3">
                  Od {state.wiekRozpoczeciaPracy} do{" "}
                  {state.wiekZakonczeniaPracy} lat
                </td>
              </tr>
              <tr>
                <td className="border border-border p-3">
                  Planowana/posiadana liczba dzieci
                </td>
                <td className="border border-border p-3">
                  {state.liczbaDzieci === 0
                    ? "Nie uwzględniono"
                    : state.liczbaDzieci === 3
                    ? "3 lub więcej"
                    : state.liczbaDzieci}
                </td>
              </tr>
              <tr>
                <td className="border border-border p-3">Oszczędzanie w PPK</td>
                <td className="border border-border p-3">
                  {state.czyOszczedzaWPPK ? "Tak" : "Nie"}
                </td>
              </tr>
              <tr>
                <td className="border border-border p-3">
                  Prywatne inwestycje
                </td>
                <td className="border border-border p-3">
                  {state.prywatnaKwotaMiesieczna > 0
                    ? `${formatCurrency(
                        state.prywatnaKwotaMiesieczna
                      )} miesięcznie`
                    : "Nie"}
                </td>
              </tr>
            </tbody>
          </table>
        </section>
        <footer className="text-center pt-8 border-t-2 border-border mt-12">
          <p className="text-sm text-muted-foreground">
            Niniejszy raport ma charakter edukacyjny i informacyjny. Prognozy są
            symulacją opartą na wprowadzonych danych i publicznie dostępnych
            wskaźnikach na dzień {currentDate} i nie stanowią gwarancji ani
            zobowiązania ze strony Zakładu Ubezpieczeń Społecznych.
          </p>
        </footer>
        <div className="page-break" aria-hidden="true" />
        <section className="mb-12 report-section">
          <h2 className="text-2xl font-bold text-black mb-6">
            Sekcja 2: Porównanie Marzeń z Rzeczywistością
          </h2>

          <div className="border-4 border-black mb-4">
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-white">
                  <th className="border-2 border-black p-4 text-left text-lg font-bold">
                    Kategoria
                  </th>
                  <th className="border-2 border-black p-4 text-right text-lg font-bold">
                    Kwota Miesięczna
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr className="bg-white">
                  <td className="border-2 border-black p-4">
                    <div className="font-semibold text-base">
                      TWOJE MARZENIE
                    </div>
                    <div className="text-sm text-gray-700">
                      Oczekiwana emerytura
                    </div>
                  </td>
                  <td className="border-2 border-black p-4 text-right">
                    <div className="text-4xl font-bold text-black">
                      {formatCurrency(state.oczekiwanaEmerytura || 0)}
                    </div>
                  </td>
                </tr>
                <tr className="bg-white">
                  <td className="border-2 border-black p-4">
                    <div className="font-semibold text-base">
                      TWOJA PROGNOZA
                    </div>
                    <div className="text-sm text-gray-700">
                      Na podstawie obecnych założeń
                    </div>
                  </td>
                  <td className="border-2 border-black p-4 text-right">
                    <div className="text-4xl font-bold text-black">
                      {formatCurrency(totalMonthly)}
                    </div>
                  </td>
                </tr>
                {(() => {
                  const gap = (state.oczekiwanaEmerytura || 0) - totalMonthly;
                  const gapPercentage = state.oczekiwanaEmerytura
                    ? (gap / state.oczekiwanaEmerytura) * 100
                    : 0;
                  const isPositive = gap > 0;

                  return (
                    <tr className="bg-gray-100">
                      <td className="border-2 border-black p-4">
                        <div className="flex items-center gap-2 font-bold text-base">
                          {isPositive ? (
                            <>
                              <AlertTriangle className="w-5 h-5 text-black" />
                              <span>LUKA EMERYTALNA</span>
                            </>
                          ) : (
                            <>
                              <CheckCircle className="w-5 h-5 text-black" />
                              <span>PRZEKROCZENIE OCZEKIWAŃ</span>
                            </>
                          )}
                        </div>
                        <div className="text-sm text-gray-700 mt-1">
                          {isPositive
                            ? `Brakuje ${Math.abs(gapPercentage).toFixed(
                                0
                              )}% do wymarzonej emerytury`
                            : `Prognoza przekracza oczekiwania o ${Math.abs(
                                gapPercentage
                              ).toFixed(0)}%`}
                        </div>
                      </td>
                      <td className="border-2 border-black p-4 text-right">
                        <div className="text-3xl font-bold text-black">
                          {isPositive ? "-" : "+"}
                          {formatCurrency(Math.abs(gap))}
                        </div>
                      </td>
                    </tr>
                  );
                })()}
              </tbody>
            </table>
          </div>

          <div className="border-3 border-black mb-8">
            <div className="bg-gray-200 border-b-2 border-black p-4">
              <h3 className="text-xl font-bold text-black">
                Składniki Twojej Prognozy
                <span className="text-sm font-normal text-gray-700 ml-2">
                  (w dzisiejszych pieniądzach)
                </span>
              </h3>
            </div>
            <table className="w-full border-collapse">
              <tbody>
                <tr className="bg-white">
                  <td className="border-b border-gray-400 p-3 font-medium">
                    Emerytura z ZUS
                  </td>
                  <td className="border-b border-gray-400 p-3 text-right font-bold text-lg">
                    {formatCurrency(results.emeryturaZUS)}
                  </td>
                </tr>
                {results.emeryturaZPPK > 0 && (
                  <tr className="bg-white">
                    <td className="border-b border-gray-400 p-3 font-medium">
                      + Dodatek z PPK
                    </td>
                    <td className="border-b border-gray-400 p-3 text-right font-bold text-lg">
                      {formatCurrency(results.emeryturaZPPK)}
                    </td>
                  </tr>
                )}
                {privateResults.emeryturaMiesieczna > 0 && (
                  <tr className="bg-white">
                    <td className="border-b border-gray-400 p-3 font-medium">
                      + Dodatek z Prywatnych Inwestycji
                    </td>
                    <td className="border-b border-gray-400 p-3 text-right font-bold text-lg">
                      {formatCurrency(privateResults.emeryturaMiesieczna)}
                    </td>
                  </tr>
                )}
                <tr className="bg-gray-100">
                  <td className="border-t-4 border-black p-4 font-bold text-lg">
                    ŁĄCZNA PROGNOZA
                  </td>
                  <td className="border-t-4 border-black p-4 text-right font-bold text-2xl">
                    {formatCurrency(totalMonthly)}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section className="mb-12 report-section">
          <h2 className="text-2xl font-bold text-foreground mb-4">
            Sekcja 3: Co Dalej? Twoje Kolejne Kroki
          </h2>
          <p className="font-semibold mb-4">
            Twoja prognoza jest niższa niż oczekiwania? Nie martw się! Oto, co
            możesz zrobić:
          </p>
          <ol className="space-y-4 list-decimal list-inside">
            <li className="pl-2">
              <strong>Pracuj Dłużej:</strong> Każdy dodatkowy rok pracy po
              osiągnięciu wieku emerytalnego może zwiększyć Twoje świadczenie o
              ok. 8-10%. To najprostszy sposób na znaczącą podwyżkę.
            </li>
            <li className="pl-2">
              <strong>Oszczędzaj Dodatkowo:</strong> Emerytura z ZUS to
              fundament. Twoja symulacja pokazała, jak duży wpływ na wynik mają
              PPK i prywatne inwestycje. Rozważ zwiększenie swoich wpłat lub
              otwarcie konta IKE/IKZE.
            </li>
            <li className="pl-2">
              <strong>Zwiększaj Składki:</strong> Pamiętaj, że każdy wzrost
              Twojego wynagrodzenia lub zadeklarowanej podstawy (w przypadku
              firmy) bezpośrednio przekłada się na wyższy kapitał emerytalny, a
              w konsekwencji na wyższe miesięczne świadczenie.
            </li>
          </ol>
        </section>
      </div>
    </>
  );
}
