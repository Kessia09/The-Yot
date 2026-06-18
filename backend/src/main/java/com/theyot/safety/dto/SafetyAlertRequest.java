package com.theyot.safety.dto;

public record SafetyAlertRequest(
        String location,
        String note
) {
}
