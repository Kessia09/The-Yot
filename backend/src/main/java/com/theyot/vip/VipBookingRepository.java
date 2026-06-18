package com.theyot.vip;

import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;

public interface VipBookingRepository extends JpaRepository<VipBooking, Long> {

    List<VipBooking> findByUserIdOrderByCreatedAtDesc(Long userId);
}
