package com.theyot.restaurant;

import com.theyot.common.ModuleType;
import com.theyot.menu.MenuService;
import com.theyot.menu.dto.MenuItemResponse;
import com.theyot.order.OrderService;
import com.theyot.order.dto.CreateOrderRequest;
import com.theyot.order.dto.OrderResponse;
import com.theyot.security.CurrentUser;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import java.util.List;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/restaurant")
@Tag(name = "Restaurant")
public class RestaurantController {

    private final MenuService menuService;
    private final OrderService orderService;

    public RestaurantController(MenuService menuService, OrderService orderService) {
        this.menuService = menuService;
        this.orderService = orderService;
    }

    @GetMapping("/menu")
    @Operation(summary = "Curated restaurant menu (public)")
    public List<MenuItemResponse> menu() {
        return menuService.getMenu(ModuleType.RESTAURANT);
    }

    @PostMapping("/order")
    @ResponseStatus(HttpStatus.CREATED)
    @Operation(summary = "Place a restaurant order")
    public OrderResponse order(@Valid @RequestBody CreateOrderRequest request) {
        return orderService.createOrder(CurrentUser.id(), ModuleType.RESTAURANT, request);
    }

    @GetMapping("/order/{id}")
    @Operation(summary = "Get a restaurant order by id")
    public OrderResponse getOrder(@PathVariable Long id) {
        return orderService.getOrder(id, CurrentUser.id(), false);
    }
}
