package com.theyot.menu.dto;

import com.theyot.common.ModuleType;
import com.theyot.menu.MenuItem;
import java.math.BigDecimal;

public record MenuItemResponse(
        Long id,
        String name,
        String description,
        BigDecimal price,
        String category,
        ModuleType moduleType,
        boolean available
) {
    public static MenuItemResponse from(MenuItem item) {
        return new MenuItemResponse(
                item.getId(),
                item.getName(),
                item.getDescription(),
                item.getPrice(),
                item.getCategory(),
                item.getModuleType(),
                item.isAvailable()
        );
    }
}
