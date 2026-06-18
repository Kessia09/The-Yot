package com.theyot.nightclub.dto;

public record AgeVerifyResponse(
        boolean verified,
        int age,
        String message
) {
}
