package com.zus.retirement.config;

import com.zus.retirement.model.Admin;
import com.zus.retirement.model.County;
import com.zus.retirement.model.Voivodeship;
import com.zus.retirement.repository.AdminRepository;
import com.zus.retirement.repository.CountyRepository;
import com.zus.retirement.repository.VoivodeshipRepository;
import dev.samstevens.totp.secret.SecretGenerator;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import java.io.*;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;

@Component
@RequiredArgsConstructor
public class DataSeeder implements CommandLineRunner {

    private final AdminRepository adminRepository;
    private final PasswordEncoder passwordEncoder;
    private final SecretGenerator secretGenerator;
    private final VoivodeshipRepository voivodeshipRepository;

    @Override
    public void run(String... args) throws IOException {
        if (adminRepository.findByEmail("admin@zus.pl").isEmpty()) {
            Admin admin = new Admin();
            admin.setEmail("admin@zus.pl");
            admin.setPasswordHash(passwordEncoder.encode("admin123"));

            String secret = secretGenerator.generate();
            admin.setTwoFactorSecret(secret);

            adminRepository.save(admin);

            System.out.println("============================================================");
            System.out.println("                  Admin User Created");
            System.out.println("------------------------------------------------------------");
            System.out.println("Email: admin@zus.pl");
            System.out.println("Password: admin123");
            System.out.println("TOTP Secret: " + secret);
            System.out.println("============================================================");
        }

        List<Voivodeship> voivodeships = voivodeshipRepository.findAll();
        if(voivodeships.isEmpty()) {
            String fileName = "/Voivodeship_County.csv";
            try (InputStream inputStream = DataSeeder.class.getResourceAsStream(fileName)) {

                if (inputStream == null) {
                    throw new FileNotFoundException("CSV resource not found: " + fileName);
                }

                try (BufferedReader reader = new BufferedReader(new InputStreamReader(inputStream))) {
                    String line;

                    HashMap<String, Voivodeship> voivodeshipMap = new HashMap<>();
                    int i = 0;
                    while ((line = reader.readLine()) != null) {
                        String[] parts = line.split(",");
                        if (parts.length < 2) continue;
                        if(i == 0) {
                            i++;
                            continue;
                        } else {
                            i++;
                        }

                        String voivodeshipName = parts[2].trim();
                        String countyName = parts[3].trim();

                        Voivodeship voivodeship = voivodeshipMap.computeIfAbsent(voivodeshipName, name -> {
                            Voivodeship v = new Voivodeship();
                            v.setName(name);
                            v.setCounties(new ArrayList<>());
                            return v;
                        });

                        County county = new County();
                        county.setName(countyName);
                        county.setVoivodeship(voivodeship);

                        voivodeship.getCounties().add(county);
                    }

                    voivodeshipRepository.saveAll(voivodeshipMap.values());
                    System.out.println("Seeded " + voivodeshipMap.size() + " voivodeships with counties from CSV.");
                }
            } catch (IOException e) {
                System.err.println("Error loading Voivodeship_County.csv: " + e.getMessage());
                e.printStackTrace();
            }
        } else {
            System.out.println("Skipping loading Voivodeship_County.csv");
        }

    }
}
