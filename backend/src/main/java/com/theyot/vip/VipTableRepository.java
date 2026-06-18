package com.theyot.vip;

import org.springframework.data.jpa.repository.JpaRepository;

public interface VipTableRepository extends JpaRepository<VipTable, Long> {

    boolean existsByLabel(String label);
}
