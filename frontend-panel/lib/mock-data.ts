export interface SimulatorUsageData {
  id: string;
  sessionId: string;
  postalCode?: string;
  age: number;
  gender: string;
  monthlySalary: number;
  workStartYear: number;
  workEndYear: number;
  accumulatedFunds?: number;
  calculatedPension: number;
  adjustedPension: number;
  createdAt: Date;
}

export interface AnalyticsSummary {
  totalSimulations: number;
  uniqueUsers: number;
  averagePension: number;
  averageSalary: number;
  simulationsToday: number;
  simulationsThisWeek: number;
  simulationsThisMonth: number;
}

export interface RegionalData {
  postalCode: string;
  count: number;
  averagePension: number;
}

export interface VoivodeshipData {
  voivodeship: string;
  count: number;
  averagePension: number;
  averageSalary: number;
}

export interface CountyData {
  county: string;
  voivodeship: string;
  count: number;
  averagePension: number;
  averageSalary: number;
}

export function generateMockUsageData(count = 100): SimulatorUsageData[] {
  const data: SimulatorUsageData[] = [];
  const genders = ["Mężczyzna", "Kobieta"];

  const VOIVODESHIPS = [
    "Mazowieckie",
    "Śląskie",
    "Wielkopolskie",
    "Małopolskie",
    "Dolnośląskie",
    "Łódzkie",
    "Pomorskie",
    "Kujawsko-Pomorskie",
    "Zachodniopomorskie",
    "Lubelskie",
    "Podkarpackie",
    "Warmińsko-Mazurskie",
    "Świętokrzyskie",
    "Podlaskie",
    "Opolskie",
    "Lubuskie",
  ];

  const COUNTIES_BY_VOIVODESHIP: Record<string, string[]> = {
    Mazowieckie: ["Warszawa", "Radom", "Płock", "Siedlce", "Ostrołęka"],
    Śląskie: ["Katowice", "Częstochowa", "Sosnowiec", "Gliwice", "Zabrze"],
    Wielkopolskie: ["Poznań", "Kalisz", "Konin", "Piła", "Leszno"],
    Małopolskie: ["Kraków", "Tarnów", "Nowy Sącz", "Oświęcim", "Chrzanów"],
    Dolnośląskie: ["Wrocław", "Wałbrzych", "Legnica", "Jelenia Góra", "Lubin"],
    Łódzkie: [
      "Łódź",
      "Piotrków Trybunalski",
      "Bełchatów",
      "Tomaszów Mazowiecki",
      "Skierniewice",
    ],
    Pomorskie: ["Gdańsk", "Gdynia", "Słupsk", "Sopot", "Wejherowo"],
    "Kujawsko-Pomorskie": [
      "Bydgoszcz",
      "Toruń",
      "Włocławek",
      "Grudziądz",
      "Inowrocław",
    ],
    Zachodniopomorskie: [
      "Szczecin",
      "Koszalin",
      "Stargard",
      "Kołobrzeg",
      "Świnoujście",
    ],
    Lubelskie: ["Lublin", "Chełm", "Zamość", "Biała Podlaska", "Puławy"],
    Podkarpackie: [
      "Rzeszów",
      "Przemyśl",
      "Stalowa Wola",
      "Mielec",
      "Tarnobrzeg",
    ],
    "Warmińsko-Mazurskie": ["Olsztyn", "Elbląg", "Ełk", "Ostróda", "Iława"],
    Świętokrzyskie: [
      "Kielce",
      "Ostrowiec Świętokrzyski",
      "Starachowice",
      "Skarżysko-Kamienna",
      "Końskie",
    ],
    Podlaskie: ["Białystok", "Suwałki", "Łomża", "Augustów", "Bielsk Podlaski"],
    Opolskie: ["Opole", "Kędzierzyn-Koźle", "Nysa", "Brzeg", "Kluczbork"],
    Lubuskie: [
      "Gorzów Wielkopolski",
      "Zielona Góra",
      "Nowa Sól",
      "Żary",
      "Żagań",
    ],
  };

  for (let i = 0; i < count; i++) {
    const age = Math.floor(Math.random() * 30) + 25; // 25-55
    const monthlySalary = Math.floor(Math.random() * 10000) + 3000; // 3000-13000 PLN
    const workStartYear = 2024 - (age - 22);
    const workEndYear = workStartYear + Math.floor(Math.random() * 20) + 20;
    const calculatedPension = monthlySalary * 0.4 + Math.random() * 500;

    const voivodeship =
      VOIVODESHIPS[Math.floor(Math.random() * VOIVODESHIPS.length)];
    const counties = COUNTIES_BY_VOIVODESHIP[voivodeship];
    const county = counties[Math.floor(Math.random() * counties.length)];

    data.push({
      id: `sim-${i}`,
      sessionId: `session-${Math.floor(Math.random() * 1000)}`,
      postalCode: Math.random() > 0.2 ? `${voivodeship}|${county}` : undefined,
      age,
      gender: genders[Math.floor(Math.random() * genders.length)],
      monthlySalary,
      workStartYear,
      workEndYear,
      accumulatedFunds:
        Math.random() > 0.5
          ? Math.floor(Math.random() * 100000) + 10000
          : undefined,
      calculatedPension,
      adjustedPension: calculatedPension * (1 + (Math.random() * 0.2 - 0.1)),
      createdAt: new Date(
        Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000
      ),
    });
  }

  return data.sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
}

