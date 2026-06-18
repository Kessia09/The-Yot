package com.theyot.nightclub.dto;

import java.time.Instant;

public record ScanPassResponse(
        boolean allowed,
        String status,
        Long passId,
        Long userId,
        String message,
        Instant scannedAt
) {
}
