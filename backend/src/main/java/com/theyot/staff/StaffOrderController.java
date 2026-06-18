package com.theyot.staff;

import com.theyot.order.OrderService;
import com.theyot.order.dto.OrderResponse;
import com.theyot.order.dto.UpdateOrderStatusRequest;
import com.theyot.security.CurrentUser;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

/** Staff-only endpoints for order lifecycle management. */
@RestController
@RequestMapping("/staff/orders")
@Tag(name = "Staff")
public class StaffOrderController {

    private final OrderService orderService;

    public StaffOrderController(OrderService orderService) {
        this.orderService = orderService;
    }

    @GetMapping("/{id}")
    @PreAuthorize("hasAnyRole('WAITER','CHEF','BARTENDER','MANAGER','ADMIN')")
    @Operation(summary = "View any order (staff)")
    public OrderResponse getOrder(@PathVariable Long id) {
        return orderService.getOrder(id, CurrentUser.id(), true);
    }

    @PatchMapping("/{id}/status")
    @PreAuthorize("hasAnyRole('WAITER','CHEF','BARTENDER','MANAGER','ADMIN')")
    @Operation(summary = "Update order status (kitchen / bar / floor)")
    public OrderResponse updateStatus(@PathVariable Long id,
                                      @Valid @RequestBody UpdateOrderStatusRequest request) {
        return orderService.updateStatus(id, request.status());
    }
}
