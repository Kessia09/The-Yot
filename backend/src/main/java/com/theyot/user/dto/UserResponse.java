package com.theyot.user.dto;

import com.theyot.common.Role;
import com.theyot.user.User;
import java.time.Instant;

public record UserResponse(
        Long id,
        String name,
        String phone,
        String email,
        Role role,
        boolean verificationStatus,
        Instant createdAt
) {
    public static UserResponse from(User user) {
        return new UserResponse(
                user.getId(),
                user.getName(),
                user.getPhone(),
                user.getEmail(),
                user.getRole(),
                user.isVerificationStatus(),
                user.getCreatedAt()
        );
    }
}
