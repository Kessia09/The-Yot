package com.theyot.payment;

import com.theyot.common.OrderStatus;
import com.theyot.common.PaymentStatus;
import com.theyot.common.exception.BadRequestException;
import com.theyot.common.exception.NotFoundException;
import com.theyot.order.Order;
import com.theyot.order.OrderRepository;
import com.theyot.payment.dto.ConfirmPaymentRequest;
import com.theyot.payment.dto.InitiatePaymentRequest;
import com.theyot.payment.dto.PaymentResponse;
import java.util.UUID;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class PaymentService {

    private final PaymentRepository paymentRepository;
    private final OrderRepository orderRepository;

    public PaymentService(PaymentRepository paymentRepository, OrderRepository orderRepository) {
        this.paymentRepository = paymentRepository;
        this.orderRepository = orderRepository;
    }

    @Transactional
    public PaymentResponse initiate(InitiatePaymentRequest request) {
        Order order = orderRepository.findById(request.orderId())
                .orElseThrow(() -> new NotFoundException("Order not found: " + request.orderId()));

        if (order.getStatus() == OrderStatus.PAID || order.getStatus() == OrderStatus.CANCELLED) {
            throw new BadRequestException("Order cannot be paid in status: " + order.getStatus());
        }

        Payment payment = new Payment();
        payment.setOrderId(order.getId());
        payment.setMethod(request.method());
        payment.setAmount(order.getTotalAmount());
        payment.setStatus(PaymentStatus.INITIATED);
        // Simulated gateway reference — replace with real gateway call in production.
        payment.setTransactionRef("TX-" + UUID.randomUUID().toString().substring(0, 12).toUpperCase());
        return PaymentResponse.from(paymentRepository.save(payment));
    }

    @Transactional
    public PaymentResponse confirm(ConfirmPaymentRequest request) {
        Payment payment = paymentRepository.findByTransactionRef(request.transactionRef())
                .orElseThrow(() -> new NotFoundException("Payment not found for reference: " + request.transactionRef()));

        if (payment.getStatus() == PaymentStatus.SUCCESS) {
            return PaymentResponse.from(payment);
        }

        payment.setStatus(PaymentStatus.SUCCESS);
        paymentRepository.save(payment);

        Order order = orderRepository.findById(payment.getOrderId())
                .orElseThrow(() -> new NotFoundException("Order not found"));
        order.setStatus(OrderStatus.PAID);
        orderRepository.save(order);

        return PaymentResponse.from(payment);
    }
}
