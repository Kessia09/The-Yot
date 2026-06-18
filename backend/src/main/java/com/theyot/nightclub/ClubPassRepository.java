package com.theyot.nightclub;

import java.util.List;
import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ClubPassRepository extends JpaRepository<ClubPass, Long> {

    Optional<ClubPass> findByQrCode(String qrCode);

    List<ClubPass> findByUserIdOrderByIssuedAtDesc(Long userId);
}
