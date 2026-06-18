package com.theyot.safety.dto;

import com.theyot.common.AlertStatus;
import com.theyot.safety.SafetyAlert;
import java.time.Instant;

public record SafetyAlertResponse(
        Long id,
        Long userId,
        String location,
        String note,
        AlertStatus status,
        Instant createdAt
) {
    public static SafetyAlertResponse from(SafetyAlert alert) {
        return new SafetyAlertResponse(
                alert.getId(),
                alert.getUserId(),
                alert.getLocation(),
                alert.getNote(),
                alert.getStatus(),
                alert.getCreatedAt()
        );
    }
}
