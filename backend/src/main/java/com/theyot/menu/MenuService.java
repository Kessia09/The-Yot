package com.theyot.menu;

import com.theyot.common.ModuleType;
import com.theyot.common.exception.NotFoundException;
import com.theyot.menu.dto.MenuItemResponse;
import java.util.List;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class MenuService {

    private final MenuItemRepository menuItemRepository;

    public MenuService(MenuItemRepository menuItemRepository) {
        this.menuItemRepository = menuItemRepository;
    }

    @Transactional(readOnly = true)
    public List<MenuItemResponse> getMenu(ModuleType moduleType) {
        return menuItemRepository.findByModuleTypeAndAvailableTrue(moduleType).stream()
                .map(MenuItemResponse::from)
                .toList();
    }

    @Transactional(readOnly = true)
    public MenuItem requireItem(Long id) {
        return menuItemRepository.findById(id)
                .orElseThrow(() -> new NotFoundException("Menu item not found: " + id));
    }
}
