package com.theyot.order.dto;

import com.theyot.order.OrderItem;
import java.math.BigDecimal;

public record OrderItemResponse(
        Long id,
        Long itemId,
        String itemName,
        int quantity,
        BigDecimal price,
        BigDecimal lineTotal
) {
    public static OrderItemResponse from(OrderItem item) {
        return new OrderItemResponse(
                item.getId(),
                item.getItemId(),
                item.getItemName(),
                item.getQuantity(),
                item.getPrice(),
                item.getPrice().multiply(BigDecimal.valueOf(item.getQuantity()))
        );
    }
}
