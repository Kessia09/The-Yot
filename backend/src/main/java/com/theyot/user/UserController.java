package com.theyot.user;

import com.theyot.order.dto.OrderResponse;
import com.theyot.security.CurrentUser;
import com.theyot.user.dto.UserResponse;
import com.theyot.vip.dto.VipBookingResponse;
import com.theyot.order.OrderService;
import com.theyot.vip.VipService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import java.util.List;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/user")
@Tag(name = "User")
public class UserController {

    private final UserService userService;
    private final OrderService orderService;
    private final VipService vipService;

    public UserController(UserService userService, OrderService orderService, VipService vipService) {
        this.userService = userService;
        this.orderService = orderService;
        this.vipService = vipService;
    }

    @GetMapping("/profile")
    @Operation(summary = "Get the authenticated user's profile")
    public UserResponse profile() {
        return userService.getProfile(CurrentUser.id());
    }

    @GetMapping("/history")
    @Operation(summary = "Order + VIP booking history for the authenticated user")
    public UserHistoryResponse history() {
        Long userId = CurrentUser.id();
        List<OrderResponse> orders = orderService.getUserOrders(userId);
        List<VipBookingResponse> bookings = vipService.getUserBookings(userId);
        return new UserHistoryResponse(orders, bookings);
    }

    public record UserHistoryResponse(
            List<OrderResponse> orders,
            List<VipBookingResponse> vipBookings
    ) {
    }
}
