import type { QuizState, CalculationResult } from "@shared/schema";
import waloryzacjaData from "@shared/waloryzacja.json";
import kapitalPoczatkowyData from "@shared/kapitalPoczatkowy.json";

const CURRENT_YEAR = 2025;

const MACRO_FORECASTS = {
  inflacja: 0.03689,
  wzrostWynagrodzen: 0.00,
};

function getWaloryzacja(rok: number): number {
  const rokStr = rok.toString();
  if (waloryzacjaData.historyczne[rokStr as keyof typeof waloryzacjaData.historyczne]) {
    return waloryzacjaData.historyczne[rokStr as keyof typeof waloryzacjaData.historyczne];
  }
  if (rok < 1999) {
    return 1.0;
  }
  const lataDoBiezacego = rok - CURRENT_YEAR;
  if (lataDoBiezacego >= 0 && lataDoBiezacego < 3) {
    return waloryzacjaData.prognozy.krotkoterminowe.wskaznik;
  }
  return waloryzacjaData.prognozy.dlugoterminowe.wskaznik;
}

function estimateKapitalPoczatkowy(plec: 'K' | 'M', lataStazuPrzed1999: number): number {
  if (lataStazuPrzed1999 <= 0) return 0;
  const tabela = kapitalPoczatkowyData.tabela;
  const pole = plec === 'K' ? 'kobiety' : 'mezczyzni';
  const exactMatch = tabela.find(item => item.stazLata === lataStazuPrzed1999);
  if (exactMatch) {
    return exactMatch[pole];
  }
  if (lataStazuPrzed1999 < 1) {
    return tabela[0][pole] * lataStazuPrzed1999;
  }
  if (lataStazuPrzed1999 >= 20) {
    return tabela[tabela.length - 1][pole];
  }
  for (let i = 0; i < tabela.length - 1; i++) {
    const dolny = tabela[i];
    const gorny = tabela[i + 1];
    if (lataStazuPrzed1999 >= dolny.stazLata && lataStazuPrzed1999 <= gorny.stazLata) {
      const t = (lataStazuPrzed1999 - dolny.stazLata) / (gorny.stazLata - dolny.stazLata);
      return dolny[pole] + t * (gorny[pole] - dolny[pole]);
    }
  }
  return 0;
}

const LIFE_EXPECTANCY_TABLE: Record<string, Record<number, number>> = {
  K: { 60: 22.2, 61: 21.44, 62: 20.68, 63: 19.92, 64: 19.16, 65: 18.4, 66: 17.6, 67: 16.8 },
  M: { 60: 22.2, 61: 21.44, 62: 20.68, 63: 19.92, 64: 19.16, 65: 18.4, 66: 17.6, 67: 16.8 },
};

const voidvodeship_average_person_bias: number = 0.05;

const VOIVODESHIP_AVERAGE_PENSION: Record<string, Record<string, number>> = {
  K: {
    "Dolnośląskie": 3048.92, "Kujawsko-Pomorskie": 2990.45, "Lubelskie": 2941.67, "Lubuskie": 3062.18,
    "Łódzkie": 2997.53, "Małopolskie": 3094.82, "Mazowieckie": 3021.36, "Opolskie": 3115.74,
    "Podkarpackie": 3008.91, "Podlaskie": 2945.23, "Pomorskie": 3087.64, "Śląskie": 3312.47,
    "Świętokrzyskie": 2978.59, "Warmińsko-Mazurskie": 2963.82, "Wielkopolskie": 3069.15,
    "Zachodniopomorskie": 3014.38
  },
  M: {
    "Dolnośląskie": 4663.76, "Kujawsko-Pomorskie": 4135.46, "Lubelskie": 3899.95, "Lubuskie": 4323.14,
    "Łódzkie": 4151.17, "Małopolskie": 4265.74, "Mazowieckie": 4128.78, "Opolskie": 4697.03,
    "Podkarpackie": 4033.49, "Podlaskie": 3669.68, "Pomorskie": 4486.49, "Śląskie": 5878.86,
    "Świętokrzyskie": 3992.44, "Warmińsko-Mazurskie": 4093.80, "Wielkopolskie": 4434.02,
    "Zachodniopomorskie": 4320.81
  },
};

