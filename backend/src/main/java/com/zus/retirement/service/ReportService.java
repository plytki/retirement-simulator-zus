package com.zus.retirement.service;

import com.zus.retirement.model.SimulationData;
import com.zus.retirement.repository.SimulationDataRepository;
import org.apache.poi.ss.usermodel.Cell;
import org.apache.poi.ss.usermodel.Row;
import org.apache.poi.xssf.usermodel.XSSFSheet;
import org.apache.poi.xssf.usermodel.XSSFWorkbook;
import org.springframework.stereotype.Service;

import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.time.LocalDateTime;
import java.util.List;

@Service
public class ReportService {

    private final SimulationDataRepository simulationDataRepository;

    public ReportService(SimulationDataRepository simulationDataRepository) {
        this.simulationDataRepository = simulationDataRepository;
    }

    public byte[] generateXlsReport() throws IOException {
        List<SimulationData> simulations = simulationDataRepository.findAll();

        XSSFWorkbook workbook = new XSSFWorkbook();
        XSSFSheet sheet = workbook.createSheet("Symulacje");

        // Nagłówki w wymaganym formacie
        Row headerRow = sheet.createRow(0);
        String[] columns = {
                "Data użycia",
                "Godzina użycia",
                "Emerytura oczekiwana",
                "Wiek",
                "Płeć",
                "Wysokość wynagrodzenia",
                "Czy uwzględniał okresy choroby",
                "Emerytura rzeczywista",
                "Emerytura urealniona",
                "Kod pocztowy"
        };
        for (int i = 0; i < columns.length; i++) {
            Cell cell = headerRow.createCell(i);
            cell.setCellValue(columns[i]);
        }

        // Wiersze danych
        int rowNum = 1;
        for (SimulationData simulation : simulations) {
            Row row = sheet.createRow(rowNum++);

            LocalDateTime ts = simulation.getCreatedAt();
            String dateStr = ts != null ? ts.toLocalDate().toString() : "";
            String timeStr = ts != null ? ts.toLocalTime().toString() : "";

            row.createCell(0).setCellValue(dateStr);
            row.createCell(1).setCellValue(timeStr);
            row.createCell(2).setCellValue(simulation.getExpectedPension() != null ? simulation.getExpectedPension() : 0);
            row.createCell(3).setCellValue(simulation.getAge() != null ? simulation.getAge() : 0);
            row.createCell(4).setCellValue(simulation.getGender() != null ? simulation.getGender() : "");
            row.createCell(5).setCellValue(simulation.getSalary() != null ? simulation.getSalary() : 0);
            row.createCell(6).setCellValue(simulation.getIncludeSickLeave() != null ? (simulation.getIncludeSickLeave() ? "Tak" : "Nie") : "");
            row.createCell(7).setCellValue(simulation.getActualPension() != null ? simulation.getActualPension() : 0);
            row.createCell(8).setCellValue(simulation.getRealPension() != null ? simulation.getRealPension() : 0);
            row.createCell(9).setCellValue(simulation.getPostalCode() != null ? simulation.getPostalCode() : "");
        }

        // Auto-size dla czytelności
        for (int i = 0; i < columns.length; i++) {
            sheet.autoSizeColumn(i);
        }

        ByteArrayOutputStream outputStream = new ByteArrayOutputStream();
        workbook.write(outputStream);
        workbook.close();

        return outputStream.toByteArray();
    }
}
