package com.theyot.notification;

import com.theyot.common.ModuleType;
import java.time.Instant;
import java.util.Map;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.stereotype.Service;

/** Publishes domain events to STOMP topics consumed by staff dashboards and the app. */
@Service
public class RealtimeNotifier {

    private final SimpMessagingTemplate messaging;

    public RealtimeNotifier(SimpMessagingTemplate messaging) {
        this.messaging = messaging;
    }

    public void orderCreated(Long orderId, ModuleType moduleType, String status) {
        // Kitchen handles food; bar handles drinks.
        String station = moduleType == ModuleType.BAR ? "/topic/bar" : "/topic/kitchen";
        messaging.convertAndSend(station, Map.of(
                "event", "ORDER_CREATED",
                "orderId", orderId,
                "module", moduleType.name(),
                "status", status,
                "at", Instant.now().toString()
        ));
    }

    public void orderUpdated(Long orderId, Long userId, String status) {
        messaging.convertAndSend("/topic/orders/" + userId, Map.of(
                "event", "ORDER_UPDATED",
                "orderId", orderId,
                "status", status,
                "at", Instant.now().toString()
        ));
    }

    public void safetyAlert(Long alertId, Long userId, String location) {
        messaging.convertAndSend("/topic/safety", Map.of(
                "event", "SAFETY_ALERT",
                "alertId", alertId,
                "userId", userId,
                "location", location == null ? "" : location,
                "at", Instant.now().toString()
        ));
    }
}