const PPK_CONFIG = { wplataPracownika: 0.02, wplataPracodawcy: 0.015, stopaZwrotu: 0.05 };
const SICK_LEAVE_FACTOR = 0.96;
const PARENTHOOD_FACTORS: { [key: number]: number } = { 0: 1.000, 1: 0.968, 2: 0.936, 3: 0.904 };
const SKLADKA_EMERYTALNA = 0.1952;

export function calculateAll(state: QuizState): CalculationResult {
  if (!state.wiek || !state.plec || !state.podstawaSkladek || !state.wiekRozpoczeciaPracy || !state.wiekZakonczeniaPracy) {
    return { emeryturaZUS: 0, emeryturaZUSNominalna: 0, emeryturaZPPK: 0, emeryturaZPPKNominalna: 0, emeryturaZInwestycji: 0, lacznaEmerytura: 0, kapitałZUS: 0, kapitałPPK: 0, kapitałInwestycyjny: 0 };
  }

  const lataPracyDoDzis = state.wiek - state.wiekRozpoczeciaPracy;
  const lataPracyPrzyszle = state.wiekZakonczeniaPracy - state.wiek;
  let kapitalZUS = calculateZusCapital(state, lataPracyDoDzis, lataPracyPrzyszle);

  if (state.plec === 'K' && state.liczbaDzieci > 0) {
    const factor = PARENTHOOD_FACTORS[Math.min(state.liczbaDzieci, 3)] || 1;
    kapitalZUS = kapitalZUS * factor;
  }

  const { emeryturaRealna, emeryturaNominalna } = calculateZusPension(kapitalZUS, state.wojewodztwo, state.wiekZakonczeniaPracy, state.plec, lataPracyPrzyszle);

  const { kapitał: kapitałPPK, emeryturaMiesieczna: emeryturaZPPK, emeryturaMiesiecznaNominalna: emeryturaZPPKNominalna } =
    state.czyOszczedzaWPPK ? calculatePPK(state, lataPracyPrzyszle, lataPracyPrzyszle) : { kapitał: 0, emeryturaMiesieczna: 0, emeryturaMiesiecznaNominalna: 0 };

  return {
    emeryturaZUS: emeryturaRealna,
    emeryturaZUSNominalna: emeryturaNominalna,
    emeryturaZPPK,
    emeryturaZPPKNominalna,
    emeryturaZInwestycji: 0,
    lacznaEmerytura: emeryturaRealna + emeryturaZPPK,
    kapitałZUS: kapitalZUS,
    kapitałPPK: kapitałPPK,
    kapitałInwestycyjny: 0,
  };
}

function calculateZusCapital(state: QuizState, lataPracyDoDzis: number, lataPracyPrzyszle: number): number {
  let kapitał = 0;
  const currentYear = CURRENT_YEAR;
  const startYear = currentYear - lataPracyDoDzis;

  if (state.pracowalPrzed1999 && state.wiekRozpoczeciaPracy && state.plec && state.wiek) {
    const rokRozpoczecia = currentYear - state.wiek + state.wiekRozpoczeciaPracy;
    const lataStazuPrzed1999 = Math.max(0, 1999 - rokRozpoczecia);
    kapitał = estimateKapitalPoczatkowy(state.plec, lataStazuPrzed1999);
    for (let rok = 1999; rok < currentYear; rok++) kapitał *= getWaloryzacja(rok);
    const lataPracyPo1998 = Math.max(0, lataPracyDoDzis - lataStazuPrzed1999);
    const lataOd1999DoDzis = Math.min(lataPracyPo1998, currentYear - 1999);
    let podstawaPrzeszla = (state.podstawaSkladek || 0) * 0.7;
    for (let i = 0; i < lataOd1999DoDzis; i++) {
      const rokKalendarzowy = 1999 + i;
      const skladkaRoczna = podstawaPrzeszla * SKLADKA_EMERYTALNA * 12;
      const skladkaPoL4 = state.czyUwzgledniacL4 ? skladkaRoczna * SICK_LEAVE_FACTOR : skladkaRoczna;
      kapitał += skladkaPoL4;
      kapitał *= getWaloryzacja(rokKalendarzowy);
      podstawaPrzeszla *= (1 + MACRO_FORECASTS.wzrostWynagrodzen);
    }
  } else {
    let podstawaPrzeszla = (state.podstawaSkladek || 0) * 0.7;
    for (let i = 0; i < lataPracyDoDzis; i++) {
      const rokKalendarzowy = startYear + i;
      const skladkaRoczna = podstawaPrzeszla * SKLADKA_EMERYTALNA * 12;
      const skladkaPoL4 = state.czyUwzgledniacL4 ? skladkaRoczna * SICK_LEAVE_FACTOR : skladkaRoczna;
      kapitał += skladkaPoL4;
      kapitał *= getWaloryzacja(rokKalendarzowy);
      podstawaPrzeszla *= (1 + MACRO_FORECASTS.wzrostWynagrodzen);
    }
  }

  let podstawaPrzyszla = state.podstawaSkladek || 0;
  for (let i = 0; i < lataPracyPrzyszle; i++) {
    const rokKalendarzowy = currentYear + i;
    const skladkaRoczna = podstawaPrzyszla * SKLADKA_EMERYTALNA * 12;
    const skladkaPoL4 = state.czyUwzgledniacL4 ? skladkaRoczna * SICK_LEAVE_FACTOR : skladkaRoczna;
    kapitał += skladkaPoL4;
    kapitał *= getWaloryzacja(rokKalendarzowy);
    podstawaPrzyszla *= (1 + MACRO_FORECASTS.wzrostWynagrodzen);
  }

  return kapitał;
}

