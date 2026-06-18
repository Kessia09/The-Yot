package com.theyot.nightclub.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import java.time.LocalDate;

/**
 * The id number is submitted to the (mocked) National ID verification service,
 * which returns the date of birth. We accept the resolved DOB here to simulate
 * that lookup; age is always computed server-side (no manual override).
 */
public record AgeVerifyRequest(
        @NotBlank String idNumber,
        @NotNull LocalDate dateOfBirth
) {
}
