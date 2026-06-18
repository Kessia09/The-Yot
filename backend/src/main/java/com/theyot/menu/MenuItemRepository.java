package com.theyot.menu;

import com.theyot.common.ModuleType;
import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;

public interface MenuItemRepository extends JpaRepository<MenuItem, Long> {

    List<MenuItem> findByModuleTypeAndAvailableTrue(ModuleType moduleType);
}
