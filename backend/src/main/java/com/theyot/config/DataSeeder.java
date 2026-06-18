package com.theyot.config;

import com.theyot.common.ModuleType;
import com.theyot.common.Role;
import com.theyot.common.TableStatus;
import com.theyot.menu.MenuItem;
import com.theyot.menu.MenuItemRepository;
import com.theyot.nightclub.Event;
import com.theyot.nightclub.EventRepository;
import com.theyot.user.User;
import com.theyot.user.UserRepository;
import com.theyot.vip.VipTable;
import com.theyot.vip.VipTableRepository;
import java.math.BigDecimal;
import java.time.Instant;
import java.time.temporal.ChronoUnit;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

@Component
public class DataSeeder implements CommandLineRunner {

    private static final Logger log = LoggerFactory.getLogger(DataSeeder.class);

    private final UserRepository userRepository;
    private final MenuItemRepository menuItemRepository;
    private final VipTableRepository vipTableRepository;
    private final EventRepository eventRepository;
    private final PasswordEncoder passwordEncoder;
    private final boolean seed;

    public DataSeeder(UserRepository userRepository,
                      MenuItemRepository menuItemRepository,
                      VipTableRepository vipTableRepository,
                      EventRepository eventRepository,
                      PasswordEncoder passwordEncoder,
                      @Value("${yot.seed:false}") boolean seed) {
        this.userRepository = userRepository;
        this.menuItemRepository = menuItemRepository;
        this.vipTableRepository = vipTableRepository;
        this.eventRepository = eventRepository;
        this.passwordEncoder = passwordEncoder;
        this.seed = seed;
    }

    @Override
    public void run(String... args) {
        if (!seed || userRepository.count() > 0) {
            return;
        }
        log.info("Seeding demo data for THE YOT…");
        seedUsers();
        seedMenu();
        seedVipTables();
        seedEvents();
        log.info("Demo data ready.");
    }

    private void seedUsers() {
        saveUser("Juliana V. Sterling", "+250780000042", "juliana@theyot.com",
                "Password123!", Role.USER, true);
        saveUser("Security Desk", "+250780000099", "security@theyot.com",
                "StaffPass123!", Role.SECURITY, true);
        saveUser("Floor Manager", "+250780000088", "manager@theyot.com",
                "StaffPass123!", Role.MANAGER, true);
        saveUser("Head Chef", "+250780000077", "chef@theyot.com",
                "StaffPass123!", Role.CHEF, true);
        saveUser("Bar Lead", "+250780000066", "bar@theyot.com",
                "StaffPass123!", Role.BARTENDER, true);
    }

    private void saveUser(String name, String phone, String email, String password,
                          Role role, boolean verified) {
        User user = new User();
        user.setName(name);
        user.setPhone(phone);
        user.setEmail(email);
        user.setPasswordHash(passwordEncoder.encode(password));
        user.setRole(role);
        user.setVerificationStatus(verified);
        userRepository.save(user);
    }

    private void seedMenu() {
        // Restaurant — Beginnings
        saveMenu("Cellar-Aged Gougères",
                "Comté, cracked black pepper, truffle honey",
                "24.00", "Beginnings", ModuleType.RESTAURANT);
        saveMenu("Oyster & Verjus",
                "Fine de claire, frozen verjus, dill oil",
                "32.00", "Beginnings", ModuleType.RESTAURANT);
        saveMenu("Smoked Stone Bream",
                "Charred leek, brown butter, sea herbs",
                "28.00", "Beginnings", ModuleType.RESTAURANT);

        // Restaurant — Principal Dishes
        saveMenu("Dry-Aged Ribeye",
                "45-day aged, bone marrow jus, confit shallot",
                "96.00", "Principal Dishes", ModuleType.RESTAURANT);
        saveMenu("Line-Caught Turbot",
                "Beurre blanc, smoked roe, sea vegetables",
                "74.00", "Principal Dishes", ModuleType.RESTAURANT);
        saveMenu("Heritage Carrot",
                "Slow-roasted, hazelnut dukkah, aged sherry",
                "46.00", "Principal Dishes", ModuleType.RESTAURANT);

        // Restaurant — Selected Vintages
        saveMenu("Domaine de la Roche 2004",
                "Selected vintage — glass pour",
                "38.00", "Selected Vintages", ModuleType.RESTAURANT);
        saveMenu("Château Pierre Noire 2009",
                "Selected vintage — glass pour",
                "52.00", "Selected Vintages", ModuleType.RESTAURANT);
        saveMenu("Clos du Silence 2012",
                "Selected vintage — glass pour",
                "44.00", "Selected Vintages", ModuleType.RESTAURANT);
        saveMenu("Maison Sterling Brut 2016",
                "Selected vintage — glass pour",
                "29.00", "Selected Vintages", ModuleType.RESTAURANT);

        // Bar
        saveMenu("Old Fashioned",
                "Bourbon, demerara, angostura, orange peel",
                "18.00", "Classics", ModuleType.BAR);
        saveMenu("Negroni Sbagliato",
                "Prosecco, sweet vermouth, bitter aperitivo",
                "16.00", "Classics", ModuleType.BAR);
        saveMenu("Midnight Espresso Martini",
                "House cold brew, vodka, cacao",
                "17.00", "Signatures", ModuleType.BAR);
        saveMenu("Stone & Silk Spritz",
                "Elderflower, brut, sage leaf",
                "15.00", "Signatures", ModuleType.BAR);
    }

    private void saveMenu(String name, String description, String price,
                          String category, ModuleType moduleType) {
        MenuItem item = new MenuItem();
        item.setName(name);
        item.setDescription(description);
        item.setPrice(new BigDecimal(price));
        item.setCategory(category);
        item.setModuleType(moduleType);
        item.setAvailable(true);
        menuItemRepository.save(item);
    }

    private void seedVipTables() {
        saveTable("T01", 4, "500.00", TableStatus.OPEN);
        saveTable("T02", 6, "750.00", TableStatus.OPEN);
        saveTable("T03", 2, "350.00", TableStatus.HELD);
        saveTable("T04", 8, "1200.00", TableStatus.OPEN);
        saveTable("T05", 4, "500.00", TableStatus.OPEN);
        saveTable("T06", 10, "2000.00", TableStatus.OPEN);
        saveTable("T07", 6, "750.00", TableStatus.HELD);
        saveTable("T08", 4, "500.00", TableStatus.OPEN);
    }

    private void saveTable(String label, int seats, String minSpend, TableStatus status) {
        VipTable table = new VipTable();
        table.setLabel(label);
        table.setSeats(seats);
        table.setMinSpend(new BigDecimal(minSpend));
        table.setStatus(status);
        vipTableRepository.save(table);
    }

    private void seedEvents() {
        Event e1 = new Event();
        e1.setName("Sanctum · After Hours");
        e1.setDescription("An invitation-only evening of live jazz and rare pours.");
        e1.setStartsAt(Instant.now().plus(3, ChronoUnit.DAYS));
        e1.setVenue("Sanctum");
        eventRepository.save(e1);

        Event e2 = new Event();
        e2.setName("Midnight Cellar Session");
        e2.setDescription("Vertical tasting with the head sommelier.");
        e2.setStartsAt(Instant.now().plus(10, ChronoUnit.DAYS));
        e2.setVenue("The Cellar");
        eventRepository.save(e2);
    }
}
