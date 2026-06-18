package com.theyot.payment.dto;

import com.theyot.common.PaymentMethod;
import com.theyot.common.PaymentStatus;
import com.theyot.payment.Payment;
import java.math.BigDecimal;
import java.time.Instant;

public record PaymentResponse(
        Long id,
        Long orderId,
        PaymentMethod method,
        BigDecimal amount,
        PaymentStatus status,
        String transactionRef,
        Instant createdAt
) {
    public static PaymentResponse from(Payment payment) {
        return new PaymentResponse(
                payment.getId(),
                payment.getOrderId(),
                payment.getMethod(),
                payment.getAmount(),
                payment.getStatus(),
                payment.getTransactionRef(),
                payment.getCreatedAt()
        );
    }
}
