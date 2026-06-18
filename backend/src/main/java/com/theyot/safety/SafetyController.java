package com.theyot.safety;

import com.theyot.security.CurrentUser;
import com.theyot.safety.dto.SafetyAlertRequest;
import com.theyot.safety.dto.SafetyAlertResponse;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/alert")
@Tag(name = "Safety")
public class SafetyController {

    private final SafetyService safetyService;

    public SafetyController(SafetyService safetyService) {
        this.safetyService = safetyService;
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    @Operation(summary = "Discreet safety / assistance signal")
    public SafetyAlertResponse alert(@Valid @RequestBody SafetyAlertRequest request) {
        return safetyService.createAlert(CurrentUser.id(), request);
    }
}
