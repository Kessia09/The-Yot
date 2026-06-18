package com.theyot.safety;

import com.theyot.notification.RealtimeNotifier;
import com.theyot.safety.dto.SafetyAlertRequest;
import com.theyot.safety.dto.SafetyAlertResponse;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class SafetyService {

    private final SafetyAlertRepository alertRepository;
    private final RealtimeNotifier notifier;

    public SafetyService(SafetyAlertRepository alertRepository, RealtimeNotifier notifier) {
        this.alertRepository = alertRepository;
        this.notifier = notifier;
    }

    @Transactional
    public SafetyAlertResponse createAlert(Long userId, SafetyAlertRequest request) {
        SafetyAlert alert = new SafetyAlert();
        alert.setUserId(userId);
        alert.setLocation(request.location());
        alert.setNote(request.note());
        SafetyAlert saved = alertRepository.save(alert);

        notifier.safetyAlert(saved.getId(), userId, saved.getLocation());
        return SafetyAlertResponse.from(saved);
    }
}
