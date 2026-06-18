package com.theyot.nightclub;

import com.theyot.nightclub.dto.AgeVerifyRequest;
import com.theyot.nightclub.dto.AgeVerifyResponse;
import com.theyot.nightclub.dto.ClubPassResponse;
import com.theyot.nightclub.dto.EventResponse;
import com.theyot.nightclub.dto.ScanPassRequest;
import com.theyot.nightclub.dto.ScanPassResponse;
import com.theyot.security.CurrentUser;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import java.util.List;
import org.springframework.http.HttpStatus;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping
@Tag(name = "Nightclub")
public class NightclubController {

    private final NightclubService nightclubService;
    private final VerificationService verificationService;
    private final ClubPassService clubPassService;

    public NightclubController(NightclubService nightclubService,
                               VerificationService verificationService,
                               ClubPassService clubPassService) {
        this.nightclubService = nightclubService;
        this.verificationService = verificationService;
        this.clubPassService = clubPassService;
    }

    @PostMapping("/verify-age")
    @Operation(summary = "Verify guest age for nightclub access")
    public AgeVerifyResponse verifyAge(@Valid @RequestBody AgeVerifyRequest request) {
        return verificationService.verifyAge(CurrentUser.id(), request);
    }

    @GetMapping("/events")
    @Operation(summary = "Upcoming nightclub events (public)")
    public List<EventResponse> events() {
        return nightclubService.getUpcomingEvents();
    }

    @PostMapping("/generate-pass")
    @ResponseStatus(HttpStatus.CREATED)
    @Operation(summary = "Generate a session club pass (QR)")
    public ClubPassResponse generatePass() {
        return clubPassService.generatePass(CurrentUser.id());
    }

    @PostMapping("/scan-pass")
    @PreAuthorize("hasAnyRole('SECURITY','MANAGER','ADMIN')")
    @Operation(summary = "Scan a club pass at entry (staff only)")
    public ScanPassResponse scanPass(@Valid @RequestBody ScanPassRequest request) {
        return clubPassService.scanPass(request);
    }
}
