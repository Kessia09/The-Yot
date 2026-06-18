package com.theyot.nightclub;

import com.theyot.common.exception.ForbiddenException;
import com.theyot.nightclub.dto.AgeVerifyRequest;
import com.theyot.nightclub.dto.AgeVerifyResponse;
import com.theyot.user.User;
import com.theyot.user.UserRepository;
import java.time.Instant;
import java.time.LocalDate;
import java.time.Period;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class VerificationService {

    private final NightclubVerificationRepository verificationRepository;
    private final UserRepository userRepository;
    private final int minAge;

    public VerificationService(NightclubVerificationRepository verificationRepository,
                               UserRepository userRepository,
                               @Value("${yot.min-age}") int minAge) {
        this.verificationRepository = verificationRepository;
        this.userRepository = userRepository;
        this.minAge = minAge;
    }

    @Transactional
    public AgeVerifyResponse verifyAge(Long userId, AgeVerifyRequest request) {
        int age = Period.between(request.dateOfBirth(), LocalDate.now()).getYears();
        boolean verified = age >= minAge;

        NightclubVerification record = new NightclubVerification();
        record.setUserId(userId);
        record.setIdNumber(request.idNumber());
        record.setDateOfBirth(request.dateOfBirth());
        record.setVerified(verified);
        if (verified) {
            record.setVerifiedAt(Instant.now());
        }
        verificationRepository.save(record);

        User user = userRepository.findById(userId).orElseThrow();
        user.setVerificationStatus(verified);
        userRepository.save(user);

        String message = verified
                ? "Age verified. Nightclub access granted."
                : "Access denied. Minimum age is " + minAge + ".";
        return new AgeVerifyResponse(verified, age, message);
    }

    @Transactional(readOnly = true)
    public void requireVerified(Long userId) {
        verificationRepository.findFirstByUserIdOrderByIdDesc(userId)
                .filter(NightclubVerification::isVerified)
                .orElseThrow(() -> new ForbiddenException("Age verification required before nightclub access"));
    }
}
