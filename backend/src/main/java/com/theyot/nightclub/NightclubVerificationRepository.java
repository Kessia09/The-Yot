package com.theyot.nightclub;

import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;

public interface NightclubVerificationRepository extends JpaRepository<NightclubVerification, Long> {

    Optional<NightclubVerification> findFirstByUserIdOrderByIdDesc(Long userId);
}
