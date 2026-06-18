package com.theyot.payment.dto;

import jakarta.validation.constraints.NotBlank;

public record PaymentConfirmRequest(
        @NotBlank String transactionRef,
        /** Simulates the gateway outcome; a real callback would be signature-verified. */
        boolean success
) {
}
