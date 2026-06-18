package com.theyot.order;

import com.theyot.common.ModuleType;
import com.theyot.common.OrderStatus;
import com.theyot.common.exception.BadRequestException;
import com.theyot.common.exception.ForbiddenException;
import com.theyot.common.exception.NotFoundException;
import com.theyot.menu.MenuItem;
import com.theyot.menu.MenuService;
import com.theyot.order.dto.CreateOrderRequest;
import com.theyot.order.dto.OrderLineRequest;
import com.theyot.order.dto.OrderResponse;
import com.theyot.notification.RealtimeNotifier;
import java.math.BigDecimal;
import java.util.List;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class OrderService {

    private final OrderRepository orderRepository;
    private final MenuService menuService;
    private final RealtimeNotifier notifier;

    public OrderService(OrderRepository orderRepository, MenuService menuService, RealtimeNotifier notifier) {
        this.orderRepository = orderRepository;
        this.menuService = menuService;
        this.notifier = notifier;
    }

    @Transactional
    public OrderResponse createOrder(Long userId, ModuleType moduleType, CreateOrderRequest request) {
        Order order = new Order();
        order.setUserId(userId);
        order.setModuleType(moduleType);
        order.setStatus(OrderStatus.PENDING);

        BigDecimal total = BigDecimal.ZERO;
        for (OrderLineRequest line : request.items()) {
            MenuItem item = menuService.requireItem(line.itemId());
            if (item.getModuleType() != moduleType) {
                throw new BadRequestException(
                        "Item " + item.getId() + " does not belong to " + moduleType + " menu");
            }
            if (!item.isAvailable()) {
                throw new BadRequestException("Item is not available: " + item.getName());
            }
            OrderItem orderItem = new OrderItem();
            orderItem.setItemId(item.getId());
            orderItem.setItemName(item.getName());
            orderItem.setQuantity(line.quantity());
            orderItem.setPrice(item.getPrice());
            order.addItem(orderItem);

            total = total.add(item.getPrice().multiply(BigDecimal.valueOf(line.quantity())));
        }
        order.setTotalAmount(total);
        Order saved = orderRepository.save(order);

        // Route the new ticket to the relevant station (kitchen / bar).
        notifier.orderCreated(saved.getId(), moduleType, saved.getStatus().name());
        return OrderResponse.from(saved);
    }

    @Transactional(readOnly = true)
    public OrderResponse getOrder(Long orderId, Long requesterId, boolean staff) {
        Order order = requireOrder(orderId);
        if (!staff && !order.getUserId().equals(requesterId)) {
            throw new ForbiddenException("You can only view your own orders");
        }
        return OrderResponse.from(order);
    }

    @Transactional(readOnly = true)
    public List<OrderResponse> getUserOrders(Long userId) {
        return orderRepository.findByUserIdOrderByCreatedAtDesc(userId).stream()
                .map(OrderResponse::from)
                .toList();
    }

    @Transactional
    public OrderResponse updateStatus(Long orderId, OrderStatus status) {
        Order order = requireOrder(orderId);
        order.setStatus(status);
        Order saved = orderRepository.save(order);
        notifier.orderUpdated(saved.getId(), saved.getUserId(), status.name());
        return OrderResponse.from(saved);
    }

    private Order requireOrder(Long orderId) {
        return orderRepository.findById(orderId)
                .orElseThrow(() -> new NotFoundException("Order not found: " + orderId));
    }
}
