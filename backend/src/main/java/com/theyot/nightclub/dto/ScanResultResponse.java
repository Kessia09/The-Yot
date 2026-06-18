package com.theyot.nightclub.dto;

import java.time.Instant;

public record ScanResultResponse(
        String result,
        Long userId,
        String message,
        Instant scannedAt
) {
}