export function calculateAnalyticsSummary(
  data: SimulatorUsageData[]
): AnalyticsSummary {
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const weekAgo = new Date(today.getTime() - 7 * 24 * 60 * 60 * 1000);
  const monthAgo = new Date(today.getTime() - 30 * 24 * 60 * 60 * 1000);

  const uniqueSessions = new Set(data.map((d) => d.sessionId));
  const totalPension = data.reduce((sum, d) => sum + d.calculatedPension, 0);
  const totalSalary = data.reduce((sum, d) => sum + d.monthlySalary, 0);

  return {
    totalSimulations: data.length,
    uniqueUsers: uniqueSessions.size,
    averagePension: totalPension / data.length,
    averageSalary: totalSalary / data.length,
    simulationsToday: data.filter((d) => d.createdAt >= today).length,
    simulationsThisWeek: data.filter((d) => d.createdAt >= weekAgo).length,
    simulationsThisMonth: data.filter((d) => d.createdAt >= monthAgo).length,
  };
}

export function getRegionalData(data: SimulatorUsageData[]): RegionalData[] {
  const regional = new Map<string, { count: number; totalPension: number }>();

  data.forEach((d) => {
    if (d.postalCode) {
      const existing = regional.get(d.postalCode) || {
        count: 0,
        totalPension: 0,
      };
      regional.set(d.postalCode, {
        count: existing.count + 1,
        totalPension: existing.totalPension + d.calculatedPension,
      });
    }
  });

  return Array.from(regional.entries())
    .map(([postalCode, stats]) => ({
      postalCode,
      count: stats.count,
      averagePension: stats.totalPension / stats.count,
    }))
    .sort((a, b) => b.count - a.count);
}

export function getVoivodeshipData(
  data: SimulatorUsageData[]
): VoivodeshipData[] {
  const voivodeshipMap = new Map<
    string,
    { count: number; totalPension: number; totalSalary: number }
  >();

  data.forEach((d) => {
    if (d.postalCode) {
      const [voivodeship] = d.postalCode.split("|");
      const existing = voivodeshipMap.get(voivodeship) || {
        count: 0,
        totalPension: 0,
        totalSalary: 0,
      };
      voivodeshipMap.set(voivodeship, {
        count: existing.count + 1,
        totalPension: existing.totalPension + d.calculatedPension,
        totalSalary: existing.totalSalary + d.monthlySalary,
      });
    }
  });

  return Array.from(voivodeshipMap.entries())
    .map(([voivodeship, stats]) => ({
      voivodeship,
      count: stats.count,
      averagePension: stats.totalPension / stats.count,
      averageSalary: stats.totalSalary / stats.count,
    }))
    .sort((a, b) => b.count - a.count);
}

export function getCountyData(data: SimulatorUsageData[]): CountyData[] {
  const countyMap = new Map<
    string,
    {
      voivodeship: string;
      count: number;
      totalPension: number;
      totalSalary: number;
    }
  >();

  data.forEach((d) => {
    if (d.postalCode) {
      const [voivodeship, county] = d.postalCode.split("|");
      const key = `${voivodeship}|${county}`;
      const existing = countyMap.get(key) || {
        voivodeship,
        count: 0,
        totalPension: 0,
        totalSalary: 0,
      };
      countyMap.set(key, {
        voivodeship,
        count: existing.count + 1,
        totalPension: existing.totalPension + d.calculatedPension,
        totalSalary: existing.totalSalary + d.monthlySalary,
      });
    }
  });

  return Array.from(countyMap.entries())
    .map(([key, stats]) => {
      const [, county] = key.split("|");
      return {
        county,
        voivodeship: stats.voivodeship,
        count: stats.count,
        averagePension: stats.totalPension / stats.count,
        averageSalary: stats.totalSalary / stats.count,
      };
    })
    .sort((a, b) => b.count - a.count);
}
