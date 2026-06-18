package com.theyot.nightclub;

import com.theyot.common.PassStatus;
import com.theyot.common.exception.BadRequestException;
import com.theyot.common.exception.NotFoundException;
import com.theyot.nightclub.dto.ClubPassResponse;
import com.theyot.nightclub.dto.ScanPassRequest;
import com.theyot.nightclub.dto.ScanPassResponse;
import java.time.Instant;
import java.util.UUID;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class ClubPassService {

    private final ClubPassRepository passRepository;
    private final VerificationService verificationService;
    private final long ttlMinutes;

    public ClubPassService(ClubPassRepository passRepository,
                           VerificationService verificationService,
                           @Value("${yot.club-pass.ttl-minutes}") long ttlMinutes) {
        this.passRepository = passRepository;
        this.verificationService = verificationService;
        this.ttlMinutes = ttlMinutes;
    }

    @Transactional
    public ClubPassResponse generatePass(Long userId) {
        verificationService.requireVerified(userId);

        ClubPass pass = new ClubPass();
        pass.setUserId(userId);
        pass.setQrCode("YOT-" + UUID.randomUUID());
        pass.setIssuedAt(Instant.now());
        pass.setExpiryTime(Instant.now().plusSeconds(ttlMinutes * 60));
        pass.setStatus(PassStatus.ACTIVE);
        return ClubPassResponse.from(passRepository.save(pass));
    }

    @Transactional
    public ScanPassResponse scanPass(ScanPassRequest request) {
        ClubPass pass = passRepository.findByQrCode(request.qrCode())
                .orElseThrow(() -> new NotFoundException("Pass not found"));

        Instant now = Instant.now();
        if (pass.getStatus() == PassStatus.REVOKED) {
            return denied(pass, "Pass has been revoked");
        }
        if (pass.getStatus() == PassStatus.USED) {
            return denied(pass, "Pass already used");
        }
        if (now.isAfter(pass.getExpiryTime())) {
            pass.setStatus(PassStatus.EXPIRED);
            passRepository.save(pass);
            return denied(pass, "Pass expired");
        }

        pass.setStatus(PassStatus.USED);
        pass.setScannedAt(now);
        passRepository.save(pass);

        return new ScanPassResponse(
                true,
                PassStatus.USED.name(),
                pass.getId(),
                pass.getUserId(),
                "Entry granted",
                now
        );
    }

    private ScanPassResponse denied(ClubPass pass, String message) {
        return new ScanPassResponse(
                false,
                pass.getStatus().name(),
                pass.getId(),
                pass.getUserId(),
                message,
                pass.getScannedAt()
        );
    }
}
