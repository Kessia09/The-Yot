package com.theyot.payment;

import com.theyot.payment.dto.ConfirmPaymentRequest;
import com.theyot.payment.dto.InitiatePaymentRequest;
import com.theyot.payment.dto.PaymentResponse;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/payment")
@Tag(name = "Payments")
public class PaymentController {

    private final PaymentService paymentService;

    public PaymentController(PaymentService paymentService) {
        this.paymentService = paymentService;
    }

    @PostMapping("/initiate")
    @ResponseStatus(HttpStatus.CREATED)
    @Operation(summary = "Initiate payment for an order")
    public PaymentResponse initiate(@Valid @RequestBody InitiatePaymentRequest request) {
        return paymentService.initiate(request);
    }

    @PostMapping("/confirm")
    @Operation(summary = "Confirm payment after gateway callback")
    public PaymentResponse confirm(@Valid @RequestBody ConfirmPaymentRequest request) {
        return paymentService.confirm(request);
    }
}