function calculateZusPension(kapital: number, voivodeship: string | null, wiekEmerytalny: number, plec: 'K' | 'M', lataDoEmerytury: number) {
  const sdtz = LIFE_EXPECTANCY_TABLE[plec][wiekEmerytalny] || 20;
  let emeryturaNominalna = kapital / (sdtz * 12);
  let emeryturaRealna = emeryturaNominalna / Math.pow(1 + MACRO_FORECASTS.inflacja, lataDoEmerytury);
  
  return { emeryturaRealna, emeryturaNominalna };
}

function calculatePPK(state: QuizState, lataPracy: number, lataDoEmerytury: number) {
  let kapitał = 0;
  let podstawa = state.podstawaSkladek || 0;
  for (let rok = 0; rok < lataPracy; rok++) {
    const wplataMiesieczna = podstawa * (PPK_CONFIG.wplataPracownika + PPK_CONFIG.wplataPracodawcy);
    const wplataRoczna = wplataMiesieczna * 12;
    kapitał += wplataRoczna;
    kapitał *= (1 + PPK_CONFIG.stopaZwrotu);
    podstawa *= (1 + MACRO_FORECASTS.wzrostWynagrodzen);
  }
  const emeryturaMiesiecznaNominalna = kapitał / (20 * 12);
  const emeryturaMiesieczna = emeryturaMiesiecznaNominalna / Math.pow(1 + MACRO_FORECASTS.inflacja, lataDoEmerytury);
  return { kapitał, emeryturaMiesieczna, emeryturaMiesiecznaNominalna };
}

export function calculatePrivatePension(kwotaMiesieczna: number, stopaZwrotu: number, lataOszczedzania: number) {
  if (kwotaMiesieczna == null || kwotaMiesieczna < 0 || stopaZwrotu == null || stopaZwrotu < 0 || lataOszczedzania == null || lataOszczedzania < 0) {
    return { kapitał: 0, emeryturaMiesieczna: 0 };
  }
  if (kwotaMiesieczna === 0 || lataOszczedzania === 0) {
    return { kapitał: 0, emeryturaMiesieczna: 0 };
  }
  const liczbaWplat = lataOszczedzania * 12;
  let kapitał: number;
  if (stopaZwrotu === 0) {
    kapitał = kwotaMiesieczna * liczbaWplat;
  } else {
    const stopaRoczna = stopaZwrotu / 100;
    const stopaMiesieczna = stopaRoczna / 12;
    kapitał = kwotaMiesieczna * ((Math.pow(1 + stopaMiesieczna, liczbaWplat) - 1) / stopaMiesieczna);
  }
  const emeryturaMiesieczna = kapitał / (20 * 12);
  return { kapitał, emeryturaMiesieczna };
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('pl-PL', { minimumFractionDigits: 0, maximumFractionDigits: 0 }).format(Math.round(amount)) + ' zł';
}

export function estimateBruttoFromNetto(netto: number): number {
  if (!netto || netto <= 0) return 0;
  return Math.round(netto * 1.4);
}

export function estimateNettoFromBrutto(brutto: number): number {
  if (!brutto || brutto <= 0) return 0;
  return Math.round(brutto / 1.4);
}

export function estimateBruttoBruttoFromBrutto(brutto: number): number {
  if (!brutto || brutto <= 0) return 0;
  return Math.round(brutto * 1.2);
}
