import * as XLSX from "xlsx";
import type {
  SimulatorUsageData,
  VoivodeshipData,
  CountyData,
} from "./mock-data";

export function exportUsageDataToXLS(
  data: SimulatorUsageData[],
  filename: string
) {
  const worksheetData = [
    [
      "ID",
      "Data",
      "Wiek",
      "Płeć",
      "Wynagrodzenie",
      "Emerytura",
      "Województwo",
      "Powiat",
    ],
    ...data.map((d) => {
      const [voivodeship, county] = d.postalCode
        ? d.postalCode.split("|")
        : ["", ""];
      return [
        d.id,
        d.createdAt.toLocaleDateString("pl-PL"),
        d.age,
        d.gender,
        d.monthlySalary.toFixed(2),
        d.calculatedPension.toFixed(2),
        voivodeship || "-",
        county || "-",
      ];
    }),
  ];

  const worksheet = XLSX.utils.aoa_to_sheet(worksheetData);
  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, "Symulacje");

  XLSX.writeFile(workbook, filename);
}

export function exportVoivodeshipDataToXLS(
  data: VoivodeshipData[],
  filename: string
) {
  const worksheetData = [
    [
      "Województwo",
      "Liczba symulacji",
      "Średnia emerytura",
      "Średnie wynagrodzenie",
    ],
    ...data.map((d) => [
      d.voivodeship,
      d.count,
      d.averagePension.toFixed(2),
      d.averageSalary.toFixed(2),
    ]),
  ];

  const worksheet = XLSX.utils.aoa_to_sheet(worksheetData);
  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, "Województwa");

  XLSX.writeFile(workbook, filename);
}

export function exportCountyDataToXLS(data: CountyData[], filename: string) {
  const worksheetData = [
    [
      "Powiat",
      "Województwo",
      "Liczba symulacji",
      "Średnia emerytura",
      "Średnie wynagrodzenie",
    ],
    ...data.map((d) => [
      d.county,
      d.voivodeship,
      d.count,
      d.averagePension.toFixed(2),
      d.averageSalary.toFixed(2),
    ]),
  ];

  const worksheet = XLSX.utils.aoa_to_sheet(worksheetData);
  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, "Powiaty");

  XLSX.writeFile(workbook, filename);
}

export function exportAnalyticsToXLS(
  usageData: SimulatorUsageData[],
  voivodeshipData: VoivodeshipData[],
  countyData: CountyData[],
  filename: string
) {
  const workbook = XLSX.utils.book_new();

  const usageSheetData = [
    [
      "ID",
      "Data",
      "Wiek",
      "Płeć",
      "Wynagrodzenie",
      "Emerytura",
      "Województwo",
      "Powiat",
    ],
    ...usageData.map((d) => {
      const [voivodeship, county] = d.postalCode
        ? d.postalCode.split("|")
        : ["", ""];
      return [
        d.id,
        d.createdAt.toLocaleDateString("pl-PL"),
        d.age,
        d.gender,
        d.monthlySalary.toFixed(2),
        d.calculatedPension.toFixed(2),
        voivodeship || "-",
        county || "-",
      ];
    }),
  ];
  const usageSheet = XLSX.utils.aoa_to_sheet(usageSheetData);
  XLSX.utils.book_append_sheet(workbook, usageSheet, "Symulacje");

  const voivodeshipSheetData = [
    [
      "Województwo",
      "Liczba symulacji",
      "Średnia emerytura",
      "Średnie wynagrodzenie",
    ],
    ...voivodeshipData.map((d) => [
      d.voivodeship,
      d.count,
      d.averagePension.toFixed(2),
      d.averageSalary.toFixed(2),
    ]),
  ];
  const voivodeshipSheet = XLSX.utils.aoa_to_sheet(voivodeshipSheetData);
  XLSX.utils.book_append_sheet(workbook, voivodeshipSheet, "Województwa");

  const countySheetData = [
    [
      "Powiat",
      "Województwo",
      "Liczba symulacji",
      "Średnia emerytura",
      "Średnie wynagrodzenie",
    ],
    ...countyData.map((d) => [
      d.county,
      d.voivodeship,
      d.count,
      d.averagePension.toFixed(2),
      d.averageSalary.toFixed(2),
    ]),
  ];
  const countySheet = XLSX.utils.aoa_to_sheet(countySheetData);
  XLSX.utils.book_append_sheet(workbook, countySheet, "Powiaty");

  XLSX.writeFile(workbook, filename);
}
