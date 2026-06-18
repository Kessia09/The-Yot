package com.theyot.nightclub.dto;

import com.theyot.common.PassStatus;
import com.theyot.nightclub.ClubPass;
import java.time.Instant;

public record ClubPassResponse(
        Long id,
        Long userId,
        String qrCode,
        Instant issuedAt,
        Instant expiryTime,
        PassStatus status
) {
    public static ClubPassResponse from(ClubPass pass) {
        return new ClubPassResponse(
                pass.getId(),
                pass.getUserId(),
                pass.getQrCode(),
                pass.getIssuedAt(),
                pass.getExpiryTime(),
                pass.getStatus()
        );
    }
}
