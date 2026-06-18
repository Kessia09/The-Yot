package com.theyot.safety;

import com.theyot.common.AlertStatus;
import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;

public interface SafetyAlertRepository extends JpaRepository<SafetyAlert, Long> {

    List<SafetyAlert> findByStatusOrderByCreatedAtDesc(AlertStatus status);
}
