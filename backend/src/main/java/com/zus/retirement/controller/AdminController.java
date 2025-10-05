package com.zus.retirement.controller;

import com.zus.retirement.dto.LoginRequest;
import com.zus.retirement.dto.LoginResponse;
import com.zus.retirement.model.Admin;
import com.zus.retirement.repository.AdminRepository;
import com.zus.retirement.service.AdminService;
import com.zus.retirement.service.ReportService;
import jakarta.servlet.http.Cookie;
import jakarta.servlet.http.HttpServletResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ContentDisposition;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CookieValue;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

import java.io.IOException;
import java.time.LocalDate;
import java.util.Optional;

@RestController
@RequiredArgsConstructor
public class AdminController {

    private final AdminService adminService;
    private final ReportService reportService;
    private final AdminRepository adminRepository;

    @PostMapping("/api/admin/auth/login")
    public ResponseEntity<LoginResponse> login(@RequestBody LoginRequest loginRequest, HttpServletResponse response) {
        AdminService.LoginResult loginResult = adminService.login(
                loginRequest.getEmail(),
                loginRequest.getPassword(),
                loginRequest.getTwoFactorCode()
        );

        if (loginResult.isTwoFactorRequired()) {
            return ResponseEntity.ok(new LoginResponse(true, true));
        }

        // This part is only reached on successful login (with or without 2FA)
        Cookie cookie = new Cookie("admin_auth_token", loginResult.getAuthToken());
        cookie.setHttpOnly(true);
        cookie.setPath("/");
        cookie.setMaxAge(60 * 60 * 24 * 30); // 30 days
        // In production, set secure=true
//        cookie.setSecure(true);
        response.addCookie(cookie);

        return ResponseEntity.ok(new LoginResponse(true, null));
    }

    @GetMapping("/api/admin/export")
    public ResponseEntity<byte[]> exportAllXls(
            @CookieValue(value = "admin_auth_token", required = false) String authToken
    ) {
        // Verify token presence
        if (authToken == null || authToken.isBlank()) {
            return ResponseEntity.status(401).build();
        }

        // Verify token against database
        Optional<Admin> adminOpt = adminRepository.findByAuthToken(authToken);
        if (adminOpt.isEmpty()) {
            return ResponseEntity.status(401).build();
        }

        try {
            byte[] xls = reportService.generateXlsReport();

            String filename = "symulator-pelny-raport-" + LocalDate.now() + ".xlsx";

            HttpHeaders headers = new HttpHeaders();
            headers.setContentType(MediaType.parseMediaType("application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"));
            headers.setContentDisposition(ContentDisposition.attachment().filename(filename).build());
            headers.setCacheControl("no-store");

            return ResponseEntity.ok()
                    .headers(headers)
                    .body(xls);
        } catch (IOException e) {
            return ResponseEntity.status(500).build();
        }
    }
}
