package com.theyot.nightclub.dto;

import com.theyot.nightclub.Event;
import java.time.Instant;

public record EventResponse(
        Long id,
        String name,
        String description,
        Instant startsAt,
        String venue
) {
    public static EventResponse from(Event event) {
        return new EventResponse(
                event.getId(),
                event.getName(),
                event.getDescription(),
                event.getStartsAt(),
                event.getVenue()
        );
    }
}
