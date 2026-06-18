package com.theyot.nightclub.dto;

import jakarta.validation.constraints.NotBlank;

public record ScanPassRequest(
        @NotBlank String qrCode
) {
}
