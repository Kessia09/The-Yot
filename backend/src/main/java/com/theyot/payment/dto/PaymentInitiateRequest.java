package com.theyot.payment.dto;

import com.theyot.common.PaymentMethod;
import jakarta.validation.constraints.NotNull;

public record PaymentInitiateRequest(
        @NotNull Long orderId,
        @NotNull PaymentMethod method
) {
}
