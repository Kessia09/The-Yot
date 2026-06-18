package com.theyot.user.dto;

public record AuthResponse(
        String token,
        String tokenType,
        long expiresInMs,
        UserResponse user,
        /** Present only in OTP dev-mode so the flow can be exercised without an SMS gateway. */
        String devOtp
) {
}
