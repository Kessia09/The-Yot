package com.theyot.vip.dto;

import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;
import java.time.LocalDate;
import java.time.LocalTime;

public record VipBookingRequest(
        @NotNull Long tableId,
        String packageName,
        @Min(1) int guests,
        LocalDate date,
        LocalTime time
) {
}
