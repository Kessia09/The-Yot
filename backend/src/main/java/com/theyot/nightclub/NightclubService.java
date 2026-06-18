package com.theyot.nightclub;

import com.theyot.nightclub.dto.EventResponse;
import java.time.Instant;
import java.util.List;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class NightclubService {

    private final EventRepository eventRepository;

    public NightclubService(EventRepository eventRepository) {
        this.eventRepository = eventRepository;
    }

    @Transactional(readOnly = true)
    public List<EventResponse> getUpcomingEvents() {
        return eventRepository.findByStartsAtAfterOrderByStartsAtAsc(Instant.now()).stream()
                .map(EventResponse::from)
                .toList();
    }
}
