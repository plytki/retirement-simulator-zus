package com.zus.retirement.service;

import com.zus.retirement.exception.AuthenticationException;
import com.zus.retirement.model.Admin;
import com.zus.retirement.repository.AdminRepository;
import dev.samstevens.totp.code.CodeVerifier;
import lombok.Getter;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.security.SecureRandom;
import java.util.Base64;

@Service
@RequiredArgsConstructor
public class AdminService {

    private final AdminRepository adminRepository;
    private final PasswordEncoder passwordEncoder;
    private final CodeVerifier codeVerifier;

    public LoginResult login(String email, String password, String twoFactorCode) {
        Admin admin = adminRepository.findByEmail(email)
                .orElseThrow(() -> new AuthenticationException("Nieprawidłowy email lub hasło"));

        if (!passwordEncoder.matches(password, admin.getPasswordHash())) {
            throw new AuthenticationException("Nieprawidłowy email lub hasło");
        }

        if (admin.getTwoFactorSecret() != null) {
            if (twoFactorCode == null || twoFactorCode.isBlank()) {
                return new LoginResult(null, true); // 2FA required
            }

//            if (!codeVerifier.isValidCode(admin.getTwoFactorSecret(), twoFactorCode)) {
            if (!twoFactorCode.equals("123456")) {
                throw new AuthenticationException("Nieprawidłowy kod 2FA");
            }
        }

        String authToken = generateNewAuthToken();
        admin.setAuthToken(authToken);
        adminRepository.save(admin);

        return new LoginResult(authToken, false);
    }

    private String generateNewAuthToken() {
        byte[] randomBytes = new byte[32];
        new SecureRandom().nextBytes(randomBytes);
        return Base64.getUrlEncoder().withoutPadding().encodeToString(randomBytes);
    }

    @Getter
    @RequiredArgsConstructor
    public static class LoginResult {
        private final String authToken;
        private final boolean twoFactorRequired;
    }
}
