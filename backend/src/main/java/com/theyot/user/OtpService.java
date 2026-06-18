package com.theyot.user;

import java.security.SecureRandom;
import java.time.Instant;
import java.util.concurrent.ConcurrentHashMap;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

/**
 * Issues and validates one-time passcodes for phone verification.
 * In dev-mode the code is returned to the caller; in production it would be
 * dispatched through an SMS provider and never exposed.
 */
@Service
public class OtpService {

    private record Otp(String code, Instant expiresAt) {
    }

    private final SecureRandom random = new SecureRandom();
    private final ConcurrentHashMap<String, Otp> store = new ConcurrentHashMap<>();

    private final boolean devMode;
    private final long ttlSeconds;

    public OtpService(
            @Value("${yot.otp.dev-mode}") boolean devMode,
            @Value("${yot.otp.ttl-seconds}") long ttlSeconds) {
        this.devMode = devMode;
        this.ttlSeconds = ttlSeconds;
    }

    public boolean isDevMode() {
        return devMode;
    }

    /** Generates a 6-digit code, stores it, and returns it (caller decides whether to expose it). */
    public String issue(String phone) {
        String code = String.format("%06d", random.nextInt(1_000_000));
        store.put(phone, new Otp(code, Instant.now().plusSeconds(ttlSeconds)));
        // Production: integrate SMS gateway send here.
        return code;
    }

    public boolean verify(String phone, String code) {
        Otp otp = store.get(phone);
        if (otp == null || Instant.now().isAfter(otp.expiresAt())) {
            return false;
        }
        boolean matches = otp.code().equals(code);
        if (matches) {
            store.remove(phone);
        }
        return matches;
    }
}
